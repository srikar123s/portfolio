import { journeyDestination } from "./data/chapters"
import { useEffect, useRef, useState } from "react"
import { projectsData } from "./data/projectsData"
import { filterProjects, flagshipProjects } from "./data/projectCatalog"
import {
  certifications,
  educationList,
  mailto,
  profile,
  publication,
  resumePath,
  skillExamples,
  skillDomains,
} from "./data/profile"
import ProjectDeepDivePage from "./components/ProjectDeepDivePage"
import { PortfolioFallback } from "./components/PortfolioFallback"
import CopyControl from "./components/CopyControl"
import EvidenceLibrary from "./components/EvidenceLibrary"
import { phase3Enabled, projectPath, scrollToFragment, sitePath } from "./navigation"

// Icons
const ArrowUpRight = ({ size = 18 }: { size?: number }) => (
  <svg
    aria-hidden="true"
    fill="none"
    height={size}
    viewBox="0 0 24 24"
    width={size}
  >
    <path
      d="M7 17 17 7M8 7h9v9"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    />
  </svg>
)

const GitHubIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    aria-hidden="true"
    fill="currentColor"
    height={size}
    viewBox="0 0 24 24"
    width={size}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
)

const LinkedInIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    aria-hidden="true"
    fill="currentColor"
    height={size}
    viewBox="0 0 24 24"
    width={size}
  >
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
)

const ExternalLinkIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    aria-hidden="true"
    fill="none"
    height={size}
    viewBox="0 0 24 24"
    width={size}
  >
    <path
      d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    />
  </svg>
)

const DownloadIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    aria-hidden="true"
    fill="none"
    height={size}
    viewBox="0 0 24 24"
    width={size}
  >
    <path
      d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    />
  </svg>
)

const SearchIcon = ({ size = 15 }: { size?: number }) => (
  <svg
    aria-hidden="true"
    fill="none"
    height={size}
    viewBox="0 0 24 24"
    width={size}
  >
    <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.8" />
    <path
      d="m21 21-4.35-4.35"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.8"
    />
  </svg>
)

const FileTextIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    aria-hidden="true"
    fill="none"
    height={size}
    viewBox="0 0 24 24"
    width={size}
  >
    <path
      d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    />
    <path
      d="M14 2v6h6M16 13H8M16 17H8M10 9H8"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    />
  </svg>
)

const MenuIcon = ({ open }: { open: boolean }) => (
  <svg
    aria-hidden="true"
    fill="none"
    height="24"
    viewBox="0 0 24 24"
    width="24"
  >
    {open ? (
      <path
        d="m6 6 12 12M18 6 6 18"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
      />
    ) : (
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
      />
    )}
  </svg>
)

// Original 3 Focused Skill Domains Matching Resume
const skillIcons = [
  "🧠",
  "⚡",
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#5a5870"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 2L2 7l10 5 10-5-10-5z" />
    <path d="M2 17l10 5 10-5" />
    <path d="M2 12l10 5 10-5" />
  </svg>,
]

const homeArtwork: Record<string, { file: string; caption: string }> = {
  "agronexus-ai": { file: "agronexus/rice-entry.webp", caption: "District evidence to crop selection" },
  "multi-hazard-prediction-system": { file: "digital-twin/stage-3.webp", caption: "Terrain and flood susceptibility" },
  "caption-craft": { file: "caption-craft/frame-96.webp", caption: "Audio to searchable meeting notes" },
}

