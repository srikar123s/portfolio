# Chapters 1–4 continuity correction · 18 December 2026

[Review and measured evidence](continuity-review/REVIEW.md) covers comparable desktop and emulated-phone recordings, normal and rapid passage, reverse navigation, source clip wrapping, pause/resume, alias routes and photo failure behavior. Rapid desktop frame pacing and physical-device verification remain open.

# Chapter 4 engineering studio · 18 December 2026

[Studio review](phase-16/REVIEW.md) covers the study-desk and AgroNexus handoffs in both directions, desktop and emulated mobile footage, narrow viewport layout, keyboard focus, touch dialogs, verified project links, missing images and reduced motion. Physical phone and human screen-reader review remain open.

# Chapters 1–3 continuity · 17 December 2026

[Continuity review](phase-15d/REVIEW.md) links to the final desktop and mobile recordings, forward and reverse state checks, direct chapter entry, touch, keyboard, photo fallback, four-clip playback, and the route, PDF and axe regressions. Phone and tablet work was emulated. Physical phone and spoken screen-reader review remain open.

# Phase 15B · 17 December 2026

[Phase 15B review](phase-15b/REVIEW.md) adds desktop, tablet and emulated-phone evidence, the media-fallback suite and a baseline comparison. This is a local visual-approval candidate.

# Phase 15A · 16 December 2026

Phase 15A covers the opening and the existing recall transition. The previous scene, navigation and route suites passed against the Chapter 1 candidate. [Review and browser evidence](phase-15a/REVIEW.md).

# Phase 14 · 14 December 2026

[47 additional assertions](phase-14/closure/checks.json) cover projected ground, low-detail requests, camera resizing, keyboard and touch district exploration, mobile anchors, missing observers and reduced motion. See the [review](PHASE_14_COMPLETION_REPORT.md) and [latest performance results](phase-14/PERFORMANCE.md).

[Scene checks](phase-14/qa/scenes.json) · [routes](phase-14/qa/routes.json) · [interaction](phase-14/qa/interaction.json) · [axe](phase-14/qa/axe.json) · [engines](phase-14/qa/engines.json) · [résumé and fallback builds](phase-14/browser.json). Automated and emulated only. Physical device and human checks remain open.

[Review report](PHASE_14_COMPLETION_REPORT.md) · Earlier entries below are historical.

# Phase 13 · 13 December 2026

[Latest QA results and verdict](PHASE_13_COMPLETION_REPORT.md) · [reconciliation](phase-13/after/reconciliation.json) · [browser regression](phase-13/after/regression.log) · [rendered dossiers and missing foregrounds](phase-13/after/dossiers.json) · [zoom](phase-13/after/zoom.json) · [timings](PERFORMANCE_AUDIT.md) · [frame index with hashes and UTC modification times](phase-13/after/visual-index.json).

14 automated source tests, 23 interaction checks, 23 axe scenarios, 80 responsive frames, 15 direct and legacy cases, 42 intercepted metadata routes and three loopback builds. Native OS text, physical phone, human spoken AT, manual drag, field data and production verification remain outstanding. Current report supersedes the earlier release status.

---

# Phase 12 regression record · 13 December 2026

[Final results](PHASE_12_REMEDIATION_REPORT.md) · [unchanged criteria and current dispositions](REQUIREMENTS_TRACEABILITY_MATRIX.md) · [raw browser artifacts](phase-12/after/) · [remaining human and public checks](RELEASE_READINESS_CHECKLIST.md). This review supersedes earlier build, privacy and timing results. Historical rows remain for comparison.

# Journey QA matrix

## Phase 10 · Release candidate verification

The clean lockfile build passed TypeScript, 11 tests, archive integrity, browser retest, 23 axe checks, three cross-engine smoke checks and both rollback profiles. All 70 candidate files and 19 route shells served matching bytes on loopback. The public host remains on the earlier shell and document set. [Final QA and measurements](phase-10/QA.md) · [Release manifest](phase-10/release-manifest.json)

## Phase 9 · Full-site review

