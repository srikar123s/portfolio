from pathlib import Path
root=Path('docs/phase-12')
groups={
'G03 C28 R02':('High','public/journey/caption-sample.wav, src/data/captionCraft.ts, docs/ASSET_MANIFEST.md','Replace the voice and rerun ASR. Check rights, real playback and provenance across variants.'),
'G08 G18 G19':('High','src/journey/*.css, src/pages/JourneyPage.tsx','Use physical depth, distinct story beats and tighter holds. Compare full-size screens and motion.'),
'G10 C35':('Medium','src/data/profile.ts, src/components/EvidenceLibrary.tsx','Qualify issuer records and request individual verification. Match four records to dated evidence.'),
'G11 C08 C25':('High','public/Srikar-Yalamarthi-Resume.pdf, src/data/profile.ts, src/pages/WorkPage.tsx','Rebuild from shared records. Check text and actions for qualification, privacy and calibration language.'),
'G13 C18 C33':('Medium','src/data/collectionDossiers.ts, src/components/ProjectDeepDivePage.tsx','Add dated evidence and distinguish personal scope. Check all cases, role limits and genuine output.'),
'G21 G23':('Medium','src/pages/JourneyPage.tsx, src/components/PortfolioShell.tsx','Track active chapter. Verify explicit switches, fragment precedence, Back and keyboard.'),
'C02 C05 C06 C11 C12':('Medium','src/pages/JourneyPage.tsx, src/journey/WorkspacePlate.tsx, EducationChapter.tsx, CreatorChapter.tsx','Connect dated evidence to paper, thresholds and desk. Verify honest labels, separation of school stages and a reversible handoff.'),
'C14':('Medium','src/data/profile.ts, src/pages/WorkPage.tsx','Map skills to specific evidence or qualify foundational study. Check resolved links in both modes.'),
'C22 C36':('High','src/journey/terrainCamera.ts, CreatorChapter.tsx, ClosingChapter.tsx, closing.css','Remove overlap, articulate door and register light. Compare both directions, jumps and actual midpoint.'),
'C24 C29 C38 Q15':('Medium','src/data/profile.ts, src/data/captionCraft.ts, src/components/TerrainMapLayers.tsx','Revisit official record and available public endpoints. Verify actual user access or disclose restrictions.'),
'A04':('Medium','src/App.tsx, src/data/profile.ts, docs/phase-12/resume.py','Share identity and education. Compare PDF text with the runtime data.'),
'A05 A08 A10 A11 P07 P08':('High','src/pages/JourneyPage.tsx, src/journey/*.tsx, docs/phase-12/trace.cjs','Schedule only active shots, defer work, monitor cadence. Check seeks, initial tasks, idle, overload and repeated use.'),
'A13 R03 P10':('Critical','public/*.pdf, docs/phase-12/host.py, release manifest','Compare hosted bytes including cache variants and aliases. Require explicit rollout permission and new public hashes.'),
'P04 P06 Q02 Q04 Q14 Q17':('High','docs/phase-12/after, docs/RELEASE_READINESS_CHECKLIST.md','Exercise available browsers and input. Require observed field, hardware, spoken and unfamiliar-human results for corresponding items.'),
'Q06':('Medium','src/journey/journey.css, src/professional.css','Constrain header and focus geometry. Test small viewport and enlarged text.'),
'Q08':('Low','index.html, src/PortfolioEntry.tsx, vite.config.ts','Provide host-gated metadata and retain review indexing policy. Test configured and default output.'),
'Q11 Q12':('Medium','package.json, tests, docs/phase-12','Add repeatable checks. Require lint, format, build, unit and browser results.'),
'R04':('Low','V2 master, docs/OPEN_INPUTS.md','Locate a distinct pre-V2 source. Require an identifiable original or leave blocked.')}
rows=[list(map(str.strip,r.split('|')[1:-1])) for r in (root/'baseline/REQUIREMENTS_TRACEABILITY_MATRIX.md').read_text(encoding='utf8').splitlines() if r.startswith('| ')][2:]
assert len(rows)==110
pending=[r for r in rows if r[-1] not in ('PASS','N/A')]
assert len(pending)==49
result=['# Phase 12 remediation register','','Paths are relative to the repository. Scene filenames without a directory are in src/journey. The criterion and check together define acceptance.','','| ID | Baseline | Deficiency | Severity | Files | Strategy and acceptance | Criterion | Implementation and evidence |','|---|---|---|---|---|---|---|---|']

