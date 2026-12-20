# Phase 15A · Personal introduction

16 December 2026 · Chapter 1 is ready for local visual review.

[Open the exact local production build](http://127.0.0.1:4185/journey) · [Jump to the workspace](http://127.0.0.1:4185/journey#workspace) · [Work](http://127.0.0.1:4185/work)

## Before and after

| View | Captures | Full browser recording |
| --- | --- | --- |
| Desktop | [Before and after](../../.tmp-phase15a/qa/desktop-comparison.jpg) · [Handoff](../../.tmp-phase15a/qa/desktop-handoff.jpg) · [Workspace](../../.tmp-phase15a/qa/desktop-workspace.jpg) | [25.36 s](../../.tmp-phase15a/qa/desktop-opening.webm) |
| Emulated phone | [Before and after](../../.tmp-phase15a/qa/phone-comparison.jpg) · [Handoff](../../.tmp-phase15a/qa/phone-handoff.jpg) · [Workspace](../../.tmp-phase15a/qa/phone-workspace.jpg) | [23.84 s](../../.tmp-phase15a/qa/phone-opening.webm) |

The recordings show playback, the held frame, the workspace, the existing memory-frame reveal and reverse scroll. At the end they exercise replay, pause and the primary link. The route can briefly show the existing lazy route fallback while the Journey module loads.

The original placement keeps the portrait on the right. On phones the crop keeps the face above the academic details and places the controls below the two links. The left-side gradient retains the warm original portrait tones. A soft directional edge reveals the workspace through its shared wall and warm shadow tones. The portrait timeline follows media time. Scroll controls only the reveal. The memory frame retains its workspace-to-classroom path. The Explore My Journey link lands on the workspace and focuses its heading section.

## Source and delivery

The exact 10-second owner-supplied video and attached photograph were located in Downloads and copied into the ignored .tmp-phase15a/source directory. The named WebP original was absent. The attached JPG is the source for both fallback WebPs. No portrait generation or substitution. The existing source watermark remains visible. Photo derivatives are cropped, resized and stripped of embedded metadata. Both videos contain a single video stream at the source 1280 × 720 and 24 fps, with no audio or upscaling. [Digests](../../.tmp-phase15a/qa/provenance.json) · [Stream inspection](../../.tmp-phase15a/qa/media.txt)

| File under public/journey/present | Bytes | Usage |
| --- | ---: | --- |
| opening.webp | 19,954 | First frame at 1008 × 567. Immediate poster with high fetch priority. |
| portrait.webm | 714,800 | VP9 delivery. |
| portrait.mp4 | 1,283,146 | H.264 fast-start fallback. |
| photo-small.webp | 56,776 | 768 × 432 original-photo crop. |
| photo-wide.webp | 150,038 | 1440 × 810 original-photo crop. |

The visitor gets the original-photo fallback with reduced motion, Low quality, blocked autoplay or media failure. When autoplay is blocked, the visitor can play the video manually. The renderer retains the finished video frame on return. The media has no resume or start trigger tied to reverse scroll. Work fetched no portrait files. Direct links beyond the opening skip video until the portrait enters view. [Fallback proof](../../.tmp-phase15a/qa/fallback.json)

The user approved inclusion of these specific assets for this review. Confirm the photograph and clip's public-use permissions before any release. This review changed only local files. All existing public files and source files outside the Chapter 1 integration matched the prior source snapshot. [Preservation proof](../../.tmp-phase15a/qa/provenance.json)

## Verification

The production build, TypeScript, lint and [17 unit tests](../../.tmp-phase15a/unit.log) passed. The loopback preview served matching video, photo and résumé bytes. [Readback](../../.tmp-phase15a/qa/preview.json).

21 recorded-tour assertions, 12 fallback assertions, 103 scene checks and 23 interaction checks passed. The existing 23 axe configurations reported zero violations. [Axe report](../../.tmp-phase15a/qa/axe.json). The route suite matched all 15 project routes to their legacy equivalents, checked six root fragments and read back the approved résumé and three publication aliases with and without query strings. [Tours](../../.tmp-phase15a/qa/tours.json) · [Scenes](../../.tmp-phase15a/qa/scenes.json) · [Interactions](../../.tmp-phase15a/qa/interaction.json) · [Routes](../../.tmp-phase15a/qa/routes.json)

Chrome 160, Edge 159 and Firefox 162 played the media in desktop test browsers. Windows Playwright WebKit 27.2 returned a media error and was verified on the authentic photo fallback. Chrome mobile was emulated at 390 × 844 at 2×. Native Safari, a physical phone and human spoken screen-reader testing remain open. [Engine results](../../.tmp-phase15a/qa/engines.json)

| Production profile | Phase 14 cold LCP | Phase 15A cold poster | Phase 15A cold LCP | Phase 15A warm LCP | Phase 15A cold CLS |
| --- | ---: | ---: | ---: | ---: | ---: |
| Desktop 1440 × 900, unthrottled | 776 ms | 752 ms | 752 ms | 464 ms | .00256 |
| Emulated phone 390 × 844, 120 ms latency, 187,500 B/s down | 2340 ms | 2124 ms | 2876 ms | 1156 ms | .00351 |

The phone's first video paint replaced the poster as the LCP candidate. Desktop playback began around 803 ms and throttled phone playback began around 2824 ms. Existing intermittent startup tasks persisted. The desktop cold capture recorded 115 and 103 ms tasks. The phone recorded 77 and 98 ms. These single cold and warm samples describe local lab behavior. The 2.5 s prior mobile LCP objective was exceeded in the cold video sample. [Timing log](../../.tmp-phase15a/qa/performance.json)

## Review gate and recovery

The candidate is in .tmp-phase15a/candidate. The prior audited build stays in .tmp-phase14/candidate. For a local rerun build with `npm run build -- --outDir .tmp-phase15a/candidate` and preview the resulting folder. Use the previous build or private checkpoint for rollback. Chapter 1 awaits visual approval. Hosted deployment and later chapters are outside this review.