| Area | Final local result |
| --- | --- |
| Visual review | All seven chapters, three project worlds and Work inspected at desktop, tablet and mobile sizes. Six cut positions compared forward, reverse and after a jump. The gallery sample differed by one color level at 57 pixels with identical geometry. [Rendered review](phase-9/REVIEW.md) |
| Access and resilience | 23 axe scans had zero reported violations. Skip link, modal focus, touch, anchors, 320px reflow, 200% root text enlargement, orientation, system motion changes, failed media, failed case import and offline resident content exercised. JavaScript-disabled shell retains email and résumé. [Browser results](phase-9/visual.json) · [Scan](phase-9/axe.json) |
| Routes and data | 15 canonical/legacy pairs, refresh, index search/reset/history, three publication aliases and résumé passed. LinkedIn and USGS restricted automated HTTP checks. [Live link checks](phase-9/links.json) |
| Performance | Actual cold/warm entry transfers, browser frame intervals, startup trace, four full traversals, three mode-route loops and a separate 24-cycle soak. Physical-device input latency and field vitals remain open. [Profile](phase-9/PERFORMANCE.md) |
| Build and rollback | Production build, TypeScript and 11 tests passed. Both build-time rollback routes exercised. npm advisory check returned zero findings. Review build remains local. |

## Phase 8 · Evidence gallery and conclusion

| Check | Result |
| --- | --- |
| Publication source | Journal 23/2026, Part I, PDF page 882 corroborates the dates, application number, applicant and named co-inventorship. The supplied cover shows the A1 publication number. Current examination and grant status remain unverified. |
| Privacy and links | All three historical PDF paths return the same one-page public-safe publication derivative. The résumé downloads with primary email intact and phone and private certificate URLs removed. Verified PDF text, annotations and absence of attachments. Existing portrait has no EXIF or XMP. The four issuer program links returned HTTP 200. LinkedIn blocked the automated check. |
| Keyboard and readable evidence | The publication and credential viewers open by keyboard, trap Tab/Shift+Tab, close with Escape and return focus. Credential search, empty recovery, issuer links and exact journal pointer work. The media failure message keeps the HTML facts and PDF links available. |
| Gallery-to-horizon | Inspected the aperture and matched doorway. The same frame returned on reverse scroll and a large forward jump. The outdoor camera settles. Direct anchors and the stills preference are supported. |
| Contact and mobile | Chrome with WebGL disabled verified contact actions, clipboard and résumé download under stills. Tested touch controls at 390 px, reduced motion, 320 px reflow, missing horizon and blocking the PDF preview. Work fetched neither a landscape asset nor the Journey runtime. |
| Build | Production build, TypeScript, 11 tests and diff check passed. Existing Vite configuration warnings remain. |

[Visual review](phase-8/REVIEW.md) · [Browser evidence](phase-8/browser-results.json) · [Document and asset provenance](phase-8/PRODUCTION.md)

## Phase 7D · Work collection

| Check | Result |
| --- | --- |
| Project parity | All 15 projects rendered substantive case studies at canonical routes and legacy fragments. Chrome refreshed every canonical route and matched each title to its legacy entry. All 10 original slugs and the three approved flagships are preserved. |
| Search and history | Verified name and multi-field search, accented text, category changes, query reload, empty/reset, forward and back, the explicit return-to-result link and saved scroll on browser Back. |
| Recruiter access | Verified all three featured links, direct résumé PDF download, publication PDF, email and clipboard, four credential links and 24 skills. The shared map explorer and Caption Craft sample work in their case studies. Work requested no Journey assets or camera code. |
| Journey integration | Followed all three scene links from the directory and the farm-to-terrain, terrain-to-recording and workspace-to-collection exits. Reverse scroll reproduced the Caption Craft cut. The directory contains all 15 case-study links and no new cinematic assets. |
| Recovery and mobile | Tested unknown route and project IDs, blocked case JavaScript and successful reload, and an unavailable terrain image with other layers working. Inspected touch filters and map controls at 390 px. Work, search, case studies and the stills directory reflowed at 320 px. |
| Current link status | All 15 public GitHub repositories and the linked evidence files responded. Crop Connect v1 and the layout demo visibly loaded. ContentVerse rendered a wallet prompt. Authentication redirects and 404s are documented in the parity report. LinkedIn returned 999 to the automated check. |
| Build and rollback | Production build, TypeScript, 10 automated tests and diff check passed. Separate Chrome builds confirmed that the text Journey retains the 15-project directory and that the legacy flag redirects canonical projects and Work to their original fragments. The existing Vite configuration warning remains. |

