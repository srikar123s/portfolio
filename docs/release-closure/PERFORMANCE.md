# Journey cold-start investigation

**P07 remains partial.** The change removes the synchronous layout attributed to the Journey director. The browser's own layout work still produces long tasks, and the paired runs do not establish a faster end-to-end cold start.

## What caused the recorded stall

The saved Phase 13 trace includes an 86.3 ms renderer task. The animation-frame callback took 82.8 ms. Inside it, the director's first `getBoundingClientRect()` call forced 72.3 ms of layout over 294 dirty objects and 9.8 ms of style recalculation. The minified trace location (JourneyPage line 2, column 689) maps to the section geometry loop in `director.ts`. A chapter mount had marked geometry dirty, then both the mount and the read could land in the same animation frame. The trace also contains a separate 89.6 ms renderer task with 67.5 ms of native layout over the first 162 objects.

The director now reobserves the root on explicit invalidation, cancels stale scheduled reads, and takes the new geometry sample when ResizeObserver delivers the browser's layout. Steady-state scroll still schedules through requestAnimationFrame. Root-size changes, font loads, viewport changes and restoration after a hidden tab retain their refresh paths. The existing chunk staging, anchors, assets and camera poses are used as before. [Source](../../src/journey/director.ts) · [Original trace summary](../phase-13/after/trace.json).

## Paired verification

Each pair used the preserved Phase 13 build and candidate in the same Chrome 160.0.8195.19 session on the same Intel i5-1235U Windows machine. Each navigation opened a fresh context at 1440 × 900 with WebGL disabled. Run order was alternated. Trace runs used a 1,300 ms post-font observation window. Separate untraced runs used 550 ms. Keep the two kinds of measurements distinct.

| Final comparison | Phase 13 | Candidate |
| --- | ---: | ---: |
| Traced runs with Journey director forced layout | 6/6 | **0/6** |
| Largest traced Journey director layout | 87.7 ms | 0 ms observed |
| Median per-entry renderer peak with tracing, 6 each | 87.1 ms | 101.9 ms |
| Long tasks without tracing, 8 entries each | 14 | 11 |
| Entries with a long task without tracing | 8/8 | 6/8 |
| Median per-entry long-task peak without tracing, counting no event as zero | 67 ms | 85.5 ms |
| Worst long task without tracing | 104 ms | 125 ms |
| Median cold LCP without tracing | 502 ms | 526 ms |
| Cold transfer | 373,764 B | 373,747 B |
| CLS | .00160 | .00160 |

The first six traced candidate entries also had no director-forced layout. In that earlier check the median traced peak fell from 112.4 to 91.6 ms. The first eight untraced pairs yielded median peaks of 100.5 ms and 99.5 ms. The sign of the end-to-end result varied across sessions. The final traces still show normal layout as high as 116.2 ms on the candidate. A separate sub-millisecond application layout and a test-harness geometry read can appear in the trace. Only the director attribution is claimed fixed.

Run `node docs/release-closure/profile.cjs 6` for tracing or `node docs/release-closure/profile.cjs 8 lab` for untraced entry metrics. These use the Phase 13 and current private build directories. [Final traces](paired-trace.json) · [Final untraced runs](paired-lab.json) · [Initial traces](first-paired-trace.json) · [Initial untraced runs](first-paired-lab.json).

## Existing route and motion benchmark

The unchanged route benchmark passed on the packaged candidate. It observed 164,312 B cold on Work, 373,747 B on desktop Journey and 264,779 B on emulated mobile Journey. Cold Journey LCP was 680 ms desktop and 2,212 ms emulated mobile. The same run observed 138 and 99 ms entry tasks on desktop and 55, 73 and 83 ms on emulated mobile. Warm entries had no tasks at or above 50 ms. These are single cold/warm pairs. [Route benchmark](qa/measure.json).

Across five warm cuts in both directions, the median frame interval was 16.7 ms and p95 was 16.8–16.9 ms. The longest sampled interval was 66.7 ms at the field edge. Sixteen sampled direct anchor offsets matched their header margins. Three repeated route passes each settled to one document, 1,004 nodes and 228 listeners. The existing Phase 13 48-cycle record provides the longer local baseline.
