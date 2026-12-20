# Chapter 4 engineering studio

The local candidate runs at [localhost](http://127.0.0.1:4192/journey#skills) and uses the existing native scroll director. Chapters 1–3 retain their approved portrait and campus media. Chapter 4 now starts at the study desk, moves past an oak jamb into the complete engineering workstation, approaches the external monitor through three project stations, and clears the interface to the existing AgroNexus field. The monitor opening remains aligned with the established field camera at the Chapter 5 anchor. The rest of Chapter 5 and Chapters 6–7 keep the existing scene content and routes.

## What is on the desk

| Station | Evidence displayed | Source or limit |
| --- | --- | --- |
| Opening monitor | Kakinada, `boundary_review`, alias false | Recorded AgroNexus district resolver result from revision `e0535f8`. Location matching only. The local project checkout is currently `dcbc124`. [Recorded check](../phase-12/after/agro.json) · [AgroNexus repository](https://github.com/srikar123s/AgroNexus-AI) |
| Research notebook | Elevation and legend in metres | The portfolio's SRTM-derived Western Ghats crop from the Digital Twin project. The local checkout is `df15aba2`. The repository link could not be read publicly in this review. [Map source and scope](../phase-7b/PRODUCTION.md) |
| Laptop | Source excerpt from the catalogue read | `../crop-connect-v1/crop-connect-be/app.js` mounts `/api/products`. `routes/productRoutes.js` reads through `Product.find()`. The case study remains the public destination for the complete implementation. |
| Microphone | Waveform and transcript from the recorded local Whisper example | The audio is synthetic. The original local output contains **end** where the script says **send**. Repository checkout `1456fc3`. [Sample and limitations](../../src/data/captionCraft.ts) · [Caption Craft repository](https://github.com/srikar123s/Caption-Craft) |

The approved résumé was checked against the local source and evidence ledger. SABER-IDS did not appear in the approved résumé, portfolio catalogue or adjacent project checkouts, and an exact public search did not corroborate the attribution. It is omitted from the station previews. The portfolio makes no new performance, field validation, or patent claim.

## Scene and asset provenance

The engineering room is an illustrative environment. The original studio and university study-desk plates supplied the composition and lighting reference. The built-in ImageGen edit added the laptop while retaining the straight-on monitor and the existing warm daylight geometry. The two WebP delivery sizes are 1536 × 1024 at 104,360 bytes and 768 × 512 at 25,256 bytes. The original studio plate is the image-failure fallback. Both the environmental images and interface assets stay out of the recruiter route.

- [Desktop WebP](../../public/journey/studio-workstation.webp) · [Compact WebP](../../public/journey/studio-workstation-small.webp)
- [Before, desktop](../../.tmp-phase16/qa/desktop-before.jpg) · [After, desktop](../../.tmp-phase16/qa/desktop-skills.jpg)
- [Desktop recording](../../.tmp-phase16/qa/desktop-studio.webm) · [Phone recording](../../.tmp-phase16/qa/phone-studio.webm)
- [Desktop motion samples](../../.tmp-phase16/qa/desktop-motion.jpg) · [Phone motion samples](../../.tmp-phase16/qa/phone-motion.jpg)
- [Desktop arrival](../../.tmp-phase16/qa/desktop-entry.jpg) · [Mobile speech preview](../../.tmp-phase16/qa/phone-skill-speech.jpg) · [Monitor threshold](../../.tmp-phase16/qa/desktop-monitor.jpg)

The studio is a layered photographic shot with separate doorway occlusion, glass and daylight planes. Scroll requests the same pose in either direction. Each station caption holds its viewport position while it is readable. The monitor caption clears as the push through the bezel begins, giving the incoming AgroNexus title room. The study desk and studio are separate frames with matching materials and light. The existing study image holds through the doorway approach so its lower edge stays in frame, then the foreground jamb carries the handoff. The camera uses separate foreground and screen planes with a fixed photographic viewpoint.

The small screen animations run only while the corresponding station is active. The pause control also pauses the daylight loop on High quality. The visual screen layers are decorative to assistive technology. The equivalent evidence, project case links and captions are available in the keyboard and touch dialogs, and the static sequence keeps its normal reading order.

### ImageGen prompt

> Use case: precise-object-edit.
Asset: one 3:2 photographic plate for a cinematic engineering studio. Input 1 is the edit target and is the existing approved studio plate. Input 2 is the earlier study desk, supplied only as a light and props reference. Preserve the 3:2 crop, camera position, window and doorway registration, oak desktop, notebook, chair, microphone, plaster, sunlight, contact shadows, and especially the exact straight-on monitor and its blank, perfectly rectangular inner screen in input 1. Do not put pixels, labels, UI, light, logos or data inside the screen. Replace only the black external keyboard in input 1 with a thin dark gray open laptop, on the same desk in front of and slightly right of the stand. The lower laptop lid should stay below the large monitor screen without overlapping the screen opening; let the desk's depth and natural placement govern the low lid angle. Laptop screen very dark and out of direct sun, no interface. Real thin screen edge, graphite metal, convincing hinge, shallow but believable perspective, integrated shadows. Keep the warm sidelighting and documentary photograph quality. No people, decorative LEDs, generated text, or extra objects. This is a subtle plate edit and should cut against the existing room.

## Verification and recovery

[Pose and reverse-scroll assertions](../../.tmp-phase16/qa/verify.json) · [Touch, keyboard and fallback](../../.tmp-phase16/qa/interactions.json) · [Studio Axe checks](../../.tmp-phase16/qa/a11y.json) · [Original routes and PDF checks](../../.tmp-phase16/qa/routes.json) · [Four looping clips](../../.tmp-phase16/qa/loops/verify.json) · [67 matching pre-existing media and document hashes](../../.tmp-phase16/qa/preserved-assets.json).

The Chromium trace exposed repeated style work in the scroll loop. The revised camera reads scroll position once before writing styles, and applies scene attributes only when a value changes. Over the same number of prompted scroll frames, time attributed to traced function calls moved from 2,203 to 214 ms on desktop and 1,498 to 233 ms on the emulated phone. The trace contains instrumentation and host activity, so these are diagnostic totals across each trace. [Before the paint change](../../.tmp-phase16/qa/workspace-trace.json) · [After the change](../../.tmp-phase16/qa/workspace-trace-after.json)

Loopback Chromium 160 performance sweep after the camera optimization and before the final study-plate hold and caption timing adjustments. Each row uses one cold opening followed by a direct jump to the study desk and a scripted sweep of 110 frame intervals each way. This measures an aggressive first pass and an immediate reverse on the same run.

| View | Cold opening LCP before → after | Cold CLS before → after | Forward p95 before → after | Reverse p95 before → after | Studio media transferred before → after |
| --- | --- | --- | --- | --- | --- |
| Desktop (1440 × 900) | 2,088 → 1,096 ms | .0026 → .0026 | 18.1 → 66.3 ms | 17.6 → 18.6 ms | 113,654 → 117,002 bytes |
| Emulated phone (390 × 844) | 1,032 → 1,088 ms | .0035 → .0035 | 16.9 → 100.2 ms | 17.5 → 16.9 ms | 34,908 → 37,898 bytes |

The cold Journey entry requested zero studio image or elevation assets. The first rapid forward sweep still dropped frames, especially during the initial approach to the monitor on the emulated phone. The separate trace entered directly at the studio with its photo decoded and measured desktop p95 at 16.9 ms in both directions. Results vary with host load. A first-pass frame rate on physical phones remains unverified. [Raw performance results](../../.tmp-phase16/qa/performance.json)

The browser review covers desktop, tablet and two phone sizes with WebGL disabled. A real browser performed both recording passes and the keyboard and touch interactions. Phone and tablet viewports were emulated. Physical-device and spoken screen-reader review remain open.

The build output is `.tmp-phase16/candidate`. The previous Phase 15D review build remains in `.tmp-phase15d/candidate`. Start the earlier build on a separate port with `npm run preview -- --host 127.0.0.1 --port 4190 --outDir .tmp-phase15d/candidate`. Local visual review ends this pass.

