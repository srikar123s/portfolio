from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import re, subprocess, json
source = '\n'.join(p.read_text(encoding='utf-8') for p in Path('src').rglob('*') if p.suffix in ('.ts','.tsx'))
urls = sorted(set(re.findall(r"https://[^\s\"<>')]+", source)))
def probe(url):
    p = subprocess.run(['curl.exe','--silent','--show-error','--location','--head','--max-time','30','--output','NUL','--write-out','%{http_code} %{url_effective}',url],capture_output=True,text=True)
    record={'url': url, 'response': p.stdout.strip(), 'exit':p.returncode}
    if p.stdout.startswith('405 '):
        g=subprocess.run(['curl.exe','-sSL','--max-time','30',url],capture_output=True)
        record['getSRTM']=g.returncode==0 and b'Shuttle Radar Topography Mission' in g.stdout
    return record
revisions=json.loads(Path('docs/phase-12/after/revisions.json').read_text())
urls=sorted(set(urls+[f"https://github.com/srikar123s/{row['repo']}/tree/{row['sha']}" for row in revisions.values()]))
with ThreadPoolExecutor(max_workers=4) as pool:
    results = list(pool.map(probe,urls))
Path('docs/phase-12/after/links.json').write_text(json.dumps(results,indent=2)+'\n',encoding='utf-8')



