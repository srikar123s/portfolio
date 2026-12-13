"""Compare project files to the immutable start snapshot. Exclude generated workspace caches."""
import hashlib,json,os
from pathlib import Path
old=json.loads(Path('.tmp-phase12/start.json').read_text(encoding='utf8'))
out=Path('docs/phase-12/changed-files.json')
def sha(data): return hashlib.sha256(data).hexdigest()
new={}
for part,dirs,files in os.walk('.'):
    if part=='.':
        dirs[:]=[n for n in dirs if n in ('.figma','.github','src','tests','docs','public')]
    dirs[:]=[n for n in dirs if n not in ('__pycache__','node_modules','design-context')]
    for f in files:
        path=Path(part)/f
        if path==out or (part=='.' and f.startswith('.') and f not in ('.gitignore','.gitattributes')): continue
        new[path.as_posix()]=sha(path.read_bytes())
# The original snapshot excluded root dotfiles. Only the Python cache rule was appended.
current=Path('.gitignore').read_text()
assert current.endswith('\n__pycache__/\n')
old['.gitignore']=sha(current[:-len('\n__pycache__/\n')].encode())
changes=[dict(path=f,prior=old.get(f),after=new.get(f)) for f in sorted(set(old)|set(new)) if old.get(f)!=new.get(f)]
summary=dict(added=sum(c['prior'] is None for c in changes),changed=sum(bool(c['prior'] and c['after']) for c in changes),missing=sum(c['after'] is None for c in changes))
out.write_text(json.dumps(dict(summary=summary,note="SHA-256 of project files, including evidence. Excludes this index, caches, dependencies, dist, .tmp-* and unrelated hidden state. Prior .gitignore normalized to LF. Rebuildable packages and source checkpoint are hashed separately in release-manifest.json.",files=changes),indent=2)+'\n')
print(summary,[r['path'] for r in changes if not r['after']])
