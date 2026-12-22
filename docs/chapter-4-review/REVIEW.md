# Chapter 4 engineering desk review

The local candidate is ready for visual review. It starts at the university study desk, reveals one sunlit engineering desk, then approaches the monitor along a scroll-controlled camera path. The monitor and the opening of AgroNexus use the same field image. The farm horizon and terrain sequence, project pages, recruiter route and original portfolio remain in place. The redesign has not been deployed.

## Recordings

| Viewport | Previous studio | New desk |
| --- | --- | --- |
| Desktop 1440 × 900 | [Before](before-desktop.webm) | [After](after-desktop.webm) |
| Emulated phone 390 × 844 | [Before](before-mobile.webm) | [After](after-mobile.webm) |

The screen recordings show the same route span starting at the university study desk, entering AgroNexus and returning in reverse. The browser drove native document scroll positions and recorded the rendered output.

[Desktop desk](after-desktop-desk.jpg) · [Mobile desk](after-mobile-desk.jpg) · [Before the match cut](after-desktop-pre-cut.jpg) · [After the match cut](after-desktop-farm.jpg)

## Composition and sources

- The desk is an illustrative image edit of [the previous workspace plate](../../public/journey/creator-desk-small.webp). The widescreen display, microphone and natural right-side light are the only staged elements besides the project papers. The [1536 × 1024 plate](../../public/journey/engineering-desk.webp) is 86,576 bytes and the [768 × 512 version](../../public/journey/engineering-desk-small.webp) is 21,472 bytes.
- The monitor uses [the existing illustrative field plate](../../public/journey/field-preview.webp). The waveform plays a short visual sweep and the screen reflection recedes during the approach. The camera maintains the same horizon and crop at the cut, with no additional video download.
- The two foreground maps come from the [elevation layer](../../public/journey/terrain-elevation.webp) and the [simulated flow-accumulation layer](../../public/journey/terrain-flow.webp) of the documented Western Ghats crop. The full map scope and legend remain in the [Digital Twin chapter](../../src/journey/TerrainChapter.tsx).
- The waveform and displayed words are the [actual model output for the synthetic recording](../../src/data/captionCraft.ts). The original recognition error remains in the transcript. The mobile text reproduces it at a readable size.
- Legacy `#skill-terrain`, `#skill-web` and `#skill-speech` bookmarks land at the shared desk. `#monitor` still lands during the approach. The still layout links directly to all three cases. The keyboard and touch link to AgroNexus remains available in the moving scene.

### ImageGen prompt

Built-in ImageGen edited the existing `creator-desk-small.webp` reference. The generated master stays in the local ImageGen output directory. The two WebP files above are the web-delivery derivatives.

> Precise photorealistic object edit for a cinematic portfolio background, 3:2 landscape. Use the supplied oak desktop photograph as the edit target and return the same camera axis, composition, afternoon sunlight from the right, wall, oak grain, dark neutral trim, natural materials, and monitor geometry. Keep the existing widescreen front-facing monitor centered exactly as in the reference (approximately x 32–76%, y 22–57%), screen flat black with four straight edges, keep the existing professional microphone to its right (around x 81%, at y 48–68%). Remove keyboard, pencil, notebook, foreground chair, vase, background cabinet and books, and remove the opening/doorway at far left by making it a continuation of the softly lit warm plaster wall. Keep the window at frame right. The oak desk is empty except for the mounted monitor and the microphone. Leave a clear area of wooden desktop at lower left for two map sheets that will be composited in code, and a clear area of wood below and slightly right of the microphone for a transcript sheet. Do not draw these sheets, maps, any text, screens other than the single monitor, people, lights, props, controls, brands, or watermarks. Preserve original proportions, material detail, editorial photography and sharpness. Front-facing, level; no perspective keystone on the display.

## Verification

[Browser checks and crop measurements](verification.json) · [Previous recording metrics](before.json) · [Updated recording metrics](after.json) · [Warm frame profile](frame-profile.json)

The camera uses an absolute pose for each scroll position. The browser checks compare the displayed field rectangle immediately before and after the cut and compare forward and reverse poses at the same position. Chrome ran with WebGL disabled. Phone and tablet results use emulation on the desktop host.

Production build and TypeScript lint passed. All 18 unit tests, 64 focused browser checks and 42 continuity checks passed. The browser checks covered keyboard and touch entry, desktop and phone axe checks, disabled WebGL, reduced motion, media failures, backward scroll, direct anchors, all 15 case studies, Work route isolation and the exact résumé bytes. All 35 protected opening media files and public PDFs compared byte-for-byte with the preceding build. Across four viewport sizes, the maximum change in any crop rectangle dimension or edge at the cut was 0.52 CSS pixels.

| Measured comparison | Desktop | Emulated phone |
| --- | --- | --- |
| Desk-to-field scroll distance | 2,430 → 1,044 CSS px | 2,279 → 979 CSS px |
| Transferred bytes for the scene images | 299,612 → 315,862 | 220,508 → 250,758 |
| Median browser frame interval while recording | 16.7 → 16.7 ms | 16.7 → 16.7 ms |
| 95th-percentile browser frame interval while recording | 16.9 → 16.8 ms | 16.8 → 16.8 ms |
| 95th-percentile frame interval across three runs without recording | 16.8 → 16.8–16.9 ms | 16.8 → 16.8 ms |

The two map prints add one flow-layer image transfer. The new desk plate is smaller at each delivery size. The first mobile portrait load made no desk-plate request. An early masked sky animation added dropped frames. Removing the duplicate composited image brought the warm frame intervals back close to the baseline while keeping the waveform and screen reflection.

The legacy Phase 12 slow-frame simulation continued to fail in Chrome on both the preceding build and the current one. The reduced-motion reading layout was tested separately. Physical mobile hardware, other browser engines and human assistive-technology sessions remain untested.

## Local rollback

The preceding production build is retained at `.tmp-chapter4/previous`. To view the baseline at a separate local address, run `npm run preview -- --outDir .tmp-chapter4/previous --host 127.0.0.1 --port 4194 --strictPort`. The current [Chapter 4 preview](http://127.0.0.1:4193/journey#skills) points to the updated build directory. The preview files match the tested candidate. The last HTTP check against port 4193 was blocked when automatic approval review reached its usage limit. The browser tests used an isolated local Vite preview of the same candidate.
