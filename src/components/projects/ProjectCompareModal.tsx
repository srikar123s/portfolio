import { useEffect, useState } from "react"
import { projectArtwork } from "../../data/projectArtwork"
import { projectPath, sitePath } from "../../navigation"
import type { Project } from "../../types/project"
import { ArrowUpRight, ExternalLinkIcon, GitHubIcon } from "../home/HomeIcons"
import "./compare.css"

interface ProjectCompareModalProps {
  projects: Project[]
  initialLeftId: string
  onClose: () => void
}

export default function ProjectCompareModal({
  projects,
  initialLeftId,
  onClose,
}: ProjectCompareModalProps) {
  const [leftId, setLeftId] = useState(initialLeftId)
  const [rightId, setRightId] = useState(() => {
    const idx = projects.findIndex((p) => p.id === initialLeftId)
    const next = projects[(idx + 1) % projects.length]
    return next?.id ?? projects[0]?.id ?? ""
  })

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])

  const left = projects.find((p) => p.id === leftId) ?? projects[0]
  const right = projects.find((p) => p.id === rightId) ?? projects[1] ?? projects[0]

  if (!left || !right) return null

  const columns: { side: "left" | "right"; project: Project; onChange: (id: string) => void }[] = [
    { side: "left", project: left, onChange: setLeftId },
    { side: "right", project: right, onChange: setRightId },
  ]

  return (
    <div
      className="compare-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Compare two projects side by side"
      onClick={onClose}
    >
      <div className="compare-dialog" onClick={(e) => e.stopPropagation()}>
        <header className="compare-head">
          <div>
            <p className="compare-kicker">Side-by-Side Comparison</p>
            <h2>Compare Architecture &amp; Scope</h2>
          </div>
          <button
            type="button"
            className="compare-close"
            onClick={onClose}
            aria-label="Close comparison"
          >
            ×
          </button>
        </header>

        <div className="compare-grid">
          {columns.map(({ side, project, onChange }) => (
            <article className="compare-col" key={side}>
              <label className="compare-picker">
                <span className="sr-only">
                  Select {side} project to compare
                </span>
                <select
                  value={project.id}
                  onChange={(e) => onChange(e.target.value)}
                >
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      /{p.number} · {p.title}
                    </option>
                  ))}
                </select>
              </label>

              {projectArtwork[project.id] && (
                <div className="compare-thumb">
                  <img
                    src={sitePath(projectArtwork[project.id])}
                    alt=""
                    loading="lazy"
                  />
                  {project.liveUrl && (
                    <span className="compare-live-pill">
                      <i aria-hidden="true" /> Live Demo
                    </span>
                  )}
                </div>
              )}

              <div className="compare-meta">
                <span className={project.academicMeta?.patentNo ? "is-patent" : undefined}>
                  {project.badge}
                </span>
                {project.academicMeta?.patentNo &&
                  !project.badge.toLowerCase().includes("patent") && (
                    <span className="is-patent">Published Patent App</span>
                  )}
              </div>

              <h3>{project.title}</h3>
              <p className="compare-subtitle">{project.subtitle}</p>

              <div className="compare-section">
                <small>Core Problem</small>
                <p>{project.problem.slice(0, 210)}{project.problem.length > 210 ? "…" : ""}</p>
              </div>

              <div className="compare-section">
                <small>Pipeline Flow ({project.architecture.steps.length} steps)</small>
                <ol>
                  {project.architecture.steps.slice(0, 4).map((step) => (
                    <li key={step.name}>{step.name}</li>
                  ))}
                </ol>
              </div>

              <div className="compare-section">
                <small>Primary Stack</small>
                <ul className="compare-tags">
                  {project.techStack.slice(0, 6).map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>

              <div className="compare-actions">
                <a className="reel-btn-primary" href={projectPath(project.id)}>
                  Case Study <ArrowUpRight size={13} />
                </a>
                {project.liveUrl && (
                  <a
                    className="reel-btn-live"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live <ExternalLinkIcon size={12} />
                  </a>
                )}
                <a
                  className="reel-btn-secondary"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHubIcon size={14} /> Code
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
