# Phase 9 · Production profile

December 13, 2026. Windows host with a 12th Gen Intel Core i5-1235U. Headless Chrome 160.0.8195.19 loaded the production Vite preview over loopback with WebGL disabled. Browser Resource Timing provided the same-origin transfer sizes, including the navigation entry. The application made no external font requests. Byte totals include the browser's accounting for response overhead and cache revalidation. The profile samples an initial settled visit, after fonts and a short observation interval. [Per-request measurements](measure.json)

| Entry | Cold transfer | Warm transfer | Cold / warm LCP | Cold / warm CLS |
| --- | ---: | ---: | ---: | ---: |
| Desktop Work | 271,710 B | 3,900 B | 768 / 364 ms | .00192 / .00071 |
| Desktop Journey | 595,619 B | 5,400 B | 816 / 452 ms | .00048 / 0 |
| Mobile Work | 271,710 B | 3,900 B | 1,304 / 660 ms | .00090 / 0 |
| Mobile Journey | 519,779 B | 5,700 B | 1,632 / 788 ms | .00979 / 0 |

Desktop was 1440×900 at DPR 1. Mobile was a 390×844 touch viewport at DPR 2, with 120 ms latency, 1.5 Mbit/s down and 0.75 Mbit/s up. CPU timing came from the laptop for both configurations. Each row used a new cache context, then a second navigation to the same entry through a blank page in that context. One cold/warm pair per row supplies a lab sample. Field percentiles and INP remain unmeasured.

The V2 initial budgets are 500 kB for Work, 700 kB for the Journey shell and 500 kB for the first poster. Work loaded zero scene requests. The Journey shell used **443,047 B**. The desktop desk used **152,572 B** transfer. The phone desk used **43,604 B** and native lazy loading fetched the nearby **33,128 B** school plate. The complete measured desktop traversal through 16 anchors transferred **2,047,001 B** across 33 same-origin entries, including the shell. User-triggered PDFs, audio and alternative terrain layers are additional. The phase-1 build’s 135.69 kB gzip figure covered emitted HTML/CSS/JS for the earlier site. It excluded fonts and used a different aggregation method. [Phase 1 baseline](../BASELINE_CHECKS.md)

## Motion and main-thread work

Each desktop cut was traversed with 85 animation-frame intervals forward and 85 backward. The camera assets were warm. The video recorder was off during timing. These are browser scheduling intervals. They do not measure panel refresh, physical input latency or compositor presentation on a phone.

| Cut | Forward p95 | Reverse p95 | Worst interval either way |
| --- | ---: | ---: | ---: |
| Opening into paper | 16.8 ms | 16.9 ms | 16.9 ms |
| School jamb | 16.9 ms | 16.8 ms | 33.1 ms |
| Monitor into farm | 16.8 ms | 16.8 ms | 17.3 ms |
| Farm ridge into valley | 16.9 ms | 16.8 ms | 17.3 ms |
| Gallery into horizon | 16.9 ms | 17.0 ms | 17.2 ms |

The 850 desktop intervals had a median of 16.7 ms on each pass. No main-thread long task was observed during those measured cut windows. The mobile stills scroll returned p95 16.8 ms over 100 intervals on this host. A separate 1366×768 session produced the 15.76-second browser recording at 25 fps. It includes forward, reverse and jumps. Five cut samples had identical pixel hashes across direction. At the sixth, the doorway, 57 pixels differed by one channel level out of 376,251 pixels with identical camera state. [Recording](motion.webm) · [Pixel check](door-raster.json)

**Cold Journey startup remains the main performance concern.** The load sample recorded desktop tasks of 279 and 88 ms, and a throttled-mobile task of 272 ms. Desktop Work recorded one 56 ms task. In a separate traced cold desktop load, a 259 ms task contained 209 ms of layout and 36 ms of style update. A second 94 ms task contained 89 ms of layout. Font loading and the mounted document are present in this run. The trace does not isolate a single component as the cause. Measure startup input responsiveness on a physical lower-tier phone before accepting this cost. [Trace summary](diagnostics.json)

## Repeated navigation

Four complete Journey traversals with a stills/camera toggle each ended at one document, 924 DOM nodes, 222 JavaScript listeners and eight image elements. Post-GC used JS heap rose from 3.82 to 4.26 MB. Three separate Work → index → case → Journey cycles ended at one document, 896 nodes and 218 listeners. Their post-GC heap was 3.23–3.24 MB. [Measurements](measure.json)

A separate 24-cycle soak sampled eight chapter positions and both modes per cycle. Each checkpoint retained one document, 931 nodes and 230 listeners. Used JS heap rose from 3.72 MB on pass 1 to 4.44 MB on pass 16 and 4.48 MB on pass 24. The counters stayed flat while heap growth slowed. Decoder caches, process RSS, GPU allocations, thermal changes and longer sessions remain unmeasured. [Soak results](diagnostics.json) · [Reproduction script](diagnostics.cjs)

