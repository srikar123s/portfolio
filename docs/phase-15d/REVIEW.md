# Chapters 1–3 continuity review

The local candidate is at [localhost](http://127.0.0.1:4190/journey). It uses the approved portrait, four campus photographs and three campus clips from the previous candidate. All 28 files in the two opening media directories, including quality variants, match the Phase 15C production output by SHA-256.

## What the 55-second recording exposed

The supplied 55.30-second desktop recording shows the workspace and Origins copy drifting toward the navigation, Happy Valley's heading appearing while Akshara is still visible, and study-desk copy returning over the M.G.R. Block on reverse scroll. The comparison below reproduces the school handoff at the same relative scroll position on the earlier and current local production builds. The revised sequences go from the portrait through the study desk to the existing Chapter 4 entry, then all the way back.

- [Before and after at the school handoff](../../.tmp-phase15d/qa/before-after.jpg)
- [Desktop recording](../../.tmp-phase15d/qa/desktop-continuity.webm) · [Desktop frames](../../.tmp-phase15d/qa/desktop-keyframes.jpg)
- [Mobile recording](../../.tmp-phase15d/qa/mobile-continuity.webm) · [Mobile frames](../../.tmp-phase15d/qa/mobile-keyframes.jpg)
- [Early Akshara reveal inside the paper mount](../../.tmp-phase15d/qa/mobile-memory-frame.jpg)

## Scene changes

| Moment | Treatment |
| --- | --- |
| Portrait to desk | The portrait keeps its position and full approved loop. A light-to-shadow edge travels toward the workspace window on desktop and up the frame on portrait screens. The introduction leaves before the edge moves. The workspace title enters with the desk. |
| Desk to Origins | The physical frame keeps its existing camera move. The paper leaf starts opening earlier so the original Akshara photograph appears through the aperture during the approach. The Origins title enters when the photograph fills the shot. |
| Origins to Akshara | The original photograph and abbreviated school-years introduction establish the location. The Class X milestone introduces the existing motion view, dates and aggregate. Framing and grading are adjusted by the display layer and the disclosure follows the media shown. |
| Akshara to Happy Valley | A moving paper edge separates the two campuses. The outgoing plate recedes slightly behind it. Happy Valley first appears as the original mounted panorama and its dates and playback controls wait until the incoming frame is established. |
| Happy Valley to VIT | The existing panorama gives way across a stone-toned edge to the VIT entrance monument, marked University · Sep 2022. The monument print has restrained lateral and scale movement. Its lettering and proportions are retained. |
| VIT entrance to M.G.R. Block | The print moves behind an architectural edge and the existing M.G.R. footage takes over, with the central entrance serving as the visual point of continuity. The degree and campus controls enter after the cut. |
| M.G.R. Block to study desk | A warmer architectural edge carries the shot into the existing sunlit study desk. The research and patent application link enter with the desk. Their exit is timed before the Chapter 4 entry. |

The revised composition keeps the important headings readable and gives each move its own beat. The original campus photos and approved motion have different camera positions, daylight and focal lengths. Those differences remain visible, especially when the Happy Valley panorama gives way to the moving view and when the VIT monument hands off to the M.G.R. Block. The recorded cuts use a paper or architectural edge to carry those differences. The study desk remains labeled as illustrative, and the mobile portrait and campus compositions use taller crops of the same assets.

## Verification

- Browser assertions cover forward, reverse and direct jumps, heading position, identical transition states in both directions, unavailable campus media, the reduced-motion photo view, keyboard navigation and Journey media exclusion from Work. [Desktop, tablet and phone assertions](../../.tmp-phase15d/qa/checks.json) · [Direct entry and touch](../../.tmp-phase15d/qa/direct.json)
- Route regression covers all 15 case studies at both their direct and legacy URLs, six original anchors and all eight approved PDF URL forms. The axe run reported zero findings across its 23 checked states. [Routes and document checks](../../.tmp-phase15d/qa/routes.json) · [Axe](../../.tmp-phase15d/qa/axe.json)
- Evidence was collected in Chromium with WebGL disabled on Windows. Desktop and mobile recordings use the same controlled pointer-free scroll route. The phone and tablet were emulated. Physical phone and spoken screen-reader review remain untested.

## Performance

One matched cold and warm pair per build and viewport in Chrome 160 on a Windows i5-1235U. The desktop used loopback without throttling. The emulated phone used 120 ms latency, 1.5 Mbps down and 0.75 Mbps up. Each load was observed for 5.6 seconds after the poster decoded.

| View | Cold LCP before → after | Warm LCP before → after | Cold bytes before → after | Cold CLS before → after |
| --- | --- | --- | --- | --- |
| Desktop (1440 × 900) | 556 → 472 ms | 456 → 436 ms | 1,394,153 → 1,395,384 | .0026 → .0026 |
| Phone (390 × 844) | 2,748 → 2,780 ms | 1,088 → 1,032 ms | 586,371 → 587,602 | .0035 → .0035 |

The 95th-percentile frame interval through the school cut was 17.0 ms forward and 16.8 ms backward on both builds, measured over 100 intervals per direction. The revised cold load reported tasks of 55 and 58 ms on desktop and 60 ms on the emulated phone, compared with none in the earlier cold runs. These are single-run observations. [Raw profile](../../.tmp-phase15d/qa/performance.json)

All four 4K videos were observed wrapping during playback. Phone Auto used the standard portrait without a 4K request, and the original photographs remained usable when motion was disabled. [Playback and fallback evidence](../../.tmp-phase15d/qa/loops/verify.json)

## Local review and recovery

The production candidate is in `.tmp-phase15d/candidate`. The earlier local build stays in `.tmp-phase15b/4k-build` for comparison or recovery. To open the earlier build alongside the current preview, run `npm run preview -- --host 127.0.0.1 --port 4191 --strictPort --outDir .tmp-phase15b/4k-build` and open [the earlier Journey](http://127.0.0.1:4191/journey). This work ends at local visual review.

