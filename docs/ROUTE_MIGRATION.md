# Migration and route map

Phase 10 verified 19 direct route shells and all 15 legacy case fragments on the fingerprinted local candidate. Text Journey and privacy-safe legacy rollback builds were exercised. [Approved-host rollout instructions](phase-10/RELEASE.md)

Phase 8 adds `/journey#milestones`, `/journey#gallery-door` and `/journey#next`. `/work#patent` opens the shared evidence list, and `/work#contact` remains independent of motion. The publication aliases serve identical public-safe excerpts. The original résumé URL serves the reviewed public derivative. [Phase 8 document and route notes](phase-8/PRODUCTION.md)

Phase 7D implements all ten original mappings plus five verified additions. Each case study supports both `/projects/<id>` and `/#project/<id>`. The original `/` and recruiter `/work` remain independent. The Journey project directory is `/journey#projects`, and `/projects` preserves `q` and `category` through refresh, history and return from a case study. [Actual Phase 7D parity and host observations](phase-7d/PROJECT_PARITY.md)

Observed routes are implemented in [src/App.tsx:191](../src/App.tsx#L191), [src/App.tsx:299](../src/App.tsx#L299), and [src/components/ProjectDeepDivePage.tsx](../src/components/ProjectDeepDivePage.tsx). The proposed paths below come from [V2 §7.2](../SRIKAR_A_Story_in_Progress_Master_Prompt_V2.md#72-route-architecture) and are conditional on verifying target hosting. Only `/` plus fragments are portfolio destinations in the current build. The local Vite preview serves the home shell even for unmatched path URLs.

| Current location or flow | Proposed destination | Preservation and verification requirement |
| --- | --- | --- |
| `/`, `/#top` | Keep `/` serving the existing entry through release review. Eventually use it as the canonical intro if approved. | Retain the top anchor, home/back-to-top links, profile identity, portrait, résumé/work/contact access and existing domain until release approval. |
| `/#work` | Maintain link. Add `/work` and `/projects`. Journey `#projects` points to shared project content. | Preserve all cards, categories (4/4/2), text search over title, summary, tags and highlights, empty results and reset. Deep back/forward and return-to-results should restore filter and scroll. Proposed query keys `q` and `category` are provisional. |
| `/#skills` | Keep anchor. Mirror under `/work#skills` and `/journey#skills`. | Migrate all 24 skills and three groups. Attach concrete evidence to featured skills. |
| `/#education` | Keep anchor. Add `/work#education` and `/journey#education`. | Preserve three school/degree milestones and four credentials. Cross-link the current patent timeline entry into research/achievements. Use chronological order in Journey. |
| `/#patent` | Keep anchor. Add `/work#patent` and a named research/credentials section. | Preserve spotlight, dossier, source record and document actions. Update attribution, release copy and public derivative after evidence/privacy review. |
| `/#contact` | Keep anchor. Add `/work#contact` and a direct chapter anchor. | Keep accessible contact/profile and résumé actions. Copy only owner-approved details. Retain mail links with a clipboard fallback. |
| `/#project/<id>` | Add `/projects/<id>`, keeping the exact current slug. | Resolve old fragments on the client because fragments are not sent to the host. Test direct entry, refresh, share, selector, adjacent projects, back/forward and restoration to the collection. Give invalid IDs an explicit useful not-found state. |
| `/Srikar-Yalamarthi-Resume.pdf` | Retain the URL. Use an approved version at release. | Current root, contact and footer controls download it. Preserve open and download access with correct media type and a public-safe file. |
| `/multi-hazard.pdf`, `/multi%20hazard.pdf`, `/Multi-Hazard-Patent-Report.pdf` | Map all aliases to the same approved publication evidence if public hosting is authorized. | The first path is actively linked. The others are served aliases. Preserve loadability via safe equivalent/redirect, with owner approval for document privacy. |
| `/srikar-photo.jpg`, `/favicon.svg` | Keep compatibility when replacing with approved derivatives. | Test all links/uploads at the chosen host base so a Figma subpath or canonical host change cannot strand assets. |
| `/.figma/make/kit.html` | Figma development-only utility. | Preserve Figma’s build/preview integration. No public portfolio migration needed. [Vite configuration](../vite.config.ts#L346) |
| Journey has no current route. | Add `/journey` with proposed stable fragments `#intro`, `#origins`, `#education`, `#skills`, `#projects`, `#milestones`, `#next`. | Journey chapters and Work share content but must be independently navigable. Keep cinema opt-in during production. Chapter fragments are candidates for Phase 2 review. |

## Case study mappings

Each legacy source is a complete dossier in [projectsData.tsx](../src/data/projectsData.tsx). Reuse existing IDs as canonical slugs. Keep card highlights, stack, links, architecture, modules/formulas, limitations and reviewed evidence. Migrate the currently unrendered contribution and implementation fields as reviewed content. Keep the seven non-flagship dossiers in the complete collection.

| Current `/#project/…` ID | Future direct URL | Placement |
| --- | --- | --- |
| `agronexus-ai` | `/projects/agronexus-ai` | 05A and featured Work |
| `multi-hazard-prediction-system` | `/projects/multi-hazard-prediction-system` | 05B and 06. Featured Work |
| `caption-craft` | `/projects/caption-craft` | 05C and featured Work |
| `crop-connect-v1` | `/projects/crop-connect-v1` | 05D and Work |
| `smart-heal` | `/projects/smart-heal` | 05D and Work |
| `crop-yield-predictor` | `/projects/crop-yield-predictor` | 05D and Work |
| `anonymous-ephemeral-chat` | `/projects/anonymous-ephemeral-chat` | 05D and Work |
| `lossless-image-compression` | `/projects/lossless-image-compression` | 05D and Work |
| `webstore-ar-vr` | `/projects/webstore-ar-vr` | 05D and Work |
| `studymate` | `/projects/studymate` | 05D and Work |

SABER IDS is mentioned by the brief as conditional. It has no local record or legacy route. Confirm independently before adding it. The README’s alternate compression and ephemeral-chat links likewise need identity/source confirmation before repointing them.

## Rollout and rollback

Baseline is `bc1c70db9b6a433e120257172ee46d272f97ba5f`. Keep the current homepage and hash navigation available while building the professional and cinematic paths. Before choosing history routes for release, test direct entry and refresh on the actual public host, keep static document paths ahead of fallback rewrites, and return a useful not-found view for unknown slugs. Record an actual rollback reference once a candidate exists. Until release acceptance, disabling the additive entry should leave the existing root portfolio available. No release or redirect is planned in Phase 1.