[Rendered frames](phase-7d/REVIEW.md) · [Browser evidence](phase-7d/browser-results.json) · [Project and link audit](phase-7d/PROJECT_PARITY.md)

## Phase 7C · Caption Craft

| Check | Result |
| --- | --- |
| Source and links | Public GitHub main matched the clean source checkout. Both historic demo URLs redirected to Streamlit authentication. The canonical and original hash case studies rendered, and the evidence link opened the synthetic example. |
| Sample accuracy | Local Whisper returned the displayed text for the 5.93-second synthetic clip. The BiLSTM ran and returned inaccurate text. Cloud extraction and Q&A were inspected in code. The structured fields are hand-prepared. |
| Composition and continuity | Inspected the meeting room, both sides of the screen match, the workspace and the editorial overlays. Chrome reproduced each matched frame in reverse scroll, restored the outgoing frame after a large jump, and reached the unscaled workspace. |
| Accessibility and fallback | Keyboard and touch switched the four example stages. Verified 390 px reduced motion, 320 px reflow, preference change retaining the active anchor, and recovery from blocked room and WAV. Chrome used WebGL disabled. |
| Delivery and regression | Production build, TypeScript, nine tests and diff check passed. Cold opening and Work fetched no new scene media. The WAV transferred after playback started. The original home and project index remain separate. |

Physical mobile, Safari and assistive technology were outside this run. [Rendered review](phase-7c/REVIEW.md) · [Browser results](phase-7c/browser-results.json)

## Phase 7B · Multi-Hazard Digital Twin

| Check | Result |
| --- | --- |
| Build and evidence | Production build, TypeScript, eight portfolio tests and `git diff --check` passed. The source checkout stayed clean. The local application PDF, model code, archived layers and contribution history were reviewed. Current grant and examination status remain unverified. |
| Matched horizon | Inspected farm exit, crossing and valley in Chrome 160 at 1440 × 900 with WebGL disabled. The same aperture holds both skyline positions. Forward and reverse crossing screenshots were pixel-identical. A direct jump restored the terrain shot. |
| Atlas | Inspected all four map screenshots. They share the same inland crop, projected scale and grid-north reference. Each layer displays the applicable date, units, scope and six legend keys. The cache label discloses the unknown risk run date. |
| Access and recovery | Keyboard and touch could change layers. At 390 px, reduced motion used the static layout. At 320 px, content fit the viewport. Blocking the valley or a map kept the remaining content and controls usable. The case study, application PDF, original home and Work remained reachable. Work fetched no Journey assets. |
| Delivery | The selective atlas contains 48,158 bytes across all four maps. The valley candidates are 82,034 and 260,234 bytes. Final Journey JS and CSS emitted at 11.24 and 4.47 kB gzip. The existing Vite config warning remains. |

Physical devices, Safari and assistive technology were outside this run. [Rendered frames](phase-7b/REVIEW.md) · [Browser results](phase-7b/browser-results.json)

## Phase 7A · AgroNexus AI

