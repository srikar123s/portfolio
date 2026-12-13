# Requirements traceability matrix

Each row is a separately verifiable acceptance criterion or a set of tightly coupled checks on the same surface. The original brief and companion execution prompts govern the chapter and phase rows. Phase 11 adds verification criteria such as the full viewport list and public release comparison. PASS requires independent evidence. PARTIAL applies to an implemented criterion with a material gap. BLOCKED denotes a specific missing dependency. NOT TESTED denotes an unrun check. N/A excludes optional or renderer-specific behavior from the denominator. Scores and counts are reported in the [executive audit](FINAL_MASTER_AUDIT.md).

Evidence keys used below are [functional](FINAL_FUNCTIONAL_TEST_REPORT.md), [visual](VISUAL_QUALITY_REPORT.md), [performance](PERFORMANCE_AUDIT.md), [release](RELEASE_READINESS_CHECKLIST.md), [source verification](phase-11/evidence/source-verification.json) and [issues](PRIORITIZED_IMPROVEMENT_PLAN.md). Source paths are relative to the repository root. The [original V2](../SRIKAR_A_Story_in_Progress_Master_Prompt_V2.md) supplies the numbered sections.

| ID | Brief | Criterion | Implementation and independent evidence | Status |
| --- | --- | --- | --- | --- |
| G01 | §1, §2 | Inspect existing source, routes, build, lockfile, assets and Git history | Baseline docs, Git object at bc1c70d and independent checks | PASS |
| G02 | §2.1 | Maintain a content ledger with sources, status, publishability and evidence | `docs/CONTENT_LEDGER.md` and source verification | PASS |
| G03 | §2.1, §6 | Track runtime assets and masters, sizes, variants, provenance and permissions | `docs/ASSET_MANIFEST.md`, `docs/phase-10/PROVENANCE.md`. Voice output rights open | PARTIAL |
| G04 | §1, §10 | Preserve worktree and recover the original baseline | Git baseline, private original ZIP, unchanged current build inputs | PASS |
| G05 | §1, §7 | Keep original portfolio available through additive release | `PortfolioEntry.tsx`, `navigation.ts`, root and compatibility routes exercised | PASS |
| G06 | §1, §11 | Creative approval and vertical slice gates before expansion | Approved decisions documented and owner statement of slice approval in supplied phase instructions | PASS |
| G07 | §1, §14 | Persist state, QA, migration and handoff | `docs/PROJECT_STATE.md` and all ten phase reports present | PASS |
| G08 | §0, §4 | Original autobiographical documentary with identifiable art direction | Editorial treatment has consistent voice. Personal narrative and spatial depth are limited | PARTIAL |
| G09 | §0, §9 | Independent Journey and recruiter entry with access to professional content | `JourneyPage.tsx`, `WorkPage.tsx`; cold requests and interactions | PASS |
| G10 | §2.2 | Exact supported education and credential claims | Dates checked against the supplied résumé and ledger. Individual certificate verification unavailable | PARTIAL |
| G11 | §2.2 | Leave unsupported facts out or qualify them across every released artifact | Site qualifies projects. Distributed résumé still asserts real-time probability mapping and optimization | PARTIAL |
| G12 | §2.2 | Avoid exposure of private IDs, addresses, phone, GPS and retained original evidence in candidate | Candidate output only. Four PDF bodies, archive inventory, portrait metadata, selected bundle scan | PASS |
| G13 | §2.2 | Verify creator contribution distinctly from team or dependencies | Key flagship commits support described areas. Full individual ownership and team context are incomplete | PARTIAL |
| G14 | §2.2 | Avoid fabricated personal likeness or campus identity | Generated scenes visibly labeled. Real portrait limited to original view | PASS |
| G15 | §2.3 | Consolidate missing facts/assets and make optional content optional | `docs/OPEN_INPUTS.md` and documented alternates | PASS |
| G16 | §4 | Moodboard, desktop/mobile keyframes, shot planning, lighting and text safe areas | `docs/STORYBOARD.md`, `docs/phase-2/review.html`, full-size samples | PASS |
| G17 | §4, §8 | Intentional accessible typography, palette, spacing and licensed font fallbacks | `professional.css`, `journey.css`, local WOFF2 and notices | PASS |
| G18 | §4 | Physical appearance, plausible scale and natural material/light in shipped frames | Strong establishing stills. Ridge overlap and visible plate limits weaken spatial continuity | PARTIAL |
| G19 | §3 | Quiet holds and purposeful pacing without long empty scroll | Empty-looking interstitial space in education and match planes | PARTIAL |
| G20 | §3 | Persistent accessible nav and skip-to-content plus immediate Work link | Journey header, Work and keyboard skip focus checked | PASS |
| G21 | §3 | Quiet persistent current chapter marker and chapter discovery | Section numbers and some footer links. Current chapter marker absent from persistent header | PARTIAL |
| G22 | §3 | Stable major chapter anchors and native reading order | Direct links and full anchor sweep completed | PASS |
| G23 | §3 | Return from mode switching at current chapter where feasible | Direct Journey→Work→Journey resets to top in fresh browser | FAIL |
| G24 | §3 | Native scrolling with no input interception or mandatory intro | Native scroll and mode tested. No scroll trapping in exercised controls | PASS |
| G25 | §3 | Sound off, user-controlled and unnecessary for understanding | `CaptionExample.tsx` uses opt-in native audio and script/transcript | PASS |
| C01 | Ch 01 | Name, role, résumé and Work visible early | Desktop and mobile entry frames, local loading | PASS |
| C02 | Ch 01 | Photographic-equivalent present workspace with meaningful personal details | Coherent generated interior, no owned artifacts or personal account | PARTIAL |
| C03 | Ch 01 | Frame masks the move into truthful memory object | `WorkspacePlate.tsx`, opening match keyframe and reverse/jump | PASS |
| C04 | Ch 02 | Approved photo or clearly illustrative memory | Labeled paper and leaf shadow, consented alternative | PASS |
| C05 | Ch 02 | Authentic autobiographical context and progression | One sentence repeating first education record. No distinct memory account available | PARTIAL |
| C06 | Ch 02 | Deliberate transition from memory to school | Text link and native handoff. No shared threshold or matched framing | PARTIAL |
| C07 | Ch 03 | Chronological exact institutions, qualifications and expected dates | Runtime copy compared to private original résumé. University CGPA omitted from timeline | PASS |
| C08 | Ch 03 | Publish only institution-verified or precisely qualified grades | Journey labels school aggregate as résumé-listed. Work gives less context and PDF CGPA lacks as-of date | PARTIAL |
| C09 | Ch 03 | School-to-university architectural match and library exit | `EducationChapter.tsx`, `educationCamera.ts`, jamb and library frames | PASS |
| C10 | Ch 03 | Authentic or labeled scenes and readable mobile chronology | Timeline at 320–768 widths, labeled illustration | PASS |
| C11 | Ch 03 | Story visibly distinguishes the two school stages | One generic school plate represents both schools | PARTIAL |
| C12 | Ch 04 | Physical workspace grounded in technical development | Convincing workstation and generic props. No dated artifact shows progression from education | PARTIAL |
| C13 | Ch 04 | Accessible hotspots plus ordinary skill list | `CreatorChapter.tsx`; mobile details, Escape and focus restoration | PASS |
| C14 | Ch 04 | Link technical skills to actual project examples | Spoken/plain roster identifies evidence for three featured areas. Broad catalogue skills use group-level links | PARTIAL |
| C15 | Ch 04 | Monitor matches project world using identical field media | `CreatorChapter.tsx`, `agroCamera.ts`, inspected bezel match | PASS |
| C16 | Ch 05A | Realistic farm visuals with honest illustration label | Farm frames show natural field lighting and a consistent perspective | PASS |
| C17 | Ch 05A | Actual workflow and limits, no manufactured forecast/results | Source checkout e0535f8, matching case study. District screening, cultivation, harvest and limitations | PASS |
| C18 | Ch 05A | Scope of individual effort and genuine output | Credited areas have source history. No approved working product capture or independently validated outcome | PARTIAL |
| C19 | Ch 05A | Direct functional case and working public repository | Case refresh, source HEAD, no proxy demo | PASS |
| C20 | Ch 05B | Landscape and clear methodological explanation | `TerrainChapter.tsx`, `multiHazard.ts` and source graph/refinement inspection | PASS |
| C21 | Ch 05B | Verified elevations, rainfall, accumulation, model index and legends | Four bounded map renders, chronology/unit scope and simulation labels | PASS |
| C22 | Ch 05B | Farm-to-valley match without distracting overlap | `terrainCamera.ts`; ridge direction holds while foreground foliage double-exposes | PARTIAL |
| C23 | Ch 05B/06 | Correct dated Indian application and listed inventor | Official cached issue p. 882 and rendered excerpt compared | PASS |
| C24 | Ch 05B/06 | Newer examination or grant status independently established | InPASS access requires CAPTCHA. Current UI explicitly qualifies status | BLOCKED |
| C25 | Ch 05B | Validated risk outcomes separate from simulation in every public file | Site is qualified. Downloaded résumé claims real-time probability mapping without validation context | PARTIAL |
| C26 | Ch 05C | Realistic recording setting and accurate stages | `CaptionChapter.tsx`, `CaptionExample.tsx`, source ASR and retrieval pipeline | PASS |
| C27 | Ch 05C | Evidence and demonstration that remains usable without sound | Synthetic script, recorded sample, ASR and hand-authored fields documented and labeled | PASS |
| C28 | Ch 05C | Redistribution permission for shipped voice | Specific Zira Desktop output permission unconfirmed | BLOCKED |
| C29 | Ch 05C | Real publicly usable hosted demo if available | Historical endpoints required authentication. Public code and sample remain accessible | BLOCKED |
| C30 | Ch 05C | Cut back through matching workstation plane | `captionCamera.ts`, return keyframe and forward/reverse comparison | PASS |
| C31 | Ch 05D | Include every original project and confirmed additions | 10 Git baseline slugs all present plus five reviewed additions, 15 canonical/legacy pairs | PASS |
| C32 | Ch 05D | Search/filter/reset, URL state, refresh/history and empty state | `ProjectIndexPage.tsx`, `projectFilters.ts`, browser route suite and unit checks | PASS |
| C33 | Ch 05D, §9 | Dossier architecture, contribution, evidence, stage and limits consistently available | Substantial dossiers exist. Dated project stages and genuine product screenshots are uneven | PARTIAL |
| C34 | Ch 06 | Professional gallery with useful document viewer | Gallery still, search, dialog, extract and labeled program links | PASS |
| C35 | Ch 06 | Authentic public-safe credential scans or independently checkable awarded credentials | Four HTML records and program sites. Public scans and award verification unavailable | PARTIAL |
| C36 | Ch 06/07 | Seamless actual doorway release with believable exposure | Exterior shared through doorway, same pose to within raster noise. Door already open and no articulating geometry | PARTIAL |
| C37 | Ch 07 | Readable realistic horizon, stable stop and truthful career goal | `ClosingChapter.tsx` and horizon ending | PASS |
| C38 | Ch 07 | Approved email/LinkedIn/GitHub/résumé actions | Email/download/GitHub verified. LinkedIn probe returned 999 | PARTIAL |
| C39 | Ch 07 | Real form only if submission backend needed | Mail action is approved path. No contact form required | N/A |
| A01 | §6 | Maintain asset pipeline and documented source reproducibility | Production recipes, generated masters, map script and PDF derivative script | PASS |
| A02 | §6–7 | Optimize textures/models/PBR/GLB and renderer disposal | No shipped mesh, 3D renderer, shaders or context. Still approach allowed | N/A |
| A03 | §7.4 | Measure scroll-scrubbed video seeking | No runtime cinematic clip. Optional WAV is user-controlled | N/A |
| A04 | §7 | Typed shared content and validation | Catalog and profile reuse. Legacy bio also exists as JSX and PDF has separately maintained wording | PARTIAL |
| A05 | §7 | Single canonical scroll director | Five scene components attach independent window scroll and RAF subscriptions | FAIL |
| A06 | §7 | Deterministic scene progression and seek on reverse/jump | Five aperture hashes match. Door pose identical with one-level raster variation | PASS |
| A07 | §7 | Coarse React state and per-frame DOM writes | Scene refs, layout effects, ResizeObserver and pure camera modules | PASS |
| A08 | §7 | Independent route splitting and lazy scene/media delivery | Lazy routes and nearby media. Chapter modules statically imported into Journey chunk | PARTIAL |
| A09 | §7–8 | Readable fallback for device/prefs and asset failure | Stills, slow/save-data policy in source, missing-image and missing-chunk recovery | PASS |
| A10 | §7.5 | Performance-driven downgrade under sustained long frames | Policy checks connection, viewport and reduced-motion only; no frame-health feedback | FAIL |
| A11 | §7 | Cleanup on navigation and hidden-tab policy | No repeated listener/DOM growth in short loops. No explicit per-scene hidden/offscreen scheduling | PARTIAL |
| A12 | §7 | Direct paths, useful not-found and legacy hash routes | Browser preserved case routes and loaded recovery UI on missing chunks | PASS |
| A13 | §7 | Host direct navigation and matching actual served artifact | Existing public origin serves prior shell and older PDFs | FAIL |
| A14 | §7, §9 | No cinematic runtime on direct Work | Chrome request list had no Journey JS or plates | PASS |
| P01 | §8 | Initial recruiter transfer ≤500 kB | 271,727 B cold lab | PASS |
| P02 | §8 | Journey shell ≤700 kB plus opening image ≤500 kB | 443,065 B shell and 152,572 B first desktop poster | PASS |
| P03 | §8 | LCP ≤2.5 s and CLS ≤.1 as lab reference | ≤1,632 ms LCP and ≤.01033 CLS in four sampled conditions | PASS |
| P04 | §8 | Field p75 vitals including INP | Production telemetry and field collection outside authorization | NOT TESTED |
| P05 | §8 | Desktop animation cadence around 50–60 fps | Five warm cuts at 16.8 ms p95. Lab RAF scheduling proxy | PASS |
| P06 | §8 | Physical mobile cadence and power/thermal impact | Mobile stills measured on desktop emulation only | BLOCKED |
| P07 | §8 | No harmful main-thread blocking during entrance and motion | Warm cuts clear. Cold Journey 297 ms plus 105 ms on desktop and 261 ms throttled mobile | PARTIAL |
| P08 | §8 | Stable short route/mode cycles and bounded use | Node/listener counts flat. JS heap grows modestly and GPU/RSS and long-duration not measured | PARTIAL |
| P09 | §8 | Responsive images, lazy first and next loading, no all-route preload | Intrinsic dimensions, variants and lazy requests verified. Public plate filenames remain fixed | PASS |
| P10 | §8 | Verify CDN revalidation, asset cache and compression | Local transfer available; target settings/staged CDN unavailable | BLOCKED |
| Q01 | §9 | First viewport identity, role, education résumé and contact | Captures and scripted recruiter task | PASS |
| Q02 | §9 | Unfamiliar recruiter 30-second comprehension test | Script reached required features in measured time. Human comprehension not observed | NOT TESTED |
| Q03 | §9 | Consistent visible focus, skip, labeled controls and modal keyboard lifecycle | Automated and real keyboard examples including publication and workspace detail | PASS |
| Q04 | §9 | Screen-reader spoken output and manual AT interoperability | Browser semantics and axe only | NOT TESTED |
| Q05 | §9 | Contrast and semantic heuristics | 23 axe scenarios with zero reported violations. Deep focus sample reviewed | PASS |
| Q06 | §9 | Touch reflow and text scaling | Eight sizes and root-text 200% proxy. 320 monogram split. Full browser zoom and OS scaling unverified | PARTIAL |
| Q07 | §9 | Reduced motion plus explicit still controls | Chrome emulation, preference toggle, readable static sections | PASS |
| Q08 | §9 | Honest metadata and discoverable production URLs | One verified description and title. noindex review policy, canonical metadata and sitemap unresolved | PARTIAL |
| Q09 | §9 | No unauthorized analytics | Current config and requests reviewed | PASS |
| Q10 | §10 | Build, TypeScript, unit/integration/content checks | Fresh build, typecheck, 11 passing tests | PASS |
| Q11 | §10 | Lint and maintainable normalized formatting | No lint command. Formatter check reports 42 pre-existing files | FAIL |
| Q12 | §10 | Browser E2E scripts rerunnable through documented tooling | Existing local scripts rerun successfully; optional local tools, no turnkey package E2E command | PARTIAL |
| Q13 | §10 | Actual visual matrix and motion inspection | 80 direct captures, full-size major frames, cut sequence and measured motion | PASS |
| Q14 | §10 | Desktop cross-engine coverage and physical-platform checks | Chrome, Edge, Firefox and Playwright WebKit passed locally. Android/iOS hardware unavailable | PARTIAL |
| Q15 | §10 | Verify external links and disclose restricted access | 48 probes, 46 HTTP 200, two automation-restricted | PARTIAL |
| Q16 | §10 | Advisory check and basic public-bundle privacy/security | npm advisory check and selected signature scan, no analytics scripts | PASS |
| Q17 | §10 / Phase 11 | Manual scrollbar drag and trusted mobile swipe with interrupted loads | Instant seeks, automated clicks/taps and blocked-load checks available. Native scrollbar drag not recorded | NOT TESTED |
| R01 | §11 | Clean release handover, source fingerprint and two rollback options | All Phase 10 input hashes match current. ZIPs and flag logic reviewed. Audit build fingerprint differs from clean package | PASS |
| R02 | §11 | Document licensed assets and approved publication evidence | Provenance exists. Speech rights unresolved and live prior files fail privacy expectations | PARTIAL |
| R03 | §11 | Public deployment gated and actual origin validated before approval | Read-only origin check reproduced version mismatch. Candidate serving pending | FAIL |
| R04 | Phase 11 | Locate independent original pre-V2 prompt and companion | V2 plus companion present; no separately identifiable pre-V2 document in consulted paths | BLOCKED |
| R05 | §11 / Phase 11 | Confine audit to evidence and retain implementation | SHA comparison against Phase 10 inputs empty. No deploy | PASS |
