"""Build or verify the document-only overlay. A remote check only reads the four known URLs."""
import argparse
import hashlib
import io
import json
import sys
import threading
import zipfile
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import quote, urlsplit, unquote
from urllib.request import Request, urlopen

from pypdf import PdfReader

root = Path(__file__).resolve().parent
approved = json.loads((root.parent / 'phase-12/after/documents.json').read_text())
archive = root / 'privacy-hotfix.zip'


def digest(data):
    return hashlib.sha256(data).hexdigest()


def validate(name, data):
    if digest(data) != approved[name]['sha256']:
        raise ValueError(f'Unexpected bytes for {name}')
    pdf = PdfReader(io.BytesIO(data))
    assert len(pdf.pages) == 1 and not pdf.attachments
    page = pdf.pages[0]
    actions = [x.get_object()['/A'] for x in page['/Annots']]
    assert len(actions) == approved[name]['links']
    assert all(x['/S'] == '/URI' and x['/URI'].startswith(('https://', 'mailto:')) for x in actions)
    text = page.extract_text()
    assert 'IN202641065384 A1' in text and 'grant status' in text
    assert 'drive.google' not in str(actions).lower()
    if 'Resume' in name:
        assert all(phrase in text for phrase in ['Self-reported', 'expected', 'relative indices'])


def build():
    files = {name: (root.parents[1] / 'public' / name).read_bytes() for name in approved}
    assert len(files) == 4
    for name, data in files.items():
        validate(name, data)
    with zipfile.ZipFile(archive, 'w') as package:
        for name, data in files.items():
            package.writestr(zipfile.ZipInfo(name), data, compress_type=zipfile.ZIP_DEFLATED)
    with zipfile.ZipFile(archive) as package:
        assert package.namelist() == list(files)
        return {name: package.read(name) for name in files}


def verify(origin):
    results = []
    for name in approved:
        for suffix in ('', '?review=phase13'):
            path = '/' + quote(name) + suffix
            request = Request(origin + path, headers={'Cache-Control': 'no-cache'})
            with urlopen(request, timeout=90) as response:
                data = response.read()
                assert response.url == request.full_url and response.status == 200
                assert response.headers.get_content_type() == 'application/pdf'
                validate(name, data)
                results.append(dict(path=path, status=response.status, sha256=digest(data)))
    return results


def local():
    files = build()

    class Documents(BaseHTTPRequestHandler):
        def do_GET(self):
            data = files.get(unquote(urlsplit(self.path).path[1:]))
            if data is None:
                return self.send_error(404)
            self.send_response(200)
            self.send_header('Content-Type', 'application/pdf')
            self.end_headers()
            self.wfile.write(data)

    with ThreadingHTTPServer(('127.0.0.1', 0), Documents) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        try:
            results = verify(f'http://127.0.0.1:{server.server_port}')
        finally:
            server.shutdown()
    report = dict(archive=digest(archive.read_bytes()), local=results)
    (root / 'after/hotfix.json').write_text(json.dumps(report, indent=2))


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--verify', help='Approved HTTPS origin')
    args = parser.parse_args()
    if args.verify:
        origin = args.verify.rstrip('/')
        assert urlsplit(origin).scheme == 'https' and not urlsplit(origin).path
        print(json.dumps(verify(origin), indent=2))
    else:
        local()
