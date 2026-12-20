# Phase 14 · 14 December 2026

[Closure profile](phase-14/PERFORMANCE.md) supersedes the numbers below. Journey extended LCP 616 ms desktop and 2356 ms emulated phone. Repeated startup blocking and mobile frame outliers remain open.

[New measurements and limitations](phase-14/PERFORMANCE.md). The longer cold mobile observation improved from 2772 to 2244 ms. P07 remains partial.

[Review report](PHASE_14_COMPLETION_REPORT.md) · Earlier entries below are historical.

# Performance audit · Phase 13

13 December 2026 · [Cold and warm measurements](phase-13/after/measure.json) · [Phase 12](phase-13/before/measure.json) · [Original instrument](phase-9/measure.cjs) · [Earlier analysis](phase-13/before/PERFORMANCE_AUDIT.md)

The production preview ran locally in Chrome 160.0.8195.19 on Windows, Intel Core i5-1235U, WebGL disabled. Desktop 1440×900 DPR 1. Mobile emulation 390×844 DPR 2, 120 ms latency, 1.5 Mbit/s down and 0.75 Mbit/s up. The same script observed Resource Timing including overhead, LCP, CLS and long tasks, waited for fonts and 550 ms, then reloaded in the same context. Each cell reports cold / warm. These are observed pairs, with no inferred production percentile.

| Route | Bytes | LCP ms | CLS | Tasks ≥50 ms |
| --- | ---: | ---: | ---: | --- |
| Work desktop | 164,320 / 4,200 | 456 / 352 | 0 / 0 | none / none |
| Work mobile | 164,320 / 4,200 | 1,628 / 684 | 0 / 0 | none / none |
| Journey desktop | 373,764 / 6,300 | 548 / 424 | .00160 / .00160 | 86 / none |
| Journey mobile | 264,796 / 6,300 | 2,144 / 692 | .00431 / .00431 | none / none |

Work increased by 6 B from 164,314 B. No Journey runtime, audio or plates on initial Work. Journey increased by 835 B on each cold entry. The 221,192 B shell plus 152,572 B desktop or 43,604 B mobile poster remain inside separate 700 kB and 500 kB limits. Journey cold LCP moved from 456 to 548 ms desktop and 2,092 to 2,144 ms emulated mobile. The full scripted traversal transferred 2,137,734 B, up 148,151 B from 1,989,583 B. Foreground WebPs account for 146,716 B before request overhead. The added depth has a cost late in the camera route. A full read-through has different resource and LCP timing from entry.

## P07 · Startup remains partial

The previous 55.2 ms peak included 44.4 ms of layout. A [same-session rerun of the unchanged Phase 12 build](phase-13/baseline/trace.json) recorded six cold peak tasks of 138.2, 122.4, 111.1, 84.5, 115.5 and 117.3 ms. Layout over 162 and 294 dirty objects recurred. This reproduced the class of delay at greater magnitude. The Phase 12 investigations already found that hiding images or changing type alone did not isolate a fix.

[director.ts](../src/journey/director.ts) now schedules the first geometry read through ResizeObserver after layout. [LaterChapters.tsx](../src/journey/LaterChapters.tsx) separates the creator, atlas, recording, directory and closing mounts. Direct hashes retain immediate materialization. The later 262-object layout split into smaller batches. Early 162 and 294 object layouts persist.

[First pass](phase-13/baseline/first-trace.json) peaked at 104–142.5 ms and [its ordinary entry](phase-13/baseline/first-pass.json) recorded 119, 89 and 96 ms on cold desktop Journey. [Packaged candidate trace](phase-13/after/trace.json) peaks were 89.6, 111.9, 74.3, 75.2, 82.7 and 62.4 ms. The first includes a 72.3 ms layout. All six exceed 50 ms. The final ordinary observation also captured an 86 ms task. The lab has substantial timing variability, so these runs cannot establish a causal speedup. Staging later sections did not solve the opening cost. Next isolate the initial header and education geometry in a controlled trace with a fixed power profile. Do not reserve guessed section heights that shift deep links or suppress the observer.

## P05 · Movement

85 requestAnimationFrame intervals per direction per warm cut. Frame timing is measured separately from the 25 fps review recording.

| Cut | Forward p95 ms | Reverse p95 ms | Worst ms either way |
| --- | ---: | ---: | ---: |
| Workspace | 16.9 | 16.8 | 17.0 |
| School column | 17.2 | 17.1 | 50.1 |
| Monitor | 17.3 | 17.0 | 17.6 |
| Field edge | 16.9 | 17.1 | 66.8 |
| Gallery | 16.9 | 16.8 | 17.3 |

Median 16.6–16.7 ms. Two of 850 intervals exceeded 50 ms, both forward, with no observed long tasks inside those warm motion windows. A frame gap and a main-thread task measure different things. The emulated mobile scroll measured 100 intervals with 16.9 ms p95. Sixteen sampled anchor offsets matched the 75 px header. This does not establish physical-phone frame rate.

## P08 · Short route and mode cycles

[48-cycle Windows run](phase-13/after/cycles.json) · [sampler](phase-13/cycles.cjs). One fresh test browser, 222.22 seconds through the final sample, nine chapter seeks per iteration, stills on/off, Work and Journey return to skills, settle and collect garbage. Exclude the initial opening from the like-for-like comparison. All 48 returns had one document, 1,057 DOM nodes and 239 event listeners. Post-collection JS heap ranged from 3,457,408 to 3,489,008 B. Cycle 1 to 48 changed from 3,471,168 to 3,475,124 B. Separate three-pass route scans also held one document, 1,004 nodes and 228 listeners.

| Process working set, MiB | Cycle 1 | Observed range | Cycle 48 |
| --- | ---: | ---: | ---: |
| Renderer | 228.83 | 211.20–233.29 | 224.32 |
| GPU process | 329.49 | 199.70–346.56 | 344.48 |
| Browser | 135.70 | 135.70–142.96 | 142.80 |

The stable DOM, small collected-heap range and fluctuating process footprint support **PASS for the original short-cycle criterion**. The GPU working set is substantial. This process metric excludes a definitive measurement of dedicated graphics memory. No hours-long leak guarantee, mobile thermal conclusion, public CDN validation or field INP claim. P04 remains untested. P06 and P10 remain blocked.
