"""Reconcile the frozen acceptance criteria and fail on contradictory local evidence."""
from pathlib import Path
from collections import Counter
import json, hashlib, re
d = Path(__file__).resolve().parent
a = d/'after'
def get(key):
    return json.loads((a/(key+'.json')).read_text(encoding='utf-8-sig'))
def parse(path):
    return [[s.strip() for s in line.split('|')[1:-1]] for line in
            path.read_text(encoding='utf8').splitlines() if re.match(r'^\| [A-Z]\d\d ',line)]
baseline = parse(d/'before/REQUIREMENTS_TRACEABILITY_MATRIX.md')
assert len(baseline)==len(set(r[0] for r in baseline))==110
assert [row[:3] for row in baseline]==[row[:3] for row in parse(d.parent/'phase-12/baseline/REQUIREMENTS_TRACEABILITY_MATRIX.md')]
entries = [line.split(' ',2) for line in (d/'closure.txt').read_text(encoding='utf8').splitlines()]
updated = {key:(status.replace('_',' '),note) for key,status,note in entries}
assert len(updated)==len(entries)==27
assert set(updated)=={r[0] for r in baseline if r[4] not in ('PASS','N/A')}
assert all(len(r)==5 for r in baseline)
manifest = json.loads((d/'release-manifest.json').read_text())
for name,record in manifest['archives'].items():
    archive=d.parents[1]/'.tmp-phase13'/(name+'.zip')
    assert hashlib.sha256(archive.read_bytes()).hexdigest()==record['sha256']
assert hashlib.sha256((d/'privacy-hotfix.zip').read_bytes()).hexdigest()==get('hotfix')['archive']
assert len(get('hotfix')['local'])==8 and len(get('host'))==10
assert all(v['matchesPrevious'] for v in get('host'))
assert all(v['matchingRouteShells']==19 and len(manifest['builds'][v['variant']])==v['matchingFiles'] for v in get('loopback'))
assert len(get('smoke')['variants'])==3 and all(r['passed'] for r in get('smoke')['variants'].values())
assert len(get('privacy'))==3 and all(not any(r[k] for k in ('privateReferences','exifGPS','maps','oldHashes','prohibitedActions')) for r in get('privacy').values())
assert len(get('links'))==68 and len([r for r in get('links') if r['response'].startswith('200 ') or r.get('getSRTM')])==67
assert len(get('dossiers')['cases'])==15 and set(get('dossiers')['cases'])==set(get('revisions'))
assert all(r['stage'] and r['date'] and r['evaluation'] and r['limits'] and r['links'] and all(r['contribution']) for r in get('dossiers')['cases'].values())
assert get('dossiers')['contact'] and not get('dossiers')['errors']
assert [r[1] for r in get('dossiers')['ridge']]==['#agronexus','#terrain','#terrain','#terrain','#agronexus']
assert len(get('independent')['sizes'])==8 and all(not x['errors'] and not x['problems'] for x in get('independent')['sizes'])
assert len(get('interaction')['checks'])==23 and all(x['ok'] for x in get('interaction')['checks'])
assert len(get('zoom'))==18 and all(q['zoom']==q['dpr'] and q['client']==q['total'] and not q.get('offscreen') for q in get('zoom'))
assert len(get('axe')['result'])==23 and not any(get('axe')['result'].values())
assert len(get('engines'))==3 and all(not r.get('errors') and not r.get('failure') for r in get('engines').values())
assert len(get('pixel-deltas'))==18 and max(x['peak'] for x in get('pixel-deltas').values())<=1
assert len(get('indexing')['indexing'])==len(get('indexing')['after'])==21
assert get('advisories')['metadata']['vulnerabilities']['total']==0
r=get('measure')['result']
assert not r['webgl'] and len(r['anchors'])==16 and all(x['offset']==x['margin']==x['header'] for x in r['anchors'])
for name,rows in r['entries'].items():
    for row in rows:
        assert row['lcpMs']<=2500 and row['cls']<=.1
        if name.startswith('work'):
            assert row['bytes']<=500000
        else:
            assert row['shellBytes']<=700000 and row['bytes']-row['shellBytes']<=500000