| Check | Result |
| --- | --- |
| Source and portfolio validation | Production build, TypeScript, seven portfolio tests and diff check passed. The separate AgroNexus repository passed four selected tests in its compatible `venv` (Python 3.10.11, NumPy 2.2.6, scikit-learn 1.7.2). The commands exercised missing-data response, mandatory deferral and cost disclosure, outcome contracts and planting-to-harvest revision. System Python failed to deserialize the model artifacts, and the alternate `.venv` pointed to an unavailable interpreter. The source checkout stayed clean. |
| Monitor and field geometry | Captured the four monitor edges, crossing and full-width field. Chrome measured the field at x≈0, y≈0.1098, width≈1 and height≈0.7802 of the baseline frame. The transition used the same `field-preview.webp` element and a 10.9865% top/bottom crop. Reverse scroll reproduced the crossing pixels. Large jumps restored the same camera state. |
| Editorial evidence | Inspected the rendered farm, method, evidence, horizon and mobile frames. The project panels distinguish working code, reported capstone responsibilities, offline evaluation, limits and planned price forecasting. The case study rendered without the earlier unverified performance figures. GitHub resolved, a hosted demo remains unverified. |
| Navigation and fallbacks | Verified direct farm and horizon fragments, case-study link and browser Back, original home, Work without Journey assets, and the readable panels when the field image fails. Chrome 160 used WebGL disabled, 390 px touch and system reduced motion, and 320 px reflow. |
| Delivery cost | The 182,310-byte field WebP is reused. The horizon added 79,442 bytes at standard density and up to 235,476 bytes at higher density. The opening fetched neither field nor horizon in the cold preview. Final Journey JS/CSS emitted at 8.68/3.86 kB gzip. |

