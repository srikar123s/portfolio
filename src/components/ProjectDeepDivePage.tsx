import { useEffect, useRef, useState } from "react"
import { projectArtwork } from "../data/projectArtwork"
import { revisions } from "../data/revisions"
import type { Project } from "../types/project"
import { projectPath, sitePath } from "../navigation"
import ArchitectureDiagram from "./ArchitectureDiagram"
import CopyControl from "./CopyControl"
import CaptionExample from "./CaptionExample"
import TerrainMapLayers from "./TerrainMapLayers"
import "./deepDiveEnhancements.css"

interface ProjectDeepDivePageProps {
  project: Project
  allProjects: Project[]
  backHref: string
  projectHref: (projectId: string) => string
  embedded?: boolean
}

const ArrowLeftIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    aria-hidden="true"
    fill="none"
    height={size}
    viewBox="0 0 24 24"
    width={size}
  >
    <path
      d="M19 12H5M12 19l-7-7 7-7"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
  </svg>
)

const ArrowUpRight = ({ size = 14 }: { size?: number }) => (
  <svg
    aria-hidden="true"
    fill="none"
    height={size}
    viewBox="0 0 24 24"
    width={size}
  >
    <path
      d="M7 17L17 7M7 7h10v10"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
  </svg>
)

const GitHubIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    aria-hidden="true"
    fill="currentColor"
    height={size}
    viewBox="0 0 24 24"
    width={size}
  >
    <path
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      fillRule="evenodd"
    />
  </svg>
)

