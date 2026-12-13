# Performance audit · Phase 12

**The 297 ms task did not recur on the final production build.** The matching cold/warm benchmark recorded no long tasks in its entry or motion windows. A separate traced repeat still reached 55.2 ms. P07 remains partial because a single clean sample cannot establish consistent sub-50 ms work.

## Matched benchmark

The [Phase 11 data](phase-11/evidence/measure.json) and [Phase 12 data](phase-12/after/measure.json) use the same [measurement script](phase-9/measure.cjs), Windows, 12th Gen Intel Core i5-1235U, headless Chrome 160.0.8195.19, local production preview and WebGL disabled. Desktop is 1440×900 at DPR 1. Phone emulation is 390×844 at DPR 2 with 120 ms latency, 1.5 Mbit/s down and 0.75 Mbit/s up. The script records Resource Timing including transfer overhead, observes LCP, layout shifts and long tasks, waits for fonts and 550 ms, then repeats in the same browser context. Each cell is cold / warm. No splash or revised timer was added.

| Entry | Phase 11 bytes | Phase 12 bytes | Phase 11 LCP ms | Phase 12 LCP ms | Phase 12 CLS |
| --- | ---: | ---: | ---: | ---: | ---: |
| Work desktop | 271,727 / 3,900 | 164,314 / 4,200 | 1,288 / 388 | 464 / 388 | 0 / 0 |
| Journey desktop | 595,637 / 5,400 | 372,929 / 6,300 | 964 / 496 | 456 / 372 | .00160 / .00160 |
| Work emulated phone | 271,727 / 3,900 | 164,314 / 4,200 | 1,368 / 648 | 1,516 / 704 | 0 / 0 |
| Journey emulated phone | 519,797 / 5,700 | 263,961 / 6,300 | 1,632 / 820 | 2,092 / 744 | .00431 / 0 |

All four pairs met the reference LCP and CLS budgets in this run. **Cold mobile LCP regressed by 148 ms on Work and 460 ms on Journey** despite lower transfer sizes. Warm transfers increased by 300–900 B. Font and request ordering matter on this constrained connection. The final Journey shell transferred 220,357 B and the opening media 152,572 B desktop or 43,604 B mobile. Full desktop traversal transferred 1,989,583 B compared with 2,047,019 B. Direct Work fetched neither Journey camera code, posters nor audio. [Request list](phase-12/after/independent.json)

## Why startup was expensive

The old long-task observer recorded 297 and 105 ms on desktop and 261 ms on emulated mobile. That observation contains no stack. Fresh [old-build traces](phase-12/before/trace.json) showed 127.9 and 112.9 ms peak tasks with forced layout in the opening plate measurement. The first geometry read occurred with roughly 940 dirty objects. The dominant layout lasted about 93 ms. Initial script evaluation was 8.7 ms. Hiding images still produced 122.2 ms. A diagnostic opening-only layout reached 54.6 ms. The alternate type and unbalanced-text trials were slower. These are diagnostic interventions, excluded from acceptance measurements. The evidence implicates synchronous layout over the mounted document, without proving the exact composition of the historic 297 ms sample.

The old image pipeline had decode, raster and upload work. No WebGL renderer, programmable shader or mesh initialization is shipped. The final cold trace recorded 9.5 ms total script evaluation and 0.6 ms image upload. Nested event totals overlap. They should never be added together as exclusive time. The [trace driver](phase-12/trace.cjs) retains event summaries and stacks. The full compressed diagnostic traces are private under `.tmp-phase12`.

## Changes and intermediate checks

1. Replaced five independent camera schedulers with [one passive director](../src/journey/director.ts). Geometry reads precede writes. Only nearby sections are measured for painting. Visibility changes suspend scheduling. Resize, font completion and registration invalidate cached bounds. Chapter changes update React state at boundaries. Camera interpolation uses element properties. Sustained slow scrolling switches to stills with manual retry.
2. Split [later chapters](../src/journey/LaterChapters.tsx) and staggered mounting across frames. Direct hashes and explicit jumps take priority. A bookmark can still cost more than the unqualified entry. The [first profile](phase-12/profile1/trace.json) reduced the old peak to about 77 ms on its first trial. [Desktop preloading](phase-12/profile2/trace.json) helped the desktop trace but an intermediate throttled trial reached 2,788 ms LCP. Font preloads are restricted to wider screens.
3. The [intermediate build](phase-12/profile3/measure.json) with variable optical sizes measured 63 ms cold desktop and 2,476 ms phone LCP. Pinned Newsreader display weight and optical size reduced the two font files from 121,204 B combined to 47,544 B. The original variable masters and full character maps remain. Tailwind scans the application and HTML explicitly so the audit files cannot change production utility generation.
4. The [final traces](phase-12/after/trace.json) showed 34.5 and 55.2 ms peak tasks in independent cold contexts. The latter included 44.4 ms layout over 162 dirty objects. The matched observer run recorded no ≥50 ms entry tasks. A missing long-task entry is a threshold result, never a measurement of zero elapsed time.

## Motion and resource stability

| Warm move | Forward p95 ms | Reverse p95 ms | Maximum interval ms |
| --- | ---: | ---: | ---: |
| Paper | 17.0 | 17.0 | 17.4 |
| Jamb | 16.9 | 16.9 | 18.0 |
| Monitor | 17.0 | 17.1 | 17.9 |
| Ridge | 17.0 | 17.0 | 17.5 |
| Door | 16.9 | 17.0 | 17.4 |

Each direction used 85 intervals. All 850 intervals stayed below 33.5 ms. Phase 11 observed 16.8 ms p95 and 17.0 ms maximum. Emulated phone stills scrolling yielded 17.0 ms p95 for 100 intervals. These are animation-frame scheduling measurements. Captured video is 25 fps. No field presentation or physical battery result follows.

Four mode cycles held one document and four image elements. Nodes changed from 998 to 1,012 and listeners from 222 to 225 between passes two and three, then held. Heap rose from 3.97 to 4.42 MB. Three fresh route loops held one document, 1,003 nodes and 226 listeners with about 3.30 MB used heap.

The [additional 12 cycles](phase-12/after/cycles.json) traversed scenes, toggled mode, went to Work and returned to skills. After each return the browser had one document, 1,057 nodes, 239 listeners and 3.389–3.400 MB JavaScript heap after requested GC. The renderer working set ranged from 230.2 to 236.4 MB and GPU-process working set from 337.4 to 360.5 MB over about 42 seconds. Working sets can include shared pages. They do not measure dedicated graphics memory. The first visit has different content from the returning skills anchor. The short runs cannot rule out longer-term growth. P08 remains partial. Native hardware cadence, heat, OS zoom, INP, real-user percentiles, CDN compression and live cache behavior on these builds are outstanding.
