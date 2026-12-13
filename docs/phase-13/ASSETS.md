# Phase 13 · Asset additions and reproducibility

13 December 2026 · Private production records. See [base inventory](../ASSET_MANIFEST.md) for existing plates, type, data, publication material, owner media and synthetic speech, and [release hashes](release-manifest.json) for distributed bytes. No subscriptions, purchases, stock imports, likenesses, campus reconstruction or new camera footage.

| Master | Runtime file | Origin and reference | Use |
| --- | --- | --- | --- |
| [maple.png](maple.png) | [512 × 341 WebP](../../public/journey/maple.webp), 64,338 B | Built-in OpenAI image generation, original prompt, transparent background. No image reference. | Near-lens branch across the matched terrain cut. An illustrative compositing element, with no botanical or location claim. |
| [grass.png](grass.png) | [480 × 320 WebP](../../public/journey/grass.webp), 82,378 B | Same tool, transparent background. Reference [closing horizon](../../public/journey/closing-horizon-small.webp) for light and species. | Close stems rise as the camera clears the door. They settle before contact. |

Generated elements inherit the applicable account terms. No independent stock or open-source license claimed. Retain owner review of the composites for publication. The referenced dashboard stays on the project's public GitHub revision. No screenshot was copied into the release.

Use `node docs/phase-13/export.cjs` from the repository with the documented Playwright tools and installed Chrome. Browser canvas downsamples the retained PNGs with alpha, WebP quality 0.78. Use stored masters for repeatability, since a prompt rerun produces different pixels. Compare digests before replacing any distribution. The two full-resolution PNGs, contact sheets, WebMs and QA material stay outside the site. The extra 146,716 B of encoded images belong to later camera shots and are discretionary under failure. Native stills use the base media. No continuous idle loop.

## Generation prompts

**Maple**

Photorealistic natural foreground element for a live cinematic tracking shot past a hedgerow. A single dense spray of European field maple sapling leaves on a branching woody twig, deep olive green, realistic serrated lobed leaves seen from their side and underneath, natural overlapping foliage filling the middle, detailed small veins, gentle warm backlit sun from upper right filtering through translucent leaves with fresh yellow-green edges, some inner leaves in dark shade. Long horizontal irregular composition 3:2, one branch enters at the left edge from upper left, forks, sprays of leaves spread toward the right and hang down towards lower right. No ground, no environment, no lettering, no border, no white halo. Photographic naturalism, lifelike matte surface and slight imperfections. Isolated on true transparent background for compositing in front of a sunlit river valley.

**Meadow**

Create an isolated transparent photoreal foreground asset to match the grasses at the lower left corner of this reference landscape (image 1). A sparse tuft of 12 to 16 narrow meadow grasses with slender pale wheaten seed heads, some fine thin olive blades, botanically real, softly rimlit by late summer sunshine from upper right, a slight natural breeze leaning toward the right. 3:2 landscape photograph, a tight close-up. All stems emanate directly from beyond the bottom edge near the left third, arch gracefully up and right into isolated space, framing the lower left of the film. A few stems leftward. A variety of lengths and depths, individual seeds in macro detail. Keep the lower edge cropped through the living stems. Absolutely no ground, horizon, sky, roots, vase or background, no text. Export on genuine alpha transparency. Use the reference for the species and lighting only.
