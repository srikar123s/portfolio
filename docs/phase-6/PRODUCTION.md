# Creator workspace and monitor handoff

Built-in ImageGen made the desk as an edit of the [illustrative library master](../phase-5/masters/library.png) and generated a separate field study. The desk keeps the previous shot's oak, notebook, right-side light and doorway. It shows generic workspace objects. Both visuals are identified as illustrations in Journey.

## Monitor registration

The active image aperture occupies x=495 through 1164 and y=232 through 580 in the 1536 × 1024 desk master. The HTML plate and the inset use the same camera. At the handoff the inset is centered and spans 92% of the frame width. The display bezel remains visible on all four sides. The matched incoming shot can expand the same image without introducing a new crop, exposure, horizon or sightline. Phase 6 stops at the registered monitor and offers a direct link to the existing AgroNexus case study.

The generated landscape is 1672 × 941. The delivery crop starts at y=65, uses the full width and keeps the source crop height derived from the 669:348 monitor rectangle. The open-field edge sits around 38% of the crop height. Use the exported WebP as the shared image for the later cut. Render the next shot at the same composition and aspect, then reveal any wider environment after the cut. Treat the field as illustrative scenery.

Run `python docs/phase-6/prepare_plates.py` with Pillow and WebP support to reproduce the derivatives. [PNG masters](masters/) · [Served assets](../../public/journey/) · [Camera registration](../../src/journey/creatorCamera.ts)

## ImageGen prompts

**Creator workspace**

> Edit reference: the supplied original illustrative library study desk. Make one cohesive photorealistic landscape 3:2 still for the next shot, an illustrative developer’s workspace in the same visual language. Preserve the eye-level level-lens view, warm ivory plaster, oak desktop, pencil and open notebook around the lower left, soft directional sunlight from the right and simple window trim at the far right. Replace the library shelving through the left doorway with a subdued plaster alcove, hints of oak and a plain stack of books, quieter slightly cool afternoon shadow. Add a large freestanding unbranded 16:9 charcoal computer monitor above the desktop, facing camera exactly head-on, true horizontal and vertical screen edges, no foreshortening. The active screen rectangle should occupy about 46 percent of the entire frame width, located from approximately x=.32 to .78 and y=.22 to .61. Slim dark bezel clearly visible on all sides, blank matte deep charcoal screen without any images, text or reflections. Modest black keyboard on desk below the monitor, simple real slim stand; at right a small dark studio microphone with visible mesh head set on a short stand, fully readable against the pale wall. Warm natural furniture materials and accurate anatomy of objects, editorial architectural photography, calm space, 50mm lens, no people, no logos, no product interface, no watermark, no lettering, no graphics. Generic imagined workspace, no reference to a real home.

**Illustrative field**

> Generate a single widescreen 16:9 editorial photorealistic landscape still. Generic illustrative agricultural land, no specific region, landmark or crop claim. Eye-level 35mm, horizontal green crop furrows in foreground guide toward a low distant tree line. Horizon fixed at 38% of image height; subtle soft blue grey sky, daylight from upper right, gentle deep fern greens and warm natural soil, restrained calm documentary color grading. Midday clarity, not orange sunset, no structures, machines, people, labels, graphics or text. A quiet precomposed landscape image to be seen inside the blank display in a creator workspace before a later visual match cut. Fill the whole 16:9 frame, no picture border or display hardware.

