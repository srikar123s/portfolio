# Performance evidence

Local production preview, Chrome 160, desktop 1440×900, emulated phone 390×844 with touch, 4× CPU slowdown, 60 ms latency, 10 Mbps down / 4 Mbps up. Each series uses three fresh contexts and a repeat navigation in each. Capture the observer after fonts and a 2.55 s settling period. First cold sample includes DevTools tracing. The first pair also traverses the entire story in 9.5 s per direction. Other samples isolate startup. See [review.cjs](review.cjs). The last footer palette patch followed profiling and changed no timing or media logic.

## Startup

All times in ms. LCP shows median [min–max]. CLS is the sum of unexpected shifts in the capture window. Resource transfers are the median sum of Resource Timing transferSize entries excluding HTML. They can undercount in-flight media. Task columns count reported long tasks and maximum duration. Event peak is a scripted menu interaction, not field INP.

| Build | Cache | LCP | CLS median / max | kB | Tasks / worst ms | Event peak |
|---|---|---:|---:|---:|---:|---:|
| [before/desktop](before/desktop-performance.json) | cold | 592 [564–724] | 0.315 / 0.315 | 5065.8 | 3 / 87 | 40 |
| [before/desktop](before/desktop-performance.json) | warm | 508 [464–572] | 0.093 / 0.093 | 3955.7 | 0 / 0 | 32 |
| [candidate/desktop](candidate/desktop-performance.json) | cold | 528 [524–720] | 0.000 / 0.000 | 4512.4 | 4 / 78 | 48 |
| [candidate/desktop](candidate/desktop-performance.json) | warm | 492 [476–516] | 0.000 / 0.000 | 3953.3 | 0 / 0 | 32 |
| [before/mobile](before/mobile-performance.json) | cold | 1856 [1668–2008] | 0.433 / 0.433 | 2928.1 | 17 / 281 | 80 |
| [before/mobile](before/mobile-performance.json) | warm | 944 [920–1080] | 0.000 / 0.000 | 2015.3 | 1 / 53 | 40 |
| [candidate/first-run/mobile](candidate/first-run/mobile-performance.json) | cold | 2948 [2328–3316] | 0.000 / 0.000 | 2439.7 | 29 / 512 | 176 |
| [candidate/first-run/mobile](candidate/first-run/mobile-performance.json) | warm | 1328 [1064–1612] | 0.000 / 0.000 | 2012.9 | 17 / 108 | 104 |
| [candidate/mobile](candidate/mobile-performance.json) | cold | 2068 [2000–2164] | 0.000 / 0.000 | 2439.7 | 20 / 355 | 56 |
| [candidate/mobile](candidate/mobile-performance.json) | warm | 1032 [936–1048] | 0.000 / 0.000 | 2012.9 | 1 / 70 | 80 |

## Frame spacing

One forward and reverse sweep per row. Links open the corresponding cold trace, including the first cold sweep. Animation callbacks measure scheduling, not physical display presents.

| Build | Cache | p50 | p95 | worst | >33.5 ms / gaps |
|---|---|---:|---:|---:|---:|
| [before/desktop](before/desktop.trace.json.gz) | cold | 16.7 | 16.8 | 133.3 | 5 / 1121 |
| [before/desktop](before/desktop.trace.json.gz) | warm | 16.7 | 16.8 | 49.9 | 1 / 1135 |
| [candidate/desktop](candidate/desktop.trace.json.gz) | cold | 16.7 | 16.8 | 150.1 | 5 / 1106 |
| [candidate/desktop](candidate/desktop.trace.json.gz) | warm | 16.7 | 16.8 | 66.7 | 2 / 1136 |
| [before/mobile](before/mobile.trace.json.gz) | cold | 16.7 | 33.2 | 200.0 | 8 / 1064 |
| [before/mobile](before/mobile.trace.json.gz) | warm | 16.7 | 16.8 | 50.0 | 2 / 1125 |
| [candidate/first-run/mobile](candidate/first-run/mobile.trace.json.gz) | cold | 16.7 | 50.0 | 283.2 | 56 / 854 |
| [candidate/first-run/mobile](candidate/first-run/mobile.trace.json.gz) | warm | 16.7 | 50.0 | 116.6 | 74 / 808 |
| [candidate/mobile](candidate/mobile.trace.json.gz) | cold | 16.7 | 33.4 | 183.4 | 34 / 959 |
| [candidate/mobile](candidate/mobile.trace.json.gz) | warm | 16.7 | 33.2 | 183.3 | 13 / 1064 |

## Findings and remaining cost

- The short opening allowed the footer to appear before deferred chapters expanded. Reserving viewport space, prioritizing the fonts used on first paint and deferring evidence and distant image transfers removed the observed startup shift. Cold desktop transfers fell by 553 kB and mobile by 488 kB. Warm repeats still fetch video bytes. Work has no Journey requests.
- The historical 86 ms symptom reproduced at 87 ms. The desktop baseline trace contains an 82.9 ms animation callback and a 75.8 ms layout. Post-change maxima were 67.6 and 59.9 ms. Layout total for the first three seconds fell from 148.7 to 120.6 ms. These nested durations cannot be added. The largest desktop startup task still reached 78 ms. This was an improvement, not elimination.
- Mobile is the outstanding performance risk. An initial busy run, partly overlapping other QA, missed LCP (2,948 ms median). A separate repeat without the recording workload reached 2,068 ms, slower than the 1,856 ms baseline. Across all six candidate cold runs median was 2,246 ms, with two above target. The repeat trace still shows 629.2 ms cumulative layout, 273.6 ms maximum layout and a 314.3 ms function callback. Compare per-trace summary JSON adjacent to the compressed traces. Device and host load influence timings. Lower bytes and zero CLS do not establish smoother mobile playback.
- Repeated viewport measurement and font-dependent layout at chapter mount, media preparation, module execution and rendering work remain. The traces include media compositor updates but do not yield dependable displayed-frame counts or end-to-end seek latency. State-change samples in the film JSON record video current time, seeking and browser playback-quality counters. They are not a complete decoder log. Avoid claiming a root cause for every missed frame. Next investigate reading geometry across deferred sections in one measurement pass, then profile on real phones before further timing changes.
- Automatic fallback to stills for sustained slow frames, reduced-motion handling and hidden portrait suspension limit work. [Four reversal cycles](acceptance.json) ended at one document, 1,542 nodes, 307 event listeners and two video elements each. Collected JS heap increased from 8.09 to 8.21 MB. This short test cannot exclude long-session native decoder or GPU memory growth.
- No production RUM, real p75 INP, browser-native device thermal measurements, physical GPU telemetry or production CDN validation. Do not extrapolate the lab run to field users.
