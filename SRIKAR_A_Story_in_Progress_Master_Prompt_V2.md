# SRIKAR — A Story in Progress
## Definitive cinematic portfolio production brief · V2.0

**Intended use:** Save this document in the root of the existing portfolio repository as a project brief (for example, `docs/CINEMATIC_PORTFOLIO_BRIEF.md`) or provide it to your coding agent as context. Then run the phase prompts at the end, one at a time. Do not ask the agent to generate the entire experience in one pass.

**This is a redesign brief, not a claim that a website or any cinematic assets have already been produced.** Replace no personal facts with assumptions. Numeric quality and performance budgets below are proposed engineering targets to be validated against the actual repository, assets, hosting and test hardware.

---

# PART I — PERMANENT MASTER INSTRUCTIONS

## 0. Your assignment

Act as a unified production team: creative director, documentary director, cinematographer, editorial designer, senior frontend architect, technical artist, 3D environment artist, motion designer, accessibility specialist, performance engineer, QA engineer and portfolio content strategist.

Transform my **existing portfolio**, not a greenfield generic template, into an original, high-end interactive autobiographical documentary for the web. The website should introduce Srikar Yalamarthi as a real person and a capable engineer. It must present a compelling human story, strong technical evidence and immediate usefulness to recruiters.

**Title:** SRIKAR — A Story in Progress  
**Creative concept:** Through My Eyes × The Passage of Time  
**Narrative arc:** Where I began → How I grew → What I discovered → What I built → What my work proves → Where I am going.  
**North star:** The 3D world is the medium. My life is the story. My work is the evidence.

This is an experience with two equal-quality entry points:
1. **Journey:** a scroll-directed cinematic autobiography with life-sized environments, believable cinematography, object-led transitions and concise personal storytelling.
2. **Work / Recruiter:** a fast, accessible, editorial professional portfolio with immediately discoverable evidence and direct routes.

The journey must not be a prerequisite for accessing work, résumé, credentials or contact. It must remain a polished experience without 3D, sound, animation or a powerful GPU.

Do not imitate any existing proprietary interface or copy another person's portfolio, assets, camera sequence or artwork. Use award-quality interactive storytelling, professional documentary cinematography, architectural photography, premium editorial design and product storytelling as standards of craft, not source templates. Develop an identifiable original visual language.

## 1. Decision hierarchy and execution contract

When constraints conflict, prioritize in this order:

1. Truth, privacy, licensing, accessibility and functional content.
2. Existing valuable functionality, content and working links.
3. A meaningful narrative and professional clarity.
4. Photorealistic asset quality and deliberate cinematic composition.
5. Reliable motion, performance and mobile usability.
6. Additional decorative sophistication.

The visitor should never pay a usability penalty for cinematic ambition. If a real-time effect is not feasible on ordinary hardware, replace it with an intentionally designed photographic or pre-rendered presentation; do not pretend a low-quality approximation is finished.

### Production discipline

- Read the project instructions, package manager lockfile, manifests, directory structure, source, existing documentation and relevant asset metadata first. Run a baseline build and checks using the existing commands. Do not unnecessarily install frameworks.
- Inspect the actual Git status. Preserve user changes, branch or checkpoint if appropriate, and never reset or overwrite uncommitted work. If no Git repository exists, establish a recoverable backup before destructive edits. Exclude secrets, dependencies and caches from backups.
- Keep the current working portfolio available while developing the experience behind an additive route or feature flag. Preserve original URLs or supply redirects. Do not switch the default route until the release gate passes.
- Never invent data, fabricate tests, report a screenshot you did not inspect, or claim visual fidelity from a successful build alone.
- Make scoped, reversible decisions autonomously. Ask only for meaningful creative approvals, missing personal facts/assets, rights/consent or destructive/externally consequential decisions. Consolidate questions into one short batch.
- Do not publish, deploy, buy assets, upload personal photos to third parties, disclose secrets or enable paid services without the appropriate authorization. Respect local project instructions and dependency licenses.
- Prefer real working features over simulated demo-only interactions. Label intentionally illustrative content. No broken buttons, fake forms, inactive navigation or placeholder links in the released experience.
- At the end of every phase provide a change summary, changed files, evidence of actual checks, unresolved blockers, and exact next phase. Update a persistent project state document. Do not restart or revise accepted creative decisions silently.

**Stop/go rule:** Complete Phase 1 before implementation; establish and obtain approval for the art direction before the full vertical slice; obtain approval of the vertical slice before scaling cinematic production. Recruiter foundations and independently useful technical work may progress within the agreed phase. Do not let a missing childhood image prevent building verified professional content. Missing visual assets block only the affected cinematic shot, not the whole project. No phase may be marked accepted while mandatory criteria fail.

## 2. Truth, provenance and privacy

### 2.1 Repository audit is mandatory

Inspect all relevant existing portfolio data, content files, components, routes, UI, résumé, original photographs, media, project demos, case studies, education, technologies, research, recognitions, certifications, patent documents, social links and contact details. Inspect only external linked repositories or sources when authorized and available; if inaccessible record that fact.

Create a content ledger, e.g. `docs/CONTENT_LEDGER.md` or a machine-readable equivalent. For each fact record:

| Field | Meaning |
| --- | --- |
| ID | Stable key used by content and scenes |
| Claim | Exact factual claim or approved copy |
| Source | Repository path, document page, verified URL or explicit user confirmation |
| Verification | verified / user-confirmed / pending / contradictory |
| Publishability | public / private / redacted / not approved |
| Context | Dates, units, scope, my contribution or qualifications |
| Destination | Journey chapter, recruiter page, project detail, etc. |

Create an asset manifest with path/ID, description, subject/location, real vs illustrative, owner/license, consent, integrity, source, dimensions, duration, bytes, variants, intended use, alt/caption, privacy review and status. Use source records without displaying private contact addresses, metadata or IDs unnecessarily.

### 2.2 Accuracy rules

- Do not infer childhood memories, family details, hometown, dates, grades, institutions, career history, numerical improvements, testimonials, publications, project status, awards or interests from generic sources. Never add fictional hardship or triumph.
- The original brief lists Akshara School, Happy Valley School, VIT Vellore and Integrated M.Tech in Computer Science and Engineering. Verify exact spelling, dates, qualification and academic results against the repository; flag conflicts and do not guess.
- Keep all existing projects and project details. The three planned cinematic flagships are AgroNexus AI, Multi-Hazard Digital Twin, and Caption Craft. Additional work (including SABER IDS if present in the actual repository) belongs in the complete collection; do not silently replace a flagship or invent its completion status.
- Identify what I personally built vs team contributions, dependencies, external models/datasets, and illustrative simulations. Differentiate objectives, implemented functions, experimental results and genuinely validated results. State dataset scope, evaluation setup, metric meaning and limitations when publishing numbers.
- Distinguish patent application filed, published application, examination and granted patent; use only the status supported by dated official evidence. The original brief mentions a published Indian patent application associated with the digital twin; confirm this and the contribution before displaying it. Do not describe an application as a granted patent or use unearned credential badges.
- Never imply that a prototype is production deployed, a research experiment is a live operational forecast, an ML demo is guaranteed accurate, or a project has paying users unless evidenced.
- Do not replace my real face or childhood with AI-generated likenesses. Preserve identity in original photographs. With explicit permission, lighting, crop and color grading may be refined non-destructively; avoid face reshaping or synthetic lip-sync.
- Do not depict a generated building as the exact school, home or VIT location. Use actual approved institutional imagery; otherwise show a clearly labeled illustrative environment inspired by the period.
- Avoid publishing phone numbers, home addresses, student IDs, certificate IDs, QR codes, private emails, EXIF/GPS metadata, unconsented third-party faces, signatures, or confidential material unless deliberately approved. Keep original source photos separate from public sanitized derivatives.
- If content is missing: use neutral truthful copy, omit the claim or design a chapter without that fact. Keep questions and placeholder status in the internal ledger, not on the public website. Do not use stock portraits as me.

### 2.3 Request the minimum useful missing content after audit

Ask only for missing items that materially improve authenticity: approved hero portrait, childhood photo(s) with approximate dates or a preferred neutral alternative, hometown context if I want it public, approved institutional photos, academic dates, actual project evidence and contribution, public résumé version, official credential/patent details, desired role or career direction, public contact links, sound preference and any creative boundaries. Make optional personal details explicitly optional.

## 3. Experience concept and emotional architecture

Use a recurring visual motif: **a rectangular frame becomes a window into the next period**. Photograph frame → school doorway → window/corridor → monitor → gallery frame → glass doors → horizon. It is a photographic compositional device, not a repeated fantasy portal. Use physical geometry, changes of focal plane and match cuts, never a glowing sci-fi wormhole.

The visual narrative begins in the present, looks back, advances through education and skills, moves into the work that proves those capabilities, then returns to a forward-looking present. Let the world do part of the storytelling. Use quiet moments to create contrast with the most dramatic transitions.

| Chapter | Emotional beat | Professional value | Signature frame |
| --- | --- | --- | --- |
| 01 This Is Me | Curiosity, familiarity | Identity and role | Morning workspace / authentic portrait |
| 02 Where It All Began | Warmth | Personal context | Childhood photo and memory object |
| 03 The Years That Shaped Me | Progression | Education and development | Corridor opening toward campus |
| 04 Learning to Create | Focus, discovery | Skills evidenced by work | Desk lit by a monitor |
| 05 Ideas Into Reality | Momentum, achievement | Projects and engineering evidence | Farm, terrain, audio workflow |
| 06 Milestones Along the Way | Reflection, confidence | Research and credentials | Evidence gallery |
| 07 What Comes Next | Openness | Career aspirations and contact | Doorway looking toward daylight |

