# Portfolio release candidate · December 13, 2026

The verified build is ready for local review. Production authorization and the checks in [QA](QA.md) are still open. The root opens the original portfolio. The separate routes are `/work`, `/projects` and `/journey`. [Original preview](http://127.0.0.1:4184/) · [Recruiter preview](http://127.0.0.1:4184/work) · [Journey preview](http://127.0.0.1:4184/journey)

## Packages and checkpoints

| Package in `.tmp-phase10/` | Purpose |
| --- | --- |
| [candidate.zip](../../.tmp-phase10/candidate.zip) | Production static files. Extract directly into a fresh publish directory so `index.html` is at its root. |
| [source-checkpoint.zip](../../.tmp-phase10/source-checkpoint.zip) | Exact build inputs with both lockfiles, application source, assets, tests and Figma integration. The handover and editorial records live under `docs/` in the workspace. |
| [rollback-text.zip](../../.tmp-phase10/rollback-text.zip) | Text Journey and full recruiter routes. |
| [rollback-legacy.zip](../../.tmp-phase10/rollback-legacy.zip) | Original landing and legacy project fragments with corrected public evidence and safe PDFs. |
| `original-private-bc1c70d.zip` | Exact original Git tree at `bc1c70db9b6a433e120257172ee46d272f97ba5f`. Keep this archive private. It contains the original documents including personal details. |

The [release manifest](release-manifest.json) records SHA-256, lengths, all 15 slugs and the exact build inputs. The production shell hash is `621595d1dd2adaba14c3ad683f2d39eec2571be1758e074e371dc3f61b1ace2f`. Keep the manifest alongside the archives. The original Git revision and working changes remain recoverable. No Git staging or commit was required for the archive checkpoint.

## Setup and local verification

The clean npm release build used Node 24.19.0, npm 12.2.0 and Vite 8.3.5. The checked-in Figma toolchain selects Node 22 and pnpm 10.34.3. Vite requires 22.12 or newer on the Node 22 line. Run the standalone commands from the source root or the extracted source checkpoint. Inside Figma Make, use its existing development preview.

```sh
npm ci
npm run typecheck
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 4184 --strictPort
```

For an independent development session use `npm run dev` with a free port. The preview command is for local inspection. A deployed static site serves the output directory directly.

| Build setting | Meaning |
| --- | --- |
| `VITE_PORTFOLIO_V3` unset | Default. Enables the additive routes and leaves the original portfolio at root. |
| `VITE_PORTFOLIO_V3=false` | Routes Work and Projects to `/#work`, case studies to legacy hashes, and Journey to root. |
| `VITE_JOURNEY_SLICE=false` | With additive routes enabled, replaces the cinematic Journey with the text route while keeping recruiter and case study URLs. |
| `FIGMA_PUBLIC_URL` | Leave unset for a root-hosted build. A preview mounted under a subpath needs its own base build, rewrite rules and fingerprints. |
| `PORT`, `FIGMA_DEV_SERVER_HOST` | Vite listen settings for development or local preview. Static hosting requires no application processes or secrets. |

Vite reads mode switches at build time. Use a fresh output directory for each variant. Leave the noindex setting in `.figma/make/site.json` for review. Search indexing, canonical host and the site linked from the public domain require a separate approval.

## Authorized rollout

1. Record the current deployment ID, commit, service type, build settings, rewrites and headers. Capture the previous shell and document hashes privately. The current Render site serves a 41-page patent PDF and an earlier résumé with contact and credential details removed from the candidate. For a public rollback, keep the prepared legacy package available so those older files are not restored.
2. After authorization, stage the exact candidate on a separate static preview origin with auto-deploy off. Publish only the archive contents. Render Static Site settings for a source build are root directory at repository root, Node `24.19.0`, build command `npm ci && npm run build`, and publish directory `dist`. If staging from source, record the precise approved commit and verify the staged bytes. Render's signed-in settings and service type were unavailable in this phase. [Render static sites](https://render.com/docs/static-sites)
3. Configure file delivery before client-routing rewrites. Add **Rewrite** rules from `/work`, `/journey`, `/projects` and `/projects/*` to `/index.html`. Root serves its ordinary index. Assets and documents should return their own MIME types. Leave missing assets as 404s. Render’s existing-file rule takes precedence over rewrites. A prefixed preview needs corresponding prefixed rules. [Render rewrite behavior](https://render.com/docs/redirects-rewrites)
4. On the staging URL run the command below, then use a browser to verify first entry and refresh on the three flagship case studies, `/#project/caption-craft`, `/journey#next`, `/work#patent` and `/work#contact`. Download the résumé, open the publication excerpt, play the sample, and open the elevation and risk maps. Verify header and document policies at the CDN. Compare the served version with the manifest. [Route map](../ROUTE_MIGRATION.md)
5. Promote only after owner approval. Reuse the exact verified artifact or the equivalent verified commit and settings on the authorized target. Keep the existing domain mapping unless explicitly asked to change it. Repeat the byte and browser checks at the public origin, record the deployment ID and observed HTML and PDF hashes, and mark deployment verified only after they pass. [Render deploys](https://render.com/docs/deploys)

```sh
node docs/phase-10/verify-host.mjs https://YOUR-APPROVED-PREVIEW/ docs/phase-10/release-manifest.json candidate
```

If a rebuild emits different bytes, treat it as a separate candidate and repeat checks with its own manifest. Check cache policy against the actual host. Hashed files under `/assets/` can cache long term. HTML, PDFs and fixed-name Journey files should revalidate or use short max-age so rollback and document updates reach visitors. The verifier compares bodies after normal HTTP decompression.

## Rollback

1. For a Journey-only issue, publish `rollback-text.zip` to the same approved destination. Alternate source build sets `VITE_JOURNEY_SLICE=false` before `npm run build` with additive routes enabled.
2. For an issue across additive routes, publish `rollback-legacy.zip`. Alternate source build sets `VITE_PORTFOLIO_V3=false` before `npm run build`. Retain the rewrites so bookmarked case paths reach the legacy redirect. Work and project indexes should end at `/#work`.
3. Verify the expected variant by replacing `candidate` in the verifier command with `rollback-text` or `rollback-legacy`. Confirm the resulting browser URLs and the safe document hashes. If using Render's dashboard Rollback, choose a known safe deployment. Render does not restore static rewrite rules, headers or domains when rolling an artifact back. Restore those settings separately from the recorded configuration when needed. [Render rollbacks](https://render.com/docs/rollbacks)
4. To recover the original source for private audit, extract `original-private-bc1c70d.zip` to a new directory or inspect the preserved Git revision. Use the prepared legacy build for a public rollback.

## Maintenance

Add new project metadata to [projectCatalog.ts](../../src/data/projectCatalog.ts) and its evidence to [projectsData.tsx](../../src/data/projectsData.tsx) or [collectionDossiers.ts](../../src/data/collectionDossiers.ts). Keep slugs stable and record role, source, tested behavior, dates and limitations in the [ledger](../CONTENT_LEDGER.md). Keep Work and Journey on the shared catalog. The three featured worlds have explicit IDs. Update route parity and link tests when adding a dossier.

For a new scene, keep a direct fragment and HTML reading path. Reuse the scroll-to-pose pattern in [the Journey entry](../../src/pages/JourneyPage.tsx) and camera modules under `src/journey/`. Verify image registration and reduced-motion and failure behavior before adding an asset to `public/`. Preserve the high-resolution master separately. Export responsive WebPs with documented crop, dimensions, compression and captions, then rerun the camera tests and browser review. [Asset inventory](PROVENANCE.md)
