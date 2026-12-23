# Chapter 6 · Digital Twin · local review

**Awaiting visual approval.** The source is the owner's ten-second generated river-valley video. The approved harvest holds until the existing ridge cut. Both views look forward into distant hills. The new shot changes from warm fields to cool mountains in one opaque cut. The supplied landscapes have different geography and weather. No claim of a continuous real location is intended.

## Review the full journey

Each browser capture starts at the portrait, travels through the three campuses, one engineering desk, the rice harvest and all five valley cues, then returns to the portrait. The normal-speed cut is around **00:22**. [Desktop overview](evidence/desktop-overview.jpg) · [Mobile overview](evidence/mobile-overview.jpg)

| Speed | Desktop 1536 × 782 | Emulated mobile 390 × 844 |
| --- | --- | --- |
| Normal | [Watch](evidence/desktop-normal.webm) · [Frames](evidence/desktop-normal.jpg) | [Watch](evidence/mobile-normal.webm) · [Frames](evidence/mobile-normal.jpg) |
| Slow | [Watch](evidence/desktop-slow.webm) · [Frames](evidence/desktop-slow.jpg) | [Watch](evidence/mobile-slow.webm) · [Frames](evidence/mobile-slow.jpg) |
| Rapid | [Watch](evidence/desktop-rapid.webm) · [Frames](evidence/desktop-rapid.jpg) | [Watch](evidence/mobile-rapid.webm) · [Frames](evidence/mobile-rapid.jpg) |

The normal run takes ten seconds for the forward valley scrub. Slow takes 13.8 seconds, rapid takes 2.8 seconds and reverse takes 75% of each forward pass. The site has no enforced duration. The wide shot leaves the landslide clear on the right. Portrait framing trims both sides to keep the river and the moving slope visible. At rapid speed the captions pass too quickly to read fully. Stopping the scroll holds the current frame and copy.

## Timing and evidence

[The timeline](../../src/journey/valleyTimeline.ts) uses 24 fps and a single paused video. [The surface](../../src/journey/TerrainFilm.tsx) consumes the existing scroll director and only draws when the chapter owns the view. Both the aperture and the journey must select terrain. One seek can be pending, with the most recent destination kept. The first frame and fallback states use extracted stills. No autoplay, looping, independent animation timer or camera transform. The director, ownership calculation, campus clips, desk geometry and rice film are unchanged.

| Seconds | Frames | Project evidence |
| --- | --- | --- |
| 0–2 | 0–47 | SRTM terrain and downhill paths |
| 2–4 | 48–95 | Archived CHIRPS rain and separate live Open-Meteo soil moisture |
| 4–6 | 96–143 | Runoff accumulation and flood susceptibility |
| 6–8 | 144–191 | Saturation, slope and terrain resistance |
| 8–10 | 192–239 | Combined relative risk |

The on-screen disclosure identifies the generated simulation. The single link opens the four [Western Ghats layers](../../src/components/TerrainMapLayers.tsx) at `/projects/multi-hazard-prediction-system#terrain-evidence`. The archived simulated risk layer has no verified run date. SMAP and FABDEM could not be substantiated in this project and are omitted. See [ledger](../CONTENT_LEDGER.md), [asset provenance](../ASSET_MANIFEST.md) and [map extraction](../phase-7b/PRODUCTION.md). The chapter menu calls Digital Twin 06. Existing later entries keep their older grouping, including Caption Craft under 05. No later chapter was redesigned.

## Verification

Chrome 160.0.8195.45, local production preview, no artificial network or CPU throttling, WebGL disabled. Playwright drove the scroll with animation frames. Separate tests exercised wheel, emulated touch and keyboard. The six captures and profiles use the same camera and media as the final build. After recording I repaired legacy bookmark handling. After profiling I remounted the list on the switch to stills. Those paths were checked again separately. The old atlas remains accessible through its two direct links and in stills mode.

- [Scene order and frame logs](evidence/) show a single visit to each scene per direction. Normal and slow registered all 240 distinct valley positions each way on both viewports. Rapid registered 168 forward and 126 back, with a maximum step of three source frames. No reversal within a single direction. These counts measure the player state. Browser video recording and display refresh sample it separately.
- The low-contrast scan of each capture found no frame below the existing threshold after the initial second. I reviewed sampled frames from all six runs. No blended landscapes or misplaced valley image appeared there. The rapid monitor approach remains fast. Sampling cannot rule out every short hitch.
- Production build, strict TypeScript lint and [22 tests](evidence/unit.txt) passed. The first unit run hit Vite's 60-second module timeout while recordings and builds were running. The test-only Vite server now disables file watching. The rerun passed.
- 109 checks per viewport and 59 additional regression checks passed. [Desktop](evidence/desktop-checks.json) and [mobile](evidence/mobile-checks.json) checks cover the campus loops, jumps, rice/valley ownership, paused time and caption agreement, map loading and four layer controls, old links, failed media, and switching to stills from the fourth cue. [Regression checks](evidence/regression.json) cover the original site, 15 case routes and headings, recruiter isolation, résumé byte equality and reduced motion. These checks do not re-audit every external project link.

## Profile

One separate unrecorded Chrome trace per viewport. Each includes a ten-second forward valley traversal and a 3.3-second return across the whole journey. Both recorded 601 valley animation-frame intervals and 282 completed valley seeks. Measurements in milliseconds.

| Measure | [Desktop](evidence/desktop-profile.json) | [Mobile emulation](evidence/mobile-profile.json) |
| --- | ---: | ---: |
| Valley frame interval p95 / maximum | 17.1 / 17.4 | 17.2 / 17.5 |
| Valley seek p95 / maximum | 8.4 / 13.0 | 9.5 / 21.4 |
| Whole run frame interval p95 / maximum | 17.0 / 116.6 | 17.1 / 100.0 |
| Whole run intervals over 40 ms | 3 | 2 |
| Whole run compositor drop events | 22 | 11 |
| Observed layout shifts | 0 | 0 |

Each trace recorded one compositor drop during the ten-second valley window. The valley video element reported zero dropped frames in both traces. Those are separate counters. Missed compositor frames clustered around the earlier desk entry at roughly 4.1–4.3 seconds of the profile. Rendering under load, cold remote connections, physical phones, Safari, Firefox and spoken screen-reader use remain unverified. There is no guarantee of uninterrupted playback on all devices.

## Reproduce locally

Run `npm run build -- --outDir .tmp-ch6/final`, `npm run lint` and `node --test tests/portfolio.test.mjs`. [The browser script](check.cjs) uses the repository's local Playwright tools and installed Chrome. Run `node docs/chapter-6-review/check.cjs .tmp-ch6/final test acceptance`, then use `profile profile` or `record normal`, `record slow`, `record rapid` in place of the last two arguments. Output and raw traces stay under `.tmp-ch6/`. The recorded media in this folder is excluded from the website build. The original source checkpoint is `5111363`. No push or deployment.
