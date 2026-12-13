# Phase 1 baseline checks

December 11, 2026 on Windows with Node `24.19.0`, npm `12.2.0`, pnpm `11.25.0` and local Chrome `160.0.8195.19` controlled with bundled Playwright. Baseline used the existing `node_modules` tree. Builds targeted disposable directories so the existing `dist/` was preserved. Browser checks used a temporary loopback Vite production preview and blocked requests to remote fonts and other external origins. External evidence was checked separately.

## Git and dependency baseline

`git status --short --branch`, `git diff --stat`, `git diff --cached --stat`, `git ls-files`, `git log`, and `git rev-list --left-right --count HEAD...origin/main` were run. Starting state was `main` at `bc1c70db9b6a433e120257172ee46d272f97ba5f`, level with the existing `origin/main` tracking reference (`0 0`). The only user work in the initial status was the untracked V2 brief. No Git staging, commit, checkout, remote fetch or history change was needed. Source and lockfile paths are recorded in the [audit](REPOSITORY_AUDIT.md).

[.mise.toml](../.mise.toml) specifies Node 22 and pnpm 10.34.3. Vite and the React plugin need Node `^20.19.0 || >=22.12.0` in the installed distribution. [package.json](../package.json) has no `packageManager` or `engines` declaration. The [Figma installer](../.figma/make/install) uses pnpm and permits lockfile updates. The live dependency files inspected matched [package-lock.json](../package-lock.json), npm lock format 3. [pnpm-lock.yaml](../pnpm-lock.yaml) is v9 with these distinct resolutions.

| Direct package | Manifest range | Installed / npm lock | pnpm lock |
| --- | --- | --- | --- |
| `react` / `react-dom` | `^19.0.0` | `19.3.1` | `19.2.4` |
| `@types/node` | `^22.0.0` | `22.20.5` | `22.19.17` |
| `@types/react` | `^19.0.0` | `19.3.0` | `19.2.14` |
| `@types/react-dom` | `^19.0.0` | `19.3.0` | `19.2.3` |
| `@vitejs/plugin-react` | `^6.0.0` | `6.2.1` | `6.0.1` |
| `tailwindcss` / `@tailwindcss/vite` | `^4.0.0` | `4.3.4` | `4.2.2` |
| `oxfmt` | `^0.2.0` | `0.2.0` | `0.2.0` |
| `typescript` | `^5.7.0` | `5.9.3` | `5.9.3` |
| `vite` | `^8.0.5` | `8.3.5` | `8.0.5` |

Installed TypeScript declares Apache-2.0. The other direct packages above declare MIT. This was a package manifest review. Full transitive license, security and project artifact rights verification remain pending.

## Build, typecheck, formatting and security

| Check | Result | Evidence |
| --- | --- | --- |
| `npm.cmd run build -- --outDir .tmp-phase1-build` | **PASS**, exit 0 | Vite 8.3.5, 18 modules, 1.01 s for the workspace scratch build. A separate OS-temp build also passed (4.29 s). The Vite config warns that native loading will require replacing `__dirname` and adding JSON import attributes. |
| `pnpm.cmd run build --outDir .tmp-phase1-build` | **BLOCKED**, exit 1 | Available pnpm 11 attempted dependency registration/install before Vite. Windows rejected its project-store symlink (`EPERM`). |
| `pnpm.cmd --config.verify-deps-before-run=ignore run build --outDir .tmp-phase1-build-pnpm` | **PASS**, exit 0 with the installed npm tree | Same Vite 8.3.5 output asset names and sizes, 18 modules, 922 ms. This ran the existing build script with pnpm. An install and build against the pinned pnpm lock/environment remains unverified. |
| `node_modules/.bin/tsc.cmd --noEmit` | **PASS**, exit 0 | Strict project configuration includes app and Vite files. |
| `npm.cmd run format -- --check` | **FAIL**, exit 1 | Existing formatter differences in `src/App.tsx`, `src/components/ProjectDeepDivePage.tsx`, `src/data/projectsData.tsx`, `src/main.tsx`, `src/types/project.ts`, `vite.config.ts`. The check ran without applying changes. |
| Existing lint/test scripts | **N/A** | None defined in `package.json` and no tracked tests, linter config or CI workflow found. Browser observations below come from a one-off smoke script. |
| `npm.cmd audit --json --fetch-retries=0 --fetch-timeout=10000` | **BLOCKED**, exit 1 | Local DNS error `ENOTFOUND registry.npmjs.org` for the advisory endpoint. No vulnerability result available. Limited read-only scan of tracked portfolio source and config found no obvious literal secret assignments. This was not a security certification. |

### Build output and performance evidence

| File | Bytes | Gzip size reported by Vite |
| --- | ---: | ---: |
| `index.html` | 1,770 | 0.72 kB |
| `assets/index-Bg9jP5hf.css` | 55,465 | 11.63 kB |
| `assets/index-X7mxD05E.js` | 400,881 | 123.34 kB |
| `robots.txt` | 26 | 0.04 kB |

Initial HTML/CSS/JS total **135.69 kB gzip as calculated by Vite**, excluding fonts, portrait and optional documents. All files in the emitted site total 2,808,762 bytes before HTTP compression, including three copies of the patent PDF. Build estimates do not measure browser transfer from Render, Core Web Vitals, scroll smoothness, mobile thermals or cache behavior.

## Local production preview and browser smoke