assert all(cut[key]['p95Ms']<20 for cut in r['motion'].values() for key in ('forward','reverse'))
s=get('cycles')['samples'][1:]
assert len(s)==48 and all(v['nodes']==s[0]['nodes'] and v['url']=='#skills' and v['mode']=='camera' for v in s)
assert max(v['used'] for v in s)-min(v['used'] for v in s)<32000
assert all('GPU' in v['workingSets'] and 'renderer' in v['workingSets'] for v in s)
for key,line in [('format-check','correct format'),('test','pass 14')]:
    assert line in (a/(key+'.txt')).read_text(encoding='utf-8-sig')
notes={
'G03':'See ASSET_MANIFEST.md, phase-13/ASSETS.md, release-manifest.json and privacy.json. Private masters remain outside the distribution.',
'G04':'Original Git object retained. Compare phase-12/release-manifest.json and phase-13/release-manifest.json. Application source checkpoint packaged.',
'G21':'ChapterMenu.tsx uses the same terrainBlendAt midpoint as the camera. dossiers.json checks both directions with foliage deliberately blocked.',
'Q12':'Reproducible commands in phase-13/RELEASE.md and current browser evidence in phase-13/after. The suite asserts statuses and individual results.',
'Q16':'advisories.json had zero known npm findings. privacy.json checked each distributed artifact. No claim of a comprehensive security assessment.',
'R01':'phase-13/release-manifest.json, RELEASE.md, loopback.json and smoke.json. Two tested fallbacks preserve all safer PDF aliases.',
'R05':'Historical audit, previous matrix and before captures retained. Only targeted changes to existing source. No deployment.'}
lines=[]
changes=[]
for key,brief,criterion,note,status in baseline:
    prior=status
    status,note=updated.get(key,(status,notes.get(key,note)))
    lines.append([key,brief,criterion,note,status])
    if prior!=status:
        changes.append([key,prior,status])
counts=Counter(x[-1] for x in lines)
n=len(lines)-counts['N/A']
assert n==107 and changes==[['P08','PARTIAL','PASS']]
summary=dict(assessed=n,counts=counts,percent=round(100*counts['PASS']/n,1),changed=changes)
(a/'reconciliation.json').write_text(json.dumps(summary,indent=2))
header="""# Requirements traceability matrix · Phase 13

13 December 2026 · **81/107 verified (75.7%)**. 81 PASS · 16 PARTIAL · 2 FAIL · 5 BLOCKED · 3 NOT TESTED. Three original N/A exclusions remain outside the denominator. Every applicable criterion has equal weight. Only full passes count.

[Master brief](../SRIKAR_A_Story_in_Progress_Master_Prompt_V2.md) · [Phase 11 criteria](phase-12/baseline/REQUIREMENTS_TRACEABILITY_MATRIX.md) · [Phase 12 freeze](phase-13/before/REQUIREMENTS_TRACEABILITY_MATRIX.md) · [review and verdict](PHASE_13_COMPLETION_REPORT.md) · [machine reconciliation](phase-13/after/reconciliation.json)

Short evidence names refer to [current observations](phase-13/after/) or the [Phase 13 scripts and manifest](phase-13/). Previously accepted creative, source and historical decisions retain [prior evidence](phase-12/after/). No new approval inferred. Individual gaps and required evidence are in the [owner checklist](PHASE_13_USER_CHECKLIST.md). All 27 original open IDs are enumerated in [closure.txt](phase-13/closure.txt). P08 is scoped to measured short cycles.

| ID | Brief | Criterion | Implementation and independent evidence | Status |
| --- | --- | --- | --- | --- |
"""
(d.parent/'REQUIREMENTS_TRACEABILITY_MATRIX.md').write_text(header+''.join('| '+' | '.join(cols)+' |\n' for cols in lines),encoding='utf8')
print(summary)
