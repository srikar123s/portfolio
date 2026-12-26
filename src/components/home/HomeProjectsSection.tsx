import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react"
import { publication } from "../../data/profile"
import { flagshipProjects, projectCatalog } from "../../data/projectCatalog"
import { phase3Enabled, projectPath, sitePath } from "../../navigation"
import type { Project } from "../../types/project"
import {
  ArrowUpRight,
  DownloadIcon,
  ExternalLinkIcon,
  FileTextIcon,
  GitHubIcon,
} from "./HomeIcons"
import "./reels.css"

const homeArtwork: Record<string, string> = {
  "agronexus-ai": "/journey/agronexus/rice-entry.webp",
  "multi-hazard-prediction-system": "/journey/digital-twin/stage-3.webp",
  "caption-craft": "/journey/caption-craft/frame-96.webp",
}

const posterThemes: Record<
  string,
  { a: string; b: string; glow: string; glyph: string }
> = {
  "crop-connect-v1": {
    a: "#1f3228",
    b: "#111613",
    glow: "rgba(134, 239, 172, 0.22)",
    glyph: "CC",
  },
  "smart-heal": {
    a: "#2f2230",
    b: "#141115",
    glow: "rgba(244, 114, 182, 0.22)",
    glyph: "SH",
  },
  "crop-yield-predictor": {
    a: "#2d2a1c",
    b: "#14130f",
    glow: "rgba(250, 204, 21, 0.2)",
    glyph: "CY",
  },
  "anonymous-ephemeral-chat": {
    a: "#1d2630",
    b: "#101418",
    glow: "rgba(96, 165, 250, 0.24)",
    glyph: "P2P",
  },
  "lossless-image-compression": {
    a: "#2b241d",
    b: "#141210",
    glow: "rgba(251, 146, 60, 0.24)",
    glyph: "RC",
  },
  "webstore-ar-vr": {
    a: "#242138",
    b: "#12111b",
    glow: "rgba(167, 139, 250, 0.26)",
    glyph: "XR",
  },
  studymate: {
    a: "#1d2e2f",
    b: "#101616",
    glow: "rgba(45, 212, 191, 0.24)",
    glyph: "SM",
  },
  "adaptive-layout-engine": {
    a: "#2a2b20",
    b: "#131410",
    glow: "rgba(223, 255, 69, 0.24)",
    glyph: "AL",
  },
  "content-verse": {
    a: "#232036",
    b: "#111018",
    glow: "rgba(129, 140, 248, 0.26)",
    glyph: "CV",
  },
}

const flagshipSet = new Set(flagshipProjects.map((f) => f.id))

const categoryOptions: { value: "all" | "ai" | "research" | "sde"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "ai", label: "AI & ML" },
  { value: "research", label: "Research" },
  { value: "sde", label: "Full Stack & Systems" },
]

interface HomeProjectsSectionProps {
  allProjects: Project[]
  activeCategory: "all" | "ai" | "sde" | "research"
  setActiveCategory: (category: "all" | "ai" | "sde" | "research") => void
  filteredProjects: Project[]
  openDeepDive: (id: string) => void
}

function ReelPoster({ project }: { project: Project }) {
  const [imgFailed, setImgFailed] = useState(false)
  const art = homeArtwork[project.id]
  const theme = posterThemes[project.id] ?? {
    a: "#252620",
    b: "#141412",
    glow: "rgba(223, 255, 69, 0.2)",
    glyph: project.number,
  }

  if (art && !imgFailed) {
    return (
      <div className="reel-card-media" aria-hidden="true">
        <img
          src={sitePath(art)}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
        />
        <div className="reel-card-scrim" />
      </div>
    )
  }

  return (
    <div
      className="reel-card-media"
      aria-hidden="true"
      style={
        {
          "--poster-a": theme.a,
          "--poster-b": theme.b,
          "--poster-glow": theme.glow,
        } as React.CSSProperties
      }
    >
      <div className="reel-poster-bg" />
      <div className="reel-poster-grid" />
      <span className="reel-poster-watermark">{project.number}</span>
      <span className="reel-poster-glyph">{theme.glyph}</span>
      <div className="reel-card-scrim" />
    </div>
  )
}

