# Milestones ending · local visual review

Caption Craft now leads to a single **Explore All Projects** link to `/projects`. The outgoing scene fades through darkness before the original achievement wall comes up. The original warm Milestones wall, wood cabinet, lights and floor remain the room plate. Five interactive frames use one large centre mount and two equal pairs. The door closes over a dark interior before the closing message appears. No outdoor plate or exhibition controls are used by this ending.

## Evidence and privacy

The centre frame displays the existing public-safe [application cover excerpt](../../public/evidence/publication-excerpt.webp). Its viewer and links reuse the approved one-page PDF and current evidence wording. It identifies a published Indian patent application, with later examination and grant status unverified.

The repository contains no approved scans for the four certificates. Their frames use the verified title, issuer and date as text records, and selecting a frame opens the evidence viewer. Certificate originals and direct private document links were excluded from the new chapter. See the [document review](../resume-review/REPORT.md) for the distinction between certificate records and issuer-side verification.

The existing public résumé is served byte-for-byte. SABER-IDS is excluded from the active catalogue. No new environment or video was generated. The door leaf is a CSS projection that samples the original room's timber texture.

## Recordings

| Scrolling pace | Desktop | Mobile emulation |
| --- | --- | --- |
| Normal | [Watch](evidence/desktop-normal.webm) | [Watch](evidence/mobile-normal.webm) |
| Slow | [Watch](evidence/desktop-slow.webm) | [Watch](evidence/mobile-slow.webm) |
| Rapid | [Watch](evidence/desktop-rapid.webm) | [Watch](evidence/mobile-rapid.webm) |

Each run starts during Caption Craft, passes the project link and achievement wall, closes the door, then reverses. The normal project-to-closing run is about eight seconds of scripted scrolling. The site maps progress to the scroll position and has no fixed playback duration.

- Wall stills · [Desktop](evidence/desktop-wall.jpg) and [mobile](evidence/mobile-wall.jpg).
- Closing stills · [Desktop](evidence/desktop-closing.jpg) and [mobile](evidence/mobile-closing.jpg).

## Verification

The build, strict TypeScript lint and all 22 repository tests passed. [Automated accessibility scans](evidence/accessibility.json) found no WCAG A/AA violations in the project link, wall and closing views. [Browser checks](evidence/check.json) exercised all five click or tap targets, keyboard activation and focus return, public application details, matched hinge positions in both directions, résumé bytes, static mode, the fifteen-project index and a reverse jump to VIT. Chrome mobile used touch emulation. Physical-phone and spoken assistive-technology testing are outside this run.

The recordings followed Caption Craft → project link → wall → door → closing and the reverse order on both viewports. [Normal timing](evidence/normal.json) · [Slow timing](evidence/slow.json) · [Rapid timing](evidence/rapid.json). Recorded frame intervals include screen-capture overhead and occasional stalls. In the separate unrecorded run after isolating the fades on their own layers, desktop intervals measured 16.9 ms at the 95th percentile and 33.4 ms at worst. Mobile emulation measured 17.0 ms and 50.1 ms. [Browser timing without capture](evidence/profile.json).

Run `npm run build -- --outDir .tmp-ending/build`, then `npm run lint` and `node docs/milestone-ending-review/check.cjs`. Add one of `normal`, `slow` or `rapid` for recordings, or `profile` to measure the scroll path without video capture. Set `ENDING_REVIEW` to override the recording folder. [Artwork](../../public/journey/closing-gallery.webp) and [implementation](../../src/journey/MilestoneEnding.tsx).
