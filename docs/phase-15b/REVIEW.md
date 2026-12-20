# Phase 15B · The school years and VIT

[Updated loop build and media verification](LOOP_REVIEW.md). The report below describes the earlier one-play candidate.

17 December 2026 · Local visual approval candidate. [Open the Journey](http://127.0.0.1:4186/journey) · [Start at the memory frame](http://127.0.0.1:4186/journey#workspace) · [Jump to VIT](http://127.0.0.1:4186/journey#education)

## Review evidence

| View | Before and after | Sequence |
| --- | --- | --- |
| Desktop | [Class XII comparison](../../.tmp-phase15b/qa/desktop-comparison.jpg) | [Keyframes](../../.tmp-phase15b/qa/desktop-sequence.jpg) · [Complete browser recording](../../.tmp-phase15b/qa/desktop-education.webm) |
| Phone emulation | [Class XII comparison](../../.tmp-phase15b/qa/mobile-comparison.jpg) | [Keyframes](../../.tmp-phase15b/qa/mobile-sequence.jpg) · [Complete browser recording](../../.tmp-phase15b/qa/mobile-education.webm) |
| Tablet emulation | [Class XII comparison](../../.tmp-phase15b/qa/tablet-comparison.jpg) | [Memory frame](../../.tmp-phase15b/qa/tablet-frame.jpg) · [VIT monument](../../.tmp-phase15b/qa/tablet-monument.jpg) |

The recordings start at the portrait, approach the physical memory frame through the workspace, pass the schools and VIT, enter the engineering workspace and return in reverse. Forward reading and pause/replay are independently operable. No scroll lock or required viewing duration.

## Cut decisions

| Source provided by owner | Cut | Reason and delivery |
| --- | --- | --- |
| gemini_generated_video (1).mp4 | 0.000–4.250 s | Akshara rising exterior. Exit while roof and foreground are still moving. The original photo inside the mount shares the signed entrance. [Frames near exit](../../.tmp-phase15b/qa/edit-akshara.jpg) |
| gemini_generated_video.mp4 | 0.000–2.625 s | Happy Valley forward approach. End ahead of the overlapping aerial dissolve. [Frames around the dissolve](../../.tmp-phase15b/qa/edit-happy-valley.jpg) |
| gemini_generated_video (2).mp4 | 1.500–5.250 s | Dr. M.G.R. fountain and pullback. Skip the clip's generated entrance view and leave before its second aerial cut. [Frames near exit](../../.tmp-phase15b/qa/edit-vit-block.jpg) |

10.625 seconds of moving footage. Each campus has an independent short file and an unforced hold. The page motion is spatial and user-paced. The verification interval from Akshara to the skills arrival took 20.7–23.5 seconds across viewports because it includes the screenshot and end-frame checks. The visit has no fixed 15–17 second runtime.

The inset uses the Akshara photograph with the existing hinge and a shallow paper edge. The school handoff separates the continuous scene into two paper surfaces. The original Happy Valley panorama is exhibited as a print to retain the full facade. The original VIT monument keeps its readable portrait framing. A moving edge reveals the arches of the M.G.R. Block. The block's original exterior cuts to the generated camera move. The library is the existing illustrated exit, labeled on screen.

There are visible cuts between the photos and the generated views. The Akshara sky and camera height differ. The Happy Valley clip brings in a foreground that the panorama lacks. The VIT fountain position and apparent scale differ from the photograph. The film labels these shots as AI-generated. They cannot serve as documentary evidence of the exact architecture or the owner's historical experience.

## Assets, content and privacy

The four attached photos and three videos were copied to .tmp-phase15b/source without edits. Delivery uses WebP crops or responsive sizes, silent VP9 and H.264, 1280 × 720 desktop and 854 × 480 mobile, with regular one-second GOPs. All visible source watermarks were retained. Originals and screen recordings stay outside the site output. [Originals and derivatives digest inventory](../../.tmp-phase15b/qa/provenance.json)

Each clip requests media when its milestone arrives. It plays muted and inline, pauses when the visitor leaves for another scene, and continues from the same position on return. A complete clip holds its last frame and offers deliberate replay. Unsupported formats fall back through MP4 to the photograph. Low and reduced-motion entries use photographs. The three WebM transfers total 5.02 MB desktop and 2.44 MB mobile if all three milestones are visited. Work and the opening request zero educational videos.

The school periods and résumé-listed aggregates come from the existing verified chronology. VIT Sep 2022–Jul 2027 is marked expected. The engineering exit links to the existing public application excerpt. No new qualifications or memories were introduced. Institution references corroborate location identity. The attached files establish the assets used locally. Confirm photography credits and permission for public redistribution before release. [Akshara School](https://aksharaschoolkakinada.org/meet-akshara/) · [Happy Valley School prospectus](https://kkrhappyvalley.com/wp-content/uploads/2024/04/HVS-Brochure-2024.pdf#page=72) · [VIT Dr. M.G.R. Block](https://vit.ac.in/about/infrastructure/main-building) · [Content ledger](../CONTENT_LEDGER.md)

## Verification

21 checks each on desktop 1440 × 900, tablet 820 × 1180 and phone 390 × 844. Each pass exercised the workspace, the playing and held state of all three clips, page separation, VIT entrance, the existing skills arrival, keyboard replay and pause, the original-photo button and a reverse return. The separate 12-check suite exercised reduced motion, Low, direct VIT entry, video failure, H.264 fallback and Work media isolation. Browser runs used Chrome with WebGL disabled. Physical-device, native Safari and spoken assistive-technology tests remain open. [Desktop](../../.tmp-phase15b/qa/desktop.json) · [Tablet](../../.tmp-phase15b/qa/tablet.json) · [Phone](../../.tmp-phase15b/qa/mobile.json) · [Fallback](../../.tmp-phase15b/qa/fallback.json)

## Performance and regression

One cold and one warm entry per build and viewport on Windows Chrome 160. The mobile lab used 390 × 844 at 2×, 120 ms latency, and 187,500 B/s downstream. The desktop used 1440 × 900 with no throttle.

| Phase 15B profile | Cold LCP | Warm LCP | Cold CLS | Campus video transfers at entry |
| --- | ---: | ---: | ---: | ---: |
| Desktop | 908 ms | 684 ms | .00256 | 0 |
| Emulated phone | 2768 ms | 1176 ms | .00351 | 0 |

The paired Phase 15A cold reads were 1564 ms and 3652 ms. The host produced long startup tasks on both builds, so the difference cannot establish a speed gain. Phase 15B cold mobile remains above 2.5 seconds in this sample. The 100-sample school page move had p95 callback gaps of 17.4 ms forward and 16.8 ms reverse. The forward maximum was 266.6 ms. Smooth motion on real hardware remains unproven. [Timing samples](../../.tmp-phase15b/qa/performance.json)

Production compilation, TypeScript, lint and all 17 repository tests passed. The initial parallel unit run had a Vite transport timeout in Caption Craft. The separate rerun completed successfully. [Unit log](../../.tmp-phase15b/unit-final.log).

The existing route regression checked the 15 direct and legacy project routes, six legacy fragments and all four PDF paths including query variants. Existing interaction and accessibility smoke suites passed across 23 checks and 23 axe configurations. The scene suite passed 102 pose and control checks. The removed generic corridor selector is covered by the new paper-edge and reverse checks above. [Routes](../../.tmp-phase15b/qa/routes.json) · [Scenes](../../.tmp-phase15b/qa/scenes.json) · [Interaction](../../.tmp-phase15b/qa/interaction.json) · [Axe](../../.tmp-phase15b/qa/axe.json) · [Local preview readbacks](../../.tmp-phase15b/qa/preview.json)

## Review and recovery

The isolated production output is .tmp-phase15b/final. The Phase 15A build and all earlier rollback artifacts remain available. The checked candidate preserves the portrait bytes, original portfolio, Work, résumé and publication excerpts. To reopen the preview from this checkout, run `npm run preview -- --host 127.0.0.1 --port 4186 --outDir .tmp-phase15b/final`. Review the cuts before authorizing any later chapter work. Hosting is outside this local review.