export default function ProjectDeepDivePage({
  project,
  allProjects,
  backHref,
  projectHref,
  embedded = false,
}: ProjectDeepDivePageProps) {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const [activeSection, setActiveSection] = useState("sec-overview")

  useEffect(() => {
    if (!embedded) {
      titleRef.current?.focus({ preventScroll: true })
      window.scrollTo({ top: 0, behavior: "instant" })
    }
  }, [embedded, project.id])

  const sectionLinks = [
    { id: "sec-overview", label: "Overview", show: true },
    { id: "sec-problem", label: "Problem", show: true },
    { id: "sec-architecture", label: "Architecture", show: true },
    { id: "sec-math", label: "Formulas", show: Boolean(project.formulas?.length) },
    { id: "sec-modules", label: "Modules", show: Boolean(project.modules?.length) },
    { id: "sec-stack", label: "Stack", show: true },
    { id: "sec-evaluation", label: "Evidence", show: Boolean(project.evaluation) },
    { id: "sec-challenges", label: "Challenges", show: true },
  ].filter((item) => item.show)

  useEffect(() => {
    const sync = () => {
      let current = "sec-overview"
      for (const item of sectionLinks) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= 180) current = item.id
      }
      setActiveSection(current)
    }
    window.addEventListener("scroll", sync, { passive: true })
    sync()
    return () => window.removeEventListener("scroll", sync)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project.id])

  const Content = embedded ? "div" : "main"
  const shareUrl = embedded
    ? new URL(projectPath(project.id), window.location.origin).href
    : window.location.href

  const currentIndex = allProjects.findIndex((p) => p.id === project.id)
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null
  const nextProject =
    currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null
  const revision = revisions[project.id]
  const terrainProject = project.id === "multi-hazard-prediction-system"
  const captionProject = project.id === "caption-craft"
  const heroArt = projectArtwork[project.id]

  return (
    <div className="deep-dive-page-shell">
      {!embedded && (
        <a
          className="skip-link"
          href="#main-content"
          onClick={(event) => {
            event.preventDefault()
            document.getElementById("main-content")?.focus()
          }}
        >
          Skip to case study
        </a>
      )}
      {/* Project navigation */}
      <nav
        className="deep-dive-nav-bar"
        aria-label="Project deep-dive navigation"
      >
        <a className="deep-dive-back-btn" href={backHref}>
          <ArrowLeftIcon size={16} /> <span>Back to Portfolio</span>
        </a>

        <div className="deep-dive-nav-center">
          <span className="deep-dive-crumb-prefix">CASE STUDY /</span>
          <span className="deep-dive-crumb-title">{project.title}</span>
        </div>

        <div className="deep-dive-nav-actions">
          {prevProject && (
            <a
              className="deep-dive-page-nav-btn"
              href={projectHref(prevProject.id)}
              title={`Previous: ${prevProject.title}`}
            >
              ← #{prevProject.number}
            </a>
          )}
          {nextProject && (
            <a
              className="deep-dive-page-nav-btn"
              href={projectHref(nextProject.id)}
              title={`Next: ${nextProject.title}`}
            >
              #{nextProject.number} →
            </a>
          )}
          <a
            className="deep-dive-github-btn"
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon size={14} /> <span>GitHub Repo</span>
          </a>
        </div>
      </nav>

      {/* Main Container */}
      <Content
        className="deep-dive-main-content"
        id={embedded ? undefined : "main-content"}
        tabIndex={embedded ? undefined : -1}
      >
        {/* Project Selector Rail */}
        <div
          className="deep-dive-project-selector"
          role="navigation"
          aria-label="Select a project case study"
        >
          {allProjects.map((p) => (
            <a
              key={p.id}
              className={`selector-pill ${p.id === project.id ? "active" : ""}`}
              href={projectHref(p.id)}
              aria-current={p.id === project.id ? "page" : undefined}
            >
              <span className="selector-num">{p.number}</span>
              <span className="selector-name">{p.title}</span>
              {p.academicMeta?.patentNo && (
                <span
                  className="selector-dot patent"
                  title="Published patent application"
                />
              )}
            </a>
          ))}
        </div>

        {/* Hero Header */}
        <header className="deep-dive-hero">
          {heroArt && (
            <div className="deep-dive-hero-art" aria-hidden="true">
              <img src={sitePath(heroArt)} alt="" decoding="async" />
              <div className="deep-dive-hero-art-scrim" />
            </div>
          )}
          <div className="deep-dive-meta-badges">
            <span className="dossier-pill">
              ENGINEERING DOSSIER /{project.number}
            </span>
            {!project.academicMeta?.patentNo && (
              <span className="badge-category">{project.badge}</span>
            )}
            {project.academicMeta?.patentNo && (
              <span className="badge-patent">
                Published Indian Patent Application
              </span>
            )}
          </div>

          <h1 className="deep-dive-title" ref={titleRef} tabIndex={-1}>
            {project.title}
          </h1>
          <p className="deep-dive-subtitle">{project.subtitle}</p>
          {project.id === "agronexus-ai" && (
            <p className="deep-dive-prose">
              {project.contribution.split(". ")[0]}. In a local check, the district lookup flagged
              Kakinada for boundary review. Field performance remains unverified.
            </p>
          )}
          {project.heroNote && (
            <p className="deep-dive-prose">{project.heroNote}</p>
          )}

          {/* Academic & Patent Attribution Banner */}
          {project.academicMeta && (
            <div className="academic-meta-card">
              <div className="academic-meta-grid">
                <div>
                  <small>ACADEMIC CONTEXT &amp; INSTITUTION</small>
                  <strong>{project.academicMeta.institution}</strong>
                  <span>{project.academicMeta.department}</span>
                  <em>
                    {project.academicMeta.courseCode ||
                      "Integrated M.Tech (CSE)"}
                  </em>
                </div>
                {project.academicMeta.patentNo ? (
                  <div>
                    <small>PATENT STATUS &amp; APPLICATION</small>
                    <strong style={{ color: "var(--acid)" }}>
                      {project.academicMeta.patentNo}
                    </strong>
                    <span>Status: {project.academicMeta.patentStatus}</span>
                    <em>Published: {project.academicMeta.publicationDate}</em>
                    <a
                      href={sitePath(
                        project.academicMeta.patentDocUrl ||
                          "/multi-hazard.pdf",
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        marginTop: "8px",
                        padding: "6px 14px",
                        borderRadius: "99px",
                        background: "rgba(223, 255, 69, 0.15)",
                        border: "1px solid var(--acid)",
                        color: "var(--acid)",
                        fontSize: "12px",
                        fontWeight: 600,
                        textDecoration: "none",
                        width: "fit-content",
                      }}
                    >
                      <span>Open publication excerpt (PDF)</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                ) : (
                  <div>
                    <small>PROJECT DOMAIN &amp; SCOPE</small>
                    <strong>{project.title}</strong>
                    <span>
                      {project.academicMeta.courseCode || project.badge}
                    </span>
                    <em>Applied Software &amp; Machine Learning Engineering</em>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Quick Action Links Bar */}
          <div className="deep-dive-action-row">
            <a
              className="deep-dive-btn-primary"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon size={16} /> Explore GitHub Source Code{" "}
              <ArrowUpRight size={14} />
            </a>
            {project.liveUrl && (
              <a
                className="deep-dive-btn-secondary"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    background: "#34d399",
                    boxShadow: "0 0 8px #34d399",
                    display: "inline-block",
                  }}
                />
                Open Live Demo <ArrowUpRight size={14} />
              </a>
            )}
            {(terrainProject || captionProject) && (
              <a
                className="deep-dive-btn-secondary"
                href={
                  terrainProject ? "#terrain-evidence" : "#caption-evidence"
                }
                onClick={(event) => {
                  // Keep the legacy case-study fragment intact while linking to its evidence.
                  if (!embedded) {
                    event.preventDefault()
                    const target = document.querySelector<HTMLElement>(
                      event.currentTarget.hash,
                    )
                    target?.focus({ preventScroll: true })
                    target?.scrollIntoView()
                  }
                }}
              >
                {terrainProject ? "Explore the maps" : "Follow the sample"} ↓
              </a>
            )}
            <CopyControl
              label="Share Technical Case Study"
              value={shareUrl}
              className="deep-dive-btn-secondary"
            />
          </div>
        </header>

        {/* Section Reading Rail */}
        <nav className="deep-dive-reading-rail" aria-label="Jump to section">
          {sectionLinks.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? "is-current" : undefined}
              onClick={(event) => {
                event.preventDefault()
                const el = document.getElementById(item.id)
                el?.scrollIntoView({ behavior: "smooth" })
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Overview */}
        <section className="deep-dive-block" id="sec-overview">
          <div className="block-label">
            <h2>Project Overview &amp; Executive Summary</h2>
          </div>
          <p className="deep-dive-prose">{project.overview}</p>
        </section>

        {/* Problem Statement & Literature Gaps */}
        <section className="deep-dive-block" id="sec-problem">
          <div className="block-label">
            <h2>Problem Statement &amp; Research Gaps</h2>
          </div>
          <p className="deep-dive-prose">{project.problem}</p>

          {project.literatureGaps && project.literatureGaps.length > 0 && (
            <div className="gaps-container">
              <h3>Identified Gaps in Existing Literature</h3>
              <div className="gaps-grid">
                {project.literatureGaps.map((gap, i) => (
                  <div className="gap-card" key={i}>
                    <span className="gap-badge">GAP {i + 1}</span>
                    <p>{gap}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Proposed Solution & System Architecture */}
        <section className="deep-dive-block" id="sec-architecture">
          <div className="block-label">
            <h2>Proposed Solution &amp; System Architecture</h2>
          </div>
          <p className="deep-dive-prose">{project.solution}</p>

          <ArchitectureDiagram projectId={project.id} />

          <div className="architecture-box">
            <div className="architecture-header">
              <small>END-TO-END PIPELINE ARCHITECTURE</small>
              <strong>{project.architecture.summary}</strong>
            </div>

            <div className="architecture-steps-vertical">
              {project.architecture.steps.map((step, idx) => (
                <div className="arch-step-row" key={step.name}>
                  <div className="step-num-badge">{idx + 1}</div>
                  <div className="step-text-wrap">
                    <strong>{step.name}</strong>
                    <p>{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mathematical Formulations & Algorithms */}
        {project.formulas && project.formulas.length > 0 && (
          <section className="deep-dive-block" id="sec-math">
            <div className="block-label">
              <h2>Mathematical Formulations &amp; Governing Equations</h2>
            </div>

            <div className="formulas-grid">
              {project.formulas.map((form, idx) => (
                <div className="formula-card" key={idx}>
                  <div className="formula-title-row">
                    <span className="formula-badge">FORMULA {idx + 1}</span>
                    <h3>{form.title}</h3>
                  </div>
                  <div className="formula-math-display">
                    <code>{form.latex}</code>
                  </div>
                  <p className="formula-explanation">{form.explanation}</p>
                  {form.variables && form.variables.length > 0 && (
                    <div className="formula-vars-table">
                      <small>VARIABLE NOTATIONS</small>
                      <div className="vars-list">
                        {form.variables.map((v) => (
                          <div className="var-item" key={v.symbol}>
                            <code>{v.symbol}</code> : <span>{v.meaning}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* System Modules & Engineering Workflow */}
        {project.modules && project.modules.length > 0 && (
          <section className="deep-dive-block" id="sec-modules">
            <div className="block-label">
              <h2>Functional Modules &amp; Subsystem Breakdown</h2>
            </div>
            <div className="modules-grid">
              {project.modules.map((mod, idx) => (
                <div className="module-card" key={idx}>
                  <h3>{mod.title}</h3>
                  <p>{mod.description}</p>
                  <div className="io-section">
                    {mod.inputs && (
                      <div className="io-group">
                        <small>INPUTS</small>
                        <ul>
                          {mod.inputs.map((inp) => (
                            <li key={inp}>→ {inp}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {mod.outputs && (
                      <div className="io-group">
                        <small>OUTPUTS</small>
                        <ul>
                          {mod.outputs.map((out) => (
                            <li key={out}>✓ {out}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Multi-Regional Experimental Validation (If applicable) */}
        {project.simulationRegions && project.simulationRegions.length > 0 && (
          <section className="deep-dive-block">
            <div className="block-label">
              <h2>Multi-Regional Geological Validation &amp; Simulations</h2>
            </div>
            <p className="deep-dive-prose">
              The framework was empirically benchmarked across three diverse
              geographical and hydrological terrains in India:
            </p>
            <div className="regions-grid">
              {project.simulationRegions.map((reg) => (
                <div className="region-card" key={reg.region}>
                  <div className="region-header">
                    <h3>{reg.region}</h3>
                    <span className="scenario-tag">{reg.scenarios}</span>
                  </div>
                  <p>{reg.findings}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Technology Stack & Architectural Rationale */}
        <section className="deep-dive-block" id="sec-stack">
          <div className="block-label">
            <h2>Technology Stack &amp; Implementation Arsenal</h2>
          </div>
          <div className="tech-tags-large">
            {project.techStack.map((tech) => (
              <span className="tech-pill-large" key={tech}>
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="deep-dive-block">
          <div className="block-label">
            <h2>Contribution and implementation</h2>
          </div>
          <p className="deep-dive-prose">{project.contribution}</p>
          <p className="deep-dive-prose">{project.implementation}</p>
        </section>

        {project.evaluation && (
          <section className="deep-dive-block" id="sec-evaluation">
            <div className="block-label">
              <h2>Evaluation and evidence</h2>
            </div>
            <p className="deep-dive-prose">{project.evaluation}</p>
            {revision && (
              <p className="deep-dive-prose source-revision">
                {revision.stage} ·{" "}
                <a href={project.githubUrl + "/tree/" + revision.sha}>
                  Source snapshot {revision.sha.slice(0, 7)}
                </a>
                {" · "}
                <time dateTime={revision.committed}>{revision.committed}</time>{" "}
                UTC
              </p>
            )}
            {project.evidenceLinks && (
              <ul className="case-source-links">
                {project.evidenceLinks.map((link) => (
                  <li key={link.path}>
                    <a
                      href={
                        link.path.startsWith("https://")
                          ? link.path
                          : sitePath(link.path)
                      }
                    >
                      {link.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}
        {terrainProject && (
          <section
            className="case-evidence"
            id="terrain-evidence"
            tabIndex={-1}
            aria-labelledby="terrain-evidence-title"
          >
            <h2 id="terrain-evidence-title">Western Ghats map evidence</h2>
            <p>
              Compare four layers rendered over the same inland study crop in
              southern India.
            </p>
            <TerrainMapLayers />
          </section>
        )}
        {captionProject && (
          <div className="case-evidence">
            <CaptionExample standalone />
          </div>
        )}
        {project.results.length > 0 && (
          <section className="deep-dive-block">
            <div className="block-label">
              <h2>Reported Results &amp; Quantitative Metrics</h2>
            </div>
            <div className="metrics-showcase-grid">
              {project.results.map((res) => (
                <div className="metric-box" key={res.label}>
                  <strong>{res.metric}</strong>
                  <span>{res.label}</span>
                  {res.context && <small>{res.context}</small>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Engineering Challenges & Solutions */}
        <section className="deep-dive-block" id="sec-challenges">
          <div className="block-label">
            <h2>Technical Obstacles &amp; Resolution Strategy</h2>
          </div>
          <div className="challenges-card">
            <p>{project.challenges}</p>
          </div>
        </section>

        {/* Bottom Navigation with Visual Thumbnail Cards */}
        {(prevProject || nextProject) && (
          <div className="deep-dive-adj-grid" aria-label="Adjacent case studies">
            {prevProject ? (
              <a className="deep-dive-adj-card" href={projectHref(prevProject.id)}>
                {projectArtwork[prevProject.id] && (
                  <img
                    src={sitePath(projectArtwork[prevProject.id])}
                    alt=""
                    loading="lazy"
                  />
                )}
                <span className="deep-dive-adj-meta">
                  <small>← Previous · /{prevProject.number}</small>
                  <strong>{prevProject.title}</strong>
                </span>
              </a>
            ) : (
              <div />
            )}
            {nextProject && (
              <a
                className="deep-dive-adj-card is-next"
                href={projectHref(nextProject.id)}
              >
                {projectArtwork[nextProject.id] && (
                  <img
                    src={sitePath(projectArtwork[nextProject.id])}
                    alt=""
                    loading="lazy"
                  />
                )}
                <span className="deep-dive-adj-meta">
                  <small>Next · /{nextProject.number} →</small>
                  <strong>{nextProject.title}</strong>
                </span>
              </a>
            )}
          </div>
        )}

        <footer className="deep-dive-footer-nav">
          <a className="deep-dive-btn-secondary" href={backHref}>
            <ArrowLeftIcon size={16} /> Return to Portfolio Main
          </a>
        </footer>
      </Content>
    </div>
  )
}
