from pathlib import Path
import json,hashlib,urllib.request,urllib.parse,concurrent.futures
root=Path('.tmp-phase14/candidate')
def dig(b):return hashlib.sha256(b).hexdigest()
def check(args):
 url,file=args
 with urllib.request.build_opener(urllib.request.ProxyHandler({})).open('http://127.0.0.1:4184/'+urllib.parse.quote(url,safe='/?='),timeout=5) as r:
  v=dig(r.read())
  assert v==dig(file.read_bytes()),(url,v)
  return [url,r.status,r.headers.get_content_type(),v]
check(('journey',root/'index.html'))
files=[(p.relative_to(root).as_posix(),p) for p in root.rglob('*') if p.is_file()]
with concurrent.futures.ThreadPoolExecutor(5) as pool:
 rows=list(pool.map(check,files+[(u,root/'index.html') for u in ['','journey','work','projects','projects/agronexus-ai']]+[(u+'?review=14',p) for u,p in files if u.endswith('.pdf')]))
print(len(rows))
Path('docs/phase-14/loopback.json').write_text(json.dumps(rows,indent=2))
