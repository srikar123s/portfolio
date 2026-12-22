# Chapter 5 AgroNexus AI · Rice sequence review

The supplied clip now supplies Chapter 5. The Chapter 4 study desk still uses the approved artwork and bezel geometry. Its monitor shows the first edge-clear rice frame, which is also the opening frame of the full-screen film. Scrolling drives the camera and the media timestamp independently of wall-clock playback. The film's final harvest frame holds on the distant hills before a foreground branch motivates the cut to the existing Digital Twin valley at `#terrain`.

## Local review recordings

- [Desktop 1440 × 900](desktop-rice-lifecycle.webm)
- [Emulated mobile 390 × 844](mobile-rice-lifecycle.webm)

Both recordings show the desk, monitor approach, planting, growth, maturity, harvest, valley and reverse traversal. [Desktop planting](desktop-planting.jpg) · [Mobile harvest](mobile-frame-208.jpg) · [Before the valley cut](desktop-ridge-before.jpg) · [After the valley cut](desktop-ridge-after.jpg)

## Source and delivery

The supplied `gemini_generated_video (3).mp4` remains at its original location. SHA-256 is `9dffe2db587e3e3af11c6ae43063c608e674842d08d74c4cb423eeed6396c7e9`. The input contains 240 frames at 24 fps. Frame 19 still shows the generated frame edge. Frame 20 is the first clean agricultural image at 0.833 seconds. The silent 220-frame delivery starts there and runs for 9.167 seconds. The original internal seasonal transitions and corner mark remain in the source imagery. The website adds no speed ramp or zoom during the field sequence.

| Public asset | Dimensions | Bytes |
| --- | --- | --- |
| [Desktop H.264](../../public/journey/agronexus/rice-lifecycle.mp4) | 1280 × 720 | 4,567,835 |
| [Compact H.264](../../public/journey/agronexus/rice-lifecycle-mobile.mp4) | 960 × 540 | 2,496,656 |
| [Opening frame](../../public/journey/agronexus/rice-entry.webp) | 1280 × 720 | 157,214 |
| [Final harvest frame](../../public/journey/agronexus/rice-harvest.webp) | 1280 × 720 | 127,250 |

The H.264 copies are fast-start with a 10-frame keyframe interval for seeking. The desktop copy preserves source resolution. The compact copy downsamples for phone delivery. The opening and harvest stills come directly from the desktop delivery frames. On portrait viewports, the fixed entry crop keeps the planter in view. A small horizontal reframe during maturation keeps the harvest worker visible. The landscape artwork remains illustrative and carries no claim about a real farm or field outcomes.

## Caption cues

| Visible stage | Source timestamp | Delivery timestamp | Project scope |
| --- | --- | --- | --- |
| Planting | 0.833 s | 0.000 s | District, season and soil inputs for screening |
| Green growth | 3.042 s | 2.208 s | Seasonal climate context and agronomic ranking rules |
| Golden maturity | 6.792 s | 5.958 s | Recorded cultivation tasks and field observations |
| Harvest | 8.500 s | 7.667 s | Linked harvest observations and documented ADIE-1 and harvest-feedback contribution |

Text changes when the corresponding frame has decoded. The existing case study is the primary link. The previous evidence and method fragments still resolve in the cinematic scene. The detailed district lookup and evidence panels remain available in the still reading layout. [Evidence ledger](../CONTENT_LEDGER.md#phase-7a-agronexus-evidence-review) · [Published content](../../src/data/agronexus.ts)

## Verification and scope

[Browser results](verification.json)

Local Chromium verification covers native wheel and emulated touch, exact reverse seeks and caption consistency, the matched monitor crop, the terrain handoff, failed delivery, reduced motion, all 15 project routes, recruiter isolation, the original route and the résumé. The mobile measurements are an emulation on the desktop host. No physical phone or public preview was tested.

The production build, TypeScript lint, 19 unit tests, 58 focused browser checks and 42 opening continuity checks passed. All 37 protected opening and desk media files and public PDFs matched the previous build byte for byte. The measured monitor-to-film crop difference was at most 0.07 CSS pixels on desktop and 0.21 CSS pixels on the emulated phone. Both results compare bounding geometry just before and after the cut.

| Local Chromium measurement | Desktop | Emulated mobile |
| --- | --- | --- |
| Initial decoded frame from direct entry at the desk | 1,634 ms | 1,169 ms |
| Sampled warm seek and cue confirmation | 33–49 ms | 25–34 ms |
| 95th-percentile frame interval during the test scroll | 16.8 ms | 16.8 ms |
| Video bytes transferred in the test | 4,568,181 | 2,497,002 |

The preceding approved desk build remains at `.tmp-chapter4/candidate`. The Chapter 5 candidate is at `.tmp-agronexus-film/candidate`. Rollback is a switch back to the preceding build. The [local preview](http://127.0.0.1:4193/journey#skills) served the tested build and returned HTTP 206 for a video byte-range request. No public deployment was made.
