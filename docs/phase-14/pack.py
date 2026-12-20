"""Build private review packages. Only the site archives are web outputs."""
import hashlib, json, zipfile, subprocess
from pathlib import Path

root=Path('.tmp-phase14')
report={}
dig=lambda b:hashlib.sha256(b).hexdigest()
def pack(name,items):
    items=sorted(items)
    archive=root/(name+'.zip')
    with zipfile.ZipFile(archive,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=3) as z:
        for file,key in items:
            z.write(file,key)
    with zipfile.ZipFile(archive) as z:
        assert z.testzip() is None
        assert len(z.namelist())==len(items)
        manifest={key:dig(z.read(key)) for file,key in items}
        assert all(dig(file.read_bytes())==manifest[key] for file,key in items)
    report[name]=dict(bytes=archive.stat().st_size,files=len(items),sha256=dig(archive.read_bytes()))
    return manifest
for build,package in [('candidate','phase14-review'),('before','rollback-journey'),('legacy','rollback-original')]:
    source=root/build
    items=[(f,f.relative_to(source).as_posix()) for f in source.rglob('*') if f.is_file()]
    files=pack(package,items)
    assert 'index.html' in files and not any(k.endswith(('.map','.zip','.env')) or k.startswith(('docs/','.tmp-')) for k in files)
    assert {k:v for k,v in files.items() if k.lower().endswith('.pdf')}=={
     'Srikar-Yalamarthi.pdf':'eb12c38ba9b17b6ca89166f92f268a0479b903e2ba64fda21491c5b7731c60a1',
     **{k:'9eda2d6fe990d0aa6815242d779e929c2772b27571a410367097b224232e2435' for k in ['multi hazard.pdf','multi-hazard.pdf','Multi-Hazard-Patent-Report.pdf']}}
    if build=='candidate':
        Path('docs/phase-14/assets.json').write_text(json.dumps(files,indent=2))
checkpoint=root/'source-before.zip'
with zipfile.ZipFile(checkpoint) as before:
    assert before.testzip() is None
    report['source-before']=dict(bytes=checkpoint.stat().st_size,sha256=dig(checkpoint.read_bytes()),files=len(before.namelist()))
    assert report['source-before']['sha256']=='60c8068c0e28b39001ecb8c1552da5937cd1471590ea954d0117baf351b333b4'
    assert all(dig(before.read(k))==dig(Path(k).read_bytes()) for k in before.namelist() if k.startswith('public/') or k in ['vite.config.ts','index.html','package-lock.json','package.json','src/App.tsx','src/pages/WorkPage.tsx','src/navigation.ts'])
proof=Path('docs/phase-14')
for log in ['closure/checks','qa/interaction','qa/routes','qa/scenes']:
    data=json.loads((proof/(log+'.json')).read_text())
    assert not data['errors'] and all(r['ok'] if isinstance(r,dict) else r[1] for r in data['checks'])
district=json.loads((proof/'closure/district-a11y.json').read_text())
assert len(district)==9 and all(v['pressed']=='true' and not v['violations'] for v in district)
manifest=json.loads((proof/'assets.json').read_text())
assert json.loads((proof/'qa/interaction.json').read_text())['hash']==manifest['index.html']
assert not any(json.loads((proof/'qa/axe.json').read_text())['result'].values())
assert all(not v.get('failure') and not v['errors'] for v in json.loads((proof/'qa/engines.json').read_text()).values())
rows=json.loads((proof/'loopback.json').read_text())
assert len(rows)==len(manifest)+9
assert all(row[1]==200 and row[-1]==manifest.get(row[0].split('?')[0],manifest['index.html']) for row in rows)
for f,n in [('desktop',27),('mobile',27),('reversals',18)]:
    events=json.loads((proof/'qa'/(f+'-film.json')).read_text())
    assert len(events)==n and all(event[2]=='camera' for event in events)
comparison=root/'confirmation'
if comparison.exists():
    assert {p.relative_to(comparison).as_posix():dig(p.read_bytes()) for p in comparison.rglob('*') if p.is_file()} == json.loads(Path('docs/phase-14/assets.json').read_text())
for media in ['desktop.webm','mobile.webm','reversals.webm','frames.zip']:
    item=root/media
    if item.exists():
        report[media]=dict(bytes=item.stat().st_size,sha256=dig(item.read_bytes()))
paths=subprocess.check_output(['git','ls-files','--cached','--others','--exclude-standard','-z']).decode().split(chr(0))
pack('phase14-source',[(Path(k),k) for k in paths if k and k!='docs/phase-14/packages.json' and not k.startswith('docs/phase-14/qa/raw-motion/')])
Path('docs/phase-14/packages.json').write_text(json.dumps(report,indent=2))
print(json.dumps(report,indent=2))