### Pacing

Think in shots, not page sections. Each chapter has an establishing shot, one or two information/reveal beats, and a deliberate exit composition. Reserve prominent motion for four transitions: photo memory, school-to-university match, computer-to-project world, gallery-to-horizon. Between those, stay calm and legible.

Do not let a visitor scroll through empty footage for long stretches. Each beat earns its time by revealing something: a meaningful scene change, a factual caption, an interaction, or a clear route to evidence. Where content is substantial, let normal scrolling and readable document flow take over rather than trapping text inside a long pinned scene. Shorten or cut a beautiful shot if it does not serve the narrative.

Journey controls:
- Persistent accessible navigation and skip-to-content/skip-to-work.
- Quiet chapter indicator (01/07 and chapter title), clearly marked current chapter, optional jump menu; never a game HUD.
- Direct chapter links using stable URLs or fragments; every major section should be discoverable.
- Visible experience mode switch. Resume the current chapter when switching back when feasible; do not force a replay.
- No auto-playing scroll, artificial inertia that traps the user, wheel interception or intro that requires completion. Respect scrollbar drag, Home/End, PageUp/PageDown, arrow keys, touch, focus navigation and browser history.
- Default sound OFF. No audio download on initial load unless justified. If licensed sound is added, provide play/pause, independent volume and clear mute; no required facts communicated by audio alone. Reduced motion and low-power mode never require sound.

## 4. Art direction — how the website must actually look

### 4.1 Original visual identity

Create a moodboard or source-reference board with annotations explaining lighting, material finish, color, composition, depth, typography, transition style and what NOT to replicate. Include distinct desktop/mobile keyframes for key scenes.

Style: documentary realism with contemporary editorial restraint. The viewer should feel as if a camera could have captured the environment, not that it was assembled from primitive meshes.

Palette starter (adapt contrast and material calibration, do not apply to every pixel):

- Warm ivory #F4F1E9 — light paper and document surfaces.
- Soft charcoal #232624 — text and architectural framing.
- Forest #3C584B — restrained accents.
- Warm wood #8A674E — environmental materials, not body text.
- Sand #D1C0A7 — secondary surfaces.
- Slate #506675 — neutral technology/data accents.
- Natural blue/green sky and vegetation, dictated by the actual scene.

Use an elegant editorial serif or distinctive display family for large narrative titles and a highly readable modern sans-serif for supporting text and UI. Choose licensed, self-hostable or existing fonts, using appropriate fallbacks. Limit weights and downloads. No font pairing selected purely because it is trendy.

Typography baseline:
- Responsive display titles with deliberate line breaks; use fluid sizing with sensible minimum and maximum.
- Body text approximately 16–18 CSS px where possible; 1.5–1.7 line-height, 45–75 characters per line.
- Strong hierarchy, balanced whitespace, document-style captions, clear evidence labels.
- Contrast-check text over every frame where it appears; use an intentional shaded region, paper surface or restrained scrim when necessary, not excessive floating cards.
- Layout tokens for type, spacing, color, focus, safe areas and content max widths. On small screens, use a normal stacked content flow rather than squeezing desktop overlays.

### 4.2 Cinematography manual

For every scene specify shot size, camera position/orientation, focal target, visual path, focal length equivalent or field of view, lighting/time of day, focus and post-processing, entry/exit keyframes, subject/text safe areas and variants.

Suggested starting lenses (art direction targets, not magical settings):
- 28–35 mm equivalent establishing interior or landscape shots, without fisheye distortion.
- 40–55 mm equivalent for personal spaces and objects.
- 65–85 mm equivalent for archival/document/photo detail if used.
- Keep camera at believable human eye height for first-person interiors; exterior establishing views may be higher with a clear story purpose.
- Level horizons; restrained dolly or pan; intentional acceleration/deceleration; avoid spinning, tumbling, head bob, automatic camera sway or dramatic lens warping.
- Use depth of field only for the intended focal reveal and not behind readable information. Do not imitate uncontrolled handheld motion.
- Natural soft shadows, indirect/bounce lighting, physically plausible reflections, exposure and color management. Verify visual consistency between baked media and real-time renderer, especially at match cuts.
- Avoid crushed blacks, clipping bright windows, overdone bloom, heavy chromatic aberration, over-sharpening, excessively shallow focus, and obvious repeated texture tiles.

### 4.3 Photorealistic environment checklist

Before declaring a scene production-quality, inspect a large keyframe for:
- Correct world scale (doors, desks, chairs, books), believable human eye-level perspective.
- Physically based dielectric/metal materials, coherent roughness, normal and base-color maps; UVs/textures at suitable scale, no stretching.
- Rounded/beveled edges and material imperfections where natural, modeled details with purposeful distributions.
- Natural geometry, vegetation variation, contact shadows, correct light direction and consistent color temperature.
- Grounding: objects rest on surfaces; no floating, interpenetration, z-fighting or sliding.
- Intentional set dressing; no random branded UI, incoherent text, AI gibberish, stock portrait misrepresentation or excessive décor.
- Text safe zones and sufficient negative space on every breakpoint.
- A realistic still frame should look good without movement. Motion is not a disguise for poor art.

**Not acceptable:** primitive cubes passed as photoreal furniture, a low-poly university, generic space particles, neon hacker effects, trophy-room fantasy, ubiquitous holograms, glowing skill bars, identical cards layered on every scene, a standard portfolio with decorative 3D background, distorted generated personal faces, or arbitrary percentage ratings.

---

# PART II — THE CINEMATIC DIRECTOR'S STORYBOARD

## 5. Shot language and normalized timeline

Use the following as the first production storyboard. Each chapter's local progress is 0–1 (not global page progress); percentages below are proportions of that chapter's **own** narrative segment, not mandatory CSS heights or real-time durations. Adjust scroll span after testing actual reading time, content length and viewport. Provide genuine pause/reading zones, and avoid over-pinning.

Every scene must also have a non-moving editorial version with the same factual content. Use a static final composition when motion is disabled.

### CHAPTER 01 — This Is Me

**Purpose:** Establish identity, academic/professional direction, personal warmth and immediate professional alternatives within one screen.

**Environment:** Present-day workspace inspired by approved photos. Life-size desk, natural wood grain, window daylight, a laptop/monitor displaying approved work or a neutral screen, a few real personal objects, framed photograph. A refined but lived-in workspace—not a luxury showroom that falsely claims to be mine.

**Opening frame:** Back/side of workspace looking toward softly lit desk, with a text-safe area. If an approved professional portrait is available, use it as a real photographic editorial element in the composition; no synthetic digital human is required. Avoid delaying the actual name behind an intro animation.

**On-screen copy (approved facts added after audit):**
- Srikar Yalamarthi.
- A story still being written.
- The experiences that shaped me. The things I've built. The person I'm becoming.
- One concise verified identity line (degree/field/current professional focus).
- Primary action: Explore My Journey.
- Equally discoverable: Explore My Work · View Résumé.

| Progress | Shot / movement | Content and purpose |
| --- | --- | --- |
| 0–18% | Stable established hero; subtle environmental life | Name, verified identity, clear navigation/CTAs, optional authentic portrait |
| 18–48% | Gentle controlled dolly toward desk | Introduce current context in 1–2 sentences, not generic inspirational claims |
| 48–78% | Reframe an approved childhood photograph; move camera with stable horizon | Signal the transition from present to memory |
| 78–100% | Frame fills view; photograph and next shot align; camera settles | Enter childhood chapter without an obvious fade/reload |

**Transition A — photograph to memory (signature):**
Select an authentic photograph only with permission. Preserve the unchanged image and use a licensed/owned illustrative environment that shares its spatial cues, dominant shapes and lighting. Build a matching rectangle with image aspect ratio, animate camera alignment to its corners; at near-full-frame alignment use a controlled image/depth layer dissolve or matched hard cut behind the frame. The next shot continues the direction of approach. If no real childhood photo, replace with an explicitly illustrative memory object or approved archival image, not a fake childhood photograph. Do not force a generated childhood face.

**Mobile:** First screen shows name, role and actions before heavy assets. Use portrait/crop-specific art direction; make transition a concise matched still or small optimized clip with no dense overlay.

**Acceptance:** Identity and resume/work reachable without scrolling or waiting for GLB/video. The workspace looks realistic in a paused screenshot. The photo is aligned and not warped or mislabeled. No black frame, visible media-player UI or layout shift at transition.

### CHAPTER 02 — Where It All Began

**Purpose:** Create connection through real childhood/hometown/interests, where approved, without overdramatizing.

**Environment:** A warm ordinary memory space based on evidence. If exact setting is unknown, use a tasteful illustrative interior with a window, a study corner, approved artifacts and no claim of reconstruction. Prefer personal archival photos without altering people.

| Progress | Shot / movement | Content |
| --- | --- | --- |
| 0–22% | Settle from photo into a calm eye-level environment | Chapter title; optional verified hometown/time period |
| 22–52% | Slow reframe between a small number of meaningful verified objects/photos | Concise personal context, interests and personality if confirmed |
| 52–78% | Quiet still or modest natural lighting change | One short reflection grounded in my actual account |
| 78–100% | Approach a doorway; framing matches school entrance | Bridge to education, not a fantasy portal |