The instructed default Figma Make port (`8443`) was not reachable from the shell. A temporary local Vite preview served the production build on loopback, using Vite’s preview API with `build.outDir` set to the scratch output. Playwright booted actual headless Chrome. Reviewed desktop frames of the hero and Crop Connect dossier at 1440 × 900 and a 390 × 844 emulated mobile hero frame. Scratch captures were for inspection. No images are tracked. Mobile checks used touch emulation, DPR 2 and reduced motion. There was no physical-device or screen-reader run.

| Check | Result | What was exercised |
| --- | --- | --- |
| Home, content and section anchors | **PASS** | Rendered hero and decoded portrait, 10 cards, 3 skills groups/24 pills, 4 certificate card links, 3 résumé download affordances. Observed all six current anchor elements (`top`, `work`, `skills`, `education`, `patent`, `contact`). Verified `noindex, nofollow` in DOM and disallow-all `robots.txt` served. |
| Projects collection | **PASS** | Category counts 10/4/2/4, Caption Craft keyword filtering, no matches and reset to all projects. |
| Case studies | **PASS** | Opened all ten `/#project/<id>` routes, selected project matched the dossier. Caption Craft refresh, adjacent navigation to Crop Connect, back/forward, share clipboard and return to `/#work` worked. Browser reported zero uncaught page errors in this smoke. |
| Invalid links and proposed paths | **FAIL** for meaningful not-found behavior | `/#project/invalid-id` opens AgroNexus. `/work`, `/journey`, `/projects/agronexus-ai`, and arbitrary unmatched paths locally serve the base shell. `/work`, the path-style project and an unknown route were also observed rendering the homepage in Chrome. |
| Download and clipboard | **PASS** | Browser downloaded the résumé under its expected filename. Verified both email copy buttons, phone clipboard and dossier URL clipboard with permission. Mail links inspected only. No delivery test. |
| Local HTTP assets | **PASS** | Résumé and all three patent paths returned `200 application/pdf` and `%PDF-` headers with expected exact lengths. Portrait returned `200 image/jpeg` (410,215 bytes), favicon `200 image/svg+xml` (3,235 bytes), and `robots.txt` `200 text/plain` (26 bytes). |
| Narrow/touch and reduced motion | **PARTIAL** | Fresh 390px header toggle visible. Menu opened on touch and closed after selecting Skills. Escape did not dismiss it. Root document scroll width matched viewport width at 390 and 320 CSS px in this check. Browser reported reduced motion and CSS `scroll-behavior: auto`. A fresh dossier load still called `window.scrollTo` with `behavior: "smooth"`. No full keyboard, zoom, contrast or accessibility audit. |

## External links and evidence

The check used read-only web opens and the Drive connector for file text. Local shell outbound DNS for GitHub and the Render host failed. “Unavailable” is a verification status. It does not prove an endpoint is dead, private or inaccessible to normal visitors. No app credentials, uploads, third-party audio, or sample form submissions were needed.

| Link set | Result |
| --- | --- |
| Portfolio hosting, [Render URL from README](../README.md#L4) | Unavailable. Current served commit, deployed route/asset behavior, hosting settings and canonical host unknown. |
| GitHub portfolio identity | [Profile](https://github.com/srikar123s) reachable and displayed 17 repositories. The exact Git remote’s external browser page and public GitHub API inventory were unavailable. Local tracking state was read separately. |
| Flagship project GitHub sources | [AgroNexus AI](https://github.com/srikar123s/AgroNexus-AI) README was readable. [Caption Craft](https://github.com/srikar123s/Caption-Craft) project overview and file listing were readable. The Multi-Hazard source URL at [dossier line 244](../src/data/projectsData.tsx#L244) was unavailable. No linked projects were installed or executed. |
| Other in-app GitHub sources | Crop Connect, Smart-Heal, Crop-Yield-Predictor, Anonymous Ephemeral Chat, CAP-RC+++, Webstore and Studymate were all checked by their exact stored URLs. The web reader could not access them. The alternate compression/chat repository URLs listed in the [README](../README.md#L189) were also unavailable. |
| Five in-app demo URLs and alternate Caption Craft link | Streamlit endpoints for [Caption Craft](../src/data/projectsData.tsx#L526), [Smart-Heal](../src/data/projectsData.tsx#L1036), [Crop-Yield](../src/data/projectsData.tsx#L1218) and [CAP-RC+++](../src/data/projectsData.tsx#L1653), [Crop Connect’s Vercel URL](../src/data/projectsData.tsx#L781), and README’s [alternate Caption Craft link](../README.md#L172) were unavailable to the web reader. Current Caption Craft GitHub links to the same demo URL as the app. Demo status remains pending for all five. |
| Social and contact | LinkedIn profile endpoint unavailable. [Indexed patent announcement](https://www.linkedin.com/posts/srikar-yalamarthi-1560ab275_patent-activity-7482139602296860672-nqLy) was readable. GitHub profile and [VIT’s public site](https://vit.ac.in/) opened. Email and phone endpoints were not contacted. |
| Credential links | Anonymous web checker could not open the four Google Drive viewer links. Connected Drive fetched four PDF metadata entries and text from their PDFs, giving holder/date evidence. Public visibility metadata was unavailable. See [research and credentials](CONTENT_LEDGER.md#research-and-credentials). |
| External PDF mirrors and patent authority | README GitHub-hosted résumé and patent mirrors unavailable. Local versions read directly. [IP India journal index](https://search.ipindia.gov.in/IPOJournal/Journal/Patent?trk=public_profile_patent-button) lists issue 23/2026 for June 5, corroborating the local front page date. Live status search requires CAPTCHA. Grant and examination status remain unverified. |
| README third-party decorations | Inventoried URLs for typing SVG, shields, profile view counter and stats images. These dynamic decorative endpoints were outside the application functional smoke. |
