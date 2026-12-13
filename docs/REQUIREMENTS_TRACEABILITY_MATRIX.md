# Requirements traceability matrix · Résumé and document review

13 December 2026 · **77/107 verified (72.0%)**. 77 PASS · 19 PARTIAL · 3 FAIL · 5 BLOCKED · 3 NOT TESTED. Three original N/A exclusions remain outside the denominator. Every applicable criterion has equal weight. Only full passes count.

[Master brief](../SRIKAR_A_Story_in_Progress_Master_Prompt_V2.md) · [Phase 11 criteria](phase-12/baseline/REQUIREMENTS_TRACEABILITY_MATRIX.md) · [Phase 12 freeze](phase-13/before/REQUIREMENTS_TRACEABILITY_MATRIX.md) · [review and verdict](PHASE_13_COMPLETION_REPORT.md) · [machine reconciliation](phase-13/after/reconciliation.json)

[Current résumé and document review](resume-review/REPORT.md) · [Release closure evidence](release-closure/REPORT.md) · [Exact dependencies for all 26 open IDs](release-closure/DEPENDENCIES.md) · [Interactive owner checklist](release-closure/checklist.html)

Short evidence names refer to [current observations](phase-13/after/) or the [Phase 13 scripts and manifest](phase-13/). Previously accepted creative, source and historical decisions retain [prior evidence](phase-12/after/). No new approval inferred. Individual gaps and required evidence are in the [owner checklist](PHASE_13_USER_CHECKLIST.md). All 27 original open IDs are enumerated in [closure.txt](phase-13/closure.txt). P08 is scoped to measured short cycles.