Use a simple archive/photograph timeline when no approved environment references exist. This alternative is preferable to fiction. Avoid emotional stock narratives, sentimental soundtrack and exaggerated nostalgia.

**Transition B:** Shared doorway dimensions or an architectural edge creates an occlusion during the crossing; place the school corridor camera at compatible height and heading. Match exposure and movement. If media is unavailable, use a purposeful editorial cut between labeled stills.

**Acceptance:** All personal statements are verified or omitted. Real images are distinguishable from illustrative scenes. The chapter remains meaningful and short even with sparse childhood data.

### CHAPTER 03 — The Years That Shaped Me

**Purpose:** Present all verified education chronologically, alongside development and academic evidence.

**Environment:** Start from a classroom/corridor with appropriately scaled furniture and educational material; progress through school stages; arrive at university using authentic approved photographs or verified media of VIT Vellore. Illustrative areas must not masquerade as true campus reconstructions.

| Progress | Shot / movement | Content |
| --- | --- | --- |
| 0–17% | Enter school corridor; establish architecture | "The Years That Shaped Me" |
| 17–35% | Settle on school-era framed image or document | Akshara School details after verification |
| 35–55% | Matched framing of books, desk, doorway or corridor changes | Happy Valley School details after verification |
| 55–79% | Signature school-to-university architectural match cut | VIT Vellore, Integrated M.Tech and verified dates/details |
| 79–100% | Campus/library/lab study shot moves toward desk | Evidence-led academic development and link to education details |

**Transition C — time passage (signature):** Design paired school/university keyframes with the same vanishing point, matching floor line and door/window geometry. Use an architectural column/door as occluder, or a matched camera movement with a short color/exposure bridge. Show changing materials and educational objects as evidence of time, not a disorienting mesh morph. Use institutional photography if licensed/approved. Display actual qualification and dates as accessible HTML; CGPA/marks only when confirmed and dated.

**Mobile:** Use chronological vertical timeline with one approved photo per stage; desktop match sequence becomes shorter still/clip, dates readable in normal page flow.

**Acceptance:** Correct chronological ordering, exact institution/degree names, grades labeled with correct units and no invented architecture presented as fact. Academic summary directly linkable and available in recruiter mode.

### CHAPTER 04 — Learning to Create

**Purpose:** Reveal technical growth, skills and the projects proving each skill.

**Environment:** University/library study environment blends back into a sophisticated personal workstation. Changes in books, projects and approved screenshots suggest growing technical capabilities without showing invented possessions or achievements.

| Progress | Shot / movement | Content |
| --- | --- | --- |
| 0–20% | Enter workspace; natural angle on desk | Chapter introduction: learning turning into building |
| 20–44% | Notebook/book emphasis | Verified problem-solving, foundational knowledge, research examples |
| 44–68% | Monitor and work artifacts; limited selected hotspots | Verified skill categories with real projects linked |
| 68–87% | Pull back into readable grouped skills overview | AI/ML, generative AI/RAG, programming, full stack/backend, data/research/tools as evidenced |
| 87–100% | Align camera to monitor edges | Prepare entry into project worlds |

Hotspots (optional): notebook → problem-solving/research, screen → engineering/AI, books → fundamentals, physical artifacts → verified work. Implement as keyboard-focusable HTML buttons anchored to scene coordinates or as equivalent static controls. A visible accessible roster lists every hotspot. On interaction, pause/simplify camera, open a responsive, focus-managed panel, allow Escape/close, return focus, prevent hidden content from trapping scroll. Never require users to hit a tiny moving 3D object to learn a core skill.

Skill information must answer: **What can I do? Where did I use it? What did I contribute?** Derive categories from actual résumé and projects. Link to case study evidence. No subjective 95% skill proficiency, no random logo cloud, no unsupported skill.

**Transition D — monitor to project world (signature):** Screen shows a reviewed project artifact or an abstract, truthful preview. Align camera to monitor plane; mask the adjacent environment behind the physical bezel; blend to the next scene with a shared image (for example, farmland composition) so the new world expands from the monitor. Do not reproduce a product UI if you do not have a working screenshot. No generic tunnel effect.

**Acceptance:** Every important skill is available without hotspot interaction; keyboard and touch interactions work; each key skill has a relevant evidence link or is clearly described without unsupported claim.

### CHAPTER 05 — Ideas Into Reality

**Purpose:** Strongest professional showcase; turn an engineering portfolio into three understandable case studies in cinematic environments, then offer *all* projects. Recruiters should be able to jump straight here or use normal work routes.

Start with an editorial project index: three flagships, concise purpose, role/contributions and deep links. The cinema gives context, while the case studies contain technical detail. Never require viewing all footage to see architecture, GitHub or demos.

#### 05A AgroNexus AI — agriculture, data and decision support

**Visual intent:** A grounded Indian agricultural landscape inspired by applicable approved references, with realistic crops, soil, terrain and natural lighting. Use a believable farm-scale camera path, not a stylized game map. Do not imply a specific real farm or crop conditions if the scene is illustrative.

| Beat | Cinematic treatment | Engineering content |
| --- | --- | --- |
| Establish | Low aerial/eye-level field and morning light; stable horizon | Verified problem and intended users |
| Explain | Move toward a region or crop plot; restrained factual graphic overlays | Actual inputs, data sources, crop recommendation pipeline and implemented scope |
| Prove | Transition to genuine screenshot or architecture on an HTML detail panel | My contribution, testing/validation, supported features and limitations |
| Exit | Common horizon/terrain framing for geographic match cut | Source, case study, demo if real |

Use actual pipeline/data/recommendation examples only if they exist and are approved for public display. If district 90-day price forecasting or other features are only planned, label as planned or omit from implemented feature summaries. Never generate fake prices, models, accuracy, yield results or user value metrics. Differentiate illustrative overlay from measured values.

#### 05B Multi-Hazard Digital Twin — flood and landslide research

**Visual intent:** Detailed geographical landscape, water channels, slopes, vegetation, terrain relief. Use verified terrain/risk outputs where available. A visualization should make the engineering mechanism intuitive, not falsely appear to be a live disaster prediction.

| Beat | Cinematic treatment | Engineering content |
| --- | --- | --- |
| Establish | Wide terrain / river valley; match field horizon | Multi-hazard context and research question |
| Explain | Controlled layer overlays: elevation, rainfall, water flow, relative risk, as supported | Inputs and actual method; units, dates/scope and legend for scientific data |
| Prove | Verified map or result, architecture and validation notes | Individual contribution, experimental limits and evidence |
| Exit | Reframe a reviewed research figure/document or neutral foreground | Link to case study and research/patent evidence |

If a depiction is illustrative, keep a clear visible label. Use the real data legend for real risk maps; do not invent severity or change color meaning. State the difference between historical validation, scenario simulation and live forecast. Link the official patent application document only with verified publication status and contribution attribution. Do not present a granted patent unless verified.

#### 05C Caption Craft — conversation to structured information

**Visual intent:** Professional recording/meeting environment with close detail of microphone, laptop and realistic materials. No fictional depiction of an actual participant. Use synthetic/consented audio or text examples only, and identify illustrative examples.

| Beat | Cinematic treatment | Engineering content |
| --- | --- | --- |
| Establish | Calm close/medium shot of microphone/meeting area | Actual problem addressed |
| Explain | Restrained typographic transformation: conversation → audio → transcription → structured information, only for verified supported stages | Actual architecture, processing steps, features and my contribution |
| Prove | Real application view, sample approved output, limitations | Demo/code and measured outcomes if available |
| Exit | Monitor/frame match back to original workspace | All projects |

No invented transcription metrics, languages, AI capabilities, transcript content or product status. Keep the example comprehensible without playing audio.

#### 05D Complete project collection

Return to a quiet, editorial workspace composition. Display all repository projects in a responsive, searchable, filterable collection with persistent shareable detail routes. Use consistent project cards only in this functional collection, not as the default visual language of every cinematic scene.

Each project has a structured data record:
- Stable slug/ID; title; verified project stage; dates if known.
- One-sentence value proposition and actual problem.
- Individual role/contribution and team context.
- Implemented solution and architecture; diagram or concise flow with text alternative.
- Stack and evidence artifacts with dates/coverage.
- Results only with evaluation context and limitations; omit unsupported metrics.
- Screenshots with descriptions, original code link (public if available), real demo link if available, related research/patent if verified, and next/related project links.

If a project is private, say so only if confirmed and provide a public-safe summary. Do not make a disabled fake GitHub button. A card and route must survive absent media or optional fields.

**Transitions within project world:** Farm horizon → terrain horizon (shared line/camera direction); terrain visualization → documented research frame → microphone/monitor close-up (intentional match in shape and exposure, or a concise cut); Caption Craft monitor → personal workspace. Prefer two excellent match cuts and one coherent editorial cut to a forced morph.

**Acceptance:** Flagships are distinct, realistic and professionally useful. All original projects are accounted for in migration inventory. Architecture, contribution, evidence and limitations are readable at direct URLs and in both modes. Search/filter/no-results behavior works. No public scientific, client or transcript data leakage.

### CHAPTER 06 — Milestones Along the Way

**Purpose:** Give tangible evidence of progress, not self-congratulation.

