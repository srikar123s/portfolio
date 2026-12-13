# Requirements traceability matrix · Phase 12

The [frozen Phase 11 list](phase-12/baseline/REQUIREMENTS_TRACEABILITY_MATRIX.md) supplies every identifier, section and criterion. [V2 master](../SRIKAR_A_Story_in_Progress_Master_Prompt_V2.md) · [49 original deficiencies and dispositions](phase-12/REGISTER.md) · [decision](FINAL_MASTER_AUDIT.md)

80 PASS · 17 PARTIAL · 2 FAIL · 5 BLOCKED · 3 NOT TESTED · 3 N/A. Verified completion **80/107 = 74.8%**. Each row has equal weight. Only a complete pass counts. Partial means implemented with an evidence or product gap. A failure has contrary evidence, a block needs an external input and an untested item has no qualifying observation. Optional or renderer-specific exclusions remain unchanged.

Short evidence paths refer to [current browser and source checks](phase-12/after/). [Technical review](PERFORMANCE_AUDIT.md) · [visual review](VISUAL_QUALITY_REPORT.md) · [source verification](phase-11/evidence/source-verification.json) · [release gates](RELEASE_READINESS_CHECKLIST.md). Unchanged historical decisions and approvals retain their original source references.

| ID | Brief | Criterion | Implementation and independent evidence | Status |
| --- | --- | --- | --- | --- |
| G01 | §1, §2 | Inspect existing source, routes, build, lockfile, assets and Git history | Baseline docs, Git object at bc1c70d and independent checks | PASS |
| G02 | §2.1 | Maintain a content ledger with sources, status, publishability and evidence | `docs/CONTENT_LEDGER.md` and source verification | PASS |
| G03 | §2.1, §6 | Track runtime assets and masters, sizes, variants, provenance and permissions | Updated ASSET_MANIFEST, classroom master and responsive WebPs, OFL recipe, synthetic voice recipe, documents.json and release-manifest.json. Private masters excluded. | PASS |
| G04 | §1, §10 | Preserve worktree and recover the original baseline | Original Git object and private checkpoint retained. See phase-12/release-manifest.json and changed-files.json for the additive revision. | PASS |
| G05 | §1, §7 | Keep original portfolio available through additive release | `PortfolioEntry.tsx`, `navigation.ts`, root and compatibility routes exercised | PASS |
| G06 | §1, §11 | Creative approval and vertical slice gates before expansion | Approved decisions documented and owner statement of slice approval in supplied phase instructions | PASS |
| G07 | §1, §14 | Persist state, QA, migration and handoff | `docs/PROJECT_STATE.md` and all ten phase reports present | PASS |
| G08 | §0, §4 | Original autobiographical documentary with identifiable art direction | Composed the school index, shared page, project match and gallery. See poses.jpg. Autobiographical specificity still ends at supplied records. | PARTIAL |
| G09 | §0, §9 | Independent Journey and recruiter entry with access to professional content | `JourneyPage.tsx`, `WorkPage.tsx`; cold requests and interactions | PASS |
| G10 | §2.2 | Exact supported education and credential claims | profile.ts and documents.json agree with the supplied school record. Program pages establish course identity only. Individual awards need verification. | PARTIAL |
| G11 | §2.2 | Leave unsupported facts out or qualify them across every released artifact | Rebuilt résumé and checked public copy, publications and project qualifications. See resume.png, documents.json and CONTENT_LEDGER. Older host tracked under A13. | PASS |
| G12 | §2.2 | Avoid exposure of private IDs, addresses, phone, GPS and retained original evidence in candidate | Checked PDFs, links, retained portrait metadata and production output. Local candidate only. See documents.json and privacy.json. | PASS |
| G13 | §2.2 | Verify creator contribution distinctly from team or dependencies | Scoped contributions and dates to source revisions. revisions.json confirms repository snapshots. Complete division of team work needs owner confirmation. | PARTIAL |
| G14 | §2.2 | Avoid fabricated personal likeness or campus identity | Generated scenes visibly labeled. Real portrait limited to original view | PASS |
| G15 | §2.3 | Consolidate missing facts/assets and make optional content optional | `docs/OPEN_INPUTS.md` and documented alternates | PASS |
| G16 | §4 | Moodboard, desktop/mobile keyframes, shot planning, lighting and text safe areas | `docs/STORYBOARD.md`, `docs/phase-2/review.html`, full-size samples | PASS |
| G17 | §4, §8 | Intentional accessible typography, palette, spacing and licensed font fallbacks | `professional.css`, `journey.css`, local WOFF2 and notices | PASS |
| G18 | §4 | Physical appearance, plausible scale and natural material/light in shipped frames | Clean matched foreground and material shadows in comparison.jpg. Most surfaces still have fixed lighting and limited depth cues under translation. | PARTIAL |
| G19 | §3 | Quiet holds and purposeful pacing without long empty scroll | Shortened travel, integrated paper with the first desk, reduced intermediate holds and added field-edge text. See poses.jpg, motion.webm and paper.webm. | PASS |
| G20 | §3 | Persistent accessible nav and skip-to-content plus immediate Work link | Journey header, Work and keyboard skip focus checked | PASS |
| G21 | §3 | Quiet persistent current chapter marker and chapter discovery | ChapterMenu.tsx shows position and ten selectable stops. interaction.json covers keyboard, history, thumb movement and mobile. | PASS |
| G22 | §3 | Stable major chapter anchors and native reading order | Direct links and full anchor sweep completed | PASS |
| G23 | §3 | Return from mode switching at current chapter where feasible | Per-tab chapter key restored terrain after an explicit Work switch. independent.json and interaction.json include the returning fragment and history. | PASS |
| G24 | §3 | Native scrolling with no input interception or mandatory intro | Native scroll and mode tested. No scroll trapping in exercised controls | PASS |
| G25 | §3 | Sound off, user-controlled and unnecessary for understanding | `CaptionExample.tsx` uses opt-in native audio and script/transcript | PASS |
| C01 | Ch 01 | Name, role, résumé and Work visible early | Desktop and mobile entry frames, local loading | PASS |
| C02 | Ch 01 | Photographic-equivalent present workspace with meaningful personal details | The mount now carries verified school dates inside the opening. See beats/intro-0.84.jpg. No owner workspace photographs or personal objects supplied. | PARTIAL |
| C03 | Ch 01 | Frame masks the move into truthful memory object | `WorkspacePlate.tsx`, opening match keyframe and reverse/jump | PASS |
| C04 | Ch 02 | Approved photo or clearly illustrative memory | Labeled paper and leaf shadow, consented alternative | PASS |
| C05 | Ch 02 | Authentic autobiographical context and progression | Added a dated school index and linked school to research in the supplied record. beats/origins.jpg. A first-person childhood recollection remains unavailable. | PARTIAL |
| C06 | Ch 02 | Deliberate transition from memory to school | Bound paper turns toward the classroom in the same aperture. See paper.webm and page poses in pixel-deltas.json. | PASS |
| C07 | Ch 03 | Chronological exact institutions, qualifications and expected dates | Runtime copy compared to private original résumé. University CGPA omitted from timeline | PASS |
| C08 | Ch 03 | Publish only institution-verified or precisely qualified grades | Qualified school grades in both modes and the PDF. Excluded undated CGPA. See resume.png and the shared academicTimeline. | PASS |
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
| C23 | Ch 05B/06 | Correct dated Indian application and listed inventor | Official cached issue p. 882 and rendered excerpt compared | PASS |
| C24 | Ch 05B/06 | Newer examination or grant status independently established | Official publication verified. Further register access requires human CAPTCHA. See access.json and source verification. Supply a dated official status extract for any update. | BLOCKED |
| C25 | Ch 05B | Validated risk outcomes separate from simulation in every public file | PDF and case distinguish a simulation index from validated probability. See resume.png, public excerpt, source verification and research entry in CONTENT_LEDGER. | PASS |
| C26 | Ch 05C | Realistic recording setting and accurate stages | `CaptionChapter.tsx`, `CaptionExample.tsx`, source ASR and retrieval pipeline | PASS |
| C27 | Ch 05C | Evidence and demonstration that remains usable without sound | Synthetic script, recorded sample, ASR and hand-authored fields documented and labeled | PASS |
| C28 | Ch 05C | Redistribution permission for shipped voice | Replaced uncertain voice with offline synthetic formant output using original text. See speech.py, speech.json, smoke.json and ASSET_MANIFEST. | PASS |
| C29 | Ch 05C | Real publicly usable hosted demo if available | Historical deployment is sleeping or unavailable. No verified open service. access.json, actual local sample and repository remain available. Owner can supply an active address. | BLOCKED |
| C30 | Ch 05C | Cut back through matching workstation plane | `captionCamera.ts`, return keyframe and forward/reverse comparison | PASS |
| C31 | Ch 05D | Include every original project and confirmed additions | 10 Git baseline slugs all present plus five reviewed additions, 15 canonical/legacy pairs | PASS |
| C32 | Ch 05D | Search/filter/reset, URL state, refresh/history and empty state | `ProjectIndexPage.tsx`, `projectFilters.ts`, browser route suite and unit checks | PASS |
| C33 | Ch 05D, §9 | Dossier architecture, contribution, evidence, stage and limits consistently available | All fifteen cases have reviewed commits, date and scoped stage. See revisions.json and visual.json. Genuine product captures and personal scope remain uneven. | PARTIAL |
| C34 | Ch 06 | Professional gallery with useful document viewer | Gallery still, search, dialog, extract and labeled program links | PASS |
| C35 | Ch 06 | Authentic public-safe credential scans or independently checkable awarded credentials | Four credential records retain issuer context. Program URLs verified in links.json. Missing issuer verification or approved public-safe scans of individual awards. | PARTIAL |
| C36 | Ch 06/07 | Seamless actual doorway release with believable exposure | Articulated glass and handle, registered landscape and exposure. See beats/gallery-door.jpg, door and glass poses and both passes in motion.webm. | PASS |
| C37 | Ch 07 | Readable realistic horizon, stable stop and truthful career goal | `ClosingChapter.tsx` and horizon ending | PASS |
| C38 | Ch 07 | Approved email/LinkedIn/GitHub/résumé actions | Mail action, résumé digest and GitHub checked. LinkedIn discloses possible sign-in. Automated probes returned 999 and could not confirm the destination profile. | PARTIAL |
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
| A13 | §7 | Host direct navigation and matching actual served artifact | host.json shows the older development shell and mismatched documents. loopback.json validates all three build variants locally. Public change requires authorization. | FAIL |
| A14 | §7, §9 | No cinematic runtime on direct Work | Chrome request list had no Journey JS or plates | PASS |
| P01 | §8 | Initial recruiter transfer ≤500 kB | Both cold Work transfers below 500 kB in measure.json. | PASS |
| P02 | §8 | Journey shell ≤700 kB plus opening image ≤500 kB | Journey shell and first poster separately measured below budget. See PERFORMANCE_AUDIT. | PASS |
| P03 | §8 | LCP ≤2.5 s and CLS ≤.1 as lab reference | Measured cold and warm local pairs in measure.json. No inference of field performance. | PASS |
| P04 | §8 | Field p75 vitals including INP | No authorized field telemetry or representative production sample. Local LCP and CLS are recorded separately. | NOT TESTED |
| P05 | §8 | Desktop animation cadence around 50–60 fps | Five warm cuts in both directions, 85 intervals per direction. See measure.json. | PASS |
| P06 | §8 | Physical mobile cadence and power/thermal impact | Browser emulation available. Physical mobile cadence, heating and power require device access. | BLOCKED |
| P07 | §8 | No harmful main-thread blocking during entrance and motion | Startup layout cost reduced through staging and type work. One diagnostic cold trace still exceeded 50 ms. See PERFORMANCE_AUDIT and trace.json. | PARTIAL |
| P08 | §8 | Stable short route/mode cycles and bounded use | Measured mode and navigation cycles, heap and browser working sets. No extended soak or dedicated GPU residency data. See cycles.json and measure.json. | PARTIAL |
| P09 | §8 | Responsive images, lazy first and next loading, no all-route preload | Intrinsic dimensions, variants and lazy requests verified. Public plate filenames remain fixed | PASS |
| P10 | §8 | Verify CDN revalidation, asset cache and compression | Public host has different artifacts. Deployment and cache policy changes require authorization. host.json describes the existing service only. | BLOCKED |
| Q01 | §9 | First viewport identity, role, education résumé and contact | Captures and scripted recruiter task | PASS |
| Q02 | §9 | Unfamiliar recruiter 30-second comprehension test | independent.json records scripted navigation. No unfamiliar recruiter observed. Run the short unprompted test in the release checklist. | NOT TESTED |
| Q03 | §9 | Consistent visible focus, skip, labeled controls and modal keyboard lifecycle | Automated and real keyboard examples including publication and workspace detail | PASS |
| Q04 | §9 | Screen-reader spoken output and manual AT interoperability | axe.json and accessibility tree inspected. No spoken screen-reader session with manual interaction. | NOT TESTED |
| Q05 | §9 | Contrast and semantic heuristics | 23 axe scenarios with zero reported violations. Deep focus sample reviewed | PASS |
| Q06 | §9 | Touch reflow and text scaling | Narrow mark, enlarged header and input reflow fixed. Eight widths plus 200% root text at 320. See reflow.json. Browser zoom and OS scaling still need native checks. | PARTIAL |
| Q07 | §9 | Reduced motion plus explicit still controls | Chrome emulation, preference toggle, readable static sections | PASS |
| Q08 | §9 | Honest metadata and discoverable production URLs | Added explicit approved-origin metadata and sitemap generation. Verified locally with reserved test domain. Review build remains noindex. Public canonical origin not authorized. | PARTIAL |
| Q09 | §9 | No unauthorized analytics | Current config and requests reviewed | PASS |
| Q10 | §10 | Build, TypeScript, unit/integration/content checks | Build, strict checks and 14 passing tests. See build.txt, typecheck.txt and test.txt. | PASS |
| Q11 | §10 | Lint and maintainable normalized formatting | Added strict compiler lint and normalized formatting. lint.txt, typecheck.txt and format-check.txt. No new runtime dependency. | PASS |
| Q12 | §10 | Browser E2E scripts rerunnable through documented tooling | Package scripts and documented optional browser tooling. suite.cjs checks process and result assertions. Raw results under phase-12/after. | PASS |
| Q13 | §10 | Actual visual matrix and motion inspection | 80 direct captures, full-size major frames, cut sequence and measured motion | PASS |
| Q14 | §10 | Desktop cross-engine coverage and physical-platform checks | Chrome, Edge, Firefox and Playwright WebKit exercised. See engines.json. No native Safari, Android or iOS device test. | PARTIAL |
| Q15 | §10 | Verify external links and disclose restricted access | Public links and dated source URLs checked. USGS GET verified despite HEAD restriction. LinkedIn access unresolved. links.json and access.json. | PARTIAL |
| Q16 | §10 | Advisory check and basic public-bundle privacy/security | See advisories.json and privacy.json. Bundle checks are limited to the documented signatures. | PASS |
| Q17 | §10 / Phase 11 | Manual scrollbar drag and trusted mobile swipe with interrupted loads | Browser-native scrollbar drag and trusted emulated swipe with interrupted images recorded in interaction.json. No manual human scrollbar or phone session. | PARTIAL |
| R01 | §11 | Clean release handover, source fingerprint and two rollback options | Rebuilt candidate and two rollback variants. Input and archive SHA-256 in release-manifest.json. All three HTTP comparisons in loopback.json. | PASS |
| R02 | §11 | Document licensed assets and approved publication evidence | Local asset license inventory, synthetic replacement and candidate hashes complete. Older live files still exposed and final publication approval outstanding. | PARTIAL |
| R03 | §11 | Public deployment gated and actual origin validated before approval | Read-only host.json confirms the release mismatch with both ordinary and cache-query requests. No upload or production change authorized. | FAIL |
| R04 | Phase 11 | Locate independent original pre-V2 prompt and companion | V2 and companion available. No distinct original pre-V2 source identified in the reviewed material. Owner can supply it or confirm V2 as sole surviving master. | BLOCKED |
| R05 | §11 / Phase 11 | Confine audit to evidence and retain implementation | Historical read-only audit preserved in phase-12/baseline. Phase 12 changes compared to pre-edit working files. No deployment. | PASS |
