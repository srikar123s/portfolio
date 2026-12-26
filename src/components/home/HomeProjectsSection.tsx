import { useState } from "react"
import { publication } from "../../data/profile"
import { projectCatalog } from "../../data/projectCatalog"
import { projectsData } from "../../data/projectsData"
import { phase3Enabled, projectPath, sitePath } from "../../navigation"
import type { Project } from "../../types/project"
import {
  ArrowUpRight,
  DownloadIcon,
  ExternalLinkIcon,
  FileTextIcon,
  GitHubIcon,
  SearchIcon,
} from "./HomeIcons"

const homeArtwork: Record<string, { file: string; caption: string }> = {
  "agronexus-ai": {
    file: "agronexus/rice-entry.webp",
    caption: "District evidence to crop selection",
  },
  "multi-hazard-prediction-system": {
    file: "digital-twin/stage-3.webp",
    caption: "Terrain and flood susceptibility",
  },
  "caption-craft": {
    file: "caption-craft/frame-96.webp",
    caption: "Audio to searchable meeting notes",
  },
}

function ProjectScene({ scene }: { scene: (typeof homeArtwork)[string] }) {
  const [failed, setFailed] = useState(false)
  return (
    <figure className="home-scene">
      {!failed && (
        <img
          src={sitePath("/journey/" + scene.file)}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
      <figcaption>
        {!failed && <small>AI-generated illustration</small>}
        {scene.caption}
      </figcaption>
    </figure>
  )
}

interface HomeProjectsSectionProps {
  activeCategory: "all" | "ai" | "sde" | "research"
  setActiveCategory: (category: "all" | "ai" | "sde" | "research") => void
  searchQuery: string
  setSearchQuery: (query: string) => void
  filteredProjects: Project[]
  openDeepDive: (id: string) => void
}

export default function HomeProjectsSection({
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
  filteredProjects,
  openDeepDive,
}: HomeProjectsSectionProps) {
  return (
    <section className="work-section" id="work">
      <div className="section-heading-wrap reveal">
        <div className="section-heading">
          <p className="section-kicker">
            FEATURED ENGINEERING &amp; APPLIED AI
          </p>
          <h2>
            Selected projects &amp;
            <br />
            <em>case studies.</em>
          </h2>
        </div>
        <p className="heading-note">
          Read the implementation notes for each project. Source repositories
          and available demos are linked in the case studies.
        </p>
      </div>

      {phase3Enabled ? (
        <a className="catalog-link" href={sitePath("/projects")}>
          Explore all {projectCatalog.length} projects <ArrowUpRight />
        </a>
      ) : (
        <div className="controls-bar reveal">
          <div
            className="filter-tabs"
            role="group"
            aria-label="Filter projects"
          >
            <button
              className={
                activeCategory === "all" ? "filter-tab active" : "filter-tab"
              }
              onClick={() => setActiveCategory("all")}
              aria-pressed={activeCategory === "all"}
            >
              All Projects <span className="badge">{projectsData.length}</span>
            </button>
            <button
              className={
                activeCategory === "ai" ? "filter-tab active" : "filter-tab"
              }
              onClick={() => setActiveCategory("ai")}
              aria-pressed={activeCategory === "ai"}
            >
              AI &amp; Machine Learning{" "}
              <span className="badge">
                {projectsData.filter((p) => p.category === "ai").length}
              </span>
            </button>
            <button
              className={
                activeCategory === "research"
                  ? "filter-tab active"
                  : "filter-tab"
              }
              onClick={() => setActiveCategory("research")}
              aria-pressed={activeCategory === "research"}
            >
              Research &amp; Patents{" "}
              <span className="badge">
                {projectsData.filter((p) => p.category === "research").length}
              </span>
            </button>
            <button
              className={
                activeCategory === "sde" ? "filter-tab active" : "filter-tab"
              }
              onClick={() => setActiveCategory("sde")}
              aria-pressed={activeCategory === "sde"}
            >
              Full Stack &amp; Systems{" "}
              <span className="badge">
                {projectsData.filter((p) => p.category === "sde").length}
              </span>
            </button>
          </div>

          <div className="search-input-wrap">
            <SearchIcon size={14} />
            <input
              type="text"
              placeholder="Search AI, RAG, FastAPI, Full Stack, Web..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Filter projects by keyword"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                style={{
                  background: "none",
                  border: "none",
                  color: "#888",
                  cursor: "pointer",
                  fontSize: "11px",
                }}
                title="Clear search"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      )}

      {/* Project List */}
      <div className="project-list">
        {filteredProjects.length === 0 ? (
          <div
            style={{
              padding: "60px 0",
              textAlign: "center",
              color: "#9c9a92",
            }}
          >
            <p>
              No projects match "{searchQuery}" under this category filter.
            </p>
            <button
              className="filter-tab"
              onClick={() => {
                setSearchQuery("")
                setActiveCategory("all")
              }}
              style={{ margin: "16px auto 0" }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredProjects.map((project) => (
            <article className="project-card reveal" key={project.title}>
              <div className="project-visual">
                {phase3Enabled && homeArtwork[project.id] ? (
                  <ProjectScene scene={homeArtwork[project.id]} />
                ) : (
                  project.visual
                )}
              </div>
              <div className="project-details">
                <div>
                  <div className="project-meta-top">
                    <span className="project-index">/{project.number}</span>
                    <div className="project-badges">
                      {project.liveUrl && (
                        <span className="badge-live">
                          <i /> Live Demo
                        </span>
                      )}
                      {project.academicMeta?.patentNo && (
                        <span className="badge-patent">
                          Published Patent Application
                        </span>
                      )}
                      <span className="badge-category">{project.badge}</span>
                    </div>
                  </div>
                  <h3>{project.title}</h3>
                  <p className="project-summary">{project.description}</p>
                  <div className="project-highlights">
                    {project.highlights.map((point) => (
                      <div className="project-highlight-point" key={point}>
                        {point}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <ul className="project-tags">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>

                  <div className="project-actions">
                    {phase3Enabled ? (
                      <a
                        className="btn-case-study"
                        href={projectPath(project.id)}
                      >
                        Read case study →
                      </a>
                    ) : (
                      <button
                        className="btn-case-study"
                        onClick={() => openDeepDive(project.id)}
                      >
                        Deep Dive Case Study →
                      </button>
                    )}
                    {project.liveUrl && (
                      <a
                        className="btn-live-app"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo <ExternalLinkIcon size={14} />
                      </a>
                    )}
                    <a
                      className="btn-repo"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <GitHubIcon size={15} /> Source Code
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))
        )}
      </div>

      {/* Patent Spotlight Banner */}
      <div className="patent-spotlight reveal" id="patent">
        <div className="patent-spotlight-inner">
          <div>
            <span className="patent-badge-top">
              GOVERNMENT OF INDIA PATENT OFFICE · ISSUE {publication.journalIssue}
            </span>
            <h3>{publication.status}</h3>
            <p>
              <strong>Title:</strong> {publication.title}
              <br />
              <strong>Application No:</strong> {publication.applicationNumber}{" "}
              · <strong>Publication No:</strong> {publication.publicationNumber}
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
    </section>
  )
}
