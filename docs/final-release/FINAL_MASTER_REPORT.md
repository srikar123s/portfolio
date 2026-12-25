# Phase 20 · A Story in Progress

> **Ending restored after review.** The owner requested the original open glass door, achievement names with previews on hover, “Step outside” and outdoor closing from 8856698. The local preview now serves this version. [Desktop](restored/desktop-normal.webm) · [Emulated phone](restored/mobile-normal.webm) · [Checks](restored/check.json) · [Reverse travel](restored/normal.json) · [Updated local build](../../.tmp-phase20/restored.zip). The build and typecheck passed. The earlier candidate.zip, scores, screenshots and closed-door notes below describe the prior review and are superseded for this ending. No deployment authorized.

**Local candidate ready for visual review. Public release NOT READY.** No pushes, deployments, DNS changes, host configuration changes or document substitutions. Open [Journey](http://127.0.0.1:4220/journey), [Milestones](http://127.0.0.1:4220/journey#milestones), [Work](http://127.0.0.1:4220/work), [Projects](http://127.0.0.1:4220/projects) or [original](http://127.0.0.1:4220/). The local preview returned 200 and matched the candidate HTML. Use the [local setup](DEPLOYMENT_RUNBOOK.md) if the process has stopped.

## Decision

The earlier [Phase 14 score](../PHASE_14_COMPLETION_REPORT.md) was 83/100. My assessment under the new weights is **84/100**, below the 95 target. Different rubrics make the difference directional. [Scoring and reasons](VISUAL_QUALITY_REPORT.md) include recruiter, engineering and cinematic perspectives. No external human panel is implied.

**10 of 13 current gates passed, two partial and one blocked**. The two partial gates concern motion and uninterrupted visual quality. The privacy gate remains unresolved because the exact owner-approved résumé contains a phone number and four Drive links. The current request sets a more restrictive standard. Preserve the PDF until the owner confirms public distribution or supplies a replacement. The deployed Render shell also warrants urgent separate hosting review. The protected Vercel branch could not be evaluated beyond its login response.

The [crosswalk](REQUIREMENTS_TRACEABILITY_MATRIX.md) preserves all 110 historical IDs. Of 99 applicable after reconciliation, 68 are pass, 20 partial, three failed, five blocked and three untested. Nine superseded and two inapplicable entries are excluded. These figures include inherited evidence. They should not be added to the 13 current gates. Older documents were inventoried and their key requirements and decisions extracted, without a new line-by-line certification of every historical statement.

## Corrections

- Aligned the ten navigation stops and real school owners. Preserved the approved portrait and campus loops, simplified engineering desk, field, terrain, microphone and all approved media. Reused the prior ending design, restored a closing door and five genuine safe previews. A single link follows Caption Craft. Matched footer color to the final message.
- Reserved early layout space, adjusted font priority, deferred evidence and tightened loading around the desk. Suspended hidden portrait playback and restored the automatic stills downgrade at sustained frame stress. Kept direct Work free of story media.
- Repaired two stale repository paths, retained 15 legitimate entries and verified the excluded project has no public attribution. Strengthened labels, educational contrast and narrow frame insets. Added opt-in route metadata and protected private evidence paths. Updated the local Vite dependency after a critical development-server advisory. No public host patch was applied.
- Build, typecheck and lint passed, 22/22 tests and 23/23 native browser checks passed. Final checks found no geometry issues at 12 viewport sizes and no automated accessibility findings at 12 sampled Journey states. Chrome zoom confirmed 100%, 200% and 400%. Whole-repository formatting still flags 54 paths. Human accessibility and physical mobile checks are open.

## Performance and visual evidence

Cold desktop median LCP moved from 592 to 528 ms. Mobile cold baseline was 1,856 ms, compared with 2,948 ms under shared load and 2,068 ms on the separate repeat. Across six candidate mobile cold starts median was 2,246 ms with a 3,316 ms worst case. Median startup CLS fell from 0.315 desktop and 0.433 mobile to zero. The worst desktop startup task fell from 87 to 78 ms. Throttled mobile still exhibited long layout work and uneven frame intervals. Field INP is unknown. These are local measurements only.

[Desktop normal](candidate/desktop-normal.webm) · [Mobile normal](candidate/mobile-normal.webm) · [All speeds, screenshots and comparison](VISUAL_QUALITY_REPORT.md) · [Measurements and traces](PERFORMANCE_REPORT.md)

## Review packet

[Regression](REGRESSION_TEST_REPORT.md) · [Accessibility](ACCESSIBILITY_REPORT.md) · [Content and ownership](CONTENT_AND_OWNERSHIP_AUDIT.md) · [Privacy and hosts](PRIVACY_AND_SECURITY_REPORT.md) · [Required decisions](REMAINING_USER_ACTIONS.md)

Starting tree on main at 8856698d25c7248a6bea5078b051283cad067d59 was clean. See [status](status.txt), [source media hashes](assets.json), [integrity](integrity.json) and [existing asset provenance](../ASSET_MANIFEST.md). No files under public/ changed. The pre-edit tracked source checkpoint, candidate and rollback are private local artifacts under .tmp-phase20. The source difference is also saved as changes.patch for an independent working copy. The ZIPs contain static site files only except for the private start.zip source backup. Never publish the workspace itself.

[Candidate ZIP](../../.tmp-phase20/candidate.zip) · [Source checkpoint](../../.tmp-phase20/start.zip) · [Static rollback](../../.tmp-phase20/rollback.zip) · [Rollout](DEPLOYMENT_RUNBOOK.md) · [Rollback instructions](ROLLBACK_RUNBOOK.md)

Next review the two normal recordings and decide on the résumé and its linked materials. Separately confirm the live hosting mode. Do not approve public distribution solely from a local test.

