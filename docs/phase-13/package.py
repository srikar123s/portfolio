"""Build reproducible private checkpoints. Never include repository history or originals."""
import json, hashlib, zipfile
from pathlib import Path
root=Path('docs/phase-13')
tmp=Path('.tmp-phase13')
def stamp(p):
    return dict(bytes=p.stat().st_size,sha256=hashlib.sha256(p.read_bytes()).hexdigest())
def inventory(d):
    return {p.relative_to(d).as_posix():stamp(p) for p in sorted(d.rglob('*')) if p.is_file()}
def archive(name,base,files):
    target=tmp/(name+'.zip')
    with zipfile.ZipFile(target,'w') as z:
        for f in sorted(files):
            info=zipfile.ZipInfo(f,(2026,12,13,0,0,0))
            z.writestr(info,(base/f).read_bytes(),compress_type=zipfile.ZIP_DEFLATED)
    with zipfile.ZipFile(target) as z:
        assert z.testzip() is None
        for f in files: assert z.read(f)==(base/f).read_bytes()
    return stamp(target)
ids=list(json.loads((root/'after/revisions.json').read_text()))
assert len(ids)==15
report=dict(projectIds=ids,builds={},archives={})
assert inventory(Path('dist'))==inventory(tmp/'after')
for name in ['candidate','rollback-text','rollback-legacy']:
    base=tmp/('after' if name=='candidate' else name)
    files=inventory(base)
    for f,row in json.loads((root/'after/documents.json').read_text()).items():
        assert files[f]['sha256']==row['sha256']
    assert sum(f.endswith('.pdf') for f in files)==4
    assert [v['sha256'] for k,v in files.items() if k.endswith('.wav')]==[json.loads((root/'after/speech.json').read_text())['sha256']]
    assert not any(x.endswith('.map') or x.startswith('.') for x in files)
    report['builds'][name]=files
    report['archives'][name]=archive(name,base,files)
files=['.figma/make/site.json','index.html','vite.config.ts','tsconfig.json','package.json','package-lock.json','pnpm-lock.yaml','.mise.toml','AGENTS.md','.gitignore','.gitattributes']
files=[f for f in files if Path(f).is_file()]
for d in ('src','tests','public','docs/phase-9','docs/phase-10','docs/phase-11','docs/phase-12','docs/phase-13'):
    files.extend(p.as_posix() for p in Path(d).rglob('*') if p.is_file() and (not d.startswith('docs/') or p.suffix in ('.mjs','.cjs','.py')))
report['inputs']={f:stamp(Path(f)) for f in sorted(files)}
report['archives']['source-checkpoint']=archive('source-checkpoint',Path('.'),files)
(root/'release-manifest.json').write_text(json.dumps(report,indent=2)+'\n',encoding='utf8')
print(report['archives'])
