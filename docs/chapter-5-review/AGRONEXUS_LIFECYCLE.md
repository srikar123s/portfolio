# AgroNexus AI · Chapter 5 lifecycle production brief

## Media decision

The portfolio ships agricultural stills and previous browser recordings. Its 21 public video encodes cover the opening portrait and school and university scenes. The linked AgroNexus checkout contains no crop-lifecycle video. The existing farm stills serve as framing references. Chapter 5 remains on the approved field sequence while the lifecycle clip is unavailable. No new desktop or mobile lifecycle recordings have been made.

Use **soybean** for the illustrative lifecycle. Dry soil, parallel rows and a broadleaf canopy fit the approved field image. Soybean appears in the reviewed source catalog. The existing illustration identifies neither the species nor the field's location. The new clip depicts a representative crop in a fictional field. [Field reference](../../public/journey/field-preview.webp) · [Source crop catalog at the portfolio's reviewed revision](https://github.com/srikar123s/AgroNexus-AI/blob/e0535f86175bd4669e6d7fb1bcaac1aa8d043491/backend/crop_recommendation/catalog.py)

## References to attach

| Reference | Use |
| --- | --- |
| [Current monitor field](../../public/journey/field-preview.webp) | Opening camera and grade. Preserve the soil perspective, row vanishing point near 48–50% of frame width, tree silhouettes and central tree line around 38% of frame height. Prepare the opening seedbed inside that geometry. |
| [Farm horizon](../../public/journey/farm-horizon.webp) | Use the upper-right light, colour and distant ridge for the closing composition. The new foreground ends with harvested rows. |
| [Digital Twin valley](../../public/journey/river-valley.webp) | Register the outgoing central ridge near 39–40% of the image height. Preserve the existing valley plate and its horizon. |

## Copy-ready video generation prompt

> Create one continuous 14.5-second silent photorealistic documentary time-lapse of one soybean crop in one fictional rain-fed farm field beside gentle foothills. Use the attached monitor image for the opening camera geometry and grade. Rebuild its green crop rows as an exposed seedbed in the same positions. Keep the existing camera axis, ground perspective, tree silhouettes, blue-grey sky and warm daylight from upper right. Aim along an existing central furrow with a natural 35 mm-equivalent view and fixed focal length. Keep the camera virtually locked for the growing season. Use a tiny steady forward drift at most. Keep the row convergence, field boundaries, trees and distant geography consistent as weeks pass.
>
> **0.00–1.90 s · Preparation and sowing.** Start with a bare, prepared seedbed, damp in patches, with credible clods and remnants along the margins. Hold the first composition steady for about 0.4 seconds. A small tractor with a planter passes along the middle-distance rows, moving away on the same field axis. Leave shallow planted rows with consistent spacing.
>
> **1.90–3.45 s · Germination to emergence.** Let moisture darken nearby soil and fine cracks appear near the closest few plants. Show small curved sprouts lifting seed leaves through the surface. Represent below-ground germination through those visible signs of emergence while staying with the same above-ground camera.
>
> **3.45–5.45 s · Seedlings.** Open the seed leaves and reveal paired simple leaves, then the first three-leaflet leaves. Keep individual plants rooted at their original positions. Let the young shoots vary slightly in size and timing.
>
> **5.45–8.45 s · Vegetative growth.** Add nodes and three-leaflet leaves as the canopy fills in. Keep the furrows and the same tree line legible. Use gentle wind and gradual changes in soil moisture and cloud cover. Let the grade move from fresh green into late-season warmth with exposure and white balance locked.
>
> **8.45–11.50 s · Maturity.** Suggest small blossoms and green pods in the nearest readable plants, then let pods fill and turn tan as the leaves yellow and thin. Retain the same broadleaf soybean crop, pod placement and stem structure through drying. Keep plant scale proportional to the field.
>
> **11.50–13.30 s · Harvest.** Move a modest combine through the middle distance along a planted row. A small dry dust trail stays near the machine and dissipates. Expose dry cut stubble and residue behind the header as it progresses. Leave the headland and far tree line intact.
>
> **13.30–14.50 s · Field-edge reveal.** Maintain forward camera direction and gently rise enough to open the view over the headland. Ease to a stable final hold. Frame the existing style of distant hills, left lower and right rising, with the central ridge around 39–40% of image height. Keep stubble in the foreground until the clip ends. Preserve the reference light direction and similar blue-grey sky for the next match cut.
>
> Output one clean, edge-to-edge panorama at 25:13, constant 24 fps, with neither titles nor audio. Keep the central lane and ridge readable in a tall centre crop. Preserve fixed camera roll and steady exposure. Exclude cuts, dissolves, black frames, crop substitutions, focus hunting, artificial zoom, shimmering canopies, warped farm machinery, drifting trees, pulsing light, graphic overlays, logos, watermarks and fabricated locations. Export the uninterrupted take so the website can scrub cleanly in both directions.

The soybean stage order is based on the emergence, vegetative and reproductive stages described by University of Minnesota Extension. The timestamps compress a growing season for storytelling. [Soybean growth stages](https://extension.umn.edu/agriculture/crop-production/soybean/soybean-growth-stages)

## Match cuts and delivery

- **Desk entry.** The current monitor image shows a mature-looking green crop. An exact monitor cut into a chronological sequence that starts with a bare field needs one approved media change. Export the accepted clip's precise first frame and share it between the desk monitor and the full-screen scrubber. Keep the desk art, bezel mapping, camera path and navigation. Use the current image as the composition reference. Prepare the new poster and clip as a matched pair, including the same colour conversion and responsive crop. The existing geometry matched within 0.52 CSS pixels in the Chapter 4 tests. That figure applies to the current still-based cut. [Desk camera](../../src/journey/engineeringCamera.ts) · [Baseline match tests and recordings](../chapter-4-review/REVIEW.md)
- **Digital Twin exit.** Use the last stubble-and-ridge frame as the end of the farm. Match the sky, ridge and travel direction to the existing valley and place the cut behind a near hedge or branch. Keep one landscape visible per frame. Skip an extra green farm-horizon shot after harvest. Enter the existing `#terrain` anchor, which the Journey menu currently groups under Chapter 05. Preserve the numbering and links for Milestones and the other chapters. [Terrain transition](../../src/journey/terrainCamera.ts) · [Journey chapter navigation](../../src/data/chapters.ts)
- **Delivery.** Request a clean master at 2400 × 1248 or higher if available at native resolution, plus lossless first and last frames. Encode short-GOP silent WebM and fast-start MP4 variants after visual approval. Test a 1920 × 998 desktop rendition and a compact 1200 × 624 rendition, with frequent seek frames as a starting point. Reframe from the same master for tall viewports. Review the delivered frames, actual transfer sizes and seek behaviour before selecting delivery settings.

## HTML cue draft

Keep one heading, **AgroNexus AI**, a small **Illustrative soybean lifecycle** label and one persistent **Explore the AgroNexus AI case study** link to `/projects/agronexus-ai`. Present one compact cue at a time. The stage times refer to the clip's timeline. Confirm the visual events in the export before locking the timings.

| Start | Scene | Draft line | Evidence |
| --- | --- | --- | --- |
| 0.00 s | Sowing | Screen crop options with district, season and soil evidence. | Implemented. The project checks district data and resolves the season. |
| 1.90 s | Germination | Add plot soil-test values, including pH and NPK, when available. | Implemented. The advanced path accepts user-provided tests. |
| 3.45 s | Seedlings | Check evidence first. Defer when required inputs are missing. | Implemented. The readiness gate can defer ranking. |
| 5.45 s | Growth | Rank eligible crops using seasonal climate context and agronomic rules. | Implemented. Context and evidence inform ranking. |
| 8.45 s | Maturity | Keep a record of cultivation tasks and field activity. | Implemented. The cultivation workflow stores tasks and observations. |
| 11.50 s | Harvest | Link harvest observations to planting decisions. My capstone work focused on ADIE-1, evidence readiness and harvest feedback. | Implemented record workflow and documented contribution. |

The case study carries the detailed project evidence. The reviewed research evaluation includes historical replay and controlled synthetic comparisons. Independent multi-season field outcomes remain unverified. The recorded Kakinada `boundary_review` example checks district matching alone. Harvest-period price forecasting stays marked as planned in the verified portfolio content. The scene carries no price, yield or field trial claim. [Verified content](../../src/data/agronexus.ts) · [Case study evidence](../../src/data/projectsData.tsx) · [Recorded resolver output](../phase-12/after/agro.json)

## Integration and visual approval checks

When a candidate clip is available, use the Journey's native scroll progress as the single media clock. Seek to the same timestamp for the same position in either direction and coalesce seeks during rapid scroll. Reveal decoded frames only. Keep the identical poster and HTML available during loading or media failure. Reduced-motion mode should present the six cues in document order with the case study immediately reachable. No visitor needs to wait at a cut or finish the time-lapse. Keep `#agronexus`, `#agro-method`, `#agro-evidence`, `#agro-horizon` and `#terrain` addressable. Keep cinematic requests off `/work`.

Review first and last frames against the two cuts on desktop and phone crops. Reject geometry drift, new species, impossible growth and mismatched harvest action. Then capture native browser forward and reverse traversal, rapid jumps and direct entry. Measure cold start, actual transfers, seek stalls and frame timing on desktop and mobile, and test failed media, reduced motion, keyboard and touch. The existing Chapter 4 recordings show the baseline handoff. The new lifecycle, its media behaviour and its recordings are pending the approved clip. [Baseline desktop and mobile recordings](../chapter-4-review/REVIEW.md#recordings)
