# Phase 14 · Spatial Journey review
14 December 2026 · **Local candidate for visual review. Hold public release.** [Follow-up and remaining criteria](phase-14/CLOSURE.md). The creative target was not met. The controls, full-viewport composition and matched transitions are implemented across seven chapters. Detail and parallax remain constrained by the existing illustrative sources. The assessment below is a separate review of browser output by the implementing agent. No independent human sign-off.

[Local Journey](http://127.0.0.1:4184/journey) · [Recruiter](http://127.0.0.1:4184/work) · [Original](http://127.0.0.1:4184/) · [15 cases](http://127.0.0.1:4184/projects) · [Recovery and repeatable tests](phase-14/RELEASE.md)

## Watch the actual build

| Browser capture | Duration | Inspection |
| --- | ---: | --- |
| [Desktop](../.tmp-phase14/desktop.webm) | 54.88 s | [1366 × 768 tour samples](phase-14/qa/desktop-samples.jpg) · [27 stops](phase-14/qa/desktop-film.json) |
| [Emulated phone](../.tmp-phase14/mobile.webm) | 54.52 s | [390 × 844 tour samples](phase-14/qa/mobile-samples.jpg) · [27 stops](phase-14/qa/mobile-film.json) |
| [Six cuts forward and back](../.tmp-phase14/reversals.webm) | 44.24 s | [36 decoded frames](phase-14/qa/reversals-samples.jpg) · [anchor events](phase-14/qa/reversals-film.json) |
| [Short stress run](phase-14/qa/motion.webm) | 15.80 s | [Fast moves and discontinuous seeks](phase-14/qa/cuts-samples.jpg) |

[Desktop comparison](phase-14/qa/before-after.jpg) · [Phone comparison](phase-14/qa/before-after-mobile.jpg) · [92 source captures including the pilot](../.tmp-phase14/frames.zip) · [Playback checks](phase-14/qa/video-check.json) · [Reverse playback check](phase-14/qa/reversal-check.json)

Both complete tours were captured with Chrome and scripted scroll input. They accelerate reading holds. The separate reversal film jumps between each pair of endpoints. The recordings have no audio track for assessing speech. The audio control itself was tested. Desktop still comparisons use 1440 × 900 before and 1366 × 768 after, scaled proportionally. Phone comparisons use the same viewport. WebM captures and private QA files stay outside the web package.

## What changed and what remains

- **14A.** [Decision report](phase-14/ARCHITECTURE.md) covers the two owner recordings, repository, V2 constraints and previous phase findings. The recurring side column reduced the monitor approach to a small part of the screen. Retained React, Vite, native scroll and the existing director. Tested discrete depth, projected planes, texture registration, occlusion and hinged foreground elements. The follow-up added a working [Three/R3F depth-map, PBR and decoded-frame seeking study](phase-14/ARCHITECTURE.md). Full-room PBR and continuous per-object reconstruction remain unavailable. No matching scanned geometry, disocclusion passes or licensed moving plates in the inventory.
- **14B.** The revised pilot held the photo mount against the tabletop, turned the leaf and revealed a separately clipped classroom. Desktop and phone intermediate captures were reviewed before extension. [Opening midway](phase-14/qa/cut-intro.jpg). Angular movement and changing occlusion are strongest at the paper edge. Source softness is visible at high magnification. This passed the structural pilot gate for extension. It remains an illustration. No new personal portrait or childhood evidence was inferred.
- **14C.** [Scene register](phase-14/SCENES.md). Four joined perspective faces guide the [hall](phase-14/qa/cut-happy-valley.jpg). The [monitor](phase-14/qa/cut-skill-speech.jpg) uses the same field as its destination. The [ridge](phase-14/qa/cut-agro-horizon.jpg) uses a foreground branch. The [studio](phase-14/qa/cut-caption-implementation.jpg) returns through the screen. The [gallery](phase-14/qa/cut-gallery-door.jpg) opens on a hinged plane. Camera travel over the farm now separates foreground rows from the tree line. The horizon cut still changes the texture abruptly. The hall repeats a single view. Text occasionally shares the screen with the next title in motion. The atlas and collection deliberately switch to a reading layout.
- **14D.** Three focus-returning skills objects, ordinary skill list, working evidence links, four map views, synthetic audio, transcript and prepared output, project directory and existing viewer. A [district trace](phase-14/closure/phone-district.jpg) reproduces a recorded location check. No new forecast, live transcription service or fourth flagship. No verified SABER-IDS implementation in the available material. [Content](CONTENT_LEDGER.md) · [document review](phase-14/documents.json) · [provenance](ASSET_MANIFEST.md). Application 202641065384 is published. No examination or grant claimed. The owner-supplied résumé remains byte-identical. The three other PDFs are aliases of the same safe publication excerpt.
- **14E.** Auto, Low, Medium, High and stills. Quality changes affect asset selection and motion. No WebGL dependency or dedicated GPU context to restore. Offscreen pruning, staged mounting, delayed inserts and a smaller Medium desk corrected initial layout shift and the longer mobile LCP miss. Fixed contrast from inactive controls, touch target fit, mobile framing, header observation and retrying motion. [Profiling](phase-14/PERFORMANCE.md).
- **14F.** Full production build, [typecheck](phase-14/typecheck.log), [lint](phase-14/lint.log) and [17 tests](phase-14/unit.log) passed. Lint is the repository's strict TypeScript command. A second production compilation of the working tree matched the 79 tested files. [Local preview](phase-14/loopback.json) matched all 79 file digests, five SPA entry requests and four PDF query requests. [Candidate files](phase-14/assets.json) · [archives](phase-14/packages.json).

## Verification boundaries

| Evidence | Result |
| --- | --- |
| [Scene runner](phase-14/qa/scenes.json) | 103 checks passed at 1440 × 900, 390 × 844, 1024 × 768, 768 × 1024, 360 × 740 and 1920 × 1080. Compared six intermediate poses after forward, reverse and large seeks at desktop size. Compared sorted active CSS values, excluding hidden academic prefetch state. No claim of bit-identical pixel renders. Checked settings, hit testing, focus, maps, playback, reduced motion and horizontal overflow. |
| [Interaction](phase-14/qa/interaction.json) | 23 checks passed including history, keyboard, chapter navigation, interruption, emulated touch, slow-frame downgrade and retry, image failure and 320 px reflow. Direct Work requested no cinematic chunks, posters or audio. |
| [Legacy and project paths](phase-14/qa/routes.json) | 24 assertions. Matched 15 project titles between direct and legacy routes, located six root fragment targets, checked four PDF hashes plain and with a query, no page errors. |
| [Three builds](phase-14/browser.json) | 22 route visits per build. Candidate, previous Journey and original-mode fallback had 31, 30 and 20 résumé references respectively and 10, 10 and 12 download checks. The legacy résumé filename returns HTML locally. No obsolete résumé PDF. |
| [Accessibility](phase-14/qa/axe.json) and [other engines](phase-14/qa/engines.json) | No reported axe violations in 23 tested states. Chrome 160 with WebGL disabled was primary. Headless Edge 159, Firefox 162 and WebKit 27.2 smoke runs restored viewer focus with no reported page errors. The coverage varies by browser. |
| [Performance](phase-14/PERFORMANCE.md) | Extended cold Journey LCP 616 ms desktop and 2356 ms emulated phone. CLS .00263 and .00166. Work transfer 164,544 B. Warm desktop callback p95 16.8–17.0 ms. Four short mode cycles stabilized node and listener counts. Heap grew by roughly 450 kB. Cold tasks up to 133 ms persisted across all four untraced runs. Native layout dominates the longest profile. |

All reported browser suites were repeated against the revised production candidate. [47 closure checks](phase-14/closure/checks.json) exercise six configurations including unavailable observer APIs. Desktop captures use the High plate. No real phone, power, thermal, field percentile, native Safari, prolonged leak, spoken screen-reader, unfamiliar recruiter or external human visual test. [Traceability](REQUIREMENTS_TRACEABILITY_MATRIX.md) retains 77 historical passes among 107 applicable requirements, with 30 open. Phase 14 evidence is scoped to the checks above.

## Critical assessment

| Criterion | Points | Finding |
| --- | ---: | --- |
| Photographic realism | 16/20 | Natural daylight, wood and foliage remain legible. Enlarged source detail, static shadows and illustrative rooms set a ceiling. |
| Cinematic immersion | 16/20 | Full window, persistent bearings and active objects improve continuity. The atlas and directory interrupt travel. |
| Spatial transitions and camera | 12/15 | Occlusion and plane alignment work in reverse. Distant scenes contain limited viewpoint variation. |
| Art direction | 9/10 | Consistent restrained typography and warm key light. Portrait scenes need stronger source framing. |
| Interactive storytelling | 9/10 | Meaningful project evidence and operable objects. Several scenes primarily provide reading holds. |
| Performance | 8/10 | Lab LCP and CLS met. Cold blocking and phone energy remain unresolved. |
| Functional correctness | 5/5 | Tested local route, document and fallback assertions passed. |
| Responsive design and accessibility | 4/5 | Automated coverage on narrow and wide views. Physical and spoken checks remain open. |
| Authenticity and credibility | 4/5 | Claims bounded by the available records. Some personal evidence and independent confirmations remain unavailable. |
| **Total** | **83/100** | **Below 95. Both 18-point visual thresholds remain unmet.** |

The most valuable next production input is a matched desk-to-insert take, a real corridor move and a gallery doorway take with locked exposure and vertical framing. Capture clean backgrounds and licensed foreground passes for ridge and vegetation motion. The [existing checklist](release-closure/checklist.html) covers personal permissions and shot planning. Preserve the labeled alternatives until approved. Reprofile cold native layout on stable hardware and run the physical and spoken tests before any release decision.

## Hosting and privacy

During the pause the checkout changed. On resumption, main, codex/phase14 and their origin tracking refs pointed to f7d7dca. This work continued on codex/phase14. No push, provider setting change, rollout or live rollback performed here. [Read-only Chrome](phase-14/render-visible.json) saw the new quality selector and frame control at the public Render Journey on a Vite development shell. This does not establish the served revision. The served shell differs from the production artifact.

[Render retry](phase-14/render-retry.json) after cold timeouts verified all three approved publication aliases and the canonical résumé including query variants. Both requests for the historical résumé alias returned the HTML shell. [Vercel](phase-14/readback.json) redirected every probe. The [separate overlay](release-closure/HOTFIX.md) is authorized for the four files only. It remains unconfirmed pending authenticated access to the active artifacts. Inspect hosting branch and deployment IDs before touching either provider. The new portfolio has no rollout approval. Keep source snapshots, approval records and evidence private.
