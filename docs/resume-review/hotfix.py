"""Build the current four-file overlay and verify local or authorized HTTPS readback."""

import argparse
import hashlib
import io
import json
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import quote, unquote, urlsplit
from urllib.request import Request, urlopen
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from pypdf import PdfReader

RECORDS = Path(__file__).resolve().parent
ROOT = RECORDS.parents[1]
ARCHIVE = ROOT / ".tmp-resume-review" / "privacy-hotfix.zip"
LEGACY_RESUME = "Srikar-Yalamarthi-Resume.pdf"
NEW_RESUME = "Srikar-Yalamarthi.pdf"
RESUME_SHA = "eb12c38ba9b17b6ca89166f92f268a0479b903e2ba64fda21491c5b7731c60a1"
EXCERPT_SHA = "9eda2d6fe990d0aa6815242d779e929c2772b27571a410367097b224232e2435"
EXCERPTS = ("multi-hazard.pdf", "multi hazard.pdf", "Multi-Hazard-Patent-Report.pdf")
DOCUMENTS = {**{name: (name, EXCERPT_SHA, 63208) for name in EXCERPTS},
             LEGACY_RESUME: (NEW_RESUME, RESUME_SHA, 69939)}


def digest(data):
    return hashlib.sha256(data).hexdigest()


def validate(name, data):
    _, expected_sha, expected_size = DOCUMENTS[name]
    if len(data) != expected_size or digest(data) != expected_sha:
        raise ValueError(f"Unexpected bytes for {name}")
    pdf = PdfReader(io.BytesIO(data))
    if len(pdf.pages) != 1 or pdf.attachments:
        raise ValueError(f"Unexpected page or attachment count for {name}")
    text = pdf.pages[0].extract_text()
    if "202641065384" not in text:
        raise ValueError(f"Application number missing from {name}")
    if name in EXCERPTS and not all(
        token in text for token in ("IN202641065384 A1", "Published Indian patent application", "grant status")
    ):
        raise ValueError(f"Unexpected publication wording for {name}")


def verify(origin):
    results = []
    for name in DOCUMENTS:
        for query in ("", "?review=approved-resume"):
            path = "/" + quote(name) + query
            request = Request(origin + path, headers={"Cache-Control": "no-cache"})
            with urlopen(request, timeout=45) as response:
                if (response.url != request.full_url or response.status != 200
                        or response.headers.get_content_type() != "application/pdf"):
                    raise ValueError(f"Unexpected response for {path}")
                data = response.read()
                validate(name, data)
                results.append({"path": path, "status": response.status, "mime": "application/pdf",
                                "bytes": len(data), "sha256": digest(data)})
    return results


def build(resume_source):
    files = {name: (ROOT / "public" / source).read_bytes()
             for name, (source, _, _) in DOCUMENTS.items()}
    for name, data in files.items():
        validate(name, data)
    if resume_source.read_bytes() != files[LEGACY_RESUME]:
        raise ValueError("The overlay résumé differs from the submitted original")
    ARCHIVE.parent.mkdir(exist_ok=True)
    with ZipFile(ARCHIVE, "w") as package:
        for name, data in files.items():
            package.writestr(ZipInfo(name), data, compress_type=ZIP_DEFLATED)
    with ZipFile(ARCHIVE) as package:
        if package.namelist() != list(DOCUMENTS) or package.testzip() is not None:
            raise ValueError("Unexpected archive entries or a damaged archive")
        archived = {name: package.read(name) for name in DOCUMENTS}
    for name, data in archived.items():
        validate(name, data)

    class Handler(BaseHTTPRequestHandler):
        def do_GET(self):
            file = archived.get(unquote(urlsplit(self.path).path.lstrip("/")))
            if file is None:
                self.send_error(404)
                return
            self.send_response(200)
            self.send_header("Content-Type", "application/pdf")
            self.send_header("Content-Length", str(len(file)))
            self.end_headers()
            self.wfile.write(file)

    with ThreadingHTTPServer(("127.0.0.1", 0), Handler) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        try:
            results = verify(f"http://127.0.0.1:{server.server_port}")
        finally:
            server.shutdown()

    report = {
        "archiveSha256": digest(ARCHIVE.read_bytes()),
        "entries": {name: {"source": source, "sha256": sha, "bytes": size}
                    for name, (source, sha, size) in DOCUMENTS.items()},
        "originalResumeMatched": True,
        "local": results,
    }
    (RECORDS / "hotfix-verification.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(report["archiveSha256"])


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--resume-source", type=Path, help="Exact owner-supplied PDF")
    mode.add_argument("--verify", help="Approved HTTPS origin for read-only checks")
    args = parser.parse_args()
    if args.resume_source:
        build(args.resume_source)
    else:
        origin = urlsplit(args.verify)
        if (origin.scheme != "https" or not origin.hostname or origin.username
                or origin.path not in ("", "/") or origin.query or origin.fragment):
            parser.error("Provide a plain HTTPS origin")
        print(json.dumps(verify(args.verify.rstrip("/")), indent=2))
