# Caption Craft cinematic review

The supplied `gemini_generated_video (6).mp4` shows a microphone, a gold waveform and a translucent display. Its first 150 frames at 24 fps run for 6.25 seconds. The last retained frame precedes the generated analytics cards. The file is unchanged. Source SHA-256 `B76C416474DEF3CA831185197EDF0B77726E79DCFA928584199D945433AB2202`.

Two silent H.264 copies and five stills live in `public/journey/caption-craft/`. The desktop copy is 1280 × 720 at 1,650,603 bytes. The mobile copy is 960 × 540 at 982,980 bytes. There is no upscaling. Scroll maps to about eight seconds of source and editorial material. The final display frame holds as the transcript, notes and searchable context take over. The same cue positions apply on return.

## Evidence

- [Caption Craft source](https://github.com/srikar123s/Caption-Craft/tree/1456fc3dff884ae31d39a76bd2f21e2058bf3823) implements local recognition, structured Groq output and retrieval of overlapping transcript chunks with Chroma.
- [Saved synthetic example](../../src/data/captionCraft.ts) supplies the transcript and notes. The transcript is the actual local Whisper output. The notes were prepared by hand for this example. Local search matches words in the saved transcript. It does not invoke the hosted app or the project's semantic Q&A.
- The case study contains the original synthetic audio as an explicit playback option. The cinematic delivery copies do not carry the generated soundtrack. [Sample provenance](../phase-7c/PRODUCTION.md)

## Editorial cut for the Journey

Caption Craft now follows the full-frame treatment of AgroNexus and Digital Twin. The title and links stay in place while the short workflow cues progress. Desktop text sits in the left safe area and mobile text sits at the bottom. The transcript, notes and search are still available through Explore the sample.

## Recordings

- [Desktop](editorial-evidence/desktop.webm) · [Still](editorial-evidence/desktop-7.7.jpg)
- [Mobile emulation](editorial-evidence/mobile.webm) · [Still](editorial-evidence/mobile-7.7.jpg)

Both captures show the studio, the microphone and waveform movement, the sample walkthrough, the gallery entry and the reverse pass. The clip’s visual quality and resolution are bounded by the supplied footage.

## Local verification

Build with `npm run build -- --outDir .tmp-caption/build`. Run `npm run lint`, then `node docs/caption-film-review/check.cjs` for the browser checks or add `record` for both video captures. The browser test creates its own local production preview and uses installed Chrome. Mobile is an emulated viewport.

The gallery starts in normal document flow after the studio composition. Existing motion and route files for Chapters 1–6 were retained. The stills preference preserves the original accessible example and links, and the motion scene uses static frames if decoding fails.

The final browser checks passed on desktop and mobile emulation. They verify the same frame positions in both directions, the final frame hold, the notes and search controls, blocked-video fallback, reduced motion and jumps back into VIT and Digital Twin. [Browser results](editorial-evidence/checks.json)

The revised recording measured 16.8 ms on desktop and 16.9 ms in mobile emulation at the 95th percentile. The longest intervals were 17.8 ms and 18.7 ms respectively in this run. These capture timings do not represent physical-device performance. [Recording timing data](editorial-evidence/timing.json)

The revised production build and TypeScript lint passed. All 22 repository tests previously passed for the initial studio integration. The revised cut was checked through the desktop and mobile browser script above.
