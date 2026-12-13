# Phase 14 · 14 December 2026

**Hold.** Local review and two offline fallback builds only. See [recovery instructions](phase-14/RELEASE.md). Owner authorized the PDF-only hotfix independently. The redesigned public site has no deployment approval.

[Review report](PHASE_14_COMPLETION_REPORT.md) · Earlier entries below are historical.

# Release checklist · 13 December 2026

**Current verdict · Hold public release.** The exact submitted résumé replaces all prior copies in the current candidate and its fallbacks. The user has authorized an unmodified local replacement. The PDF contains a phone number and four certificate links, and its grade and hazard claims need separate review for public release. The older résumé archives and four-document hotfix are historical. Current release evidence and candidate hashes are in the [document review](resume-review/REPORT.md).

For the targeted follow-up, use the [current candidate and QA evidence](release-closure/REPORT.md), the [interactive evidence checklist](release-closure/checklist.html) and the [four-document operator instructions](release-closure/HOTFIX.md).

## Phase 13 handoff

**Hold the public release.** [Use this current runbook](phase-13/RELEASE.md) and the [remaining evidence checklist](PHASE_13_USER_CHECKLIST.md). The Phase 12 instructions below are historical except for tool installation. Use only the Phase 13 archives with their matching [manifest](phase-13/release-manifest.json).

- [x] Local four-document overlay, production candidate and two fallbacks compared over loopback and checked in the applicable local tests.
- [ ] Obtain separate privacy authorization, contain all aliases and prior shares, recheck served hashes. Both A13 and R03 currently fail.
- [ ] Resolve the pending asset, scope, credential, browser, device, manual, startup and accessibility evidence in the [matrix](REQUIREMENTS_TRACEABILITY_MATRIX.md).
- [ ] Approve exact origin and candidate, validate real response headers, canonical behavior and rollback in an authorized environment.
- [ ] Authorize public promotion separately and verify the actual served release. No default switch authorized.

---

# Release checklist and privacy response · Phase 12

**Hold release.** The local candidate fixes the document and voice problems. The public origin still exposes earlier files. No service, deployment, DNS, indexing or default-route change was made. This supersedes the [Phase 11 checklist](phase-12/baseline/RELEASE_READINESS_CHECKLIST.md). The older builds remain private recovery evidence.

## First priority for the authorized service owner

1. Restrict access to the old documents immediately at the serving layer if authorized. Include case and space variants, previous aliases and preview origins. If restrictions are unavailable, prioritize a separately approved document-only replacement or the corrected legacy package. Do not wait for a cinematic launch. Review the sharing settings for the four previously linked credential documents privately and revoke unintended anonymous access if authorized. Preserve the private source evidence. Removing a link cannot recall copies already downloaded.
2. Record current service type, release ID, source revision, build and start commands, publish directory, environment names, auto-deploy, rewrite rules, response headers and host aliases privately. The public case path returned an HTML development entry. The dashboard configuration is unknown. Never publish the workspace, Git history, documentation, source checkpoint, dev server or temporary directories.
3. Replace all four file bodies together. The former 41-page PDF and résumé matched the same historic digests both normally and with a query parameter. The host replied with no-cache and dynamic cache indicators. Cache clearing alone cannot establish a corrected origin. Revalidate or purge the affected paths at every configured cache after replacement. Check browser and CDN responses again. Investigate previous public release URLs and search caches separately. [Read-only results](phase-12/after/host.json) · [Phase 11 document analysis](phase-11/evidence/source-verification.json)
4. For the corrected candidate and either fallback, `/multi-hazard.pdf`, `/multi%20hazard.pdf` and `/Multi-Hazard-Patent-Report.pdf` must all be the same 63,208-byte excerpt with SHA-256 `9eda2d6fe990d0aa6815242d779e929c2772b27571a410367097b224232e2435`. `/Srikar-Yalamarthi-Resume.pdf` must be 5,502 bytes with SHA-256 `4aa3fbdca94aeaeb38b9f5b52d9fa9c47a36381feb06addd617244af05f7a185`. A restricted origin may return 403/404 while contained. Public recovery requires the intended files, MIME types and digests. Never restore the old exposed release as a quick rollback.

## Local verification and rebuild

Run in an isolated copy with the npm lockfile. Tested with Node 24.19.0, npm 12.2.0 and Vite 8.3.5 on Windows. The repository retains the Figma pnpm setup. Leave `FIGMA_PUBLIC_URL`, `VITE_PORTFOLIO_V3`, `VITE_JOURNEY_SLICE` and `PORTFOLIO_INDEX_ORIGIN` unset for the candidate. The browser tools live outside package dependencies. Use installed Chrome and Edge and the Playwright browser builds below. No production records are needed to run local QA.

```powershell
npm.cmd ci
npm.cmd run format:check
npm.cmd run typecheck
npm.cmd run lint
npm.cmd test
npm.cmd run build
npm.cmd install --prefix .tmp-phase9/tools --no-save --package-lock=false playwright@1.66.0 axe-core@4.14.1
$env:PLAYWRIGHT_BROWSERS_PATH = Join-Path (Get-Location) '.tmp-phase9/browsers'
./.tmp-phase9/tools/node_modules/.bin/playwright.cmd install firefox webkit ffmpeg
npm.cmd run test:e2e
npm.cmd run test:browser
npm.cmd run preview -- --host 127.0.0.1 --port 4184 --strictPort
```

