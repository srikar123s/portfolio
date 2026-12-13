# Résumé replacement and document review

13 December 2026 · **Private review candidate. Hold public release.** The user-supplied PDF is the authoritative résumé. Its original bytes are served by the current build, with SHA-256 `eb12c38ba9b17b6ca89166f92f268a0479b903e2ba64fda21491c5b7731c60a1`. It is one page and has no embedded attachments. The prior résumé is retained in an ignored private directory. [Distribution hashes](manifest.json).

## Repository and credential evidence

| Record | Source and conclusion |
| --- | --- |
| Patent application | `.tmp-phase8/source/application-original.pdf`, 41 pages, and `.tmp-phase8/source/official-issue-23-part1.pdf`, p. 882, confirm publication IN202641065384 A1, filing May 24, 2026, publication June 5, 2026, applicant VIT and the user's inclusion among five inventors. Keep the complete application and journal in private source storage. The three existing public-safe PDF aliases remain byte-identical and the viewer retains the excerpt and official journal link. A dated register result is still needed for a later examination or grant claim. |
| Academic history | The new résumé supplies the September 2022 start and July 2027 end for VIT. The site displays July 2027 as expected. The school aggregates stay attributed to the résumé. No institution-issued grade record was found. The CGPA appears in the PDF but is unverified and remains absent from site copy. |
| Credentials | The delivered résumé contains four Drive links. All four were readable through the connected Drive. Azure AI Fundamentals, Networking Basics and Introduction to Cybersecurity each confirm the recipient, title and existing date. Qualcomm confirms the recipient and February 10, 2026 in the extracted text. Its title is supplied by the résumé and issuer program listing. Public sharing and issuer-side verification were unconfirmed. The site shows these scoped HTML records and keeps its existing issuer program links. The private certificate URLs are present inside the unchanged résumé. |
| Other research and achievements | The root, public assets, local document caches, prior build/package inventories and evidence folders were checked. The source application and four linked credentials were the relevant available originals. Existing public records and project evidence were retained. No distinct academic transcript, extra award certificate or separate research-paper PDF was identified in those locations. |

## Build and privacy boundary

The document-only overlay has been rebuilt with the approved submitted résumé. It uses the legacy URL filename for the four-file in-place replacement. The private candidate continues to use the new name. [Current hotfix and rollout verification](../release-closure/HOTFIX.md).

- Website entry points share the new filename. The no-JavaScript shell and README also use it. The current build and both newly built fallback variants contain exactly four PDFs. The three research aliases match the existing public-safe digest. The obsolete résumé route served no PDF in the local verification. Historical artifacts and the former four-document hotfix are archival and contain the older résumé.
- The new résumé includes a phone number, four Drive links, an unqualified CGPA and claims about real-time hazard probability mapping. The site keeps its narrower verification limits. Publishing this exact PDF would expose its existing contents, so public approval must explicitly cover the file as supplied or authorize a different user-provided public copy. Earlier deployment and document privacy gates also remain open.
- [Browser link and download checks](browser.json) · [File manifest and archive digests](manifest.json) · [Updated requirements matrix](../REQUIREMENTS_TRACEABILITY_MATRIX.md). No deployment occurred.

## Checks

Builds, formatting, TypeScript, strict lint and 14 unit checks passed. Chrome checked 22 routes per variant, 84 résumé link instances, 34 browser downloads and the three no-JavaScript shells. Every tested download matched the source SHA-256. Vite returned the HTML fallback for the obsolete path under the test's generic Accept header. The old path served neither the current nor the older PDF. The 23 interaction assertions and the 23 axe scenarios passed on the current build. [Interactions](regression/interaction.json) · [axe](regression/axe.json).

[Private review ZIP](../../.tmp-resume-review/review-candidate.zip) · [Text fallback ZIP](../../.tmp-resume-review/rollback-text.zip) · [Legacy fallback ZIP](../../.tmp-resume-review/rollback-legacy.zip).