**Environment:** Contemporary exhibition gallery inspired by architecture and printed documents; warm wood, paper, glass, soft daylight and precise realistic reflections. Use actual consented/redacted certificates, publication/patent documents and research visuals. A gallery is a metaphor, not a claim of a physical exhibition.

| Progress | Shot / movement | Content |
| --- | --- | --- |
| 0–18% | Walk into gallery through frame/door | Chapter title and evidence overview |
| 18–48% | Focus on a small set of representative frames | Verified certifications/achievements and dates |
| 48–73% | Slow focus of dedicated research/patent display | Research problem, contribution, exact status and official link |
| 73–90% | Wide gallery composition, optional document detail viewer | Complete credential collection and accessible labels |
| 90–100% | Approach daylight through large architectural glass doors | Prepare future chapter |

Document viewer: show issuer, date, description, exact status and verification URL where available. Provide a readable HTML summary rather than image-only credentials. Use original public-safe assets; open full documents in a keyboard-operable viewer or clearly labelled link. Redact private details in public derivatives. No invented badges.

**Transition E — gallery to horizon (signature):** Match a door mullion/vertical edge to the next outdoor foreground. Open door and reveal outdoor daylight with natural exposure adaptation, not a blinding white flash. Continue camera direction, then settle. Use pre-rendered shot if realistic refractive glass costs too much in WebGL.

**Acceptance:** Credentials searchable/readable without interacting with gallery. Patent status correctly qualified. Every evidence link reviewed, broken/unavailable links handled, sensitive information redacted.

### CHAPTER 07 — What Comes Next

**Purpose:** A clear professional invitation rather than a vague inspirational ending.

**Environment:** Peaceful, life-sized open landscape with an unobstructed horizon and a believable atmospheric perspective. Not a claim of a specific location. Light progression follows the story, without melodramatic sunset or synthetic volumetric spectacle.

| Progress | Shot / movement | Content |
| --- | --- | --- |
| 0–26% | Pass doorway into open air; stable camera | Space and visual release |
| 26–58% | Slow approach to a stopping point | Confirmed career interests/aspirations, in plain language |
| 58–82% | Settle and preserve text-safe area | "There's more to build." / "A story still being written." |
| 82–100% | Stable, interactive contact composition | Let's Connect, email, LinkedIn, GitHub, résumé, other verified profiles |

Make contact actions prominent and accessible. A contact form is optional; build only if a real, authorized submission mechanism exists, with accessible validation, error state, privacy information and abuse controls appropriate to the backend. Otherwise use a reliable email/link action. No fake success message or invented recipient.

**Acceptance:** No animated requirement before contacting me. All links point to approved information, résumé is accessible, camera stops, final content remains readable without movement.

---

# PART III — ASSET PRODUCTION, INTERACTION AND ENGINEERING

## 6. Asset strategy — photorealism before code complexity

A good React implementation with poor assets is still a poor cinematic portfolio. Choose the medium per shot based on realism, interaction requirements, licensing, memory/download budgets, reversible scrolling and mobile fallback. Do not constrain this project to 100% real-time 3D.

### 6.1 Hybrid production decisions

| Medium | Best use | Avoid / fallback |
| --- | --- | --- |
| Original photography | Identity, childhood, education, actual work, credentials | Never invent a missing photo; use an honest editorial substitute |
| Licensed or custom high-quality 3D | Selected workspace objects, interactive hotspots, controlled camera motion | Do not model every building in real time if high quality assets are absent |
| Offline rendered images/clips | Complex school/campus transitions, atmospheric landscapes, realistic glass, heavy vegetation, detailed lighting | Use a matched responsive still when media cannot scrub or load reliably |
| Depth-layer photography | Subtle parallax or photo-frame transitions when depth is plausible | Avoid creating disocclusion artifacts or distorted faces |
| HTML and SVG | Typography, evidence, navigation, timelines, architecture diagrams, scientific legends | Do not bake important text into a render or draw it only in WebGL |

Build a shot-by-shot media manifest before production. Example starting allocation: workspace/monitor/gallery hotspots may warrant real-time geometry; large campuses and farm/terrain vistas may benefit from offline rendering and photographic compositions; original photos and evidence stay original. Decide via actual tests, not preference.

If using 3D, begin with credible licensed architectural or object assets, Blender or another offline DCC for scene dressing, optimized export, and baked lighting where practical. Do not auto-generate a floor, cube desk and smooth spheres and claim architectural realism. Do not use unlicensed commercial model files or extract assets from another website/game.

### 6.2 Asset production pipeline

1. **Reference:** review approved photos and context, choose composition, annotate material/lighting references. Source licenses and consent before use.
2. **Shot brief:** define entrance/exit frames, lens, aspect ratio, movement, visible elements, text safe zone, illustration label, continuity anchors.
3. **Blockout:** simple geometry/low-resolution storyboard only in dev, explicitly marked draft. Check scale, staging, camera path and UI collision.
4. **High-fidelity master:** approved photo, professionally modeled scene or rendered artwork. Match material, lighting and physical scale. Compare keyframes with reference board.
5. **Continuity pass:** align outgoing/incoming frame corners and vanishing points; verify lighting direction, focal target, exposure and color consistency.
6. **Optimize:** remove hidden/unnecessary geometry; use instancing/LOD where helpful, compressed GLB and suitable KTX2/Basis textures where compatible; estimate GPU texture memory using actual dimensions/mipmaps; bake lighting when useful. Export web image formats and tested video formats, with poster, responsive crops and accurate metadata. Retain non-destructive masters separately.
7. **Export and integration:** choose a stable semantic file naming convention. Record real dimensions, durations, byte size, license and content type; generate fallback media, thumbnails and overlays.
8. **Review:** examine actual rendered screenshots at desktop and mobile sizes, transitions at keyframes, motion in forward and reverse, clarity of labels and accessibility. Do not mark complete before review.

Example public asset organization (adapt to repo):
```text
assets/
  approved/
    portraits/
    archive/
    education/
    project-evidence/
    credentials-redacted/
  cinematic/
    ch01-workspace/
      poster-large.webp
      poster-mobile.webp
      scene.glb              # only where useful and actually available
      transition.webm        # optional, with other tested format as needed
    ch02-memory/
    ch03-education/
    ch04-creator/
    ch05-projects/
    ch06-gallery/
    ch07-horizon/
  shared/
    icons/
    lighting/
    fonts/
```
Keep originals and asset authoring files out of public paths unless intentionally published. Report missing items with deliverable specification and next step; never invent paths or pretend placeholder assets exist.

### 6.3 Visual commissioning prompts for an image/3D artist

Use these as adaptable art briefs, not commands to generate biographical evidence. Supply approved visual references separately and obey their usage rights. Maintain one reference/style sheet across outputs. Generate entrance/exit keyframes as a pair where possible; generated stills do not guarantee temporally coherent video or accurate 3D reconstruction.

**Common quality prefix:** "Photorealistic documentary cinematography, life-sized scale, physically plausible materials, natural indirect daylight, believable optical perspective, realistic object wear and contact shadows, restrained editorial color grade, clear foreground/midground/background, composed negative space for independently rendered HTML text, atmospheric depth, premium architectural photography, no text or logos baked into image. Use the supplied approved reference only as directed. Keep physical geometry and lighting consistent across paired keyframes."

**Common negative direction:** "No low-poly geometry, miniature diorama, exaggerated bokeh, plastic-looking furniture, cartoon/CGI game style, neon HUD, glowing portals, cyberpunk, heavy bloom, fake certificates, gibberish typography, duplicated objects, malformed architecture, warped faces or hands, artificial personal likeness."

| Shot brief suffix | Composition / continuity |
| --- | --- |
| Present-day workspace | Modest sophisticated workspace, oak or restrained natural finish, correct desk scale, window side light, monitor, few approved objects. Wide established shot and matching approach toward a rectangular picture frame. Clear area for hero type. |
| Childhood transition | Approved archival photo remains intact; illustrative memory room only, warm daylight, natural simple furniture. Match dominant geometry and viewpoint of approved reference where feasible; no generated children/family faces. |
| Education pair | Real approved school/campus media preferred. If illustrative: accurately scaled corridor/learning architecture, eye-level vanishing point, doorway/column in same screen position in paired images; no fake institution signage. |
| Creator desk | Workspace continuity, modest evening/afternoon task lighting, books and real project artifact areas. Close shot of monitor plane with clean screen intended for separate approved content insertion. |
| AgroNexus | Realistic farmland, believable vegetation variation and soil, natural field boundaries, restrained atmospheric haze, clear horizon for transition; no invented scientific overlay or source/location claim. |
| Digital twin | Detailed river valley and slopes, terrain with realistic drainage and vegetation, consistent horizon; no fabricated risk map pasted in. Layer verified maps separately and visibly distinguish illustration. |
| Caption Craft | Professional realistic recording/meeting setup, detailed microphone mesh, natural material reflections, neutral screen; no fake people or transcription content. |
| Achievement gallery | Human-scale gallery, warm wood, glass, paper and quiet architectural light; frames with blank space for actual approved documents rendered separately; door opening toward outdoor light. |
| Horizon | Grounded expansive landscape, calm natural light and clear human-eye-level horizon, open text-safe composition, matching doorway/foreground for entry, no overly dramatic cinematic effects. |

