# Journey scrolling review

The build keeps all approved video files, photographs, copy, camera endpoints and section heights. Tested locally. No publication or deployment.

## Method

Chrome 160, local Vite production preview, 4K video selected. Chromium ran headlessly. The four looping portrait and campus sources reported 3840 px decoded width. Existing project films stay at their approved source sizes. No physical 4K display or phone was evaluated.

- `review.cjs` moves through the whole document on animation frames, then returns, at 16 seconds each way for desktop, 12 for UHD and 11 for mobile. It logs the browser's animation frame intervals, video quality counters, seeks, play events, scene names, layout shifts and direction of scroll and desk scale. The script advances against elapsed time, so a stall can skip part of a shot. This is a stress sweep, not a native touch gesture.
- `wheel.cjs` sends 96 px wheel steps at about 105 ms intervals through the desk and the doorway in both directions. Peak step measures maximum absolute change in scale between painted samples. Smaller steps at identical endpoints reduce the visible stepping. This is independent of frame rate.
- `handoff-desktop-trace.trace.gz` contains the initial Chrome trace. A 650 ms gap near Happy Valley occurred despite only one observed 68 ms main-thread long task across this pass. Media startup and waiting events clustered around campus changes. Timing does not isolate one driver or decoder as the sole cause.
- Recordings are separate from unrecorded tests. The desktop recording uses 1440 × 900 and the phone emulation uses 390 × 844. Inspect [before](handoff-desktop-film.webm), [after](final-desktop-film.webm) and [mobile](final-mobile-film.webm). [Desktop frames](final-desktop-film.jpg) and [mobile frames](final-mobile-film.jpg) sample the recordings. The recording begins at navigation, including the initial browser document.

## Changes

- The director still uses native scrolling. It spreads large mouse wheel impulses over several paints within the same pinned camera track. It never writes the browser's scroll position. Cuts, direct navigation, touch, fine scrolling and reduced motion retain direct positioning. Changes in direction have no momentum queue.
- The original campus photographs remain available on reverse cuts. A single neighboring video is prepared based on direction and distance. A small direction threshold prevents decoder churn from trackpad noise. The previous active player pauses before the next starts. Disconnected players release their source after their position is saved.
- The engineering desk camera remains registered as the rice video comes and goes. Farm and valley decoding begins closer to the appropriate shot. The film and closing controllers avoid unchanged DOM writes. The doorway refreshes at its last displayed scroll position if the landscape loads late.
- Tested warming all three campus players simultaneously and rejected it. That pass dropped 49 of 226 reported UHD video frames and demanded all three files before reaching the first school.

## Measurements

The peak scale change at the engineering desk fell from 0.25621 to 0.04660 and at the doorway from 0.43031 to 0.08065. The number of distinct scale changes increased from 18 to 134 and from 16 to 119 respectively. The wheel test settled back to the initial scale in both tracks.

The following unrecorded runs used the same route, speeds and selector on both builds. P95 and longest gaps are in milliseconds. Drops are the browser's sampled dropped / total video frames for the four 4K sources. They exclude the scroll-seek project clips and are separate from animation timing.

| Viewport | Version | p95 | Longest | Over 50 ms | 4K drops |
| --- | --- | ---: | ---: | ---: | ---: |
|1440 × 900 | Original |17.0|416.8|26|33/250|
|1440 × 900 | Revised |16.9|333.4|39|47/271|
|390 × 844 | Original |35.5|366.7|40|14/182|
|390 × 844 | Revised |16.9|316.6|17|19/229|
|3840 × 2160 | Original 1 |66.4|533.2|54|19/158|
|3840 × 2160 | Revised 1 |66.5|433.4|61|35/193|
|3840 × 2160 | Original 2 |49.9|566.6|42|23/166|
|3840 × 2160 | Revised 2 |50.0|533.4|46|39/208|
|3840 × 2160 | Revised 3 |50.1|450.1|52|38/153|
|3840 × 2160 | Original 3 |49.9|716.6|43|18/147|

In a separate 3840 × 2160 wheel test the largest desk scale step fell from 0.09627 to 0.01997 (79% smaller), and the doorway step fell from 0.18037 to 0.03529 (80% smaller). The scale ranges stayed the same. See [before](handoff-uhd-wheel.json) and [after](final-uhd-wheel.json).

Three alternating baseline and revised UHD runs give median worst gaps of 566.6 and 450.1 ms respectively. The median p95 was effectively unchanged (49.9 and 50.1 ms). The median count of gaps over 50 ms rose from 43 to 52. Across these three runs Chrome reported 60/471 dropped video frames before and 112/554 after. The retired and new players differ in lifetime, including when they enter the sample window, so those counts should not be treated as equivalent playback durations. There is no demonstrated across-the-board 4K decode improvement. Longer uninterrupted frame delivery at UHD remains an open issue. Very fast reversals can still show an approved still before motion becomes available.

At 390 × 844 the comparable unrecorded run had 17 gaps over 50 ms, down from 40. Desktop at 1440 × 900 had 39, up from 26. Recording was tested separately. The desktop film had 22 such gaps compared with 36 in the previous film. In sampled frames, all three campuses now appear behind their own headings on reverse, where the earlier recording showed a dark background.

## Regression evidence

- `node docs/scroll-4k/check.cjs` verified chapter order in both directions, the four UHD sources, no captured script errors, no layout shifts during the sweeps, no opposing document or desk-scale movement, and the smaller desktop wheel steps.
- `controls.json` shows one active looping video in each opening scene, the expected 4K source, and identical paused time on returning to Akshara. Early players were removed at the end and in stills mode.
- The 23 browser interaction checks passed with WebGL disabled. See [results](regression/interaction.json). The [closing checks](ending/check.json) cover desktop, phone emulation, reduced motion, five milestone controls, 15 project links and byte-identical local résumé.
- Recordings and generated browser data are local review artifacts. Build and test using npm run build with --outDir .tmp-phase20/final, then run review.cjs with final desktop run 16, final uhd run 12 or final mobile run 11. For recordings replace run with film. wheel.cjs accepts final and an optional uhd argument. These scripts use the existing local Playwright tools in .tmp-phase9.

- The build, strict TypeScript lint and all 25 unit tests passed. The first run timed out while Vite loaded source modules. A full configuration rerun passed in 77 s ([log](verification.txt)). Unit tests now skip the development preview plugins and passed again in 3.2 s ([log](unit.txt)). Build and browser tests still use the project configuration.
- The local preview at http://127.0.0.1:4230/journey returned HTTP 200 and matched the tested production HTML. An independent [Edge sweep](edge-uhd-run.json) at this address with 4K selected, 3840 × 2160 and 12 seconds each direction recorded 33.7 ms p95, 283.3 ms maximum at Happy Valley, 40 intervals over 50 ms and 32 dropped video frames out of 200. This was a single run on the host outside the restricted Chrome test environment. It has no matched Edge baseline.
- Edge flagged one direction sample at the turnaround. The probe compared the first sample at the final anchor (24,792 px) with the previous forward sample taken before the last scroll write. The next sampled chapter moved back toward Milestones. No opposing desk-scale sample or layout shift was detected. The probe now resets its baseline at each direction change. The recorded data is unchanged.