`test:browser` runs verify, reflow, viewports, visual, axe, engines and measure in order, writing to `.tmp-phase12/e2e` by default. Inspect results even when the exit code is zero. `QA_BUILD` and `QA_OUTPUT` override source directory and output location. The full repository supplies evidence, provenance and additional regeneration tools. The source checkpoint supplies application build inputs and QA scripts. No model, original personal document or image-generation tool is required for the web build.

For packaging, start in a clean terminal with the same defaults. Each output directory is dedicated to a generated build.

```powershell
npm.cmd run build -- --outDir .tmp-phase12/after
$env:VITE_JOURNEY_SLICE='false'
npm.cmd run build -- --outDir .tmp-phase12/rollback-text
$env:VITE_JOURNEY_SLICE='true'
$env:VITE_PORTFOLIO_V3='false'
npm.cmd run build -- --outDir .tmp-phase12/rollback-legacy
Remove-Item Env:VITE_JOURNEY_SLICE
Remove-Item Env:VITE_PORTFOLIO_V3
python docs/phase-12/package.py
node docs/phase-12/compare.mjs
node docs/phase-12/smoke.cjs
```

Use [the manifest](phase-12/release-manifest.json) as the review record. Copy it privately before regeneration. The packager requires candidate parity with `dist` and checks document and audio hashes. The [HTTP rehearsal](phase-12/after/loopback.json) checked 19 shells per build, plus 77 candidate files, 72 text fallback files and 77 legacy files. [Browser checks](phase-12/after/smoke.json) cover actual route behavior. A shell match by itself cannot validate an SPA.

## Rollout only after explicit authorization

- [ ] Approve public résumé wording, individual award disclosures, illustrative material, retained public portrait and scope of the deployment. Establish the target service, ownership and exact domain. Keep review noindex. The optional build-only `PORTFOLIO_INDEX_ORIGIN` takes an approved HTTPS origin with no trailing slash. It requires fresh fingerprints and separate indexing approval.
- [ ] Stage the exact [candidate archive](../.tmp-phase12/candidate.zip) contents with `index.html` at the root in an empty static publish directory. An alternative source build on a confirmed Render Static Site uses `npm ci && npm run build` and publishes `dist`. For a Web Service, use the corresponding verified static serving setup or a separate authorized static preview. Keep the current domain and default root. Disable unintended automatic promotion. [Static sites](https://render.com/docs/static-sites) · [Deploy controls](https://render.com/docs/deploys)
- [ ] Serve files first. Configure rewrites from `/work`, `/journey`, `/projects` and `/projects/*` to `/index.html`. Check nonexistent media returns 404. Use revalidation on HTML, PDFs, audio and stable-name imagery. Reserve long immutable caching for fingerprinted files. Verify gzip or Brotli, HTTPS, cross-origin policy and cache headers on real responses. [Rewrite behavior](https://render.com/docs/redirects-rewrites)
- [ ] Substitute the approved URL below. Verify shell, media, MIME and full digests. Inspect every normal and cache-query document hash against the four targets above. Require no match to the historical files. Recheck `/`, `/#project/caption-craft`, refreshed case routes, `/work#patent`, `/journey#next`, résumé, maps, optional audio and mail link in a fresh browser. Record version, time and results before promotion. Repeat after any approved public rollout.

```powershell
node docs/phase-10/verify-host.mjs https://APPROVED-HOST/ docs/phase-12/release-manifest.json candidate
python docs/phase-12/host.py https://APPROVED-HOST/ .tmp-phase12/post.json
```

## Rollback only within authorized deployment scope

Freeze promotion if any old hash, missing case, broken document, incorrect MIME, unreadable mode or startup failure appears. For a camera regression publish the complete [text build](../.tmp-phase12/rollback-text.zip) in a fresh directory. For a routing regression publish the [legacy build](../.tmp-phase12/rollback-legacy.zip). Keep the same rewrites. Replace `candidate` with `rollback-text` or `rollback-legacy` in the verifier, repeat both checks, confirm the correct experience and record the active release. Text keeps Work and cases. Legacy maps Work/Projects to the original work section, direct cases to their original fragments and Journey to root. Provider rollback is appropriate only to an independently verified safe release. [Render rollback documentation](https://render.com/docs/rollbacks)

## Unobserved acceptance checks

- [ ] Test actual iOS Safari and Android Chrome on touch hardware, including rotation, interrupted media, scrollbar/gesture control, a sustained traversal for heat and battery and recovery from backgrounding.
- [ ] At native 200% browser zoom and large OS text, confirm navigation, project controls and document dialogs remain visible. Listen to NVDA with Chrome or Firefox and VoiceOver with Safari. Check first tab, chapter names, reading order, dialog name, Escape and focus restoration, audio transcript and document alternatives.
- [ ] Give a new recruiter 30 seconds on Work without coaching. Ask them to identify role, education, a contribution, how to download the résumé and where to contact Srikar. Record actual answers.
- [ ] Verify public LinkedIn destination manually, individual credential proof and any newer patent status before strengthening claims. Obtain consent before gathering real field p75 LCP, CLS or INP. No analytics were installed.
