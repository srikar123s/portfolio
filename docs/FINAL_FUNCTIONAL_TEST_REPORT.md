# Phase 13 · Functional evidence · 13 December 2026

[Current results, limitations and approval gates](PHASE_13_COMPLETION_REPORT.md) · [raw outputs](phase-13/after/) · [build and browser instructions](phase-13/RELEASE.md). Current public verdict is HOLD. The older functional record follows for historical comparison.

---

# Final functional test report

The audit ran against a fresh Vite production preview at an ephemeral loopback URL on December 13, 2026. The input SHA-256 inventory matched all Phase 10 source inputs. The emitted shell hash differs from the clean Phase 10 package. This audit reports results for the audited local build, with separate smoke checks for both packaged rollback variants. [Source comparison](phase-11/evidence/source-verification.json) · [Served versions](phase-11/evidence/live-version.json)

| Command or check | Exit / outcome |
| --- | --- |
| `npm.cmd run build -- --outDir .tmp-phase11/site` | 0. Vite 8.3.5 compiled 65 modules. Two existing native loader warnings concern `__dirname` and JSON import attributes. |
| `npm.cmd run typecheck` | 0. |
| `npm.cmd test` | 0. Eleven passing tests covering cameras, routes, data integrity, filters and provenance-sensitive records. |
| `npm.cmd exec --offline -- oxfmt --check` | 1. Forty-two files failed formatting in the pre-audit tree. No configured semantic lint command in `package.json`. |
| `git diff --check` | 0, with line-ending conversion warnings. |
| `npm.cmd audit --json --fetch-retries=0 --fetch-timeout=15000` | 0. No advisories reported by npm for this lockfile. |
| `node docs/phase-9/audit.cjs visual`, `axe`, `engines`, `measure` | All 0 with `QA_BUILD=.tmp-phase11/site`. JSON outcomes examined separately. |
| `node docs/phase-11/review.cjs` | 0. 80 captures and direct anchors, new browser error capture, recruiter/mode and skills focus checks. |
| Supplemental category, input and smoke drivers | 0. Confirmed category distribution, touch/swipe and wheel changes. Scrollbar thumb drag did not produce reliable movement in headless Chrome. Candidate and two rollbacks rendered. |
| External HTTP checks | 48 references. 46 HTTP 200, LinkedIn 999 and USGS 403. These codes describe this client. The target read-only version check returned older files. |

[Visual tests](phase-11/evidence/visual.json) · [Independent browser data](phase-11/evidence/independent.json) · [Input data](phase-11/evidence/input.json) · [Smoke](phase-11/evidence/smoke.json) · [Axe](phase-11/evidence/axe.json) · [Engines](phase-11/evidence/engines.json) · [Links](phase-11/evidence/links.json) · [Advisory feed result](phase-11/evidence/advisories.json)

## Results by visitor task

| Task | Result |
| --- | --- |
| First-time Journey | Direct and refreshed chapter anchors render at all requested widths. The first viewport gives name, role and Work/résumé actions. Five transition apertures match at the same scroll position. The sixth matches camera pose, with 57 of 376,251 pixels differing by one channel level. |
| Native input and recovery | Four small wheel events advanced to 1,200 px. A large wheel event reached 7,200 px and reversal returned to 800 px. A DevTools-dispatched mobile touch swipe advanced the education view. Instant jumps, browser history, landscape orientation and motion preference switches ran. Blocking all Journey WebPs selected stills. The publication text remained accessible offline once the app was resident. A blocked case bundle exposed reload and recovered. |
| Recruiter task | The script read name/degree/focus and all three featured links, reached a contribution section, contact and the official research link in 1,578 ms on the local host. It is a route-discovery proxy. The human 30-second comprehension test remains unrun. The initial request list contains no Journey JS, cinematic media or optional audio. At 390 px the third project is just below the fold. |
| Projects | Enumerated all 15 canonical paths and matching legacy hashes, refreshed cases, exercised Back/Forward and empty/reset. Category options returned 4 AI, 2 research and 9 systems projects and updated the URL. Compared baseline Git IDs with the current catalog. All ten original IDs survive. |
| Skills, terrain and recording | Keyboard Escape returned focus to the geospatial details opener. Touch opened a skills dialog. The smoke run decoded four actual terrain layers and played the 5.935-second local synthetic recording. Individual source links exist for the three flagship repositories. No backend claim or hosted transaction was tested. |
| Credentials and contact | Modal keyboard entry, cycling and return of focus verified. All four records showed individual verification as unavailable. The report matched official patent facts and actual résumé download. Mailto is present, and the visible email copy has an explicit fallback in source. No external message was sent. |
| Accessibility and widths | 1920×1080, 1440×900, 1366×768, 768×1024, 430×932, 390×844, 360×800 and 320×700. No observed document overflow in the independent capture sweep. Root-font 200% reflow proxy passed where tested. At 320 px the monogram wraps. Axe reported zero violations across 23 scenarios, and checked label and focus behavior held. Full spoken screen-reader review, native browser zoom and physical-device testing are outstanding. |
| Modes and legacy | `/journey#terrain` → Work → Journey via explicit navigation returns to `/journey` at pixel 0. This is a restoration defect. Both safe rollbacks passed their routing smoke checks. |

## Content and privacy review

Opened the current board, dated source résumé, publication excerpt, official issue page and flagship source trees. The fresh comparison confirmed all four candidate PDFs are one page, contain no attachments, and have no detected phone strings or private Drive annotations. The three patent aliases share one digest. The candidate original portrait omits EXIF and Adobe XMP metadata. The inspected emitted text had no matches for the selected private-key and token patterns, private Drive URLs or raw telephone links. The search is limited to known signatures.

Reopened AgroNexus at `e0535f8`, Multi-Hazard at `8d8c4062` and Caption Craft at `1456fc3`, reading their API, refinement and transcription code. The site separates scope, demonstrated behavior, and limitations. The downloadable résumé makes broader claims about real-time hazard prediction and XGBoost hazard probability mapping, and mentions efficiency without a benchmark. Its Crop Connect wording implies security and optimization without measured support. The 8.49 CGPA is present as a résumé claim with no independently verified as-of date. Class X and XII percentages agree with the supplied résumé. Current grant/examination and individual issuer verification remain open. [Source extraction summary](phase-11/evidence/source-verification.json) · [Résumé rendering](phase-11/evidence/Srikar-Yalamarthi-Resume.png) · [Publication rendering](phase-11/evidence/multi-hazard.png) · [IP India register](https://iprsearch.ipindia.gov.in/publicsearch)
