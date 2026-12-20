
# Chapters 1–4 continuity correction

[Start at the portrait in the local candidate](http://127.0.0.1:4193/journey). Visual approval is pending. The release stays local.

## Comparison with the two supplied passes

The [Phase 15D motion samples](../../.tmp-phase15d/qa/desktop-keyframes.jpg) show a school entrance first as a full photograph and then again in motion. The VIT monument has a separate framed introduction. The [Chapter 4 motion samples](../../.tmp-phase16/qa/desktop-motion.jpg) show the later studio, moving from full desk to several individually eased project positions and through the monitor. The studio itself carries forward. Its camera and the education edit changed. The final monitor approach keeps the Caption Craft copy clear of the display during the reading hold.

For the matched captures, both builds use the same browser, 1440 × 900 desktop and 390 × 844 phone viewports, stops, pacing, forward and reverse passes, and rapid out-and-back sweep. The old build still passes through the longer original education sequence between shared stops.

| View | Baseline | Candidate |
| --- | --- | --- |
| Desktop | [Forward, reverse and rapid](../../.tmp-continuity/qa/before-desktop.webm) | [Forward, reverse and rapid](../../.tmp-continuity/qa/after-desktop.webm) |
| Emulated phone | [Forward, reverse and rapid](../../.tmp-continuity/qa/before-phone.webm) | [Forward, reverse and rapid](../../.tmp-continuity/qa/after-phone.webm) |

## Editorial and technical decisions

| Handoff | Treatment |
| --- | --- |
| Portrait to workspace | Same looping portrait. The title clears first and a brief warm edge uncovers the workroom. |
| Workspace to Akshara | A restrained move across the desk leads to a direct campus cut. The separate memory-frame step and school photograph reveal are absent from moving mode. |
| Akshara to Happy Valley | One full image at a time. The old photo insert and split between the two buildings are removed. Each campus uses its existing motion and appears once with its own dates and academic record. |
| Happy Valley to VIT | A clean cut to the M.G.R. Block. The university degree and dates enter together. The earlier monument introduction has no separate stage. |
| VIT to study desk | A single cut moves from the campus exterior to the warm desk. The study plate stays in view through the approach to the studio. |
| Study desk to studio | The original study desk and studio have matching warm window light and oak doors. The foreground jamb covers the swap between those rooms. |
| Studio to AgroNexus | One continuous camera approach spans the workstation. A small fade affects the monitor interface alone as project evidence changes. The field takes over within the existing screen geometry before the Chapter 5 camera continues through it. |

The opening and studio read the same scroll sample from the existing director. Resize measurements are scheduled on that frame source. The opening disposes of the nested photo aperture and competing crop animations. The studio uses a single acceleration curve across all project stations, without per-station stops or camera rotation. Text is transformed separately from scenery, and slow rendering may lower scene detail without forcing the visitor into a different scroll position.

The three campus clips are preloaded near the relevant scene. One clip plays at a time. A clip already visited retains its time and pause state through ordinary scroll movement. Campus posters are decoded once the first campus is approached and stay available through the nearby study-to-monitor sequence. The caption and the visible campus use the same scroll sample on a rapid jump. Original photos serve as fallback when a first frame is unavailable, playback is blocked, or motion is disabled. The two former editorial landmarks still resolve at `#origins` and `#education` through aliases for their institution sections.

## Preservation and review scope

The approved videos, photographs, résumé and public PDF files are unchanged. The case study and recruiter routes remain available. Chapters 5–7 retain their content and assets. The existing Phase 16 build remains at `.tmp-phase16/candidate`. The local correction build is `.tmp-continuity/candidate`.

The final candidate passed 42 targeted browser assertions, 24 route and PDF assertions, the automated accessibility suite, the production build, TypeScript, lint, and the 17-test repository suite. The browser used emulated phone viewports.

[Browser assertions](../../.tmp-continuity/qa/verify.json) · [Loop and decode results](../../.tmp-continuity/qa/loops.json) · [Individual loop recording](../../.tmp-continuity/qa/individual-loops.webm) · [Raw timing comparison](../../.tmp-continuity/qa/profile.json).


## Performance and delivery quality

Chrome 160 on the available Windows host, with WebGL disabled. One matched loopback pass per build and viewport. Each measured sequence starts at the workspace, travels to Chapter 5 in 7.6 seconds, reverses in 5.4 seconds, then travels forward rapidly in 1.5 seconds. P95 measures time between requestAnimationFrame callbacks. An estimated missed tick is an interval beyond a nominal 60 Hz cadence. It is separate from the reported video-frame drops. The approved footage is 24 fps.

| View | Opening LCP before → after | Longest startup task before → after | Forward p95 before → after | Reverse p95 before → after | Rapid p95 before → after | Layouts before → after |
| --- | --- | --- | --- | --- | --- | --- |
| Desktop | 1,212 → 824 ms | 306 → 299 ms | 33.4 → 16.9 ms | 17.0 → 16.9 ms | 17.1 → 33.3 ms | 271 → 65 |
| Emulated phone | 792 → 820 ms | 275 → 302 ms | 17.0 → 17.0 ms | 16.9 → 16.8 ms | 33.1 → 16.9 ms | 292 → 65 |

Normal forward estimated missed ticks fell from 64 to 20 on desktop and from 34 to 15 on the emulated phone. The largest revised normal-forward gaps were 66.6 ms and 66.5 ms. The revised desktop rapid sweep missed the 20 ms target in the final sample. A separate earlier correction pass measured 16.9 ms for the same rapid sweep, so that result varied. Mobile opening LCP rose by 28 ms in the final sample. Candidate startup was not free of long tasks, and physical-device performance remains unverified. [Final browser measurements](../../.tmp-continuity/qa/profile.json) · [Earlier correction pass](../../.tmp-continuity/qa/profile-camera-pass.json)

Campus Auto uses the 540p variant on phones and constrained hardware, and the optimized 1080p derivative on the desktop profile. Medium retains the 720p delivery option. 4K remains available when deliberately selected and falls back if its file stalls or fails. The portrait keeps its light default and existing 4K option. The three new encodes were made from the corresponding approved 4K delivery copies, preserving their original scene duration, perspective and 24 fps. Each is an H.264 fast-start MP4 at 1920 × 1080, with no audio track. The school clips total 7.94 MiB at 1080p, 34.19 MiB at 4K and 3.27 MiB for the existing 540p H.264 files.

- [Akshara 1080p](../../public/journey/delivery/akshara-1080.mp4) · [Happy Valley 1080p](../../public/journey/delivery/happy-valley-1080.mp4) · [VIT 1080p](../../public/journey/delivery/vit-block-1080.mp4)

## Loop boundaries and visible discontinuities

The browser observed 12 wraps across the three tested quality settings, including the portrait. Over the sampled campus loops, browser frame counters reported 0 dropped of 246 total frames at 540p, 0 of 236 at 1080p, and 5 of 250 at 4K. Browser frame-processing metadata is included in the raw evidence. It measures elapsed decoder-pipeline time, including buffering, and cannot be attributed to CPU decode work alone. The matched 1080p result, lower transfer, and photo-failure test support the desktop default.

| Approved clip | Visible change at its native loop boundary | First and last source frames |
| --- | --- | --- |
| Portrait | The close, front-facing last shot returns to the wider opening with a different head position. | [Portrait](../../.tmp-continuity/qa/loop-portrait.jpg) |
| Akshara | A raised wide view returns to the entrance at ground level. This is the strongest campus reset. | [Akshara](../../.tmp-continuity/qa/loop-akshara.jpg) |
| Happy Valley | Facade scale and the landing/garden position reset. | [Happy Valley](../../.tmp-continuity/qa/loop-happy-valley.jpg) |
| VIT | The wide courtyard view returns to the tighter fountain and central entrance. | [VIT](../../.tmp-continuity/qa/loop-vit-block.jpg) |

These are cuts in the supplied motion. The browser reuses the same video element and does not seek to the beginning during scrolling. Campus-to-campus and exterior-to-study-desk changes are direct cuts between different locations. A rapid jump or a delayed request can expose the original poster temporarily. The old camera shake and these source cuts are separate findings. [Source edge measurements](../../.tmp-continuity/qa/source-loop-edges.json) · [Browser playback](../../.tmp-continuity/qa/loops.json)

[Desktop review frames](../../.tmp-continuity/qa/after-desktop-motion.jpg) · [Mobile review frames](../../.tmp-continuity/qa/after-phone-motion.jpg) · [Rapid desktop tail](../../.tmp-continuity/qa/after-desktop-rapid.jpg)

[Matching hashes for the 67 prior Journey assets and public PDFs](../../.tmp-continuity/qa/preserved-assets.json).

## Downward-scroll stability

A live wheel and touch-gesture comparison reproduced caption displacement even with the campus video paused. The prior implementation compensated for native scrolling with a JavaScript transform, which could land a frame late. Captions in Chapters 1–4 now have a fixed viewport position. The camera timeline still controls their visibility and fade.

At Akshara and the studio full-stack station, the retest measured 0 CSS pixels of caption displacement on desktop and emulated touch while each caption was fully visible. The header and campus backdrop also held their positions in the sampled gestures. The corrected preview is built in `.tmp-scroll-check/candidate`. [Gesture measurements](../../.tmp-scroll-check/gesture.json) · [Journey regressions](../../.tmp-scroll-check/qa/verify.json).

