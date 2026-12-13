# Caption Craft production and evidence

The owner’s `soft` checkout and the [public Caption Craft repository](https://github.com/srikar123s/Caption-Craft) both resolve to `1456fc3dff884ae31d39a76bd2f21e2058bf3823`. The portfolio references the verified public source. Both historical Streamlit addresses returned HTTP 303 to the Streamlit authentication endpoint, so neither is presented as a playable demo.

## Visual sequence

The publication frame concludes in normal document flow. A cut across the chapter rule enters a new composition with cooler olive shadows, an empty meeting table, a recording mic and a dark laptop. The text stays in the left column. The right aperture holds the shot during the four walkthrough stages. Near the return, the camera centers both physical bezels at 84% of the aperture width and 15% from the top. A direct cut carries the shared upper screen edge into the workspace monitor before the camera pulls back to the original workspace still. The camera is a pure function of scroll position. Touch and reduced motion use the two static views in reading order. The workspace, project index and case study have direct links.

The illustrative recording room was made with the built-in ImageGen tool, using the workspace still as a style and screen-shape reference. The 1738 × 905 master was center-cropped to 3:2 and exported as 1440 × 960 and 768 × 512 WebPs, Pillow Lanczos, quality 83, method 6. The existing workspace WebP is reused as delivered. [Master](masters/recording-room.png) · [Desktop export](../../public/journey/recording-room.webp) · [Small export](../../public/journey/recording-room-small.webp) · [Camera registration](../../src/journey/captionCamera.ts)

### ImageGen prompt

> Use case: photorealistic-natural. Make a single wide 1.92:1 editorial cinematic photograph of a fictional small professional meeting / recording room, empty. The reference is only color, acoustic feeling and screen shape for a later cut. New angle and room: calm eye-level 40mm from the short end of a muted warm oak conference table, with a detailed dark woven metal tabletop recording microphone just left of center in sharp focus, and an unbranded open graphite laptop farther back at right. Laptop screen plane frontal and rectangular, centered at about x=63%, y=49%, dark unlit green-black without visual UI or reflections that obscure the bezel. Realistic acoustic cloth panels and muted ivy-green glazing, subtle pale window light from the right, unobtrusive empty meeting chairs, credible natural material reflections and correct equipment proportions. The central 70% must contain the entire microphone and laptop for responsive edge cropping. No people, no lettering, no logos, no visible UI, no obtrusive objects, no neon, no artificial bokeh. Warm oak highlights with cool, quieter olive-grey shadows. Still from a serious independent design film.

## Sample provenance

The original two-line script is fictional. `make_sample.ps1` uses Microsoft Zira Desktop to synthesize the two lines locally as a 16-bit mono 16 kHz PCM WAV. The 5.93-second clip contains one synthetic voice, with no material from the project’s audio corpus. The 60 display bars are derived from equal-width RMS bins over the WAV, normalized to the peak and scaled with exponent 0.60 for display. The primary source app describes its bundled audio provenance as unspecified. [Script](make_sample.ps1) · [WAV](../../public/journey/caption-sample.wav) · [Displayed sample data](../../src/data/captionCraft.ts)

The shipped transcription is the exact output of `faster_whisper.WhisperModel` with the source checkout's bundled `whisper-tiny.en` weights, CPU int8, `beam_size=5`, `vad_filter=True`, and `language="en"`. The custom BiLSTM loaded and returned inaccurate text on the same clip. System Python’s TorchAudio had a native DLL mismatch. The checkout venv’s compatible PyTorch/TorchAudio ran the BiLSTM check with installed system dependencies added to the end of the import path. The model issued a warning about empty Mel filter bins. This was a smoke check on one clip. The structured fields are manually prepared from the Whisper output. Groq was inspected in code and received no sample or credentials during verification.

## Source pointers

- [Audio upload, normalization and local passes](https://github.com/srikar123s/Caption-Craft/blob/1456fc3dff884ae31d39a76bd2f21e2058bf3823/streamlit_app.py#L1513)
- [Optional fusion](https://github.com/srikar123s/Caption-Craft/blob/1456fc3dff884ae31d39a76bd2f21e2058bf3823/streamlit_app.py#L111) and [structured analysis](https://github.com/srikar123s/Caption-Craft/blob/1456fc3dff884ae31d39a76bd2f21e2058bf3823/streamlit_app.py#L247)
- [Transcript chunk indexing and retrieval](https://github.com/srikar123s/Caption-Craft/blob/1456fc3dff884ae31d39a76bd2f21e2058bf3823/streamlit_app.py#L849) and [the separate FastAPI endpoint](https://github.com/srikar123s/Caption-Craft/blob/1456fc3dff884ae31d39a76bd2f21e2058bf3823/app.py#L247)
