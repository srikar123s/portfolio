# Targeted release closure

13 December 2026 · **Hold public release.** The documents-only hotfix is ready for an authorized operator to apply to the active release. A fresh read matched the old development shell and obsolete document hashes on all ten public responses. Eight local requests verified the four approved PDFs, including query variants. [Public readback](public-readback.json) · [Local hotfix verification](hotfix-local.json) · [Operator runbook](HOTFIX.md).

| Status | Phase 13 | Targeted closure |
| --- | ---: | ---: |
| Passed | 81 | 81 |
| Partial | 16 | 16 |
| Failed | 2 | 2 |
| Blocked | 5 | 5 |
| Untested | 3 | 3 |
| Verified | 75.7% | 75.7% |

All 107 applicable criteria retain their acceptance conditions. The 81 verified rows and three exclusions carry forward. Work in this pass addressed parts of P07, C33, A13, Q15, R02 and R03. No remaining row had enough new evidence to change status. [Updated matrix](../REQUIREMENTS_TRACEABILITY_MATRIX.md) · [Preserved Phase 13 matrix](phase-13-matrix.md) · [Exact dependencies for all 26 open IDs](DEPENDENCIES.md).

- **Startup.** The old director forced style and layout when a chapter mounted immediately before its animation-frame callback. It now refreshes through the browser's post-layout ResizeObserver delivery and leaves clean scroll frames on requestAnimationFrame. The forced layouts disappeared in the paired trace. Normal browser layout can still exceed the 50 ms threshold. [Performance investigation](PERFORMANCE.md).
- **Project evidence.** The Crop Connect v1 storefront and Content Verse wallet-entry captures already existed in public project repositories. Both linked PNG endpoints returned HTTP 200 with the expected media type. The links identify the later screenshot revisions separately from the audited implementation revisions. The screenshots show entry states. Product outcomes and remaining individual contributions still need project-specific evidence. The candidate loads neither remote image on initial navigation. [Rendered links](review.json).
- **Cinematic inputs.** Each missing visual has a specification for framing, resolution, angle, lighting and the relevant reference and chapter. Desk and childhood sources remain optional if the owner chooses the documented archive treatment. The current release fixed timing without adding new imagery. [Interactive checklist](checklist.html).

## Candidate and targeted regression

The two runtime files changed against the Phase 13 manifest are `src/journey/director.ts` and `src/data/collectionDossiers.ts`. The local build retains the approved media and document bytes. The verified fallback ZIPs from Phase 13 remain recovery points. Use the exact fingerprinted ZIP for review. [Build log](build.txt) · [Manifest](release-manifest.json).

- Formatting, strict lint, TypeScript, all 14 automated tests and Git whitespace checks passed.
- Chrome regression reconfirmed 23 interaction checks, narrow reflow, all 15 canonical and legacy cases, route history, no-WebGL, reduced motion, and missing image/chunk recovery. Nine sampled positions retained matching forward, reverse and jump camera state. [Interactions](qa/interaction.json) · [Reflow](qa/reflow.json) · [Visual and route assertions](qa/visual.json).
- The local release verifier matched 19 route shells for each variant and 79 candidate files, 74 text fallback files and 79 legacy fallback files by MIME, size and hash. It also tested the two dossier links and the offline checklist's check, persist, hide and show behaviors. [Loopback and checklist verification](review.json).
- Edge and Firefox failed to initialize inside the sandbox, then passed on the same candidate outside it. Playwright WebKit passed, and all 23 automated accessibility states reported zero violations. [Engines](qa/engines.json) · [axe](qa/axe.json).
- The established performance benchmark reconfirmed the transfer and LCP budgets, warm desktop frame interval, 16 anchor offsets and short navigation cleanup. Cold native layout remains the significant finding. [Benchmark data](qa/measure.json) · [Interpretation](PERFORMANCE.md).

[Private candidate](../../.tmp-release-closure/candidate.zip) · [Source checkpoint](../../.tmp-release-closure/source-checkpoint.zip) · [Text fallback](../../.tmp-phase13/rollback-text.zip) · [Legacy fallback](../../.tmp-phase13/rollback-legacy.zip) · [Isolated document hotfix](../phase-13/privacy-hotfix.zip).

The service identity, active release revision and separate operator authorization are required to apply the privacy overlay. Native hardware tests, spoken assistive technology and field data remain open. No public files, DNS or defaults changed.
