"""Inspect distribution only. Do not copy old personal data into the report."""
from pathlib import Path
from pypdf import PdfReader
from PIL import Image
import hashlib,json,re
root=Path('docs/phase-13')
manifest=json.loads((root/'release-manifest.json').read_text())
baseline=json.loads((root/'after/host.json').read_text())
old={v['sha256'] for v in baseline}
output={}
for name,files in manifest['builds'].items():
    d=Path('.tmp-phase13')/('after' if name=='candidate' else name)
    record=dict(files=len(files),images=0,exifGPS=0,pdfs=0,actions=0,prohibitedActions=0,oldHashes=0,privateReferences=0,maps=0)
    for f,info in files.items():
        path=d/f
        data=path.read_bytes()
        assert hashlib.sha256(data).hexdigest()==info['sha256']
        record['oldHashes']+=info['sha256'] in old
        record['maps']+=path.suffix=='.map'
        if path.suffix in ['.webp','.jpg','.png']:
            with Image.open(path) as im:
                record['images']+=1
                record['exifGPS']+=34853 in im.getexif()
                im.verify()
        if path.suffix=='.pdf':
            pdf=PdfReader(path)
            assert not pdf.attachments and len(pdf.pages)==1
            page=pdf.pages[0]
            record['pdfs']+=1
            actions=[a.get_object()['/A'] for a in page.get('/Annots',[])]
            record['actions']+=len(actions)
            for a in actions:
                record['prohibitedActions']+=a.get('/S')!='/URI' or not a.get('/URI','').startswith(('https://','mailto:'))
            assert not any(s in pdf.trailer['/Root'] for s in ('/OpenAction','/AA','/AcroForm'))
            data=(page.extract_text()+' '+str(actions)+' '+str(pdf.metadata)).encode()
        if path.suffix in ('.html','.pdf','.js','.css','.txt','.svg'):
            record['privateReferences']+=bool(re.search(rb'drive\.google\.com|/\.tmp-phase|tel:\+?\d|\+91[ -]?\d{5}|GOOGLE_ANALYTICS|googletagmanager\.com|BEGIN (RSA )?PRIVATE KEY|C:\\Users\\',data,re.I))
    output[name]=record
    assert record['pdfs']==4 and record['actions']==10
    assert not any(record[k] for k in ('exifGPS','prohibitedActions','oldHashes','privateReferences','maps')),record
(root/'after/privacy.json').write_text(json.dumps(output,indent=2))
print(output)
