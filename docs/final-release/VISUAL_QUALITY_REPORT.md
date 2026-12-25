# Cinematic review

## Rendered comparison

| Device | Before | Revised chapter frames | Final motion samples |
|---|---|---|---|
| Desktop | [Contact sheet](before/desktop.jpg) | [Contact sheet](candidate/desktop.jpg) | [Final sequence](candidate/desktop-normal.jpg) |
| Emulated phone | [Contact sheet](before/mobile.jpg) | [Contact sheet](candidate/mobile.jpg) | [Final sequence](candidate/mobile-normal.jpg) |

Individual JPGs are in [before](before/) and [candidate](candidate/). Chapter sheets precede the final footer-only color adjustment. [Final closing](candidate/zoom-1-next.jpg) and the normal recordings include it. The original media in public/ is unchanged.

## Motion evidence

Every film contains forward and reverse travel, with a short pause at the end. Driven by browser scroll positions, not real hand gestures. Paired JSON stores state changes and timing. Automated sweeps intentionally let short cues pass. They do not enforce a reading speed.

| Time per direction | 1440×900 | 390×844 |
|---|---|---|
| Normal, 30 s | [Desktop](candidate/desktop-normal.webm) | [Mobile](candidate/mobile-normal.webm) |
| Slow, 56 s | [Desktop](candidate/desktop-slow.webm) | [Mobile](candidate/mobile-slow.webm) |
| Rapid, 7.5 s | [Desktop](candidate/desktop-rapid.webm) | [Mobile](candidate/mobile-rapid.webm) |

All six linked captures use the final build. The rc folder preserves earlier evidence. A light loading shell is visible at the very start of rapid captures before the first portrait. The empty trailing cells of the contact sheets are montage padding. Rapid desktop missed one intermediate cue sample. Slow and rapid p95 was 16.8 ms with worst gaps of 283.2 and 133.2 ms on desktop and 300 and 200 ms on mobile respectively. Final normal p95 was 16.8 ms for both with worst gaps of 316.7 ms desktop and 533.3 ms mobile under concurrent browser QA. These are animation callback intervals. Inspect [separate profiles](PERFORMANCE_REPORT.md) for the throttled measurements.

## Art direction and motion findings

1. Portrait and educational clips retain the approved lighting and likeness. Akshara and Happy Valley have separate campus footage under Origins. VIT owns Education. The indicator now advances across ten destinations without stepping backward when the project changes. Sampled footage showed no repeated desk or premature field replacing a school. Large jumps may skip a cue altogether.
2. The desk and first rice frame preserve the farmer’s placement. The wider desktop crop is more convincing than the narrow portrait crop. Stages progress through green growth, gold and harvest. The valley is an intentional change of landscape. The generated hazard overlays remain visibly illustrative. Title and project context remain separate from scientific evidence.
3. Caption Craft keeps its microphone and waveform. The terrain-to-microphone boundary is visibly a vertical page handoff, particularly when reversed. Some outgoing type moves under the header. This and decoding delays prevent a seamless-film verdict. No redundant exhibition was added after the projects link.
4. Restored the closed-door direction from the prior local ending. A centered publication with four symmetric safe certificate previews replaces the meadow-oriented composition. Camera movement closes the hinged door and settles on the name, message and actions. The final navigation now uses the same dark surround. The wall and door still read as a composited plate in close-up.
5. Assessment uses sampled recorded frames, full chapter captures and state logs. It is not exhaustive frame-by-frame inspection or a human approval. There was no new generation or replacement footage.

## Scoring

| Criterion | Score | Why points were withheld |
|---|---:|---|
| Realism and art direction | 18/20 | Door surface and flat document mounts lack fully photographic depth. |
| Motion and story | 16/20 | Visible page boundary at Caption Craft, occasional short cue skips and noticeable stalls. |
| Performance | 11/15 | Large mobile layout tasks, variable cold loading and delayed frames despite fixed CLS. |
| Responsive | 9/10 | Tight mobile crop, real phone readability and rotations still require confirmation. |
| Credibility and recruitment | 14/15 | Some team, résumé and external claims cannot be independently certified. |
| Function and access | 9/10 | No physical screen-reader confirmation, unresolved native key interruption and codec variability. |
| Privacy and release | 7/10 | Résumé review, rights, live server mode and inaccessible Vercel artifact remain open. |
| **Total** | **84/100** | Below 95. Prior [Phase 14](../PHASE_14_COMPLETION_REPORT.md) scored 83 with different weighting. |

From a recruiter perspective Work is the fastest credible introduction. Engineering reviewers get reproducible links and clear evidence boundaries, though hosted demonstrations were not end-to-end validated. The cinematic experience has consistent imagery and an intentional ending, with the largest remaining weakness being frame delivery on slower devices.