function ProjectScene({ scene }: { scene: (typeof homeArtwork)[string] }) {
  const [failed, setFailed] = useState(false)
  return (
    <figure className="home-scene">
      {!failed && <img src={sitePath("/journey/" + scene.file)} alt="" loading="lazy" decoding="async"
        onError={() => setFailed(true)} />}
      <figcaption>
        {!failed && <small>AI-generated illustration</small>}
        {scene.caption}
      </figcaption>
    </figure>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuToggle = useRef<HTMLButtonElement>(null)
  const [activeCategory, setActiveCategory] =
    useState<"all" | "ai" | "sde" | "research">("all")
  const [searchQuery, setSearchQuery] = useState("")

  // Dedicated Deep Dive Page State (with URL hash deep linking)
  const [activeDeepDiveId, setActiveDeepDiveId] = useState<string | null>(
    () => {
      if (typeof window !== "undefined") {
        const hash = window.location.hash
        if (hash.startsWith("#project/")) {
          return hash.replace("#project/", "")
        }
      }
      return null
    },
  )

  // Listen to hash changes for browser forward/backward navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash
      if (hash.startsWith("#project/")) {
        setActiveDeepDiveId(hash.replace("#project/", ""))
      } else {
        setActiveDeepDiveId(null)
      }
    }
    window.addEventListener("hashchange", handleHashChange)
    return () => window.removeEventListener("hashchange", handleHashChange)
  }, [])

  const openDeepDive = (id: string) => {
    setActiveDeepDiveId(id)
    window.location.hash = `#project/${id}`
  }

  useEffect(() => {
    if (!activeDeepDiveId) scrollToFragment()
  }, [activeDeepDiveId])

  useEffect(() => {
    if (!menuOpen) return
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return
      setMenuOpen(false)
      menuToggle.current?.focus()
    }
    window.addEventListener("keydown", closeOnEscape)
    return () => window.removeEventListener("keydown", closeOnEscape)
  }, [menuOpen])

  // Reveal animations for scroll elements
  useEffect(() => {
    if (activeDeepDiveId || !("IntersectionObserver" in window)) return

    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
          }
        }),
      { threshold: 0.08 },
    )
    document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el))
    return () => reveal.disconnect()
  }, [activeCategory, searchQuery, activeDeepDiveId])

  // Filter projects by category and text search query
  const filteredProjects = phase3Enabled
    ? projectsData.filter(project => flagshipProjects.some(item => item.id === project.id))
    : filterProjects(
    projectsData,
    activeCategory,
    searchQuery,
  )

  const closeMenu = () => setMenuOpen(false)

  // -------------------------------------------------------------
  // RENDER DEDICATED PROJECT DEEP DIVE PAGE IF ACTIVE
  // -------------------------------------------------------------
  if (activeDeepDiveId) {
    const currentProject = projectsData.find((p) => p.id === activeDeepDiveId)
    if (!currentProject) return <PortfolioFallback reason="missing" />
    return (
      <ProjectDeepDivePage
        project={currentProject}
        allProjects={projectsData}
        backHref="#work"
        projectHref={(id) => "#project/" + id}
      />
    )
  }

  // -------------------------------------------------------------
  // RENDER MAIN PORTFOLIO SHELL
  // -------------------------------------------------------------
  return (
    <div className="site-shell">
      {/* Navigation */}
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="nav-wrap" onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu()
      }}>
        <a
          className="brand"
          href="#top"
          onClick={closeMenu}
          aria-label={profile.name + " Home"}
        >
          {profile.name} <span>.</span>
        </a>
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          ref={menuToggle}
          aria-controls="legacy-navigation"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          <MenuIcon open={menuOpen} />
        </button>
        <nav
          className={menuOpen ? "nav-links open" : "nav-links"}
          id="legacy-navigation"
          aria-label="Main navigation"
        >
          {phase3Enabled && (
            <>
              <a href={sitePath("/work")}>Work</a>
              <a href={sitePath(journeyDestination())}>Journey</a>
            </>
          )}
          <a href={phase3Enabled ? sitePath("/projects") : "#work"} onClick={closeMenu}>
            Projects ({projectsData.length})
          </a>
          <a href="#skills" onClick={closeMenu}>
            Skills
          </a>
          <a href="#patent" onClick={closeMenu}>
            Patent
          </a>
          <a href="#education" onClick={closeMenu}>
            Education
          </a>
          <a
            className="nav-social-btn"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            <LinkedInIcon size={15} /> LinkedIn
          </a>
          <a
            className="nav-social-btn"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            <GitHubIcon size={15} /> GitHub
          </a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Get in touch <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        {/* Hero Section */}
        <section className="hero" id="top">
          <div className="hero-kicker-wrap">
            <div className="status-pill">
              <span className="status-dot" /> Targeting AI / ML Engineer &amp;
              SDE Roles
            </div>
            <div className="hero-stats-badge">
              <span>{profile.university}</span>
              <span>•</span>
              <span>
                <strong>{projectsData.length}</strong> Projects
              </span>
            </div>
          </div>

          <div className="hero-main-grid">
            <div className="hero-content-col">
              <h1>
                Engineering applied AI
                <br />
                models &amp; scalable
                <br />
                <em>software systems.</em>
              </h1>

              <div className="hero-summary">
                <p>
                  I’m <strong>{profile.name}</strong>, studying for an{" "}
                  {profile.degree} at {profile.university}. I work on crop
                  decision support, flood and landslide simulations, and tools
                  for transcribing and searching recordings.
                </p>
                <div className="hero-actions">
                  <a className="btn-primary" href="#work">
                    View featured work <ArrowUpRight size={16} />
                  </a>
                  <a
                    className="btn-secondary"
                    href={sitePath(resumePath)}
                    download={profile.resumeFile}
                  >
                    <DownloadIcon size={16} /> Resume (PDF)
                  </a>
                </div>
              </div>
            </div>

            <div className="hero-portrait-col">
              <div className="hero-portrait-card">
                <img
                  src={sitePath("/srikar-photo.jpg")}
                  alt={"Portrait of " + profile.name}
                  className="hero-portrait-img"
                />
                <div className="hero-portrait-overlay" />
                <div className="hero-portrait-badge">
                  <div className="hero-portrait-badge-info">
                    <strong>{profile.name}</strong>
                    <small>VIT VELLORE · CSE</small>
                  </div>
                  <a
                    className="hero-mini-scroll-btn"
                    href="#work"
                    aria-label="Scroll to projects"
                    title="Explore projects"
                  >
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Metrics Bar for Recruiters */}
          <div className="stats-banner">
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-number">{projectsData.length}</span>
                <span className="stat-label">Portfolio projects</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">01</span>
                <span className="stat-label">Published Patent App</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{flagshipProjects.length}</span>
                <span className="stat-label">Featured projects</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{certifications.length}</span>
                <span className="stat-label">Credentials</span>
              </div>
            </div>
          </div>
        </section>

        {/* All Projects Section */}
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
              Read the implementation notes for each project. Source
              repositories and available demos are linked in the case studies.
            </p>
          </div>

          {phase3Enabled ? (
            <a className="catalog-link" href={sitePath("/projects")}>
              Explore all {projectsData.length} projects <ArrowUpRight />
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
                All Projects{" "}
                <span className="badge">{projectsData.length}</span>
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

            {/* Recruiter Quick Search Bar */}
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
                    ) : project.visual}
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
                          <span className="badge-category">
                            {project.badge}
                          </span>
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
                          <a className="btn-case-study" href={projectPath(project.id)}>Read case study →</a>
                        ) : <button
                          className="btn-case-study"
                          onClick={() => openDeepDive(project.id)}
                        >
                          Deep Dive Case Study →
                        </button>}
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

          {/* Original Patent Spotlight Banner Layout */}
          <div className="patent-spotlight reveal" id="patent">
            <div className="patent-spotlight-inner">
              <div>
                <span className="patent-badge-top">
                  GOVERNMENT OF INDIA PATENT OFFICE
                </span>
                <h3>Published Indian Patent Application</h3>
                <p>
                  <strong>Title:</strong> {publication.title}
                  <br />
                  <strong>Application No:</strong>{" "}
                  {publication.applicationNumber} · <strong>Published:</strong>{" "}
                  {publication.published}
                  <br />
                  Vellore Institute of Technology is the applicant. Srikar is
                  listed among the inventors. {publication.statusDetail}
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
                </div>
              </div>
              <div className="patent-meta-box">
                <div className="patent-meta-row">
                  <span>Application Status</span>
                  <strong>{publication.status}</strong>
                </div>
                <div className="patent-meta-row">
                  <span>Technology Field</span>
                  <strong>Geospatial AI &amp; Digital Twin</strong>
                </div>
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

        {/* Technical Skills Section - Original 3-Domain Layout */}
        <section className="skills-section" id="skills">
          <div className="skills-header-wrap reveal">
            <p className="section-kicker">TECHNICAL ARSENAL</p>
            <div className="section-heading" style={{ marginTop: "10px" }}>
              <h2>
                Skills tailored for
                <br />
                <em>AI / ML &amp; Backend Engineering.</em>
              </h2>
            </div>
            <p className="skills-header-subtitle">
              Balanced technical competencies directly matching production
              requirements and academic grounding.
            </p>
          </div>

          <div className="skills-grid">
            {skillDomains.map((domain, index) => (
              <div className="skill-domain-card reveal" key={domain.title}>
                <div className="skill-domain-top">
                  <div
                    className="skill-domain-icon"
                    style={{
                      background: domain.iconBg || "rgba(28, 28, 26, 0.05)",
                    }}
                    aria-hidden="true"
                  >
                    {skillIcons[index]}
                  </div>
                  <span className="skill-domain-badge">{domain.badge}</span>
                </div>

                <div className="skill-domain-body">
                  <h3 className="skill-domain-title">{domain.title}</h3>
                  <p className="skill-domain-desc">{domain.description}</p>
                </div>

                <div className="skill-domain-pills">
                  {domain.skills.map((skillName) => (
                    <span className="skill-arsenal-pill" key={skillName}>
                      {skillExamples[skillName] ? (
                        <a href={"#project/" + skillExamples[skillName]}>
                          {skillName}
                        </a>
                      ) : (
                        skillName
                      )}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Unified Education & Certifications Section */}
        <section className="experience-section" id="education">
          <div className="experience-inner">
            <p className="section-kicker">ACADEMIC &amp; CREDENTIALS</p>
            <div
              className="section-heading"
              style={{ marginTop: "10px", marginBottom: "40px" }}
            >
              <h2>
                Formal background &amp;
                <br />
                <em>verified achievements.</em>
              </h2>
            </div>

            <div className="timeline-list reveal">
              {educationList.map((item) => (
                <div className="experience-row" key={item.role}>
                  <div className="experience-period">{item.period}</div>
                  <div className="experience-content">
                    <h3>{item.role}</h3>
                    <p>{item.institution}</p>
                    {item.detail && <small>{item.detail}</small>}
                  </div>
                </div>
              ))}
            </div>

            <div className="certifications-wrap reveal">
              <p>Professional Certifications</p>
              <EvidenceLibrary credentialsOnly />
            </div>
          </div>
        </section>

        {/* Recruiter Contact Section */}
        <section className="contact-section" id="contact">
          <div className="contact-inner">
            <p className="contact-kicker">CONNECT &amp; HIRE</p>
            <div className="contact-title reveal">
              <h2>
                Ready to contribute
                <br />
                <em>to your team.</em>
              </h2>
              <div className="contact-actions-large">
                <a
                  className="contact-round-button"
                  href={mailto}
                  aria-label={"Email " + profile.name}
                >
                  <ArrowUpRight size={44} />
                </a>
              </div>
            </div>

            <div className="recruiter-connect-cards reveal">
              <div className="connect-card">
                <small>DIRECT EMAIL</small>
                <strong>{profile.email}</strong>
                <CopyControl
                  className="copy-button"
                  label="Copy email address"
                  value={profile.email}
                />
              </div>

              <div className="connect-card">
                <small>PROFILES &amp; RESUME</small>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    margin: "8px 0 14px",
                  }}
                >
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: "var(--ink)",
                      fontWeight: 600,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "14px",
                      textDecoration: "none",
                    }}
                  >
                    <LinkedInIcon size={16} /> linkedin.com/in/srikar-yalamarthi
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: "var(--ink)",
                      fontWeight: 600,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "14px",
                      textDecoration: "none",
                    }}
                  >
                    <GitHubIcon size={16} /> github.com/srikar123s
                  </a>
                  <a
                    href={sitePath(resumePath)}
                    download={profile.resumeFile}
                    style={{
                      color: "var(--ink)",
                      fontWeight: 600,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "14px",
                      textDecoration: "none",
                    }}
                  >
                    <DownloadIcon size={16} /> Download Resume PDF
                  </a>
                </div>
                <a
                  className="copy-button"
                  href={mailto + "?subject=AI%2FML%20or%20SDE%20Opportunity"}
                >
                  Send Direct Email →
                </a>
              </div>
            </div>

            <div className="contact-footer-bar reveal">
              <div>
                <strong>{profile.name}</strong> — {profile.degree} ·{" "}
                {profile.university}
              </div>
              <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn Profile ↗
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub Profile ↗
                </a>
                <a href={sitePath(resumePath)} download={profile.resumeFile}>
                  Download Resume ↗
                </a>
                <a href="#top">Back to top ↑</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <span>
          © {new Date().getFullYear()} {profile.name} · All rights reserved
        </span>
        <span>{profile.university} · Computer Science &amp; Engineering</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  )
}
