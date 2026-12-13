# Phase 13 · Private release and containment runbook

**Decision on 13 December 2026 · HOLD**. This is an offline candidate. The original portfolio is still `/`. Journey and Work are opt-in routes. Host type, operator authority and public cutover are unconfirmed. No external changes are authorized.

## 1. Contain the live exposure separately

[Observed responses](after/host.json) match the historical development shell on a direct project URL and the earlier documents. [Analysis of earlier files](../phase-11/evidence/source-verification.json). Treat the old 41-page report, earlier résumé with phone information and the four linked private certificate destinations as exposed. Do not include these originals in any publish directory. Ask the operator to review old previews, aliases, public shares and cached copies and restrict them with permission. A purge alone cannot fix incorrect origin bytes.

1. Obtain explicit authority for the named service **only for the four PDF paths**. Record current release ID, source revision, aliases, rewrite rules, deployment method and rollback control privately. Restrict old paths promptly at the edge if authorized. Preserve original records privately.
2. Use [privacy-hotfix.zip](privacy-hotfix.zip), SHA-256 `b4ffeb6816b0b726ea09120c1fa50f7fc09f85c1e8edb6bdd9170eb3d89f4c6a`. It contains only four files and no HTML, JavaScript or media changes. Compare `Get-FileHash docs/phase-13/privacy-hotfix.zip` before use. [Local proof](after/hotfix.json) includes ordinary and query responses from a server reading the archive.
3. With approval, overlay its **contents** at the root of an isolated copy of the exact active published artifact. For a source-driven host, use the equivalent `public/` of an isolated checkout of that deployed revision. Verify the diff is only these four documents. Do not publish the overlay alone as a complete site or build the hotfix from the redesigned branch. If the old page itself exposes private data, restrict that surface separately with permission.
4. Publish only after the explicit document approval. Invalidate all known URL and query variants, including previous previews where applicable. Expect `/multi-hazard.pdf`, `/multi%20hazard.pdf` and `/Multi-Hazard-Patent-Report.pdf` to return identical 63,208-byte one-page publication excerpts and `/Srikar-Yalamarthi-Resume.pdf` a 5,502-byte one-page résumé. [Expected hashes and actions](after/documents.json). Require application/pdf and HTTP 200. The helper rejects redirects, mismatches and extra attachments. Run the following for **each** approved HTTPS origin, then independently check normal cached requests, browser downloads and the remaining public UI.

```powershell
$env:PYTHONPATH='.tmp-phase12/tools'
python docs/phase-13/hotfix.py --verify $approvedOrigin
```

On failure, keep access restricted with 403/404, correct the overlay and recheck. Never restore the exposed bytes. Keep old links restricted until the actual host is independently verified. Document-only authorization does not include a redesign, DNS, root-route switch, indexing or share changes. Even a successful overlay would leave development-shell parity open.

## 2. Private reproducibility

Use the [fingerprinted application checkpoint](../../.tmp-phase13/source-checkpoint.zip) or a private working copy. Preserve [release-manifest.json](release-manifest.json) and QA results before regeneration. The checkpoint holds application inputs and scripts. Use the full private repository for audit records, masters and QA fixtures. Tool versions and browser installation are in the [setup notes](../RELEASE_READINESS_CHECKLIST.md). Reinstall with the npm lockfile in an isolated copy using `npm.cmd ci`. Keep `FIGMA_PUBLIC_URL`, `VITE_JOURNEY_SLICE`, `VITE_PORTFOLIO_V3` and `PORTFOLIO_INDEX_ORIGIN` unset initially.

