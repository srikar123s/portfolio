# Local review and recovery · 14 December 2026

Branch codex/phase14. Baseline 818661e. Original / and /#project/<slug> remain in place. The opt-in experience is /journey. /work, /projects and /projects/<slug> stay independent. At resumption, main and codex/phase14, including their local origin tracking refs, already pointed to f7d7dca. The main checkout had fast-forwarded. Continued on codex/phase14. No push, deployment, origin switch or provider change performed in this review. A fresh compilation matched the 79 tested files.

**Remote observation** · [Chrome](render-visible.json) found Phase 14 controls on the public Render Journey served by a Vite development shell. [Render retry](render-retry.json) confirms the served HTML differs from the production build. The [initial checks](readback.json) include Vercel redirects. Active deployment IDs and initiator are unknown. Do not push either branch to publish an overlay. Inspect provider branch and automatic deployment settings before any changes. Only the independent four-file operation has authorization. Any rollback of the live site requires a separate decision.

## Local review

On Windows with Node 24.19.0, from the checkout, use npm ci on a clean source copy, then npm run typecheck, npm run lint, node --test tests/portfolio.test.mjs and npm run build. The ordinary output is dist. The tested output was built with npm run build -- --outDir .tmp-phase14/candidate so the earlier dist remains available. The packaged candidate is [.tmp-phase14/phase14-review.zip](../../.tmp-phase14/phase14-review.zip). Test it locally with the Vite preview command below. Keep the checkout and documents outside any site root.

```powershell
npm run preview -- --host 127.0.0.1 --port 4184 --outDir .tmp-phase14/candidate
```

Open [the story](http://127.0.0.1:4184/journey), [Work](http://127.0.0.1:4184/work) and [the original](http://127.0.0.1:4184/). The Vite development server in this workspace may already have its own port. The preview command above targets the packaged build.

## Recovery

* [Previous Journey](../../.tmp-phase14/rollback-journey.zip) is the compiled pre-edit tree. [Original-mode fallback](../../.tmp-phase14/rollback-original.zip) was built with VITE_PORTFOLIO_V3=false and restores legacy navigation. Both preserve the approved public document bytes. For isolated local comparisons choose .tmp-phase14/before or .tmp-phase14/legacy in the command above. Verify [package digests](packages.json) before extracting a ZIP into its own empty directory. No mixing of hashed chunks.
* [Source before editing](../../.tmp-phase14/source-before.zip) includes the existing untracked hotfix preflight. [Current source](../../.tmp-phase14/phase14-source.zip) includes the private engineering evidence. Neither is for distribution. Extract into a separate private directory for recovery. No destructive reset needed. Dependencies, historical temporary builds, account data and ignored evidence caches remain outside these snapshots.
* With future explicit approval only, promote the exact selected static artifact atomically. Keep the index revalidatable, serve files before the SPA fallback, support all documented deep links, and configure cache invalidation for the PDFs. Verify active deployment ID, actual served hashes, both plain and query requests, navigation, résumé and contact. If a deployment fails checks, switch the artifact pointer back to the approved known-good snapshot and repeat the same readbacks. Preserve the authorized PDF overlay if the target currently uses the older alias. Do not publish historical source ZIPs, audit reports or .tmp folders.
* The separate four-document task stays with [the approved runbook](../release-closure/HOTFIX.md) and [preflight](../resume-review/hotfix-live-preflight.json). It has scoped authorization for Render and the specified Vercel preview only. It does not authorize publishing this build. Operator access and the exact live revisions are unresolved. Apply only to a matching active artifact and recheck the shell. Do not use any historical Phase 13 PDF ZIP.

## Test reproduction

The existing local tool cache includes Playwright and axe under .tmp-phase9/tools/node_modules and browser binaries under .tmp-phase9/browsers. See the existing Phase 9 setup on a fresh machine. Chrome and Edge channels are installed separately. Run engines in an environment where browser subprocesses are permitted. Keep performance runs separate from recording and other heavy activity. QA artifacts belong in private storage.

```powershell
$env:QA_BUILD = '.tmp-phase14/candidate'
$env:QA_OUTPUT = 'docs/phase-14/qa'
node docs/phase-12/suite.cjs verify axe engines
node docs/phase-14/verify.cjs scenes
node docs/phase-14/closure.cjs
node docs/phase-14/district-a11y.cjs
node docs/phase-14/verify.cjs routes
node docs/phase-14/resume.cjs
# To compare the two Phase 14 versions in this workspace
$env:QA_BASELINE = '.tmp-phase14/finish/prior'
$env:QA_TRACE_PATH = 'docs/phase-14/closure/'
node docs/phase-14/profile.cjs 4
node docs/phase-14/profile.cjs 4 lab
node docs/phase-9/audit.cjs measure
node docs/phase-14/extended.cjs
node docs/phase-14/layout-probe.cjs
node docs/phase-14/record.cjs
node docs/phase-14/record.cjs mobile
node docs/phase-14/record.cjs cuts
node docs/phase-14/review.cjs
node docs/phase-14/review.cjs cuts
# Use the local Pillow cache for sheets and a separately started localhost preview for readback
$env:PYTHONPATH = '.tmp-phase12/tools'
python docs/phase-14/contact.py
python docs/phase-14/loopback.py
npm run build -- --outDir .tmp-phase14/confirmation
python docs/phase-14/pack.py
```

The profile script requires both before and candidate. The résumé script and packaging script also require legacy. The packaging script expects this Git working tree and the preserved pre-edit ZIP. Browser tests update evidence files. The old visual test references superseded DOM selectors. Use the Phase 14 scene runner for projection and cut assertions.

## Closure snapshot

The branch has additional local changes since f7d7dca. Prior to edits, compared all 1,287 members of the private source ZIP to the checkout and preserved the sole additional path, packages.json, separately. The [previous source](../../.tmp-phase14/finish/phase14-source.zip), [previous review ZIP](../../.tmp-phase14/finish/phase14-review.zip) and [original digests](../../.tmp-phase14/finish/packages.json) permit recovery of the previous Phase 14 iteration. For an earlier baseline use the two rollback packages above. The [architecture report](ARCHITECTURE.md) includes separate GPU lab reproduction. It has no production dependency.
