# Regression evidence

Production build, TypeScript and strict TypeScript lint passed. Repository tests passed 22/22 before and after. An intermediate server-render test timed out while recording. The isolated test server now avoids unnecessary dependency discovery. The rerun passed all assertions. Git whitespace diff check passed. Repository-wide oxfmt check still lists 54 files, down from 61. Avoided rewriting unrelated code. This formatting debt remains open. See the local .tmp-phase20 unit and formatting logs. [Dependency audit](audit-after.json) returned no remaining known advisories.

## Browser coverage

- [Candidate checks](candidate/checks.json) record project slugs, legacy routes, dimensions, media samples, engine versions, motion preferences, errors and interactive checks. Direct and refreshed pages for 15 cases and matching legacy anchors. Original home preserved. No cinematic assets observed on a direct Work visit. Missing project handling and excluded search checked separately. [Link inventory](source-links.json) verifies the 56 GitHub destinations.
- [Final native checks](candidate/native/interaction.json) passed 23/23 with Chrome WebGL disabled. Keyboard, scrollbar drag, location history, skip path, media interruption, trusted emulated touch, fallback, return position, résumé digest and error collection. [Viewport review](candidate/native/independent.json) and [text reflow](candidate/native/reflow.json) are additional pre-footer checks. The desktop chapter menu returned from Work to terrain.
- [Acceptance](acceptance.json) exercises production and rollback outputs, document bytes with query strings, negative paths, contact routes, 12 Journey audits, focus restoration, search persistence, no-JS escape links and four repeat cycles. Extended [zoom](candidate/zoom.json) uses a fresh browser profile per scale.
- Kept failed evidence. [Initial accessibility/layout checks](rc/checks.json) showed name mismatch, education contrast and the 2 px frame overhang. [Interrupted keyboard](keyboard-interruption.txt) shows Home received about 135 ms before Chrome reported the preceding End scroll complete. [PageDown interruption](interrupted-page-down.json) also occurred when immediately reversing Home. Tests wait for native scrollend and still require the correct final current link and page movement. The site does not override these keys. Ultra-fast opposing native key sequences can be coalesced. No guarantee of queued commands.
- Final main HTML digest is in candidate/native/interaction.json. Verify ZIPs against [integrity](integrity.json). Tests were run across iterations, not an assertion that every historical harness still applies. Prior scripts requiring the removed exhibition and alternate personal story were superseded.

## Media cross-check

Chrome 160.0.8195.45, Edge 159.0.4402.78, Firefox 162.0 and Playwright WebKit 27.2 traversed the anchors in both directions. A quick VIT jump showed readyState 0 on WebKit and 1 on Firefox. [Settled resampling](candidate/playback.json) found VIT playing at 1.81–1.93 s on all four engines. The three project clips seek and hold as designed. WebKit portrait currentTime advanced while readyState was 0 at one sample. Do not certify that codec on Safari without device inspection. [WebKit VIT frame](candidate/webkit-vit.jpg). No physical Apple hardware tested.

## Rerun locally

From the root with a production candidate and rollback under .tmp-phase20, installed Chrome and the local .tmp-phase9/tools/node_modules Playwright and axe-core toolset plus .tmp-phase9/browsers for Firefox and WebKit. These browser fixtures are local, not production dependencies. Use a new evidence directory or archive results before rerunning scripts because they replace the named captures.

```powershell
$env:QA_BUILD='.tmp-phase20/candidate'
$env:QA_OUTPUT='docs/final-release/candidate/native'
npm run test:e2e
node docs/final-release/acceptance.cjs
node docs/final-release/review.cjs checks candidate desktop
node docs/final-release/zoom.cjs
node docs/final-release/playback.cjs
node docs/final-release/review.cjs screens candidate desktop
node docs/final-release/review.cjs profile candidate mobile
node docs/final-release/review.cjs film candidate desktop normal
```

Use desktop or mobile and normal, slow or rapid with the film command. Avoid recording during profiling. [Build and hosting](DEPLOYMENT_RUNBOOK.md) and [recovery](ROLLBACK_RUNBOOK.md) are independent of the QA tools.