[Rendered review](phase-7a/REVIEW.md) · [Browser data](phase-7a/browser-results.json) · [Source evidence](CONTENT_LEDGER.md#phase-7a-agronexus-evidence-review)

## Phase 6 · Creator workspace

Production review on December 12, 2026 in Chrome 160.0.8195.19 with WebGL disabled. Inspected the workspace, skills list, keyboard panel, monitor approach and aligned end frame at 1440 × 900, and touch screenshots at 390 × 844. [Rendered review](phase-6/REVIEW.md) · [Browser results](phase-6/browser-results.json)

| Check | Result |
| --- | --- |
| Skill evidence | Three summaries describe contributions reported in the résumé. Each has a visible link to its matching case study. The notebook, monitor and microphone open the same details available from the text controls. [Contribution evidence](CONTENT_LEDGER.md#phase-6-skills-and-contribution-evidence) |
| Keyboard and panel | Enter opens the panel and focuses Close. Tab and Shift+Tab wrap inside. Background wheel scrolling is locked while open and the camera holds position. Escape and Close restore the activating button. Checked both scene and text controls. |
| Touch and reduced motion | Tapped the speech Details and Close buttons at 390 px and confirmed returned focus. The 320 px view reflowed within the viewport and rendered the monitor still. Reduced motion used a static workspace and HTML overview. |
| Anchors and reversibility | Continued from the library, opened the skills and monitor anchors, followed a case study and returned via browser Back. Forward and reverse visits to the approach rendered identical pixels in the same session. Jumping back from Chapter 04 entry to the exit reproduced its screenshot. A direct load selected the same geometry and camera settings. Reloaded field pixels showed minor compositor resampling. |
| Monitor alignment | Normalized screen bounds in the desktop frame were (0.04, 0.141) to (0.96, 0.8588). All four bezel edges were visible. The monitor contains the same landscape asset registered for the next shot. The phase ends at the monitor. |
| Failures and route isolation | Aborted the desk and field files separately. The skills and their panels remained usable, and the AgroNexus case study link stayed available. The opening requested no new images, Work requested no Journey assets or code, and the original home rendered. |
| Build and size | Production build, TypeScript, six automated tests and diff check passed. Chapter 04 adds 295,664 maximum image body bytes per viewport. Journey JS and CSS emitted at 7.49 and 3.33 kB gzip respectively. Existing Vite configuration warning remains. |

Touch checks used emulation. Physical mobile, Safari and screen-reader checks remain open.

## Phase 5 · Origins and education

December 12, 2026. Verified against the local production build in Chrome 160.0.8195.19. The original workspace-to-paper scene and the 40:60 editorial spread remain the visual reference for education. [Rendered review](phase-5/REVIEW.md) · [Browser results](phase-5/browser-results.json)

| Check | Result |
| --- | --- |
| Academic evidence | Extracted the three records from the résumé and compared with the existing portfolio. Matched names, years, qualifications and two school aggregates. The university grade remains unresolved. [Ledger](CONTENT_LEDGER.md#phase-5-education-verification) |
| Composition | Inspected the rendered Origins plate, both school records, the shared floor and window lines across the oak jamb, the reading gallery, the library exit and the mobile timeline. The education entry uses a cut from the paper edge to oak. |
| Scroll direction and jumps | Same SHA-256 for the rendered match aperture after forward, reverse and large-jump navigation. Checked all education anchor destinations and browser Back. |
| Accessibility and failure | Checked the keyboard bypass, reduced motion, the persisted stills control, intact anchor when switching it at the library, 390 and 320 CSS-pixel touch viewports, and a blocked gallery image. The chronological records remain available during media errors. |
| Professional and original routes | Original root rendered. Work showed three education records and requested no Journey CSS, JS or media. Chrome ran with WebGL disabled. |
| Progressive loading | Opening fetched no education plates. The desktop education camera requests its own images near the section. The test viewport fetched 291,542 image body bytes for this sequence. Static reading mode uses responsive lazy images. |
| Build | Production build, TypeScript and all five automated tests passed. Vite emits the inherited native-config warning. |

Physical mobile, Safari/iOS and screen-reader verification remain open.

## Phase 4 · Opening

**Status, December 12, 2026.** The local opening slice is ready for the owner's visual approval. The browser captures and timing runs below were made on December 11. The visual scope ends at the Chapter 02 reveal. [Review board](phase-4/review.html) · [Desktop keyframes](phase-4/keyframes.jpg)

## Build and routes

| Check | Result | Evidence |
| --- | --- | --- |
| Production and types | Pass | `npm.cmd run build -- --outDir .tmp-phase4/site` and `npm.cmd run typecheck`. Existing Vite native-config warnings concern `__dirname` and the Figma JSON import. |
| Automated tests | 4 passed | Camera coverage, normalized endpoints, reverse/jump equivalence, verified profile and PDFs, all ten dossier IDs, direct routes and rollback. [Test file](../tests/portfolio.test.mjs) |
| Direct entry and history | Pass | `/journey`, `/journey#origins`, the explore action, return to opening and browser Back landed on the intended frame. The original home opened at `/`. |
| Recruiter access | Pass | Work and résumé links were visible with the poster request held. Chrome and Edge downloaded the expected PDF. Direct Work requested zero Journey chunks or scene files. |
| Rollback and base paths | Pass | Browser-tested builds for `VITE_JOURNEY_SLICE=false` (Phase 3 text Journey and working Work route), `VITE_PORTFOLIO_V3=false` (legacy home), and the enabled slice under `/review/journey#origins` with a decodable detail and reachable résumé. |

## Rendered sequence and fallbacks

| Check | Result | Observation |
| --- | --- | --- |
| Opening composition | Pass for review | At 1440 × 900 the name and actions sit on paper at the left, with the entire upright mount visible on the right. The same right-hand light continues through the close and macro views. [Workspace](phase-4/01-workspace.png) · [Approach](phase-4/02-approach.png) |
| Physical match | Pass | At 78% scroll, the measured inset bounds were (0.1195, 0.0990) to (0.8850, 0.9049) relative to the aperture. The storyboard targets were (0.12, 0.10) to (0.88, 0.90). The reveal preserves the paper edge, shadow and direction of travel. [Alignment](phase-4/03-alignment.png) · [Reveal](phase-4/04-reveal.png) |
| Reverse and large jumps | Pass | The camera matched at revisited positions in Chrome, Edge and Firefox. Three Chrome screen captures of the aligned aperture had the same SHA-256 after forward approach, reversal and a jump from the start. [Pixel comparison](phase-4/additional-checks.json) |
| Live motion | Pass | The 1280 × 800 Chrome compositor recording shows forward and reverse wheel input, a jump from the opening to Origins, a jump back to the approach and a return to the opening. The MP4 decodes to 282 frames at 30 fps over 9.4 seconds. Its 1,269,243 bytes are review-only. [Recording](phase-4/scroll-review.mp4) |
| Visual corrections | Checked | Initial captures showed the chapter text leaving the safe zone during the match. The final spread holds text until the reveal. A recorded jump also exposed a one-frame caption lag. The director now updates the chapter, caption and plate transforms together. A graded paper insert embedded in both backing plates retains the composition during late detail loads. |
| Responsive layout | Pass | Inspected 1440 × 900, 1366 × 768, 768 × 1024 and 390 × 844. At 390 and 320 CSS px, identity and Work fit before the image. At 320 px and 200% text size, document width stayed 320 px. [Mobile capture](phase-4/05-mobile.png) |
| Reduced motion and data saving | Pass | System reduced motion, touch layout, Save-Data and the stored stills preference use normal document flow. Preference changes persisted on reload. Origins remains directly addressable. Its static picture waits until close to the viewport. |
| Failure and keyboard | Pass | The keyboard bypass focused main content while media was delayed. Releasing delayed detail at the reveal preserved the measured viewport bounds. Blocking all scene images kept chapter text and links usable. With JavaScript off the shell provides résumé and email links. [Failure capture](phase-4/fallback.png) |
| WebGL off | Pass | Chrome and Edge ran with WebGL disabled and reported zero app WebGL calls. Firefox used a fresh profile with WebGL disabled. The camera uses raster plates and CSS transforms. |

## Performance

Local production preview, fresh browser contexts, 1440 × 900 CSS px at DPR 1 for desktop. Chrome and Edge ran through Playwright, Firefox through WebDriver BiDi. Remote font requests were blocked or unavailable. LCP and CLS are navigation observations. Frame intervals cover a 2.6-second scroll sampled with `requestAnimationFrame`. Timing varies with the machine and browser scheduling. The MP4 capture rate is independent of these measurements.

| Browser / condition | LCP | CLS | Median / p95 frame interval | Longest interval |
| --- | ---: | ---: | ---: | ---: |
| Chrome 160.0.8195.19 | 832 ms | 0 | 16.7 / 16.8 ms | 16.9 ms |
| Edge 158.0.4370.61 | 528 ms | 0 | 16.7 / 16.9 ms | 17.5 ms |
| Firefox 148.0 | 462 ms | Unavailable in this browser's observer | 16.7 / 16.7 ms | 22.7 ms |
| Chrome, 390 × 844 at DPR 2, 4× CPU slowdown, 100 ms latency, 1.6 Mbps downstream | 2,460 ms | 0 | Static reading view | — |

The final mobile sample is close to the brief's 2.5 s LCP target. An earlier run reached 3,548 ms with the second still competing for bandwidth. The final cold mobile trace fetched only the 43,304-byte workspace image. A Firefox diagnostic run reached 4,932 ms while the inherited font stylesheet blocked paint. It now loads independently of the HTML and local styling. Descriptor files, measurements and the revised layout make these observations reproducible for comparison. [Chrome](phase-4/chrome-measurements.json) · [Edge](phase-4/edge-measurements.json) · [Firefox](phase-4/firefox-measurements.json) · [Throttled mobile](phase-4/additional-checks.json)

The desktop first poster is 152,272 bytes against the 500 KB target. The emitted Journey HTML/CSS/JS shell is approximately 94 kB gzip against the provisional 700 KB target, excluding external fonts. The two deferred desktop images add 178,778 body bytes at DPR 1. The largest potential high-density three-image set totals 572,108 bytes. The shell and assets are requested independently. [Exact sizes and sources](ASSET_MANIFEST.md)

The longest sampled Chromium input event was 40 ms on Chrome and 56 ms on Edge. Field p75 INP, production-host transfer including fonts, physical phone behavior, thermal impact, Safari/iOS and a screen-reader session remain unmeasured. Visual acceptance belongs to the portfolio owner.
