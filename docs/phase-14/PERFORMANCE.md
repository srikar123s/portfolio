# Performance and startup audit

Chrome 160.0.8195.19 on an Intel Core i5-1235U, Windows, headless, local Vite production preview. WebGL disabled. Desktop 1440 × 900 at 1×, no throttle. Mobile emulated 390 × 844 at 2×, 120 ms latency, 187,500 B/s down and 93,750 B/s up. No CPU throttle. No power, temperature or physical-device measurements.

## What changed

The first trial fetched 920,816 bytes before interaction. It also recorded CLS 0.13119. The initial geometry appeared before its first registration. Hiding unregistered stage children during a diagnostic reduced that contribution from 0.12856 to 0.00417. The final layout initializes header geometry and reveals the registered frame, defers the remaining timeline across two frames on unqualified entry, and requests insert imagery on intent, first scroll or after 2.2 seconds. Bookmarks bypass the staging delay. Offscreen photo sets unmount with a 1200 px prefetch margin. The static edition, document controls and accessible project links are independent of that observer. The progress meter follows scroll. Slow-frame samples reset between still and camera modes. An early stress run failed to uncheck stills. The corrected run completed all four cycles.

| Local route | Cold LCP | Warm LCP | Cold CLS | Initial transfer |
| --- | ---: | ---: | ---: | ---: |
| Work desktop | 456 ms | 372 ms | 0 | 164,546 B |
| Work emulated mobile | 1544 ms | 684 ms | 0 | 164,546 B |
| Journey desktop | 512 ms | 368 ms | .00263 | 379,898 B incl. poster |
| Journey emulated mobile | 2244 ms | 724 ms | .00166 | 287,216 B incl. poster |

Work, warm measurements, motion and memory come from the [full benchmark](qa/measure.json) before the final studio/gallery phone framing and poster selection changes. [Extended measurements](qa/extended.json) cover the final build. Journey cold values above use the longer observation, and initial bytes are the extended total less the three subsequent inserts. The short mobile benchmark's 1576 ms text paint omitted the late poster. Waiting for desk decode plus another 5500 ms exposed [2772 ms for the wide mobile poster](qa/wide-extended.json). The 960-wide variant selected on Medium reduced the poster transfer from 152,572 to 59,890 bytes. Totals including the next insert were 681,462 B desktop and 588,780 B mobile. High still uses the 1536-wide plate. No movie is decoded on a visitor's device. The recruiter request set excluded Journey assets. Each extended LCP is a single observation, with the IMG as final candidate.

## Cold-entry investigation

[First trial](initial-paired-trace.json), [intermediate trace](mid-paired-trace.json), [staged comparison](paired-trace.json), [untraced comparison](paired-lab.json). The intermediate first layout involved 193 dirty objects. After staging, first layout samples involve 120. The largest candidate native layout in the last four trace pairs was 59.8 ms over 258 objects, inside a 67.8 ms task. The maximum layout with a Journey script caller was 0.1 ms. The historical 86 ms forced layout has a different cause. No claim that staging eliminates cold blocking.

Four alternating pairs per protocol used fresh contexts, 1300 ms post-font observation with tracing, 550 ms without. Median traced renderer peak was 42.8 ms before and 57.35 ms on the candidate. The untraced baseline recorded one 55 ms task in four entries. The candidate recorded 50, 57 and 65 ms across three of four entries. Median untraced LCP was 452 ms before and 458 ms after. Browser workload varied markedly between sessions. The large change between intermediate and final traces also affected the baseline. P07 remains partial. Next isolate Windows first-use text shaping and native layout with a controlled hardware profile. Recheck the later creator mount without compromising immediate anchors.

## Motion and lifetime

* 85 requestAnimationFrame intervals per cut per direction, five warm cuts. Medians 16.7 ms, p95 16.8–16.9 ms, maximum 34.6 ms entering the field. No 50 ms long tasks during these samples. This measures callback cadence, not screen presentation. Simulated mobile opening recorded median 16.7, p95 16.9 and maximum 50 ms over 100 intervals.
* 16 direct anchors matched their declared margins. Four full traversals with still/camera switching ended at 1 document, 1,002 nodes, 227 listeners and five images each. Collected JS heap went from 4.15 to 4.60 MB, so a slow leak cannot be excluded. Three cross-route cycles ended at 1 document, 1,012 nodes and 225 listeners each with 3.40–3.41 MB JS heap. No dedicated GPU allocation counters, native Safari, physical Android or iOS, or field p75.
* The attached films are separate real browser captures under automation. Encoding competes for CPU and is excluded from the warm cadence samples. The five-cut film includes jumps. Desktop and mobile full runs include the four map layers, project dialog and evidence viewer.
