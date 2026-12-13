# Performance audit

Windows desktop with a 12th Gen Intel Core i5-1235U, headless Chrome 160.0.8195.19 and the fresh production preview. WebGL disabled. Desktop used 1440×900 at DPR 1. Mobile emulation used 390×844 at DPR 2, 120 ms latency, 1.5 Mbit/s downstream and 0.75 Mbit/s upstream. Each row is one local cold/warm pair. The fresh candidate build has a different shell hash from the earlier clean archive. [Raw Resource Timing and Chromium results](phase-11/evidence/measure.json)

| Entry | Cold/warm transfer | Cold/warm LCP | Cold/warm CLS |
| --- | ---: | ---: | ---: |
| Desktop Work | 271,727 / 3,900 B | 1,288 / 388 ms | .00098 / .00071 |
| Desktop Journey | 595,637 / 5,400 B | 964 / 496 ms | .00048 / 0 |
| Throttled Work | 271,727 / 3,900 B | 1,368 / 648 ms | .00090 / 0 |
| Throttled Journey | 519,797 / 5,700 B | 1,632 / 820 ms | .00979 / .01033 |

Work stayed below 500 kB. The Journey shell transferred 443,065 B before scene media. Its initial desktop poster transferred 152,572 B, below the 500 kB first-poster target. A representative full desktop traversal transferred 2,047,019 B. Work did not request the Journey JS or scene imagery. Vite reported 73.19 kB gzip for the 230.9 kB shared entry JS, 12.33 kB gzip for the 46.47 kB Journey chunk and about 0.85 kB gzip for the 2.81 kB Work chunk. Those build figures exclude dependent chunks, fonts and poster images. The table measures transfer instead.

The four signature moves and ridge transition each ran 85 measured animation-frame intervals in both directions after assets warmed. Every measured pass had 16.8 ms p95, with a 17.0 ms largest interval and no long tasks during those sampled windows. The touch stills scroll had 16.8 ms p95 over 100 intervals. These are browser scheduling observations. The recorded video itself ran at 25 fps, and neither metric confirms physical presentation, mobile power use or field frame rate.

**Cold Journey remains the main measured performance problem.** The desktop cold run recorded 297 ms and 105 ms tasks. Throttled mobile recorded 261 ms. Both exceeded the brief's main-thread concern threshold, despite LCP meeting the local proxy. Earlier trace points to layout as the dominant cost. Fresh profiling reproduces the symptom and does not establish a single root cause. Multiple component observers and RAF consumers, together with a fully mounted Journey document, are concrete investigation points. [Phase 9 trace](phase-9/diagnostics.json)

Four repeated full Journey/camera-stills switches held at one document, 924 nodes, 222 listeners and eight image elements. JS heap moved from 3.82 to 4.27 MB in the recorded snapshots. Three navigation loops held one document, 896 nodes and 218 listeners, with heap between 3.23 and 3.32 MB. The audit observed no rising document/listener count in these short loops. Process memory, GPU residency, long-duration leaks, hardware battery and thermal load, field LCP/CLS and INP are unverified.