**If producing short transitions:** Use matched first/last frames, a single stable dolly or reveal, consistent geometry, exposure and focal distance, no jitter, warping, identity changes or arbitrary morphs. Keep motion short enough to be controllable by scroll, not a long non-interactive film. Render forward/back keyframes and supply poster stills. Check for cuts, black frames and visible discontinuities before integration.

**If using an approved portrait video:** only with explicit consent and approved original photo/video. Exact identity is essential; do not synthesize a substitute portrait. For an optional motion portrait prefer original footage or very subtle non-identifying movement. Do not promise exact AI facial matching. The site must work without a motion portrait.

## 7. System design — one content system, two experiences

Audit and adapt before choosing a stack. Preserve React/TypeScript and current framework/router if compatible; do not upgrade dependencies just for novelty. A reasonable candidate architecture is React + existing bundler/router, Three.js/React Three Fiber + Drei where genuine 3D is needed, one scroll/timeline controller (for example GSAP/ScrollTrigger if compatible), and lightweight CSS/component motion for small UI transitions. No duplicate scroll libraries or competing sources of progress. Do not add every library from the original prompt. Verify selected package versions, licensing, browser support and documented APIs against the repo.

### 7.1 Logical organization (illustrative, not a forced rewrite)

```text
src/
  app/                 # route composition, shell, global error boundaries
  content/             # typed profile, education, projects, credentials, contact
  experience/
    director/          # scene definitions, normalized progress and chapter state
    timeline/          # single scroll adapter, seek and restoration
    rendering/         # renderer capability, quality policy, resource manager
    media/             # pre-rendered shots, responsive posters, transitions
    scenes/            # isolated lazy chapters + scene-specific manifest
    overlays/          # semantic HTML narrative, accessible scene controls
    components/        # progress, mode navigation, fallback
  features/
    recruiter/         # lightweight overview
    projects/          # collection, filters, case studies
    education/
    credentials/
    contact/
  components/          # design tokens, accessible UI primitives
  hooks/               # capability, motion preference, URL state
  styles/
  tests/
docs/
  CINEMATIC_PORTFOLIO_BRIEF.md
  CONTENT_LEDGER.md
  ASSET_MANIFEST.md
  STORYBOARD.md
  ARCHITECTURE.md
  QA_MATRIX.md
  PROJECT_STATE.md
```

Keep public content data static unless there is a genuine backend requirement. Prefer typed TS/JSON content and validation at build time, avoiding infrastructure complexity for a portfolio. Do not publish internal/private source records with the public bundle.

Illustrative interfaces (adapt to existing conventions):
```ts
type EvidenceStatus = 'verified' | 'user-confirmed' | 'pending';
type WorkStatus = 'concept' | 'prototype' | 'in-progress' | 'completed' | 'deployed';
type AssetKind = 'photo' | 'image' | 'video' | 'gltf' | 'document';
type RenderTier = 'static' | 'media' | 'realtime-balanced' | 'realtime-high';

interface PublicProject {
  id: string;
  slug: string;
  title: string;
  summary: string;
  problem: string;
  contribution: string;
  implementation: string;
  stack: readonly string[];
  status?: WorkStatus; // omit if not verified
  evidenceIds: readonly string[];
  outcome?: { statement: string; context: string; limitations?: string };
  links: { source?: string; demo?: string; research?: string };
}

interface SceneBeat {
  id: string;
  from: number; // normalized scene-local progress, 0..1
  to: number;
  contentIds: readonly string[];
  cameraKeyframeIds?: readonly string[];
  transitionId?: string;
}

interface SceneDefinition {
  id: string;
  chapter: number;
  title: string;
  anchor: string;
  renderer: 'realtime' | 'media' | 'editorial' | 'hybrid';
  assetIds: readonly string[];
  fallbackAssetIds: readonly string[];
  beats: readonly SceneBeat[];
}
```
Add schema checks for unique IDs/slugs, valid references, ordered progress ranges, missing required fields and invalid links. Keep the evidence ledger separate from public objects if it contains private source paths or notes. When optional data is absent, render intentionally rather than placeholders.

### 7.2 Route architecture

Use existing routes where valuable; suggested additions if compatible:
- `/` — canonical introduction with immediate work, journey and résumé access; after gate, may be Journey's first screen.
- `/journey` with stable chapter anchors, e.g. `#education`, `#projects`.
- `/work` — lightweight recruiter landing, no WebGL dependency required at runtime.
- `/projects` — all projects with filter/search query state, accessible deep links.
- `/projects/:slug` — case study, independently shareable.
- Existing education, skills, achievements, contact and résumé routes or anchors; preserve deep links and implement redirects where needed.
- Meaningful not-found route, working refresh/direct URLs in actual deployment environment.

Don't implement duplicate content stores or copy the same biography into two components. Share typed data and semantic content; tailor presentation by mode. Avoid fetching or importing all cinematic code when loading a work/case study route.

### 7.3 Unified timeline director

Treat scroll as input to a deterministic scene director, not a collection of unrelated effects.

- Maintain one canonical progress function based on native/properly integrated scroll, section boundaries and local normalized progress. Refresh measurements on breakpoint/container resize, font load and route changes.
- Map progress to camera curve, rotation/orientation, opacity/masks, media position and content visibility. Use consistent easing and clear intra-scene reading holds; avoid double easing from multiple animation systems.
- Use spline positions and stable look-at targets; interpolate orientation with quaternions or another stable method when needed. Avoid camera roll, discontinuities or self-intersections.
- Derive state from progress, so jumps and reverse scrolling restore scene deterministically. Never treat important content as one-time "played" triggers.
- Keep React render state coarse (chapter, controls, reduced motion, readiness); update per-frame camera/media values through appropriate refs/renderer mechanisms without triggering React page re-render each frame.
- Initial deep link or journey mode switch must restore correct chapter after layout/asset readiness without page jumping back to hero. Browser back/forward, refresh and route exit must work. Update history at meaningful navigation points, not every animation frame.
- If asset pending, show the corresponding matching poster/content at the correct chapter, not a black canvas. Never block scroll awaiting a decoder or model. On failure, persist coherent fallback and allow retry/quality changes where useful.
- Prefer a persistent canvas with scene-switch lifecycle or another tested strategy with one active WebGL context. Do not mount seven expensive canvases at once. Keep per-scene loaders, transitions and content isolated. Dispose textures, geometry, materials, render targets and event subscriptions on replacement/unmount. Handle WebGL context loss.
- Offscreen/hidden tab: suspend unnecessary rendering/media, restore without jumps. Do not keep high GPU utilization for a static image.
- Clean GSAP/ScrollTrigger or equivalent animations, event listeners, observers, media and RAF loops on unmount; verify no duplicate tracks after route changes or developer strict-mode remounts.

### 7.4 Pre-rendered media control

Do not blindly set video currentTime on every wheel event. Test seek precision, keyframe interval, decode behavior and browser formats with the actual media. Prefer an encoded short scrub-friendly sequence or bounded image chunks where genuinely better, but budget download/memory and avoid hundreds of eager requests. Throttle/coalesce seeks and display a poster or current valid frame during decode; never promise exact frame seeking on unsupported devices. Use a non-scrubbed matching still sequence as fallback, especially mobile. Video must not trap or capture input.

### 7.5 Quality policy and fallback ladder

Detect capability conservatively, not solely by user agent. Provide user-selectable quality where beneficial and remember preference without tracking sensitive data. Respect reduced motion and data saving. Default to stable quality and avoid rapid oscillation.

| Tier | Behavior |
| --- | --- |
| Static / reduced motion | Same seven chapters in accessible editorial layout, responsive stills, no forced animation, all project/credential details and direct navigation |
| Media | Optimized photographic renders, brief matched transitions, little/no real-time 3D; touch-appropriate interaction |
| Real-time balanced | Selected scene geometry, limited effects, moderate DPR, baked lighting, appropriate LOD; media assists complex shots |
| Real-time high | Higher texture/lighting/effect quality only after capability and performance checks; never required |

Use conservative initial quality and a sustained frame-performance window to adapt down; recover cautiously after idle/scene boundary. No automatic quality escalation that ignores user preference. If WebGL unavailable/lost, asset fails, long-task overload, saving-data or reduced motion, switch to a readable alternative in the same chapter, not a blank screen. Recruiter mode requires no 3D/media loading.

## 8. Performance and platform delivery

Treat the following as **initial release budgets to refine based on measured evidence**, not promises. Document test environment, actual measurements and any accepted exceptions. Do not falsify or cherry-pick results.

| Area | Target / method |
| --- | --- |
| First-use experience | Name, role, work/resume actions and navigation visible/interactable before large scene assets finish; no mandatory loading screen |
| Web vitals | Aim for LCP ≤ 2.5s, CLS ≤ 0.1, and INP ≤ 200ms at real-user p75 if measured; local/lab results are proxies, never claim field p75 without field data |
| Initial recruiter entry | Aim ≤ 500 KB compressed transfer of initial HTML/CSS/JS/fonts, excluding optional content image/media; no GLB/3D runtime download, use route split |
| Initial cinematic shell | Aim ≤ 700 KB compressed required shell + ≤ 500 KB responsive first poster; prime active scene after critical UI, no full journey preload |
| Scene loading | Start with roughly 3–8 MB transfer per active/next hero scene at desktop when justified; lower-tier uses smaller posters/segments. Record actual sizes and revise if visual/perf trade-offs require |
| Motion | Aim 50–60 fps on defined capable desktop, stable ~30 fps minimum target on selected mobile tier; judge p95 frame time, dropped frames and thermal/battery impact, not just average FPS |
| Long tasks | No persistent main-thread blocking while scrolling; diagnose repeated >50 ms tasks with profiling |
| GPU/CPU | One active expensive scene, explicit resource cleanup, bounded decoder/texture cache; monitor memory and context errors after repeated chapter/mode switches |
| Accessibility | WCAG 2.2 AA as design/testing target; review contrast, keyboard, motion, focus, labels and semantics manually as well as automated tests |