| ID | Brief | Criterion | Implementation and independent evidence | Status |
| --- | --- | --- | --- | --- |
| G01 | §1, §2 | Inspect existing source, routes, build, lockfile, assets and Git history | Baseline docs, Git object at bc1c70d and independent checks | PASS |
| G02 | §2.1 | Maintain a content ledger with sources, status, publishability and evidence | `docs/CONTENT_LEDGER.md` and source verification | PASS |
| G03 | §2.1, §6 | Track runtime assets and masters, sizes, variants, provenance and permissions | See ASSET_MANIFEST.md, phase-13/ASSETS.md, release-manifest.json and privacy.json. Private masters remain outside the distribution. | PASS |
| G04 | §1, §10 | Preserve worktree and recover the original baseline | Original Git object retained. Compare phase-12/release-manifest.json and phase-13/release-manifest.json. Application source checkpoint packaged. | PASS |
| G05 | §1, §7 | Keep original portfolio available through additive release | `PortfolioEntry.tsx`, `navigation.ts`, root and compatibility routes exercised | PASS |
| G06 | §1, §11 | Creative approval and vertical slice gates before expansion | Approved decisions documented and owner statement of slice approval in supplied phase instructions | PASS |
| G07 | §1, §14 | Persist state, QA, migration and handoff | `docs/PROJECT_STATE.md` and all ten phase reports present | PASS |
| G08 | §0, §4 | Original autobiographical documentary with identifiable art direction | The first-person record still lacks a specific approved recollection. Retained the verified school-to-publication arc and improved the material continuity in WorkspacePlate.tsx. See beats/origins.jpg and paper.webm. Do not invent a memory. | PARTIAL |
| G09 | §0, §9 | Independent Journey and recruiter entry with access to professional content | `JourneyPage.tsx`, `WorkPage.tsx`; cold requests and interactions | PASS |
| G10 | §2.2 | Exact supported education and credential claims | Authoritative résumé dates and three credential title/date/holder matches rechecked. Qualcomm readable text supports the recipient and date. Institution verification of grades remains missing. | PARTIAL |
| G11 | §2.2 | Leave unsupported facts out or qualify them across every released artifact | Site claims remain qualified. The unaltered submitted résumé includes a CGPA and broader hazard claims that lack corroboration. | PARTIAL |
| G12 | §2.2 | Avoid exposure of private IDs, addresses, phone, GPS and retained original evidence in candidate | The submitted résumé includes a telephone number and four credential Drive links. The exact file is in the private review build and requires an explicit public release decision. Other originals remain outside the build. | FAIL |
| G13 | §2.2 | Verify creator contribution distinctly from team or dependencies | Checked all 15 public histories in authorship.json. Added three account-linked commit examples and narrowed the shared Crop Connect role in collectionDossiers.ts. Team boundaries and unlinked author identities remain open. | PARTIAL |
| G14 | §2.2 | Avoid fabricated personal likeness or campus identity | Generated scenes visibly labeled. Real portrait limited to original view | PASS |
| G15 | §2.3 | Consolidate missing facts/assets and make optional content optional | `docs/OPEN_INPUTS.md` and documented alternates | PASS |
| G16 | §4 | Moodboard, desktop/mobile keyframes, shot planning, lighting and text safe areas | `docs/STORYBOARD.md`, `docs/phase-2/review.html`, full-size samples | PASS |
| G17 | §4, §8 | Intentional accessible typography, palette, spacing and licensed font fallbacks | `professional.css`, `journey.css`, local WOFF2 and notices | PASS |
| G18 | §4 | Physical appearance, plausible scale and natural material/light in shipped frames | Adjusted paper shadow, column perspective, glass, leaf and grass movement across the five cuts. See comparison.jpg and phase-13/ASSETS.md. Fixed illumination and limited parallax remain visible. | PARTIAL |
| G19 | §3 | Quiet holds and purposeful pacing without long empty scroll | Shortened travel, integrated paper with the first desk, reduced intermediate holds and added field-edge text. See poses.jpg, motion.webm and paper.webm. | PASS |
| G20 | §3 | Persistent accessible nav and skip-to-content plus immediate Work link | Journey header, Work and keyboard skip focus checked | PASS |
| G21 | §3 | Quiet persistent current chapter marker and chapter discovery | ChapterMenu.tsx uses the same terrainBlendAt midpoint as the camera. dossiers.json checks both directions with foliage deliberately blocked. | PASS |
| G22 | §3 | Stable major chapter anchors and native reading order | Direct links and full anchor sweep completed | PASS |
| G23 | §3 | Return from mode switching at current chapter where feasible | Per-tab chapter key restored terrain after an explicit Work switch. independent.json and interaction.json include the returning fragment and history. | PASS |
| G24 | §3 | Native scrolling with no input interception or mandatory intro | Native scroll and mode tested. No scroll trapping in exercised controls | PASS |
| G25 | §3 | Sound off, user-controlled and unnecessary for understanding | `CaptionExample.tsx` uses opt-in native audio and script/transcript | PASS |
| C01 | Ch 01 | Name, role, résumé and Work visible early | Desktop and mobile entry frames, local loading | PASS |
| C02 | Ch 01 | Photographic-equivalent present workspace with meaningful personal details | WorkspacePlate.tsx now casts a changing page shadow over the illustrated workspace. See beats/intro-0.84.jpg. No approved desk photograph or identifiable owner object. | PARTIAL |
| C03 | Ch 01 | Frame masks the move into truthful memory object | `WorkspacePlate.tsx`, opening match keyframe and reverse/jump | PASS |
| C04 | Ch 02 | Approved photo or clearly illustrative memory | Labeled paper and leaf shadow, consented alternative | PASS |
| C05 | Ch 02 | Authentic autobiographical context and progression | Paper now moves through to the schoolroom in one lighting treatment. See paper.webm. School names and years provide chronology but cannot supply an autobiographical detail. | PARTIAL |
| C06 | Ch 02 | Deliberate transition from memory to school | Bound paper turns toward the classroom in the same aperture. See paper.webm and page poses in pixel-deltas.json. | PASS |
| C07 | Ch 03 | Chronological exact institutions, qualifications and expected dates | Runtime copy compared to private original résumé. University CGPA omitted from timeline | PASS |
| C08 | Ch 03 | Publish only institution-verified or precisely qualified grades | Site school aggregates remain résumé-listed. The newly submitted, unaltered PDF includes an unqualified CGPA. No independent academic result was found. | PARTIAL |
| C09 | Ch 03 | School-to-university architectural match and library exit | `EducationChapter.tsx`, `educationCamera.ts`, jamb and library frames | PASS |
| C10 | Ch 03 | Authentic or labeled scenes and readable mobile chronology | Timeline at 320–768 widths, labeled illustration | PASS |
| C11 | Ch 03 | Story visibly distinguishes the two school stages | Class X opens in a sunlit classroom. Class XII reaches the corridor. See beats/akshara.jpg and beats/happy-valley.jpg. Both illustrative. | PASS |
| C12 | Ch 04 | Physical workspace grounded in technical development | Linked a dated June 2026 publication excerpt and terrain work to the workstation. See beats/skills.jpg and the public PDF. | PASS |
| C13 | Ch 04 | Accessible hotspots plus ordinary skill list | `CreatorChapter.tsx`; mobile details, Escape and focus restoration | PASS |
| C14 | Ch 04 | Link technical skills to actual project examples | Named examples for supported skills in profile.ts and ordinary overview links. Self-listed study areas stay separate. See automated checks and cases in visual.json. | PASS |
| C15 | Ch 04 | Monitor matches project world using identical field media | `CreatorChapter.tsx`, `agroCamera.ts`, inspected bezel match | PASS |
| C16 | Ch 05A | Realistic farm visuals with honest illustration label | Farm frames show natural field lighting and a consistent perspective | PASS |
| C17 | Ch 05A | Actual workflow and limits, no manufactured forecast/results | Source checkout e0535f8, matching case study. District screening, cultivation, harvest and limitations | PASS |
| C18 | Ch 05A | Scope of individual effort and genuine output | Scoped data preparation work and reproduced the district resolution result at the reviewed revision. agro.json shows the actual review flag. No field outcome claimed. | PASS |
| C19 | Ch 05A | Direct functional case and working public repository | Case refresh, source HEAD, no proxy demo | PASS |
| C20 | Ch 05B | Landscape and clear methodological explanation | `TerrainChapter.tsx`, `multiHazard.ts` and source graph/refinement inspection | PASS |
| C21 | Ch 05B | Verified elevations, rainfall, accumulation, model index and legends | Four bounded map renders, chronology/unit scope and simulation labels | PASS |
| C22 | Ch 05B | Farm-to-valley match without distracting overlap | At the shared ridge, a single field of view replaces double exposure. See comparison.jpg, ridge and valley deltas, and both directions in motion.webm. | PASS |
| C23 | Ch 05B/06 | Correct dated Indian application and listed inventor | Recovered the official journal p. 882 and source application cover. Rechecked exact number, dates, institution and named inventor. The three existing excerpts remain byte-identical. | PASS |
| C24 | Ch 05B/06 | Newer examination or grant status independently established | Journal publication is verified. Official search still requested CAPTCHA in access.json. A later examination or grant event needs dated official evidence. | BLOCKED |
| C25 | Ch 05B | Validated risk outcomes separate from simulation in every public file | The app and publication excerpt still distinguish simulations and validated outcomes. The unchanged résumé uses real-time probability-mapping language without calibration evidence. | PARTIAL |
| C26 | Ch 05C | Realistic recording setting and accurate stages | `CaptionChapter.tsx`, `CaptionExample.tsx`, source ASR and retrieval pipeline | PASS |
| C27 | Ch 05C | Evidence and demonstration that remains usable without sound | Synthetic script, recorded sample, ASR and hand-authored fields documented and labeled | PASS |
| C28 | Ch 05C | Redistribution permission for shipped voice | Replaced uncertain voice with offline synthetic formant output using original text. See speech.py, speech.json, smoke.json and ASSET_MANIFEST. | PASS |
| C29 | Ch 05C | Real publicly usable hosted demo if available | Historical Streamlit addresses yielded an unverified shell and a 404 in access.json. No functional public demo established. Keep the source and local synthetic example. | BLOCKED |
| C30 | Ch 05C | Cut back through matching workstation plane | `captionCamera.ts`, return keyframe and forward/reverse comparison | PASS |
| C31 | Ch 05D | Include every original project and confirmed additions | 10 Git baseline slugs all present plus five reviewed additions, 15 canonical/legacy pairs | PASS |
| C32 | Ch 05D | Search/filter/reset, URL state, refresh/history and empty state | `ProjectIndexPage.tsx`, `projectFilters.ts`, browser route suite and unit checks | PASS |
| C33 | Ch 05D, §9 | Dossier architecture, contribution, evidence, stage and limits consistently available | All 15 dossier fields and dates verified in Phase 13. Two existing product screenshots now link to pinned later repository revisions with that label. See release-closure/review.json. Other cases still need product captures and individual scope corroboration. | PARTIAL |
| C34 | Ch 06 | Professional gallery with useful document viewer | Gallery still, search, dialog, extract and labeled program links | PASS |
| C35 | Ch 06 | Authentic public-safe credential scans or independently checkable awarded credentials | The four private certificates are accessible via the submitted résumé. Three titles and all four recipients and dates were readable. No approved public-safe personal scan or public issuer verification was established. | PARTIAL |
| C36 | Ch 06/07 | Seamless actual doorway release with believable exposure | Articulated glass and handle, registered landscape and exposure. See beats/gallery-door.jpg, door and glass poses and both passes in motion.webm. | PASS |
| C37 | Ch 07 | Readable realistic horizon, stable stop and truthful career goal | `ClosingChapter.tsx` and horizon ending | PASS |
| C38 | Ch 07 | Approved email/LinkedIn/GitHub/résumé actions | The current site links to the exact submitted PDF. LinkedIn identity still needs owner confirmation. | PARTIAL |
| C39 | Ch 07 | Real form only if submission backend needed | Mail action is approved path. No contact form required | N/A |
| A01 | §6 | Maintain asset pipeline and documented source reproducibility | Production recipes, generated masters, map script and PDF derivative script | PASS |
| A02 | §6–7 | Optimize textures/models/PBR/GLB and renderer disposal | No shipped mesh, 3D renderer, shaders or context. Still approach allowed | N/A |
| A03 | §7.4 | Measure scroll-scrubbed video seeking | No runtime cinematic clip. Optional WAV is user-controlled | N/A |
| A04 | §7 | Typed shared content and validation | Shared profile and academic data, source dates and skill examples. resume.py reads site data, PDF fingerprint checked by tests. Project prose reviewed separately. | PASS |
| A05 | §7 | Single canonical scroll director | director.ts centralizes native scroll, frame reads, writes and chapter tracking. Reverse and jump poses in visual.json. | PASS |
| A06 | §7 | Deterministic scene progression and seek on reverse/jump | Nine camera poses compared on reverse and jump. See visual.json and pixel-deltas.json. | PASS |
| A07 | §7 | Coarse React state and per-frame DOM writes | Scene refs, layout effects, ResizeObserver and pure camera modules | PASS |
| A08 | §7 | Independent route splitting and lazy scene/media delivery | Separate LaterChapters import, progressive mounting and proximity loading. Direct hashes bypass staging. See build.txt, measure.json and independent.json. | PASS |
| A09 | §7–8 | Readable fallback for device/prefs and asset failure | Stills, slow/save-data policy in source, missing-image and missing-chunk recovery | PASS |
| A10 | §7.5 | Performance-driven downgrade under sustained long frames | Sustained slow scroll samples trigger stills at the current chapter. Explicit retry verified. See director.ts, interaction.json and threshold tests. | PASS |
| A11 | §7 | Cleanup on navigation and hidden-tab policy | Offscreen and hidden guards, visibility reset and cleanup in director.ts. Fixed document count and stable settled navigation counters, measure.json. | PASS |
| A12 | §7 | Direct paths, useful not-found and legacy hash routes | Browser preserved case routes and loaded recovery UI on missing chunks | PASS |
| A13 | §7 | Host direct navigation and matching actual served artifact | Ten fresh public reads match earlier bytes including the development shell and outdated PDFs. Local candidate and both fallback manifests match served loopback files. See release-closure/public-readback.json and review.json. Authorized public replacement and matching release verification remain open. | FAIL |
| A14 | §7, §9 | No cinematic runtime on direct Work | Chrome request list had no Journey JS or plates | PASS |
| P01 | §8 | Initial recruiter transfer ≤500 kB | Both cold Work transfers below 500 kB in measure.json. | PASS |
| P02 | §8 | Journey shell ≤700 kB plus opening image ≤500 kB | Journey shell and first poster separately measured below budget. See PERFORMANCE_AUDIT. | PASS |
| P03 | §8 | LCP ≤2.5 s and CLS ≤.1 as lab reference | Measured cold and warm local pairs in measure.json. No inference of field performance. | PASS |
| P04 | §8 | Field p75 vitals including INP | No representative authorized field sample. Local paint metrics cannot establish p75 INP. | NOT TESTED |
| P05 | §8 | Desktop animation cadence around 50–60 fps | Five warm cuts in both directions, 85 intervals per direction. See measure.json. | PASS |
| P06 | §8 | Physical mobile cadence and power/thermal impact | No physical phone. Emulation cannot measure mobile thermal load, battery or actual cadence. | BLOCKED |
| P07 | §8 | No harmful main-thread blocking during entrance and motion | The director now measures on post-layout ResizeObserver delivery when chapters mount. Paired Chrome traces show the director-forced layouts removed. Native layout still produces long tasks. See release-closure/PERFORMANCE.md. | PARTIAL |
| P08 | §8 | Stable short route/mode cycles and bounded use | cycles.json records 48 consecutive route and mode returns. All have one document, 1057 nodes and 239 listeners. Collected heap stayed between 3457408 and 3489008 B. Process working sets sampled throughout. This addresses the short-cycle criterion only. | PASS |
| P09 | §8 | Responsive images, lazy first and next loading, no all-route preload | Intrinsic dimensions, variants and lazy requests verified. Public plate filenames remain fixed | PASS |
| P10 | §8 | Verify CDN revalidation, asset cache and compression | Prior host has mismatched files. CDN validation, encoding and cache revalidation on the intended build require an authorized target. See host.json and phase-13/RELEASE.md. | BLOCKED |
| Q01 | §9 | First viewport identity, role, education résumé and contact | Captures and scripted recruiter task | PASS |
| Q02 | §9 | Unfamiliar recruiter 30-second comprehension test | No unfamiliar recruiter observed. PHASE_13_USER_CHECKLIST.md defines the test. Scripted timings cannot replace a participant. | NOT TESTED |
| Q03 | §9 | Consistent visible focus, skip, labeled controls and modal keyboard lifecycle | Automated and real keyboard examples including publication and workspace detail | PASS |
| Q04 | §9 | Screen-reader spoken output and manual AT interoperability | Keyboard, accessibility tree and 23 axe states checked in interaction.json and axe.json. No spoken assistive technology trial. | NOT TESTED |
| Q05 | §9 | Contrast and semantic heuristics | 23 axe scenarios with zero reported violations. Deep focus sample reviewed | PASS |
| Q06 | §9 | Touch reflow and text scaling | zoom.cjs verifies 100%, 200% and 400% browser zoom across six routes, with zero page overflow. reflow.json and interaction.json cover doubled root text and touch. Native OS large text remains untested. | PARTIAL |
| Q07 | §9 | Reduced motion plus explicit still controls | Chrome emulation, preference toggle, readable static sections | PASS |
| Q08 | §9 | Honest metadata and discoverable production URLs | origins.cjs tests 21 routes each for default noindex and intercepted example.invalid. See indexing.json. A real approved public origin and served canonical verification remain outstanding. | PARTIAL |
| Q09 | §9 | No unauthorized analytics | Current config and requests reviewed | PASS |
| Q10 | §10 | Build, TypeScript, unit/integration/content checks | Build, strict checks and 14 passing tests. See build.txt, typecheck.txt and test.txt. | PASS |
| Q11 | §10 | Lint and maintainable normalized formatting | Added strict compiler lint and normalized formatting. lint.txt, typecheck.txt and format-check.txt. No new runtime dependency. | PASS |
| Q12 | §10 | Browser E2E scripts rerunnable through documented tooling | Reproducible commands in phase-13/RELEASE.md and current browser evidence in phase-13/after. The suite asserts statuses and individual results. | PASS |
| Q13 | §10 | Actual visual matrix and motion inspection | 80 direct captures, full-size major frames, cut sequence and measured motion | PASS |
| Q14 | §10 | Desktop cross-engine coverage and physical-platform checks | Chrome, Edge, Firefox and Playwright WebKit rechecked. See engines.json and visual.json. Native Safari and physical iOS and Android still require hardware. | PARTIAL |
| Q15 | §10 | Verify external links and disclose restricted access | Phase 13 audited 68 destinations. Two additional pinned screenshot URLs each returned 200 image/png and render as links on their cases. LinkedIn still needs owner verification. Restricted access remains disclosed. | PARTIAL |
| Q16 | §10 | Advisory check and basic public-bundle privacy/security | advisories.json had zero known npm findings. privacy.json checked each distributed artifact. No claim of a comprehensive security assessment. | PASS |
| Q17 | §10 / Phase 11 | Manual scrollbar drag and trusted mobile swipe with interrupted loads | interaction.json records an automated native thumb drag, interrupted loads and trusted emulated swipe. A manual drag and real mobile swipe remain outstanding. | PARTIAL |
| R01 | §11 | Clean release handover, source fingerprint and two rollback options | phase-13/release-manifest.json, RELEASE.md, loopback.json and smoke.json. Two tested fallbacks preserve all safer PDF aliases. | PASS |
| R02 | §11 | Document licensed assets and approved publication evidence | The replacement is explicitly authoritative for local review. Public disclosure of the phone and Drive links requires separate review. The earlier résumé hotfix is historical. | PARTIAL |
| R03 | §11 | Public deployment gated and actual origin validated before approval | Ten current public responses match the earlier development shell and obsolete PDFs. An isolated four-document overlay is staged with verified hashes. See release-closure/HOTFIX.md. Actual publication and artifact parity await explicit authorization. | FAIL |
| R04 | Phase 11 | Locate independent original pre-V2 prompt and companion | V2 and companion retained. No independently identifiable earlier source. Owner provenance or the original document is required. | BLOCKED |
| R05 | §11 / Phase 11 | Confine audit to evidence and retain implementation | Historical audit, previous matrix and before captures retained. Only targeted changes to existing source. No deployment. | PASS |