from collections import Counter
changes={}
for line in (root/'dispositions.txt').read_text(encoding='utf8').splitlines():
 id,status,evidence=line.split(' ',2)
 changes[id]=status.replace('_',' '),evidence
assert sorted(changes)==sorted(r[0] for r in pending)
for id,brief,test,issue,status in pending:
 severity,files,plan=next(v for k,v in groups.items() if id in k.split())
 outcome,evidence=changes[id]
 result.append(f'| {id} | {status} | {issue} | {severity} | {files} | {plan} | {test} | **{outcome}** {evidence} |')
result[2]+=' Evidence filenames without a directory refer to [after](after/). See also the [visual review](../VISUAL_QUALITY_REPORT.md), [performance review](../PERFORMANCE_AUDIT.md), [baseline](baseline/REQUIREMENTS_TRACEABILITY_MATRIX.md) and [current matrix](../REQUIREMENTS_TRACEABILITY_MATRIX.md).'
(root/'REGISTER.md').write_text('\n'.join(result)+'\n',encoding='utf8')
refresh={
'R05':'Historical read-only audit preserved in phase-12/baseline. Phase 12 changes compared to pre-edit working files. No deployment.',
'G04':'Original Git object and private checkpoint retained. See phase-12/release-manifest.json and changed-files.json for the additive revision.',
'A06':'Nine camera poses compared on reverse and jump. See visual.json and pixel-deltas.json.',
'P01':'Both cold Work transfers below 500 kB in measure.json.',
'P02':'Journey shell and first poster separately measured below budget. See PERFORMANCE_AUDIT.',
'P03':'Measured cold and warm local pairs in measure.json. No inference of field performance.',
'P05':'Five warm cuts in both directions, 85 intervals per direction. See measure.json.',
'Q10':'Build, strict checks and 14 passing tests. See build.txt, typecheck.txt and test.txt.',
'R01':'Rebuilt candidate and two rollback variants. Input and archive SHA-256 in release-manifest.json. All three HTTP comparisons in loopback.json.',
'G12':'Checked PDFs, links, retained portrait metadata and production output. Local candidate only. See documents.json and privacy.json.',
'Q16':'See advisories.json and privacy.json. Bundle checks are limited to the documented signatures.'}
table=[];counts=Counter()
for id,brief,test,previous,base in rows:
 status,note=changes.get(id,(base,refresh.get(id,previous)))
 counts[status]+=1
 table.append(f'| {id} | {brief} | {test} | {note} | {status} |')
assert sum(counts.values())-counts['N/A']==107
intro=f"""# Requirements traceability matrix · Phase 12

The [frozen Phase 11 list](phase-12/baseline/REQUIREMENTS_TRACEABILITY_MATRIX.md) supplies every identifier, section and criterion. [V2 master](../SRIKAR_A_Story_in_Progress_Master_Prompt_V2.md) · [49 original deficiencies and dispositions](phase-12/REGISTER.md) · [decision](FINAL_MASTER_AUDIT.md)

{counts['PASS']} PASS · {counts['PARTIAL']} PARTIAL · {counts['FAIL']} FAIL · {counts['BLOCKED']} BLOCKED · {counts['NOT TESTED']} NOT TESTED · {counts['N/A']} N/A. Verified completion **{counts['PASS']}/107 = {counts['PASS']/107:.1%}**. Each row has equal weight. Only a complete pass counts. Partial means implemented with an evidence or product gap. A failure has contrary evidence, a block needs an external input and an untested item has no qualifying observation. Optional or renderer-specific exclusions remain unchanged.

Short evidence paths refer to [current browser and source checks](phase-12/after/). [Technical review](PERFORMANCE_AUDIT.md) · [visual review](VISUAL_QUALITY_REPORT.md) · [source verification](phase-11/evidence/source-verification.json) · [release gates](RELEASE_READINESS_CHECKLIST.md). Unchanged historical decisions and approvals retain their original source references.

| ID | Brief | Criterion | Implementation and independent evidence | Status |
| --- | --- | --- | --- | --- |
"""
(root.parent/'REQUIREMENTS_TRACEABILITY_MATRIX.md').write_text(intro+'\n'.join(table)+'\n',encoding='utf8')
print(counts)
