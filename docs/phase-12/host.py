"""Read-only public document comparison. Retain digests and cache policy only."""
import json,hashlib,subprocess,sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urljoin
origin=sys.argv[1].rstrip('/')+'/'
def read(name):
    r=subprocess.run(['curl.exe','-sS','-i','--max-time','95',urljoin(origin,name)],capture_output=True)
    h,_,b=r.stdout.partition(b'\r\n\r\n')
    rows=h.decode('latin1').splitlines()
    digest=hashlib.sha256(b).hexdigest()
    old=json.loads(Path('docs/phase-11/evidence/live-version.json').read_text())
    return dict(url=name,status=rows[0] if rows else r.returncode,cache=[l for l in rows if l.lower().startswith(('age:','cache-control:','cf-cache-status:','etag:','content-type:','last-modified:','content-encoding:'))],bytes=len(b),sha256=digest,matchesPrevious=[k for k,v in old.items() if v['sha256']==digest],dev=b'/src/main.tsx' in b)
names=['projects/caption-craft','multi-hazard.pdf','multi%20hazard.pdf','Multi-Hazard-Patent-Report.pdf','Srikar-Yalamarthi-Resume.pdf']
with ThreadPoolExecutor(3) as pool:
    result=list(pool.map(read,[p+s for p in names for s in ('','?review=phase12')]))
print(json.dumps(result,indent=2))
Path(sys.argv[2]).write_text(json.dumps(result,indent=2))