export default function HomeProjectsSection({
  allProjects,
  activeCategory,
  setActiveCategory,
  filteredProjects,
  openDeepDive,
}: HomeProjectsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const viewportRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([])
  const hoverTimerRef = useRef<number | null>(null)
  const slideLockTimerRef = useRef<number | null>(null)
  const isSlidingRef = useRef(false)
  const hasCenteredOnce = useRef(false)

  // Clamp index when category changes
  useEffect(() => {
    setActiveIndex(0)
    hasCenteredOnce.current = false
  }, [activeCategory, filteredProjects.length])

  const safeIndex =
    filteredProjects.length === 0
      ? 0
      : Math.min(activeIndex, filteredProjects.length - 1)
  const activeProject = filteredProjects[safeIndex]

  // Center the active reel card horizontally inside the reel viewport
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
  }, [safeIndex, filteredProjects.length, centerCard])

  // Re-center on resize
  useEffect(() => {
    const onResize = () => centerCard(safeIndex, true)
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [safeIndex, centerCard])

  // Clean up pending timers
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
    }, 520)
  }

  const scheduleHoverSelect = (index: number) => {
    if (index === safeIndex || isSlidingRef.current) return
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current)
    }
    hoverTimerRef.current = window.setTimeout(() => {
      if (!isSlidingRef.current) {
        lockHoverDuringSlide()
        setActiveIndex(index)
      }
      hoverTimerRef.current = null
    }, 110)
  }

  const cancelHoverSelect = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current)
      hoverTimerRef.current = null
    }
  }

  const selectImmediately = (index: number) => {
    cancelHoverSelect()
    if (index !== safeIndex) {
      lockHoverDuringSlide()
      setActiveIndex(index)
    }
  }

  const stepReel = (delta: number) => {
    if (filteredProjects.length === 0) return
    cancelHoverSelect()
    const next = Math.max(0, Math.min(filteredProjects.length - 1, safeIndex + delta))
    if (next !== safeIndex) {
      lockHoverDuringSlide()
      setActiveIndex(next)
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
      selectImmediately(Math.max(0, filteredProjects.length - 1))
    }
  }

  const categoryCount = (value: "all" | "ai" | "research" | "sde") =>
    value === "all"
      ? allProjects.length
      : allProjects.filter((p) => p.category === value).length

  return (
    <section className="work-section" id="work">
      <div className="reels-section-inner">
        <div className="section-heading-wrap reveal">
          <div className="section-heading">
            <p className="section-kicker">
              PROJECT REELS &amp; CASE STUDIES
            </p>
            <h2>
              Selected projects,
              <br />
              <em>projected in focus.</em>
            </h2>
          </div>
          <p className="heading-note">
            Hover, click, or use the arrows to glide any project card to the
            center and project its architecture, stack, and case-study links.
          </p>
        </div>

        {/* Filter & Controls Toolbar */}
        <div className="reels-toolbar">
          <div
            className="filter-tabs"
            role="group"
            aria-label="Filter projects by category"
          >
            {categoryOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                className={
                  activeCategory === opt.value
                    ? "filter-tab active"
                    : "filter-tab"
                }
                aria-pressed={activeCategory === opt.value}
                onClick={() => setActiveCategory(opt.value)}
              >
                {opt.label}{" "}
                <span className="badge">{categoryCount(opt.value)}</span>
              </button>
            ))}
          </div>

          <div className="reels-toolbar-right">
            <button
              type="button"
              className="reels-nav-btn"
              onClick={() => stepReel(-1)}
              disabled={safeIndex <= 0}
              aria-label="Previous project"
            >
              ←
            </button>
            <span className="reels-counter" aria-live="polite">
              <strong>{String(safeIndex + 1).padStart(2, "0")}</strong> /{" "}
              {String(filteredProjects.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="reels-nav-btn"
              onClick={() => stepReel(1)}
              disabled={safeIndex >= filteredProjects.length - 1}
              aria-label="Next project"
            >
              →
            </button>
            {phase3Enabled && (
              <a className="reels-full-index-link" href={sitePath("/projects")}>
                Full index ({projectCatalog.length}) <ArrowUpRight size={13} />
              </a>
            )}
          </div>
        </div>

        <div className="reels-hint">
          <span>
            <strong>Hover any card</strong> to bring it center ·{" "}
            <strong>← / →</strong> to step
          </span>
          <span>
            {activeProject
              ? `Now projecting: ${activeProject.number} · ${activeProject.title}`
              : ""}
          </span>
        </div>

        {/* Horizontal Reels Rail */}
        <div className="reels-stage-wrap">
          <button
            type="button"
            className="reels-side-arrow prev"
            onClick={() => stepReel(-1)}
            disabled={safeIndex <= 0}
            aria-label="Slide to previous project"
          >
            ←
          </button>

          <div
            className="reels-viewport"
            ref={viewportRef}
            role="tablist"
            aria-label="Project showcase reel"
            onKeyDown={handleKeyDown}
            onMouseLeave={cancelHoverSelect}
          >
            <div className="reels-track">
              {filteredProjects.map((project, index) => {
                const isActive = index === safeIndex
                const isAdjacent = Math.abs(index - safeIndex) === 1
                const pillLabel = isActive
                  ? "Projecting"
                  : flagshipSet.has(project.id)
                    ? "Featured"
                    : project.badge.split("/")[0].trim()

                return (
                  <button
                    key={project.id}
                    ref={(el) => {
                      cardRefs.current[index] = el
                    }}
                    type="button"
                    role="tab"
                    id={`reel-tab-${project.id}`}
                    aria-selected={isActive}
                    aria-controls="reel-projection-panel"
                    className={`reel-card${isActive ? " is-active" : ""}${isAdjacent ? " is-adjacent" : ""}`}
                    onMouseEnter={() => scheduleHoverSelect(index)}
                    onMouseLeave={cancelHoverSelect}
                    onFocus={() => selectImmediately(index)}
                    onClick={() => selectImmediately(index)}
                  >
                    <ReelPoster project={project} />
                    <div className="reel-card-body">
                      <div className="reel-card-topmeta">
                        <span className="reel-card-num">/{project.number}</span>
                        <span className="reel-card-pill">{pillLabel}</span>
                      </div>
                      <span className="reel-card-title">{project.title}</span>
                      <div className="reel-card-tags">
                        {project.tags.slice(0, 2).map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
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
            disabled={safeIndex >= filteredProjects.length - 1}
            aria-label="Slide to next project"
          >
            →
          </button>
        </div>

        {/* Segmented Progress Bar */}
        <div
          className="reels-segments"
          role="group"
          aria-label="Jump to project slide"
        >
          {filteredProjects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              className={`reel-segment${index === safeIndex ? " is-active" : ""}`}
              onClick={() => selectImmediately(index)}
              aria-label={`Project ${project.number}: ${project.title}`}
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
        {activeProject && (
          <div
            className="reel-projection-stage"
            id="reel-projection-panel"
            role="tabpanel"
            aria-labelledby={`reel-tab-${activeProject.id}`}
          >
            <div className="reel-projection-content" key={activeProject.id}>
              <div>
                <div className="reel-proj-meta">
                  <span className="reel-proj-index">
                    /{activeProject.number}
                  </span>
                  {flagshipSet.has(activeProject.id) && (
                    <span className="badge-featured">Featured Flagship</span>
                  )}
                  {activeProject.academicMeta?.patentNo && (
                    <span className="badge-patent">
                      Published Patent Application
                    </span>
                  )}
                  {activeProject.liveUrl && (
                    <span className="badge-live">
                      <i /> Live Demo
                    </span>
                  )}
                  <span className="badge-category">{activeProject.badge}</span>
                </div>

                <h3 className="reel-proj-title">{activeProject.title}</h3>
                <p className="reel-proj-subtitle">{activeProject.subtitle}</p>
                <p className="reel-proj-summary">{activeProject.description}</p>

                <ul className="reel-proj-highlights">
                  {activeProject.highlights.map((point) => (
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
                            <span>{String(i + 1).padStart(2, "0")}</span>
                            <div>{step.name}</div>
                          </li>
                        ))}
                    </ol>
                  </div>
                )}

                <div>
                  <p className="reel-proj-block-label">Tech Stack</p>
                  <ul className="reel-proj-tags">
                    {activeProject.tags.slice(0, 8).map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>

                <div className="reel-proj-actions">
                  {phase3Enabled ? (
                    <a
                      className="reel-btn-primary"
                      href={projectPath(activeProject.id)}
                    >
                      Read Full Case Study <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="reel-btn-primary"
                      onClick={() => openDeepDive(activeProject.id)}
                    >
                      Read Full Case Study →
                    </button>
                  )}

                  {activeProject.liveUrl && (
                    <a
                      className="reel-btn-secondary"
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo <ExternalLinkIcon size={14} />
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
        )}

        {/* Patent Spotlight Banner */}
        <div className="patent-spotlight reveal" id="patent">
          <div className="patent-spotlight-inner">
            <div>
              <span className="patent-badge-top">
                GOVERNMENT OF INDIA PATENT OFFICE · ISSUE{" "}
                {publication.journalIssue}
              </span>
              <h3>{publication.status}</h3>
              <p>
                <strong>Title:</strong> {publication.title}
                <br />
                <strong>Application No:</strong>{" "}
                {publication.applicationNumber} ·{" "}
                <strong>Publication No:</strong> {publication.publicationNumber}
                <br />
                <strong>Filed:</strong> {publication.filed} ·{" "}
                <strong>Published:</strong> {publication.published}
                <br />
                <strong>Applicant:</strong> {publication.applicant}.{" "}
                {publication.statusDetail}
              </p>
              <div
                style={{
                  marginTop: "16px",
                  display: "flex",
                  gap: "10px",
                  flexWrap: "wrap",
                }}
              >
                <a
                  href={sitePath(publication.document)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="patent-doc-pill"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "9px 18px",
                    borderRadius: "99px",
                    background: "rgba(223, 255, 69, 0.15)",
                    border: "1px solid var(--acid)",
                    color: "var(--acid)",
                    fontSize: "13px",
                    fontWeight: 600,
                    textDecoration: "none",
                    transition: "all 0.2s ease",
                  }}
                >
                  <FileTextIcon size={15} />
                  <span>Open publication excerpt (PDF)</span>
                  <ArrowUpRight size={13} />
                </a>
                <a
                  href={sitePath(publication.document)}
                  download="Multi-Hazard-Patent-Application-202641065384.pdf"
                  className="patent-doc-pill"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "9px 16px",
                    borderRadius: "99px",
                    background: "rgba(255, 255, 255, 0.08)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    color: "#ffffff",
                    fontSize: "13px",
                    fontWeight: 500,
                    textDecoration: "none",
                    transition: "all 0.2s ease",
                  }}
                >
                  <DownloadIcon size={14} />
                  <span>Download PDF</span>
                </a>
                <a
                  href={publication.journalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="patent-doc-pill"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "9px 16px",
                    borderRadius: "99px",
                    background: "rgba(255, 255, 255, 0.08)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    color: "#ffffff",
                    fontSize: "13px",
                    fontWeight: 500,
                    textDecoration: "none",
                    transition: "all 0.2s ease",
                  }}
                >
                  <span>Official Journal</span>
                  <ExternalLinkIcon size={13} />
                </a>
              </div>
            </div>
            <div className="patent-meta-box">
              <a
                href={sitePath(publication.document)}
                target="_blank"
                rel="noopener noreferrer"
                className="patent-preview-link"
                aria-label="Open publication cover excerpt PDF"
              >
                <img
                  src={sitePath("/evidence/publication-excerpt.webp")}
                  alt="Excerpt of Indian Patent Journal publication IN202641065384 A1"
                  loading="lazy"
                  style={{
                    width: "100%",
                    borderRadius: "10px",
                    border: "1px solid rgba(255, 255, 255, 0.14)",
                    marginBottom: "12px",
                    display: "block",
                  }}
                />
              </a>
              <div className="patent-meta-row">
                <span>Application Status</span>
                <strong>{publication.status}</strong>
              </div>
              <div className="patent-meta-row">
                <span>Technology Field</span>
                <strong>Geospatial AI &amp; Digital Twin</strong>
              </div>
              {phase3Enabled ? (
                <a
                  className="btn-repo"
                  href={projectPath("multi-hazard-prediction-system")}
                  style={{
                    justifyContent: "center",
                    width: "100%",
                    marginBottom: "8px",
                  }}
                >
                  View Patent Dossier →
                </a>
              ) : (
                <button
                  className="btn-repo"
                  onClick={() => openDeepDive("multi-hazard-prediction-system")}
                  style={{
                    justifyContent: "center",
                    cursor: "pointer",
                    width: "100%",
                    marginBottom: "8px",
                  }}
                >
                  View Patent Dossier →
                </button>
              )}
              <a
                className="btn-repo"
                href="https://github.com/srikar123s/Multi-Hazard-Prediction-System"
                target="_blank"
                rel="noopener noreferrer"
                style={{ justifyContent: "center" }}
              >
                <GitHubIcon size={15} /> Patent Codebase
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