Network tests should include throttled mobile-like connection and cold cache, warm cache, offline/failed asset, WebGL disabled/context loss, reduced motion, resize and orientation changes. Use actual mobile devices where available; clearly label emulation and lab measurements. Measure multi-chapter memory behavior rather than optimizing only the opening.

Load priority:
1. HTML/accessibility/navigation, critical CSS/font fallback, small first poster.
2. Current chapter's essential low-cost visual.
3. Next chapter's bounded prefetch if appropriate.
4. Optional high-quality material/video pieces when quality/network/interaction allows.

Use lazy route/scene imports, optimized responsive images with intrinsic dimensions, font subset/weight strategy, appropriate caching, compression, and immutable versioned asset names. Consider server/prerendered HTML for recruiter/search if compatible; do not migrate the framework solely for SEO unless audit proves need. No hidden perpetual loading overlays, no blocking 3D code in recruiter bundle, no over-aggressive preloads.

## 9. Recruiter experience — useful in 30 seconds, rich in five minutes

Create an intentional editorial portfolio, not a low-effort fallback.

**First viewport:** real name, verified current degree/technical focus, concise value proposition, résumé and contact, prominent work entry. Use a restrained professional portrait if approved. Feature three flagship links immediately or just below the fold.

**Reading order:** identity → featured projects → education and skills backed by evidence → research/recognition → all projects → contact. Tailor exact order after inspecting existing portfolio.

**Project case study template:** short executive summary, problem/use-case, solution, individual responsibility/decisions, architecture diagram or flow, actual workflow and implementation, verified results with units/testing setup, challenges/trade-offs/limitations, source/demo if available, related work. Include actual screenshots, images with alt text and readable diagrams; no fake interactive controls, fictional testimonials or generic marketing superlatives.

**Functional requirements:**
- Directly accessible resume PDF or existing authorized route; correct name and current version, PDF fallback/link and download behavior tested.
- Search/filter all projects by title, verified technology or category. Accessible labels, clear empty state and reset. Preserve selection via URL when worthwhile.
- No obstruction from cinema on deep routes; no motion requirements or autoplay.
- Strong content hierarchy and accessible contrast. Ensure mobile users see actionable information without swipe-only carousels or dense overlays.
- Keyboard navigation, skip links, focus indicators, skip-to-main, headings in order, semantic landmarks, links vs buttons, document language, descriptive labels and alt text. For decorative motion hide from assistive tech and avoid announcement on every scroll frame.
- Accessible keyboard/dialog behavior for any document, hotspot or mobile nav. Trap focus only in true modal, Esc closes, restore focus; ensure active element is never hidden by sticky header.
- Reduced motion: no parallax/camera interpolation, no flashing or abrupt movement; render meaningful stills and stable text. Browser preference honored by default plus explicit control if feasible.
- Touch hit targets aim ≥44 CSS px, allow zoom and device text scale. Check 320 CSS px and 200% text zoom without horizontal overflow or lost information (except intrinsically wide data diagrams with alternative).
- Metadata from verified facts: title, descriptions, canonical URLs if appropriate, social preview image with permission, sitemap/robots, structured data only when factual (no self-asserted awards). Verify hosting route fallback and PDF/media URLs.
- Analytics only with authorization; privacy-respecting, no personal data collection by default. If implemented, document event schema and consent needs.

**30-second acceptance test:** A reviewer unfamiliar with me can identify my current academic/professional focus, find all three featured projects, understand one real individual contribution, open résumé and reach contact without engaging the cinematic route.

## 10. Engineering security, maintenance and testing expectations

- Preserve existing support for browser/platform targets unless documented otherwise. Check package manifests, lockfile, licenses and vulnerabilities appropriate to dependencies. Do not expose API keys, private storage, admin endpoints or client-side credentials.
- Sanitize dynamic content and ensure external links use safe conventions. Avoid unnecessarily executing third-party scripts. Validate forms server-side if used; no untrusted HTML inserted from content.
- Check accessible error/loading/empty states; ensure navigation and content still work when optional media/data fails.
- Set up or reuse lint/typecheck, production build and unit/integration/E2E scripts. Follow existing package manager conventions.
- Unit/integration: content validation, slug resolution, timeline mapping/clamping/reverse/jumps, quality policy, reduced-motion behavior, search/filter and route data.
- E2E with a browser automation runner compatible with the repo: fresh entry, open recruiter directly, work/resume/contact, all chapter anchors, forward/back history, refresh deep link, project detail and navigation, keyboard-only, Escape/focus restoration, reduced motion, asset failure, missing optional data, WebGL fallback, orientation/resize and repeated scene switches.
- Visual regression: render actual desktop/laptop/tablet/mobile viewport screenshots (e.g. 1440×900, 1366×768, 768×1024, 390×844 and 320px wide). Capture each chapter at establishing/content/exit beats plus both sides of signature transitions and the recruiter overview. Inspect screenshots at full size, not only a thumbnail contact sheet. Correct clipping, overlap, unreadable overlay, material/lighting inconsistency, cropping and excessive empty scroll. Record screenshot path and timestamp/build.
- For motion inspect a frame sequence around cuts (e.g. before/at/after, plus reverse and large scroll jump), and play/interact live. Screenshots alone cannot prove smoothness.
- Test Chrome/Edge, Firefox and Safari/WebKit as supported and label any unavailable browser/device; include real Android/iOS if possible. Test desktop DPR and mobile DPR/limited memory. Do not claim real device test when only emulated.
- Use automated accessibility scans and manual screen-reader/keyboard checks; record remaining issues instead of asserting full compliance from a score.
- Verify links against the actual available endpoints, project and document content against ledger, content migration coverage and site security basics. For unavailable private endpoints, document unverified status instead of implying success.
- Every bug fix changes implementation, then reruns affected checks. Do not suppress test failures simply to get a green report.

---

# PART IV — PHASED EXECUTION AND APPROVAL GATES

## 11. Production plan: 10 controlled phases

Do not run all phases by default. Start with Phase 1; use the phase-specific prompts in §13. When executing, implement actual scoped work rather than returning a generic plan. For review gates, produce the concrete deliverable and wait for explicit user acceptance before expanding cinematic scope. For routine phases, proceed only within current authorization.

### PHASE 1 — Repository audit and truth inventory
**Goal:** understand the real portfolio and prevent information loss.

**Do:** inventory source/routes/features/content, evaluate dependency/architecture/hosting, inspect résumé and project artifacts, baseline build/test and Git state, map missing assets/permissions. Document content contradictions and security risks without exposing secrets. Identify all existing features to preserve.

**Deliver:** repo map, baseline evidence, content ledger, migration/route table, asset manifest and missing-information questions. Prioritized risks (critical = information/security/function loss; major = cinematic/perf; minor = polish). Architecture recommendation with reasons and alternatives. No full redesign code yet.

**Gate:** inventory accounts for all known projects/credentials, source truth and uncertainties recorded, preserve strategy established. Ask for missing facts/assets in a consolidated list. No unsupported personal claims. Proceed to Phase 2 with confirmed info or clearly marked alternatives.

### PHASE 2 — Creative direction and storyboard
**Goal:** choose one strong original visual direction before building.

**Do:** adapt §4–5 to actual photos/architecture/content; choose primary mood and fallback if assets absent. Create annotated visual concept board, chapter shot list with keyframes and continuity, typography/palette, hero composition, recruiter layout, mobile sketches, asset production bill and risks. Produce actual draft keyframes/mockups/reference layouts if available, distinguish draft/reference from actual assets.

**Deliver:** `STORYBOARD.md`, annotated concepts, proposed shot/asset-by-medium table, route/map and content placement, accessibility and performance assumptions. Identify exactly which approved assets are available and which cannot be created in current environment. Propose a focused vertical slice.

**Gate (user approval required):** hero look, chapter art direction, narrative authenticity, transition concept, and realistic assets strategy accepted. Do not implement all chapters just because a plan exists.

### PHASE 3 — Professional foundations and reversible integration
**Goal:** keep real recruiter experience fast and functional while introducing production structure.

**Do:** build shared public content model/validation, design tokens, routing and mode switch, recruiter landing and direct project details using existing content/components, baseline accessibility, skip links, reduced-motion/quality preferences and error boundaries. Add journey route behind a reversible flag/path. Preserve old URLs and features. Implement only infrastructure needed for vertical slice, not a premature animation framework.

**Deliver:** running existing/professional route, typed data, migration check, tests, flag/rollback instructions. Use real data, no fake project metrics.

**Gate:** baseline features preserved; all projects reachable; résumé/contact functional; recruiter route avoids cinema assets and works with WebGL disabled; production build/typecheck and documented checks pass (or inherited failures explicitly tracked and accepted).

### PHASE 4 — Vertical slice (highest priority before expansion)
**Goal:** demonstrate actual production quality of Chapter 01 → photograph approach → Chapter 02 reveal.

