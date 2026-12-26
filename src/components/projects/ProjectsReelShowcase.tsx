import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react"
import { flagshipProjects } from "../../data/projectCatalog"
import { projectPath, sitePath } from "../../navigation"
import type { Project } from "../../types/project"
import {
  ArrowUpRight,
  ExternalLinkIcon,
  GitHubIcon,
} from "../home/HomeIcons"
import "./reels.css"

const reelArtwork: Record<string, string> = {
  "agronexus-ai": "/journey/agronexus/rice-entry.webp",
  "multi-hazard-prediction-system": "/journey/digital-twin/stage-3.webp",
  "caption-craft": "/journey/caption-craft/frame-96.webp",
  "crop-connect-v1": "/projects/crop-connect-v1.webp",
  "smart-heal": "/projects/smart-heal.webp",
  "crop-yield-predictor": "/projects/crop-yield-predictor.webp",
  "anonymous-ephemeral-chat": "/projects/anonymous-ephemeral-chat.webp",
  "lossless-image-compression": "/projects/lossless-image-compression.webp",
  "webstore-ar-vr": "/projects/webstore-ar-vr.webp",
  studymate: "/projects/studymate.webp",
  "adaptive-layout-engine": "/projects/adaptive-layout-engine.webp",
  "content-verse": "/projects/content-verse.webp",
}

const shortDomainPill: Record<string, string> = {
  "agronexus-ai": "Agri AI",
  "multi-hazard-prediction-system": "Patent",
  "caption-craft": "Speech AI",
  "crop-connect-v1": "Commerce",
  "smart-heal": "Health NLP",
  "crop-yield-predictor": "TabNet ML",
  "anonymous-ephemeral-chat": "P2P Crypto",
  "lossless-image-compression": "Codec",
  "webstore-ar-vr": "WebXR AR",
  studymate: "EdTech",
  "adaptive-layout-engine": "Layout Engine",
  "content-verse": "Web3",
}

const flagshipSet = new Set(flagshipProjects.map((f) => f.id))

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()
}

function getDeduplicatedProjectView(project: Project) {
  const isFlagship = flagshipSet.has(project.id)
  const rawPatentNo = project.academicMeta?.patentNo
  const patentDigits = rawPatentNo?.match(/\d{6,}/)?.[0]
  const patentLabel = patentDigits
    ? `Indian Patent App · ${patentDigits}`
    : rawPatentNo
  const categoryLabel =
    project.category === "research"
      ? "Research"
      : project.category === "ai"
        ? "AI & ML"
        : "Full Stack"

  // Build unique spotlight meta pills (max 2, zero overlap)
  const metaPills: { label: string; variant: "flagship" | "patent" | "cat" }[] = []
  if (patentLabel) {
    metaPills.push({ label: patentLabel, variant: "patent" })
  } else if (isFlagship) {
    metaPills.push({ label: "Flagship", variant: "flagship" })
  }
  if (!metaPills.some((p) => normalize(p.label).includes(normalize(categoryLabel)))) {
    metaPills.push({ label: categoryLabel, variant: "cat" })
  }

  const seen = new Set<string>([
    ...metaPills.map((p) => normalize(p.label)),
    normalize(categoryLabel),
    normalize(shortDomainPill[project.id] ?? ""),
  ])

  const uniqueTags: string[] = []
  for (const tag of project.tags) {
    const key = normalize(tag)
    if (!key) continue
    if (patentLabel && key.includes("patent")) continue
    if (key === "full stack web" && categoryLabel === "Full Stack") continue
    if (key === "lossless compression" && normalize(project.title).includes("lossless image compression")) continue
    if (key === "machine learning" && categoryLabel === "AI & ML") continue
    if (seen.has(key)) continue
    seen.add(key)
    uniqueTags.push(tag)
    if (uniqueTags.length >= 8) break
  }

  // Filter highlights that simply restate the patent number already in metaPills
  const uniqueHighlights = project.highlights.filter((item) => {
    if (patentDigits && item.includes(patentDigits) && normalize(item).includes("patent")) {
      return false
    }
    return true
  })

  return {
    metaPills,
    uniqueTags,
    uniqueHighlights:
      uniqueHighlights.length > 0 ? uniqueHighlights : project.highlights,
  }
}

