# Journey correction for visual review

This local review supersedes the Chapter 5 recording. The first Digital Twin view is the endpoint. No further chapter work or public release is authorized.

## What failed

In the supplied 25.73 s recording, VIT was present at 10.37 s. Planting appeared at 10.60 s under Education, still visible at 11.85 s. The redundant desk appeared by 12.10 s. The opening also composited the empty photo frame and portrait at 3.64 s.

I ran the preserved Chapter 4 build and rejected rice build in Chrome at 1536 × 782. At scroll Y 1956, with the same VIT source, the earlier build painted just VIT. The rejected one painted both VIT and rice. The full-size rice element was paused at frame zero, with its parent still marked waiting. Its explicit visibility overrode inherited hidden visibility. The overscanned track already extended one screen above its section. Jumping from field to VIT could also skip the creator paint callback, leaving the fixed project copy in the world state. The earlier geometry and seek checks missed the compositor output.

## Corrections

- [Director](../../src/journey/director.ts) and [timeline](../../src/journey/openingTimeline.ts) resolve the owner and camera from the same measured scroll position. The header, portrait player, campus layers and creator stage consume it. Preloading can no longer activate a scene. Fixed layers receive exit updates across jumps. Hidden groups suppress descendants even if a child sets its own visibility.
- [Opening](../../src/journey/Passage.tsx) uses opaque cuts from portrait through three campuses. The two obsolete sets are absent from motion and static modes. Old #workspace and #library bookmarks lead to Akshara and the engineering desk respectively. The VIT research context and public excerpt remain available in stills. The original campus media and individual controls are retained. An automatic clip cues to its first frame off screen. Manual pauses retain the paused image. The shortest fly-through, Happy Valley, plays at 0.8×. The files still loop natively and long holds can reveal the source clips' unmatched endpoints.
- [Camera](../../src/journey/engineeringCamera.ts) and [creator](../../src/journey/CreatorChapter.tsx) project a single full-resolution plane onto the desk monitor. It scales down into the bezel and reaches 1:1 CSS size at the field. The mobile approach previously enlarged a small composited texture. The first image now stays on the same surface. No second landscape is visible during the hill cut. The approved rice clip retains its original internal seasonal edits. Planting, growth, maturity and harvest use the decoded delivery frame, starting at frames 0, 53, 143 and 184.
- The first correction recording exposed missing desk pixels for one frame and a pale valley frame at entry. The desk, maps and poster now request decoded images in advance. The valley waits for decode, with synchronous painting requested at first use. No transition overlay covers a delayed load.
- The shared Screen component virtualizes media. The later Caption and Closing tracks stay within their own ordinary sticky bounds. Caption's second layer is controlled by group opacity, and the gallery window is clipped inside its aperture. Neither uses the extended creator track or the farm video. The legacy portfolio, project pages, recruiter content and public assets were left intact.

## Reproducing the review

From the repository root, build with `npm run build -- --outDir .tmp-continuity-fix/approval`. Run `node docs/continuity-review/check.cjs` for scene checks. Pass the build directory, then `profile` and a label for Chrome trace collection, or `record` and one of `normal`, `slow`, `rapid` for two viewport recordings. The script uses installed Chrome and the existing local Playwright toolset. Set PLAYWRIGHT_PATH to a Playwright module and PLAYWRIGHT_BROWSERS_PATH to the browser tools directory on another machine. Run `node docs/continuity-review/frames.cjs` with FFMPEG pointing to FFmpeg to flag changes for frame inspection.

The recordings use scripted native scroll positions, including a reverse pass. They are 25 fps browser captures. Browser traces are separate runs without recording. The mobile view is touch-enabled Chrome emulation, not physical hardware. Rapid scrolling deliberately skips reading time. No artificial scroll delay is applied.

## Rendered review and limitations

| Scroll speed | Desktop 1536 × 782 | Emulated phone 390 × 844 |
| --- | --- | --- |
| Normal | [Film](recut/desktop-normal.webm) · [Frames](recut/desktop-normal.jpg) | [Film](recut/mobile-normal.webm) · [Frames](recut/mobile-normal.jpg) |
| Slow | [Film](recut/desktop-slow.webm) · [Frames](recut/desktop-slow.jpg) | [Film](recut/mobile-slow.webm) · [Frames](recut/mobile-slow.jpg) |
| Rapid | [Film](recut/desktop-rapid.webm) · [Frames](recut/desktop-rapid.jpg) | [Film](recut/mobile-rapid.webm) · [Frames](recut/mobile-rapid.jpg) |