**Do:** create or integrate high-quality hero asset and approved photo/illustrative fallback, precise camera/match transition, HTML text/CTAs, responsive compositions, reduced-motion and media fallback. Implement chapter director/progress, resource lifecycle, forward/reverse/jump, quality detection; test live. Produce one exceptionally good sequence, not seven low-quality ones.

**Deliver:** runnable preview at a reversible route/flag, 3–5 keyframe screenshots (hero, photo approach, alignment, reveal, mobile), forward/reverse motion evidence, route/fallback demo, actual asset list/licensing and performance report. Compare screenshots to Phase 2 references. Mark video/geometry placeholders as draft, not release.

**Gate (user approval required):** visual craft at target, identity and CTAs immediate, photographic alignment believable, lighting/material consistency, no visible black frames/layout shifts, scroll works both ways, professional route stays available, real mobile/fallback behavior. If photoreal assets missing, deliver useful partial slice and concrete acquisition plan; do not mark visual gate passed or build everything on weak foundation.

### PHASE 5 — Personal story and academic evolution
**Goal:** complete Chapter 02 and Chapter 03, with continuity from approved opening.

**Do:** integrate confirmed personal content/photos, education chronology, school-to-university match cut, library/lab exit. Use approved imagery or labeled illustrative alternatives. Create static mobile/archive timeline. Ensure chapter direct URLs and reverse navigation work.

**Deliver:** rendered screenshots from each educational stage, forward/back transition test, updated ledger/asset manifest, accessibility checks.

**Gate:** truthful story, complete verified education, no invented people/campus, consistent quality and responsive reading flow. Fix continuity before next group.

### PHASE 6 — Skills and creator workspace
**Goal:** present capabilities as a natural progression toward projects.

**Do:** Chapter 04 continuity into workspace, carefully selected interactive objects, skill-to-project links, accessible skills summary, monitor match transition. Implement panels with complete focus/touch behavior. Verify each published skill against actual evidence.

**Deliver:** workspace footage/keyframes, skill-to-project mapping, keyboard/touch checks, transition-ready monitor exit.

**Gate:** skill content accessible without hotspots; no unsupported percentages; interaction performance and focus behavior validated.

### PHASE 7 — Project worlds and case-study excellence
**Goal:** production-quality project storytelling plus comprehensive work evidence.

**Do:** implement AgroNexus AI, Multi-Hazard Digital Twin and Caption Craft worlds independently. Each has context, real architecture and contribution, evidence and limitations, direct case study. Complete project index, search/filter, migrated remaining projects and detail links. Compare every published result with source data; no fabricated status or metrics.

**Production order:** 7A AgroNexus → inspect/fix; 7B Digital Twin → inspect/fix; 7C Caption Craft → inspect/fix; 7D connect all worlds and index. Reuse approved scene director and transition architecture. Do not build three massive real-time scenes simultaneously if media/HTML produce better realism and performance.

**Deliver:** three project scene previews, actual scientific/technical evidence and diagrams, all-project parity report, screenshots, project routes and link tests. Separate scene asset costs/profiles.

**Gate:** all original projects accounted for, three distinct flagship scenes, correct outcomes/limitations, all direct routes and recruiter version usable, no extra data exposed.

### PHASE 8 — Evidence gallery and future horizon
**Goal:** finish Chapters 06–07 with credibility and professional invitation.

**Do:** authorized research/certification/patent assets and exact status, gallery/detail viewer, approved career interests, natural doorway-to-outdoor sequence and accessible final contact. Ensure redaction and metadata review. Contact form only if backed by a real allowed service.

**Deliver:** gallery and horizon keyframes, credential/source verification list, viewer/focus checks, contact/resume/social test results.

**Gate:** no credential misrepresentation, all details available in both modes, visible functional contact, ending readable and stable, reverse transition works.

### PHASE 9 — Integration, optimization, and quality war room
**Goal:** make the entire site coherent, reliable and deployable rather than merely impressive in a preview.

**Do:** unify lighting/exposure, pacing, typography and all transitions; remove obsolete/draft UI; check every route/chapter and content migration; profile actual desktop and mobile, enforce fallback ladder, perform accessibility/security/SEO checks, fix all critical/major issues then rerun checks. Check network failures and memory leaks across the full journey.

**Deliver:** complete QA matrix, actual screenshots or locally accessible evidence paths, measured performance/asset size table, before/after improvements, test commands and exit codes, remaining limitations with severity and reproduction.

**Gate:** all mandatory accessibility and core functionality checks pass, no critical/major blocking defects, visual and performance targets met or transparently accepted exceptions. No unverified assertion of perfection.

### PHASE 10 — Release candidate and handover
**Goal:** durable release, preserve rollback and allow future addition of projects.

**Do:** verify production build and target hosting, verify real deep links and public asset paths, final content/credential review, prepare release configuration, documentation and rollback. Do not deploy externally, repoint domain or publish private material without authorization. A successful local build is not a verified deployment.

**Deliver:**
- Source changes with clear commit/checkpoint and preserved working original.
- Reusable scene/transition/quality architecture and tested dual-mode portfolio.
- All verified projects/case studies, public-safe evidence and deep links.
- Asset manifest, licenses, provenance, creation and optimization instructions; missing-asset plan if applicable.
- Setup, dev/build/test commands, hosting/env-variable requirements without secrets, deployment checklist and rollback.
- Final QA report (actual checks and target measurements), known limitations, optional backlog and maintenance guide for adding new content/scene.
- Working release candidate URL locally if supported; externally published link only if authorized and actually verified.

**Final release gate:** user review of visual release candidate and explicit authorization for deployment/default route switch if not already granted. Ensure fallback/rollback, privacy and correct claims. Never silently deploy.

## 12. Acceptance scorecard — use measured evidence, not inflated claims

At each gate categorize each relevant requirement as PASS, FAIL, NOT TESTED, BLOCKED or N/A with reason. A high visual rating cannot compensate for failing factual, accessibility, licensing, privacy or core-function checks. Subjective assessments should include screenshot references and reviewer notes, not fabricated percentages.

| Dimension | Weight (review aid) | What evidence is required |
| --- | ---: | --- |
| Authenticity and narrative | 20 | Content ledger, approved imagery, story progression, exact credential status |
| Art direction / photorealism | 20 | Reviewed keyframes, material realism, composition, no dishonest placeholders |
| Cinematic continuity | 15 | Matched entry/exit pairs, motion playback, forward/reverse/jumps, no black frames |
| Professional/recruiter usefulness | 20 | Direct work/resume/contact, project parity, case evidence and 30-second task test |
| Engineering and performance | 15 | Build, browser checks, real asset sizes, profiled timings, quality fallbacks |
| Accessibility and responsiveness | 10 | Keyboard, screen reader, reduced motion, device sizes, contrast and error states |

For each dimension optionally give an honest 0–5 reviewer assessment with justification; only report an overall weighted score when all relevant dimensions were assessed and clearly distinguish subjective from measured. No arbitrary "99% complete" claims.

### Non-negotiable release checklist
- [ ] Original repository preserved/recoverable; no loss of existing verified content or valuable functionality.
- [ ] All personal claims source-backed or approved; private/unapproved items omitted.
- [ ] Correct patent application vs grant wording and verified project/evaluation details.
- [ ] All seven chapters, three flagship stories and all other verified projects discoverable.
- [ ] Four signature transitions reviewed with real assets; any approved intentional fallbacks labeled; no draft assets passed as realism.
- [ ] Work, résumé, case studies and contact immediately reachable; both modes share data.
- [ ] Deep links, history, forward/reverse scroll and resize work; no input trapping.
- [ ] Reduced motion, no-WebGL/asset-failure and lower tier are coherent, accessible and useful.
- [ ] Contrast, keyboard focus, dialog control, responsive/mobile behavior manually reviewed.
- [ ] Desktop and mobile screenshots inspected at actual size, issues fixed and retested.
- [ ] Performance actuals reported with test context; no undisclosed blocking issues or resource leaks.
- [ ] Original/licensed/consented assets with correct provenance and public-safe metadata.
- [ ] Production build/typecheck, relevant tests, routes and links checked; remaining limitations explicit.
- [ ] Documentation, source, asset inventory and rollback available; deployment authorized and verified separately.

---

# PART V — COPY-PASTE PROMPTS FOR YOUR CODING AGENT

## 13. How to run this brief effectively

Put this file in the repository and reference it in every new coding-agent session. Use **one phase prompt at a time**. The full brief is the source of requirements; each prompt is a bounded work order, not a replacement of the brief. Use a capable reasoning setting for audit, architecture, debugging and visual/transition integration; use shorter sessions for isolated changes. Do not allow the agent to compress away verified data, constraints, or phase approval decisions.

### Start prompt — use this FIRST (Phase 1)

```text
Read the entire SRIKAR — A Story in Progress V2 master brief I provided and the repository's applicable instructions. You are redesigning my EXISTING portfolio, not creating a generic template from scratch.

Execute Phase 1 only. Inspect the full relevant repository, routes, existing project data, resume, skills, research, credentials, media, links, current architecture, package versions and Git state. Run the actual baseline checks/build where possible. Do not modify or discard my existing functionality or invent personal facts.

Create the repository audit, content ledger, asset manifest, migration/route mapping, baseline check results, technical recommendation and consolidated missing facts/assets list. Cite actual source paths and distinguish verified, pending and unavailable information. Preserve my existing changes. Write the project state document.

When finished, report what the portfolio contains, what must be preserved, what is missing, which cinematic assets are realistic, and which decisions need my input. Do not start full implementation. Next is Phase 2 creative direction.
```