function ReelPoster({ project }: { project: Project }) {
  const [imgFailed, setImgFailed] = useState(false)
  const art = reelArtwork[project.id]

  return (
    <div className="reel-card-media" aria-hidden="true">
      {art && !imgFailed ? (
        <img
          src={sitePath(art)}
          alt=""
          loading="eager"
          decoding="async"
          draggable={false}
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="reel-poster-fallback" />
      )}
      <div className="reel-card-scrim" />
    </div>
  )
}

interface ProjectsReelShowcaseProps {
  projects: Project[]
  filterSuffix: string
  activeIndex: number
  onActiveIndexChange: (index: number) => void
  onOpenProject: () => void
}

export default function ProjectsReelShowcase({
  projects,
  filterSuffix,
  activeIndex,
  onActiveIndexChange,
  onOpenProject,
}: ProjectsReelShowcaseProps) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([])
  const hoverTimerRef = useRef<number | null>(null)
  const slideLockTimerRef = useRef<number | null>(null)
  const isSlidingRef = useRef(false)
  const hasCenteredOnce = useRef(false)
  const dragRef = useRef<{
    active: boolean
    startX: number
    startScroll: number
    moved: boolean
  }>({ active: false, startX: 0, startScroll: 0, moved: false })

  const safeIndex =
    projects.length === 0 ? 0 : Math.min(activeIndex, projects.length - 1)
  const activeProject = projects[safeIndex]

  const view = useMemo(
    () => (activeProject ? getDeduplicatedProjectView(activeProject) : null),
    [activeProject],
  )

  const listKey = projects.map((p) => p.id).join("|")

  useEffect(() => {
    hasCenteredOnce.current = false
  }, [listKey])

  const centerCard = useCallback((index: number, instant = false) => {
    const viewport = viewportRef.current
    const card = cardRefs.current[index]
    if (!viewport || !card) return
    const targetLeft =
      card.offsetLeft - (viewport.clientWidth - card.offsetWidth) / 2
    const reduced =
      instant || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    viewport.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reduced ? "auto" : "smooth",
    })
  }, [])

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      centerCard(safeIndex, !hasCenteredOnce.current)
      hasCenteredOnce.current = true
    })
    return () => cancelAnimationFrame(id)
  }, [safeIndex, listKey, centerCard])

  useEffect(() => {
    const onResize = () => centerCard(safeIndex, true)
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [safeIndex, centerCard])

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current)
      }
      if (slideLockTimerRef.current !== null) {
        window.clearTimeout(slideLockTimerRef.current)
      }
    }
  }, [])

  const lockHoverDuringSlide = () => {
    isSlidingRef.current = true
    if (slideLockTimerRef.current !== null) {
      window.clearTimeout(slideLockTimerRef.current)
    }
    slideLockTimerRef.current = window.setTimeout(() => {
      isSlidingRef.current = false
      slideLockTimerRef.current = null
    }, 440)
  }

  const cancelHoverSelect = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current)
      hoverTimerRef.current = null
    }
  }

  const scheduleHoverSelect = (index: number) => {
    if (index === safeIndex || isSlidingRef.current || dragRef.current.active) return
    cancelHoverSelect()
    hoverTimerRef.current = window.setTimeout(() => {
      if (!isSlidingRef.current && !dragRef.current.active) {
        lockHoverDuringSlide()
        onActiveIndexChange(index)
      }
      hoverTimerRef.current = null
    }, 95)
  }

  const selectImmediately = (index: number) => {
    cancelHoverSelect()
    if (index !== safeIndex) {
      lockHoverDuringSlide()
      onActiveIndexChange(index)
    }
  }

  const stepReel = (delta: number) => {
    if (projects.length === 0) return
    cancelHoverSelect()
    const next = Math.max(0, Math.min(projects.length - 1, safeIndex + delta))
    if (next !== safeIndex) {
      lockHoverDuringSlide()
      onActiveIndexChange(next)
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault()
      stepReel(1)
    } else if (event.key === "ArrowLeft") {
      event.preventDefault()
      stepReel(-1)
    } else if (event.key === "Home") {
      event.preventDefault()
      selectImmediately(0)
    } else if (event.key === "End") {
      event.preventDefault()
      selectImmediately(Math.max(0, projects.length - 1))
    }
  }

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return
    const vp = viewportRef.current
    if (!vp) return
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startScroll: vp.scrollLeft,
      moved: false,
    }
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !viewportRef.current) return
    const dx = event.clientX - dragRef.current.startX
    if (Math.abs(dx) > 6) {
      dragRef.current.moved = true
      cancelHoverSelect()
      viewportRef.current.scrollLeft = dragRef.current.startScroll - dx
    }
  }

  const handlePointerUp = () => {
    if (!dragRef.current.active) return
    const moved = dragRef.current.moved
    dragRef.current.active = false
    dragRef.current.moved = false
    if (!moved || !viewportRef.current) return

    // Snap closest card to center after dragging
    const vp = viewportRef.current
    const center = vp.scrollLeft + vp.clientWidth / 2
    let bestIdx = safeIndex
    let bestDist = Infinity
    cardRefs.current.forEach((card, idx) => {
      if (!card) return
      const cardCenter = card.offsetLeft + card.offsetWidth / 2
      const dist = Math.abs(cardCenter - center)
      if (dist < bestDist) {
        bestDist = dist
        bestIdx = idx
      }
    })
    lockHoverDuringSlide()
    onActiveIndexChange(bestIdx)
    centerCard(bestIdx, false)
  }

  if (projects.length === 0 || !activeProject || !view) return null

  return (
    <div
      className="reels-band"
      aria-label="Interactive project reels showcase"
    >
      {/* Horizontal 3D Reels Rail */}
      <div className="reels-stage-wrap">
        <button
          type="button"
          className="reels-side-arrow prev"
          onClick={() => stepReel(-1)}
          disabled={safeIndex <= 0}
          aria-label="Previous project"
        >
          ←
        </button>

        <div
          className="reels-viewport"
          ref={viewportRef}
          role="tablist"
          aria-label="Project showcase reel"
          onKeyDown={handleKeyDown}
          onMouseLeave={() => {
            cancelHoverSelect()
            handlePointerUp()
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <div className="reels-track">
            {projects.map((project, index) => {
              const offset = index - safeIndex
              const absOffset = Math.abs(offset)
              const isActive = offset === 0
              const tilt =
                isActive ? 0 : Math.max(-18, Math.min(18, offset * -7))
              const scale = isActive
                ? 1.07
                : absOffset === 1
                  ? 0.9
                  : absOffset === 2
                    ? 0.82
                    : 0.76
              const translateY = isActive ? -6 : absOffset === 1 ? 6 : 14
              const opacity = isActive
                ? 1
                : absOffset === 1
                  ? 0.74
                  : absOffset === 2
                    ? 0.46
                    : 0.28
              const domainLabel = shortDomainPill[project.id] ?? project.category

              return (
                <button
                  key={project.id}
                  ref={(el) => {
                    cardRefs.current[index] = el
                  }}
                  type="button"
                  role="tab"
                  id={`project-result-${project.id}`}
                  aria-selected={isActive}
                  aria-controls="reel-projection-panel"
                  className={`reel-card${isActive ? " is-active" : ""}`}
                  style={{
                    transform: `perspective(1000px) translateY(${translateY}px) rotateY(${tilt}deg) scale(${scale})`,
                    opacity,
                    zIndex: Math.max(1, 10 - absOffset),
                  }}
                  onMouseEnter={() => scheduleHoverSelect(index)}
                  onMouseLeave={cancelHoverSelect}
                  onFocus={() => selectImmediately(index)}
                  onClick={() => {
                    if (!dragRef.current.moved) selectImmediately(index)
                  }}
                >
                  <ReelPoster project={project} />
                  <div className="reel-card-body">
                    <div className="reel-card-topmeta">
                      <span className="reel-card-num">/{project.number}</span>
                      <span className="reel-card-pill">{domainLabel}</span>
                    </div>
                    <span className="reel-card-title">{project.title}</span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        <button
          type="button"
          className="reels-side-arrow next"
          onClick={() => stepReel(1)}
          disabled={safeIndex >= projects.length - 1}
          aria-label="Next project"
        >
          →
        </button>
      </div>

      {/* Segmented Progress Rail */}
      <div
        className="reels-segments"
        role="group"
        aria-label="Jump to project slide"
      >
        {projects.map((project, index) => (
          <button
            key={project.id}
            type="button"
            className={`reel-segment${index === safeIndex ? " is-active" : ""}`}
            onClick={() => selectImmediately(index)}
            aria-label={`${project.number} ${project.title}`}
            aria-pressed={index === safeIndex}
            title={`${project.number} · ${project.title}`}
          />
        ))}
      </div>

      {/* Projection Beam Connector */}
      <div className="reel-projection-connector" aria-hidden="true">
        <div className="reel-projection-dot" />
        <div className="reel-projection-beam" />
      </div>

      {/* Projected Detail Stage */}
      <div
        className="reel-projection-stage"
        id="reel-projection-panel"
        role="tabpanel"
        aria-labelledby={`project-result-${activeProject.id}`}
      >
        <div className="reel-projection-content" key={activeProject.id}>
          <div className="reel-proj-main">
            <div className="reel-proj-meta">
              {view.metaPills.map((pill) => (
                <span
                  key={pill.label}
                  className={
                    pill.variant === "patent"
                      ? "badge-patent"
                      : pill.variant === "flagship"
                        ? "badge-featured"
                        : "badge-category"
                  }
                >
                  {pill.label}
                </span>
              ))}
            </div>

            <h2 className="reel-proj-title">{activeProject.title}</h2>
            <p className="reel-proj-subtitle">{activeProject.subtitle}</p>
            <p className="reel-proj-summary">{activeProject.description}</p>

            <ul className="reel-proj-highlights">
              {view.uniqueHighlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          <aside className="reel-proj-side">
            {activeProject.architecture.steps.length > 0 && (
              <div>
                <p className="reel-proj-block-label">System Flow</p>
                <ol className="reel-proj-pipeline">
                  {activeProject.architecture.steps
                    .slice(0, 4)
                    .map((step, i) => (
                      <li key={step.name}>
                        <span className="reel-step-node">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div>{step.name}</div>
                      </li>
                    ))}
                </ol>
              </div>
            )}

            {view.uniqueTags.length > 0 && (
              <div>
                <p className="reel-proj-block-label">Tech Stack</p>
                <ul className="reel-proj-tags">
                  {view.uniqueTags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="reel-proj-actions">
              <a
                className="reel-btn-primary"
                href={projectPath(activeProject.id) + filterSuffix}
                onClick={onOpenProject}
              >
                Read Case Study <ArrowUpRight size={14} />
              </a>

              {activeProject.liveUrl && (
                <a
                  className="reel-btn-live"
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="reel-live-dot" aria-hidden="true" />
                  Live Demo <ExternalLinkIcon size={13} />
                </a>
              )}

              <a
                className="reel-btn-secondary"
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubIcon size={15} /> Source Code
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