```powershell
npm.cmd run format:check
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npm.cmd run build -- --outDir .tmp-phase13/after
$env:PORTFOLIO_INDEX_ORIGIN='https://example.invalid'
npm.cmd run build -- --outDir .tmp-phase13/indexing
Remove-Item Env:PORTFOLIO_INDEX_ORIGIN
$env:VITE_JOURNEY_SLICE='false'
npm.cmd run build -- --outDir .tmp-phase13/rollback-text
$env:VITE_JOURNEY_SLICE='true'
$env:VITE_PORTFOLIO_V3='false'
npm.cmd run build -- --outDir .tmp-phase13/rollback-legacy
Remove-Item Env:VITE_JOURNEY_SLICE
Remove-Item Env:VITE_PORTFOLIO_V3
python docs/phase-13/package.py
node docs/phase-13/compare.mjs
$env:PYTHONPATH='.tmp-phase12/tools'
python docs/phase-13/privacy.py
python docs/phase-13/hotfix.py
$env:QA_BUILD='.tmp-phase13/after'
$env:QA_OUTPUT='docs/phase-13/after'
node docs/phase-12/suite.cjs
node docs/phase-13/smoke.cjs
node docs/phase-13/origins.cjs
node docs/phase-13/dossiers.cjs
node docs/phase-13/zoom.cjs
node docs/phase-13/shots.cjs all
node docs/phase-13/paper.cjs
node docs/phase-13/cycles.cjs
node docs/phase-13/trace.cjs after
python docs/phase-13/review_frames.py
npm.cmd run preview -- --host 127.0.0.1 --port 4184 --strictPort
```

Open [Journey](http://127.0.0.1:4184/journey), [Work](http://127.0.0.1:4184/work) and [original](http://127.0.0.1:4184/). QA tools use isolated Playwright and axe packages under `.tmp-phase9/tools`, browser binaries under `.tmp-phase9/browsers` and Python pypdf, Pillow and OpenCV. The memory sampler uses Windows PowerShell. Native zoom uses fresh private test profiles. The reserved indexing build is only for local interception.

## 3. Full release only after separate approval

- Resolve the [remaining gates](../PHASE_13_USER_CHECKLIST.md). Confirm exact revision and artifact digest, domain, service type, publish directory, maintenance window, automatic deployment behavior and fallback ownership. Keep noindex by default. Rebuilding for an authorized canonical HTTPS origin changes hashes and requires re-verification and new approval.
- Stage the [candidate](../../.tmp-phase13/candidate.zip) contents into a clean private static root. Serve real files first, then rewrite `/journey`, `/work`, `/projects` and `/projects/*` to `/index.html`. Missing assets must 404. Revalidate HTML, unversioned images, audio and documents. Use immutable caching only on fingerprinted assets. Inspect HTTPS, compression, cache hits, ETags and revalidation. Never serve the workspace, docs, source ZIP, a development server or a directory containing old versions.
- With authorization, run `node docs/phase-10/verify-host.mjs $approvedOrigin docs/phase-13/release-manifest.json candidate` and the eight PDF checks above. Repeat fresh and cache-warm checks of the root, legacy project hashes, all direct case refreshes, chapter navigation, Work, optional audio, resume and contact. Capture release ID, response headers, hashes and screenshots. Stop on any mismatch. Obtain explicit promotion approval and repeat against the served public version after any authorized promotion.

## 4. Recovery rehearsal

For broken motion or decoding, stage [text fallback](../../.tmp-phase13/rollback-text.zip) with `VITE_JOURNEY_SLICE=false`. It retains the professional routes and text collection. For broader routing failures, stage [legacy fallback](../../.tmp-phase13/rollback-legacy.zip) with `VITE_PORTFOLIO_V3=false`. It returns to the original hash navigation. Each retains the approved documents. Under the authorized rollback plan, replace the entire release atomically, preserve same-origin rewrite rules, revalidate and rerun both verification commands with `rollback-text` or `rollback-legacy` as the manifest variant. Verify legacy `/#project/chronowidget` and `/#work` or text `/journey#projects` and Work. If neither passes, keep access restricted. Never restore an unreviewed old release.

[Byte comparison](after/loopback.json) · [Chrome behavior](after/smoke.json) · [distribution checks](after/privacy.json) · [local indexing rehearsal](after/indexing.json). These checks stop at the local boundary.