### Phase 2 — Director's treatment

```text
Read the V2 brief and the completed Phase 1 ledger, asset manifest and project state. Execute Phase 2 only. Adapt the seven-chapter storyboard to my real evidence and approved assets. Create an original visual direction with desktop/mobile keyframes or annotated references, camera compositions, matched-cut plans, typography, color, content safe zones, professional route layout, and a shot-by-shot plan for photo vs real-time 3D vs pre-rendered media.

Make the four signature transitions specific. Never invent a real childhood scene, personal portrait or actual campus; clearly distinguish illustrative material. Produce a visual direction package I can review. Identify missing critical assets and proposed honest alternatives. Update project state and stop at the creative approval gate.
```

### Phase 3 — Foundations

```text
Use the approved V2 art direction and repository audit. Execute Phase 3 only. Build the reversible route/flag, shared verified content model, design tokens, accessible recruiter landing, project pages/index and mode navigation by preserving or adapting existing components. Add reduced-motion and failure-safe foundations. Keep original features and routes working. No cinematic assets or runtime on the lightweight recruiter route unless absolutely required and justified.

Run build/typecheck/existing tests and relevant new content/route tests. Verify resume, contact, all projects, direct links and no-WebGL usage. Record actual changes, baseline comparisons, known issues and rollback in project state. Do not build all chapters.
```

### Phase 4 — Vertical slice

```text
Execute Phase 4 of the approved V2 brief: Chapter 01 present-day workspace → approved photo or honest illustrative memory object → Chapter 02 reveal. Implement exactly this production-quality slice. Use a realistic curated asset pipeline, hybrid rendering and deterministic scroll-driven camera/media state, correct framing, editorial HTML typography, matched transition, progressive loading, mobile/reduced-motion and no-WebGL fallbacks.

Show actual rendered keyframes and live motion evidence, including reverse scroll and large scroll jumps. Inspect screenshots, fix clipping/lighting/transition issues and measure asset size/performance in available browsers. If photoreal assets are unavailable, clearly mark incomplete shots and give a concrete asset plan; do not use primitive geometry as fake final work. Keep work/resume immediately reachable and original route recoverable.

Update the asset manifest, QA matrix and project state. Stop for my visual approval. Do not build Chapters 03–07 yet.
```

### Phase 5 — Memory and academic progression

```text
The vertical slice has been reviewed and approved. Read the accepted creative decisions and V2 brief. Execute Phase 5, completing the verified childhood and education story only. Use real approved photos/information; otherwise use labeled illustrative environments or a refined archive timeline. Implement the physical school-to-university match transition and library/lab exit. Verify education names, chronology, qualifications and grades before publishing. Implement direct anchors, mobile timeline, reduced motion and reverse navigation; inspect actual rendered keyframes. Update ledger, asset manifest, QA and project state.
```

### Phase 6 — Creator workspace and verified skills

```text
Execute Phase 6 only. Continue the approved camera language into the personal workspace, show verified development, implement a few purposeful and accessible hotspots with normal skills overview, and link skills to actual projects. Design the monitor-plane transition for Chapter 05. Avoid arbitrary progress bars, generic logos and fake metrics. Test keyboard/touch and panel focus, route jumps, reverse and fallback. Inspect screenshots, update test results and project state.
```

### Phase 7A — AgroNexus AI

```text
Execute Phase 7A of the V2 brief. Build the first flagship world, AgroNexus AI, with realistic farm cinematography and grounded editorial technical overlays. Use the ACTUAL repository evidence for problem, features, my role, architecture, technology, implemented vs planned status, results and limitations. Add direct case study and genuine source/demo links only if available. No generated historical prices, fake forecasts or benchmark claims. Integrate the approved monitor entry and prepare the horizon exit. Test and inspect actual frames; update asset manifest, ledger, QA and project state before next world.
```

### Phase 7B — Multi-Hazard Digital Twin

```text
Execute Phase 7B. Implement the realistic terrain world of the Multi-Hazard Digital Twin, matching the AgroNexus exit. Visualize the actual method and verified maps, elevation/rainfall/flow/risk layers with correct legends, dates, units and scope where supported. Label illustrative simulations. Verify the publication/patent application status and my contribution; never conflate a published Indian patent application with a granted patent. Provide direct evidence-rich case study. Inspect frames, test continuity and update project state and QA.
```

### Phase 7C — Caption Craft

```text
Execute Phase 7C. Build the realistic meeting/recording environment and restrained conversation → audio → transcription → structured information explanation, using only verified supported stages. Use actual project artifacts or clearly labeled consented/synthetic examples. Show my individual implementation, architecture, limitations, and real source/demo links. Design return to the workspace. Test and visually inspect the results, update ledger, asset manifest and QA.
```

### Phase 7D — Whole work collection

```text
Complete Phase 7D. Integrate three reviewed flagship worlds and the entire verified portfolio project collection. Reconcile every old project against the content ledger, preserve relevant details and direct routes, build tested search/filter and case studies, and ensure all professional content is accessible in recruiter mode. Add any other genuine projects discovered in repository without silently changing the three approved flagships. Test actual links, route refresh/history, project parity, empty/failure states and mobile. Update project state.
```

### Phase 8 — Achievements and conclusion

```text
Execute Phase 8. Build the authentic evidence gallery, public-safe credential/research document viewer and exact verified patent status, then the seamless opening to a realistic future horizon. Use approved career goals and contact links; ensure contact and resume work without motion. Protect private certificate and photo details, verify document links and keyboard accessibility, test forward/reverse and mobile/static fallback. Inspect screenshots and update records.
```

### Phase 9 — Final refinement / independent quality review

```text
Execute Phase 9 as a critical reviewer as well as engineer. Review the entire site against the V2 storyboard, visual benchmark, source ledger, migration table and non-negotiable release checklist. Use actual browser screenshots and motion inspection; inspect every chapter and the recruiter route on desktop/tablet/mobile, including transition keyframes, reverse/jump, deep links, asset failure, reduced motion, no WebGL, focus and touch.

Measure cold/warm loading, actual asset transfers, frame behavior and repeated navigation/resource cleanup on available hardware. Revisit design hierarchy, composition, realism, transition seams, evidence accuracy, accessibility, SEO and privacy. Fix all critical/major defects, rerun relevant tests after fixes and record truthful measured results. Report what is not tested and outstanding limitations. Do not invent scores or claim release-ready while blockers remain.
```

### Phase 10 — Release

```text
Execute Phase 10. Prepare the verified release candidate, final build, preserved original/checkpoint, asset license/provenance inventory, setup/build/test/hosting instructions, exact rollout and rollback instructions, and completed QA report. Verify public-safe content, project/credential status, deep links, media, resume and contact. Present the candidate for final review and describe remaining limitations. Do not deploy, change a public domain or switch the default public site without authorization. If deployment is authorized, verify the actual served version instead of claiming success from a local build.
```

### Resume prompt — when the agent loses context or starts a new session

```text
Read the V2 cinematic portfolio master brief, repository instructions, docs/PROJECT_STATE.md (or the actual equivalent), content ledger, asset manifest, accepted decisions and current Git changes. Determine the last genuinely completed gate and current authorized phase from evidence, not estimates. Continue from there without rebuilding finished work or silently changing accepted art direction. Run relevant checks, fix blockers within scope and update the same project state after work. If a required approval or personal asset is missing, continue independent authorized work and identify only the specific missing gate.
```

### Rescue prompt — if an agent returns a generic/low-quality website

```text
Stop expanding scope. Compare what is actually rendered against the approved V2 keyframes, photo realism checklist, verified content, accessibility and vertical slice criteria. Diagnose why the output looks like a generic developer portfolio, primitive 3D demo, unrelated animated sections or inaccurate autobiography. Do not add more particles, glow, cards or libraries to disguise the problem. Identify the exact weak assets, compositions, camera transitions, typography and runtime issues. Replace only the failed portions with real production-quality assets or a deliberate photo/editorial fallback. Render and inspect actual results, retest and return to the failed approval gate.
```

## 14. Project state template (maintain across every session)

```markdown
# Cinematic portfolio state
- Brief version: V2.0
- Current phase / authorized scope:
- Last completed gate and evidence:
- Approved creative decisions:
- Existing features/routes preserved:
- Content/asset approvals and outstanding verification:
- Current branch/checkpoint / changes:
- Working preview route:
- Completed work and exact files:
- Actual checks (commands, result, browser/device, screenshot paths):
- Performance measurements and test conditions:
- Blockers (specific, severity, owner/action):
- Missing licensed/consented assets:
- Remaining known limitations:
- Next phase/order:
- Approval needed (only when genuinely required):
```

## 15. The final standard

The experience is successful when a visitor can enter the story, choose to explore or immediately inspect my work, understand how I developed into an engineer, and find credible evidence of what I have accomplished. It must feel like a documentary rather than a résumé dressed in effects. Its visual sophistication should enhance—not manufacture—my identity.

**One memorable, truthful, beautifully executed scene is more valuable than seven generic animated sections. Build quality first. Then scale it.**

Begin with Phase 1. Preserve the original portfolio. Do not build the entire site in one generation.
