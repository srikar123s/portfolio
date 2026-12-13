"""Cross-check the 15 public commit dates without copying identity or email data."""
from pathlib import Path
import json,re,subprocess
from concurrent.futures import ThreadPoolExecutor
def probe(row):
    key,repo,sha=row
    url='https://api.github.com/repos/srikar123s/'+repo+'/commits/'+sha
    proc=subprocess.run(['curl.exe','-fsSL','--max-time','40',url],capture_output=True)
    if proc.returncode: return key,dict(repo=repo,sha=sha,error=proc.returncode)
    data=json.loads(proc.stdout)
    assert sha==data['sha']
    return key,dict(repo=repo,sha=sha,committed=data['commit']['committer']['date'][:10])
rows=re.findall(r'\| `([\w-]+)` \| .*?github\.com/srikar123s/([\w-]+)/tree/([0-9a-f]{40})',Path('docs/phase-7d/PROJECT_PARITY.md').read_text(encoding='utf8'))
assert len(rows)==15
with ThreadPoolExecutor(3) as pool:
    result=dict(pool.map(probe,rows))
print({k:v.get('committed') for k,v in result.items()})
Path('docs/phase-12/after/revisions.json').write_text(json.dumps(result,indent=2))
