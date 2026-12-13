# Phase 9 · Critical review

**Local production candidate reviewed December 12–13, 2026. Public release remains pending.** The original portfolio opens at the root. The cinematic Journey and the recruiter portfolio have their own entries. Both rollback builds were exercised. [Original](http://127.0.0.1:4183/) · [Journey](http://127.0.0.1:4183/journey) · [Recruiter view](http://127.0.0.1:4183/work)

## Visual and motion review

| Chapter | What the rendered frame shows | Desktop | Touch |
| --- | --- | --- | --- |
| 01 · Opening | The name, degree and work actions have their own paper column. The upright paper mount is visible across the desk. On a phone the actions precede the illustration. | [Workspace](frames/desktop-intro.png) | [Mobile](frames/mobile-intro.png) |
| 02 · Origins | The bevel opens onto a leaf shadow on paper. The caption identifies the illustrative object. The text starts from the school record. | [Mount alignment](frames/cut-paper.png) · [Reveal](frames/desktop-origins.png) | [Tablet](frames/tablet-origins.png) |
| 03 · Education | The oak jamb conceals the change of corridor. The shared floor line and right-hand windows carry across it. Institution names and school aggregates stay on the reading surface. | [Column crossing](frames/cut-column.png) · [Library](frames/desktop-library.png) | [Timeline](frames/mobile-education.png) |
| 04 · Creator workspace | Three object labels sit beside the notebook, monitor and microphone. The adjoining skills list exposes the same details by keyboard or touch. | [Workspace](frames/desktop-skills.png) · [Monitor](frames/desktop-monitor.png) | [Skills](frames/mobile-skills.png) |
| 05 · Projects | The actual monitor field fills the bezel. The ridge dissolve briefly superimposes two landscapes. The valley leads into a separate scientific atlas. The meeting chapter uses a synthetic recording, then returns through the laptop bezel. All 15 cases follow in HTML. | [Monitor crossing](frames/cut-monitor.png) · [Ridge](frames/cut-ridge.png) · [Atlas](frames/desktop-terrain-layers.png) · [Speech workflow](frames/desktop-caption-process.png) · [Return](frames/cut-return.png) · [Directory](frames/desktop-projects.png) | [Farm](frames/tablet-agronexus.png) · [Valley](frames/tablet-terrain.png) · [Recording](frames/mobile-caption-craft.png) |
| 06 · Milestones | The publication status, dates, documents and four credential records are selectable text. The gallery artwork is illustrative. Its door already contains the closing landscape. | [Gallery](frames/desktop-milestones.png) · [Door edge](frames/cut-door.png) | [Gallery](frames/mobile-milestones.png) |
| 07 · Contact | The view clears the jamb and settles. Career interests, email and résumé remain readable on paper and work in stills mode. | [Horizon](frames/desktop-next.png) | [Mobile](frames/mobile-next.png) |
| Recruiter | The first viewport gives identity, degree, focus, résumé and contact. All three flagship rows fit on the tablet. On the phone the third project takes a short scroll. | [Desktop](frames/desktop-work.png) | [Tablet](frames/tablet-work.png) · [Mobile](frames/mobile-work.png) |

Against the approved “Light through a frame” treatment, the opening preserves the two-column paper-and-oak composition, the right-hand daylight and the unfilled mount. Type and navigational controls remained outside the image apertures in the reviewed frames. At large magnification the doorway and monitor remain still-image composites. Foreground foliage visibly overlaps during the ridge dissolve. These are limits of the chosen photographic-plate treatment. The gallery approach showed a briefly empty surface on a cold multi-chapter jump. The final build requests the plates as soon as the chapter becomes near and provides an HTML caption during decoding. [Accepted treatment](../STORYBOARD.md) · [Desktop](desktop-review.jpg) · [Tablet](tablet-review.jpg) · [Mobile](mobile-review.jpg)

The screen recording contains actual forward and reverse scroll through the four signature cuts plus the ridge, then jumps from the ending back to the monitor and opening. Frame timing was recorded in a separate run with video recording off. Five of six sampled apertures returned identical screenshot pixels. The sixth, the gallery jamb, returned identical scroll position, camera transform, window and exposure. The residual raster difference is recorded separately. [Motion playback](motion.webm) · [Decoded frames](motion-review.jpg) · [Camera states](visual.json) · [Gallery pixel comparison](door-raster.json)

## Defects corrected

| Finding | Change and retest |
| --- | --- |
| The original landing page claimed a university CGPA, deployment totals and a universal working demo. The HTML also contained two descriptions and identified Srikar as the applicant. | The legacy view now uses the verified project, flagship and credential counts, attributes the application to VIT, credits Srikar as a named inventor and qualifies the current status. The build emits one description from the site configuration. The source résumé retains its self-reported academic record. [Original view](../../src/App.tsx) · [Verified profile](../../src/data/profile.ts) · [HTML](../../index.html) |
| External font loading made earlier offline screenshots use different typography and sent a third-party request before interaction. | The same three approved families now load from hashed, licensed local Latin WOFF2 files. No external stylesheet or runtime package was added. [Font wiring](../../src/index.css) · [Licenses](../../public/licenses) |
| Several visible link/button labels differed from their accessible names. Some case-study evidence links, selector numbers, metadata and legacy labels had insufficient contrast. Scrolling past the opening removed the Journey’s top-level heading. | Matched spoken and visible labels, corrected foregrounds on dark and light surfaces and kept a permanent top-level Journey heading. Automated scanning covers both route families, all 15 canonical cases, the publication dialog, camera skills and mobile contact. [Scan results](axe.json) |
| The previous reading position could be lost on an automatic change of motion capability. At the direct mobile ending the previous link partially intersected the sticky header. | The motion change and opening-image failure now preserve a reading anchor. Verified terrain at the same header edge through a preference change in both directions. Added keyboard scroll clearance and enough clearance behind the last gallery link. [Journey](../../src/pages/JourneyPage.tsx) · [Touch bounds](touch-target.json) |
| The legacy contact control announced clipboard success before the operation completed. | It now shares the copy control that waits for success and exposes a selectable address when copying fails. [Copy control](../../src/components/CopyControl.tsx) |

## Release checklist

| V2 requirement | Finding |
| --- | --- |
| Original recovery, migration parity and rollback | Original root and all 15 legacy case fragments rendered. Each canonical case was refreshed and its title matched its legacy counterpart. The two build-time switches recovered the original route family and the text Journey. [Route map](../ROUTE_MIGRATION.md) |
| Seven chapters, four cuts and three flagships | All seven and the recruiter view were exercised at 1440×900, 768×1024 and 390×844. Additional checks used 1366×768, 320px reflow, landscape resizing and 200% root text enlargement. The latter is a text-scale proxy. [Rendered frames](frames) |
| Work, résumé, research and contact | Work requests no Journey runtime or cinematic image. Checked skip-to-main, project search empty/reset, Back/Forward, 15 direct cases, PDF response signatures, résumé path, contact and the evidence viewer. The scripted recruiter task covers discovery and navigation. A timed session with an unfamiliar recruiter remains outstanding. [Browser evidence](visual.json) |
| Reduced motion, touch, media failure and fallback | Touch and system reduced motion select stills. Touch opens the skills panel. Chrome ran with WebGL disabled. Blocking all Journey images and the document preview left facts, contact and PDF links accessible. A failed case chunk offered reload and recovered. The loaded Journey retained its evidence text and email action when disconnected. A fresh offline entry requires a network connection. With JavaScript disabled the shell offers résumé and email. |
| Accessibility and browser coverage | Checked skip focus, keyboard dialog entry, wrap, Escape and focus restoration. Edge, Firefox and WebKit traversed chapter anchors, reversed to earlier chapters and reopened the research record. Real screen-reader speech, Windows high contrast, iOS Safari and physical Android devices remain outstanding. Playwright WebKit on Windows only establishes engine coverage. [Engine results](engines.json) |
| Accuracy, privacy and asset provenance | The supplied cover and journal support **published Indian patent application IN202641065384 A1**, filed May 24 and published June 5, 2026. VIT is the applicant. Srikar is a named co-inventor. Subsequent examination/grant and individual issuer verification remain unverified. The gallery uses the reviewed one-page excerpt. Both public documents have no attachments, private Drive links or telephone actions in the inspected files. The original portrait has no detected EXIF or XMP. Scientific map assets have source, units and scope. The synthetic meeting example identifies its provenance. [Ledger](../CONTENT_LEDGER.md) · [Document inspection](documents.json) · [Asset manifest](../ASSET_MANIFEST.md) |
| Links, dependencies and metadata | Checked 48 distinct HTTPS references in application source with redirect-following HEAD requests. 46 returned 200. LinkedIn returned 999 and USGS returned 403 to the client. The SRTM page is indexed under its [official USGS title](https://www.usgs.gov/centers/eros/science/usgs-eros-archive-digital-elevation-shuttle-radar-topography-mission-srtm-1?qt-science_center_objects=0). Browser access for these two links remains unconfirmed. Verified the local PDF aliases. The dependency advisory service reported zero findings for this lockfile. The private-review configuration still emits noindex/nofollow and disallows crawling. Client titles update on professional routes. HTML and social previews use a shared description and title. Canonical production host, indexing preference and project-specific social previews remain release decisions. [Link results](links.json) · [Dependency report](dependency-audit.json) |
| Performance, cleanup and real devices | Local cold/warm, frame, transfer and repeated navigation measurements appear in the accompanying profile. Real-user p75 LCP, INP and CLS, device GPU memory, thermal performance, battery and extended leak testing remain unavailable. [Performance profile](PERFORMANCE.md) |
| Build and deployment | TypeScript, production build and all 11 repository tests passed. Existing Vite native-config warnings remain. Local preview returned the reviewed entry bundle. This review made no deployment. Production cache headers, redirects, custom domain, deep-link rewrites and the public copies of the documents require post-deploy verification. [Project state](../PROJECT_STATE.md) |

## Reproducing the browser pass

Run from the repository root. The review used the installed React/Vite toolchain, Playwright 1.66.0 and axe-core 4.14.1. The browser QA packages and downloads live in the ignored `.tmp-phase9` directory. Application dependencies and lockfiles did not change in this phase.

```powershell
npm.cmd run build -- --outDir .tmp-phase9/site
npm.cmd install --prefix .tmp-phase9/tools --no-save --no-audit --no-fund playwright@1.66.0 axe-core@4.14.1
$env:PLAYWRIGHT_BROWSERS_PATH = Join-Path (Get-Location) '.tmp-phase9/browsers'
& .\.tmp-phase9\tools\node_modules\.bin\playwright.cmd install firefox webkit ffmpeg
node docs/phase-9/audit.cjs visual
node docs/phase-9/audit.cjs axe
node docs/phase-9/audit.cjs engines
node docs/phase-9/audit.cjs measure
```

Chrome and Edge use their installed channels. Each command starts a temporary loopback Vite preview. JSON records contain the observed outcomes, including differences. Review the results themselves when repeating the audit. [Browser driver](audit.cjs) · [Profiling driver](measure.cjs)

