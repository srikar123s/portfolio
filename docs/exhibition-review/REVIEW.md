# Engineering exhibition · local visual approval

The Journey now joins the project collection, milestone records and closing in one room. Its floor, oak millwork and open glass doorway follow the existing gallery plate. The illuminated display carries reviewed project material. Visitors can select an exhibit, open its details, view milestone records or skip to the outdoor closing. Exhibit and milestone dialogs leave scroll position intact.

## Project and document evidence

- The exhibition groups all 15 catalogue records using [project summaries](../../src/data/projectCatalog.ts) and existing [case studies](../../src/data/projectsData.tsx). Each exhibit links to its case study and GitHub source. A demo link appears where the catalogue supplies one.
- The wall display shows the recorded AgroNexus district resolver result, Western Ghats elevation map, saved Caption Craft sample, a screenshot of the archived Crop Connect seeds page and documented highlights for other projects. External CDN requests were suppressed during the storefront capture. The listings use prototype data.
- The olive room is generated architectural imagery. The screen content comes from portfolio evidence. The 1536 × 1024 and 864 × 576 WebPs come from one room edit of the existing gallery plate. The closing reuses the earlier outdoor view and approved portrait crop.
- The public résumé retains SHA-256 `EB12C38BA9B17B6CA89166F92F268A0479B903E2BA64FDA21491C5B7731C60A1`. Text extraction found no SABER-IDS in the served résumé or three public application aliases. The user's clarification identifies it as a friend's project.
- The original patent application and Official Journal p. 882 were checked locally at `.tmp-phase8/source/`. Publication wording follows the [document review](../resume-review/REPORT.md). The public viewer uses the existing one-page excerpt and reports the publication status. The four credentials use the previously reviewed public summaries and issuer program links. The exhibition lists academic chronology without adding grade or degree-completion claims.

## Motion and interaction

The existing scroll director switches between projects, milestone records, doorway and closing at deterministic anchors. The same doorway grows to fill the viewport and reveals the original exterior through the opening. The normal test path allocates 9.7 seconds from gallery entrance to closing, excluding optional exploration.

| Viewport | Slow | Normal | Rapid | Exhibit interaction | Closing |
| --- | --- | --- | --- | --- | --- |
| Desktop | [Watch](evidence/desktop-slow.webm) | [Watch](evidence/desktop-normal.webm) | [Watch](evidence/desktop-rapid.webm) | [Watch](evidence/desktop-interaction.webm) | [Screenshot](evidence/desktop-closing.jpg) |
| Mobile emulation | [Watch](evidence/mobile-slow.webm) | [Watch](evidence/mobile-normal.webm) | [Watch](evidence/mobile-rapid.webm) | [Watch](evidence/mobile-interaction.webm) | [Screenshot](evidence/mobile-closing.jpg) |

For the latest gallery-to-closing cut, see [desktop](evidence/desktop-exhibition.webm) and [mobile](evidence/mobile-exhibition.webm).

The speed passes show the portrait-to-closing Journey and return in reverse. The interaction passes show exhibit selection, closing its dialog and the jump to the outdoor scene.

## Verification

The production build, TypeScript lint and all 22 repository tests passed.

[Route and interaction checks](evidence/links-report.json) passed for all 15 exhibits and 15 direct case-study pages. The tests also checked the original portfolio, recruiter route, reduced-motion links, résumé bytes, clipboard copy, keyboard focus return, milestone dialog and publication excerpt. [All 15 source repositories](evidence/github.json) are public under the project owner's GitHub account. Both listed hosted demos returned HTTP 200 at their entry pages. LinkedIn returned 999 to automated access, so profile access remains unverified.

[Automated accessibility checks](evidence/axe-report.json) found zero WCAG A/AA violations within the three exhibition views in Chrome at 1440 × 900 and 390 × 844. This covers the checked DOM and does not replace physical touch or screen-reader testing.

### Recorded frame intervals

These measurements cover the gallery entrance through the outdoor closing and include screen-capture overhead. Normal motion allocates 9.7 seconds to that part of the journey. Desktop and mobile are separate runs in the same installed Chrome.

| Pace | Desktop p95 / max | Mobile emulation p95 / max |
| --- | --- | --- |
| Slow | 17.3 / 49.9 ms | 16.8 / 116.6 ms |
| Normal | 33.3 / 100.0 ms | 16.9 / 17.3 ms |
| Rapid | 33.4 / 66.7 ms | 16.8 / 17.1 ms |

Occasional desktop stalls and one slow mobile outlier remain in the recorded samples. The rapid runs are stress passes. The follow-up exhibition-only captures include earlier portrait loading and keep the milestone display during the doorway approach. The latest intervals were 17.0 ms p95 and 66.7 ms maximum on desktop, and 16.8 ms p95 and 33.4 ms maximum on mobile emulation. [Latest timing results](evidence/exhibition-report.json)

## Reproduce

Run `npm run build -- --outDir .tmp-exhibition/build` and `npm run lint`. Run `node docs/exhibition-review/check.cjs links` for local browser checks, or substitute `axe`, `slow`, `normal`, `rapid` or `interaction`. The checks use installed Chrome and the workspace Playwright dependencies.