Each run moves forward to Digital Twin, then reverses. The normal forward shot durations in seconds were 1.56, 1.95, 1.95, 2.25, 2.82, 8.55 and 1.59. Slow uses 1.55× those durations, rapid uses 0.28×, and reverse takes 75% of the respective forward duration. The menu stays visible. The monitor subject and visual plane stay registered at the field entry. A paused frame zero is expected until the first crop cue advances. The footage was preserved, including its internal edits. Rapid scrolling is a stress test, not a reading pace.

The [raw order logs and pixel scans](recut/) accompany the videos. I used frame differences to locate candidate seams, then inspected rendered frames at the changes. A clock interruption affected a preliminary recorder. One early desktop recording briefly repeated campus frames out of order under load even though scroll ownership remained monotonic. It was superseded by a clean uninterrupted run. The recordings cover the motion path. A subsequent correction confined to the stills toggle measures the new header before restoring the bookmark.

## Trace measurements

Chrome 160.0.8195.45, local Vite production preview, WebGL disabled, no artificial network or CPU throttling. Each trace traversed the same anchors with fixed time per segment, then returned in 3.3 seconds. The older build passes through two additional sets. One matched pair per viewport is diagnostic evidence only. Machine load varied substantially between runs. An earlier desktop baseline had a 16.8 ms p95, so the slower baseline below is not a repeatable speedup claim.

| Metric | [Old desktop](recut/baseline-desktop.json) | [Corrected desktop](recut/corrected-desktop.json) | [Old mobile](recut/baseline-mobile.json) | [Corrected mobile](recut/corrected-mobile.json) |
| --- | ---: | ---: | ---: | ---: |
| rAF p95, ms | 48.7 | 16.8 | 17.1 | 16.9 |
| Largest interval, ms | 300 | 116.6 | 50.6 | 100 |
| Intervals above 40 ms | 39 | 4 | 1 | 4 |
| Layout shift entries | 14 | 0 | 4 | 0 |
| VIT video frames dropped / total | 13 / 29 | 0 / 53 | 11 / 28 | 0 / 52 |
| Rice seek p95, ms | 30.6 | 10.0 | 19.7 | 7.9 |

The corrected traces still show missed compositor frames near the desk cut at about 4.2 s and on return. These are separate from the video element counters. The slowest recorded image decode was 49.3 ms on desktop and 13.9 ms on mobile. Main-thread layout and animation callbacks peaked below 9 ms in both corrected runs. Timing alone cannot attribute every stall to decoding. There is one application scroll director and no continuous second camera clock. The test harness also requests animation frames to drive the scroll. Decoding, native playback and compositor scheduling remain asynchronous. Expect possible hitches under load, especially on rapid changes of direction. The worst mobile interval increased in this pair. No physical phone, battery, browser compatibility or guaranteed frame rate claim is made.

Full local trace files are under `.tmp-continuity-fix/accepted-run/{baseline,corrected}/` as gzip-compressed Chrome traces. The local folder name denotes the recording batch. Visual approval remains pending.

## Functional results

- Production build and TypeScript lint passed. The test suite passed 20 tests. The earlier camera math tests for archived sets are not visual acceptance evidence.
- [Desktop](recut/desktop-checks.json) and [emulated mobile](recut/mobile-checks.json) each passed 77 checks on the final build. These include forward and reverse scene ownership, real loop playback, keyboard pause and resume, direct jumps, retained anchors, stills toggling and forced VIT media failure. Desktop restoration originally landed six pixels early because the header shrinks from 75 to 69 px. The corrected toggle restores VIT in both viewports.
- [Separate regression run](recut/regression.json) passed 58 checks including all 15 project pages, the root portfolio, recruiter isolation, approved résumé bytes, native wheel and touch input, the farm media fallback and reduced motion. This run preceded the final campus cue and header-toggle changes. All 88 public files in the final build matched both the repository and the preserved rice candidate byte for byte.
- [Desktop cut inspection](recut/desktop-normal-cuts.jpg), [rapid mobile cuts](recut/mobile-rapid-cuts.jpg), [slow mobile cuts](recut/mobile-slow-cuts.jpg). No sampled wrong-campus overlay or blank desk or valley frame remained. The frame scan flagged no low-contrast frame after the first second. That threshold alone cannot prove smoothness. This is a local visual review candidate only.
