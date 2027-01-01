import { useEffect, useRef, useState } from "react"
import PortfolioShell from "../components/PortfolioShell"
import ProjectsReelShowcase from "../components/projects/ProjectsReelShowcase"
import ProjectCompareModal from "../components/projects/ProjectCompareModal"
import "../components/projects/compare.css"
import { SearchIcon } from "../components/home/HomeIcons"
import {
  filterProjects,
  projectCatalog,
  type ProjectCategory,
} from "../data/projectCatalog"
import { projectsData } from "../data/projectsData"
import { projectFilterSuffix, readProjectFilters } from "../data/projectFilters"
import { navigate, projectPath } from "../navigation"

const readProjectLocation = () => readProjectFilters(window.location.search)
const totalLiveCount = projectsData.filter((p) => Boolean(p.liveUrl)).length

const filterTabs: { value: ProjectCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "ai", label: "AI & ML" },
  { value: "research", label: "Research" },
  { value: "sde", label: "Full Stack" },
]

export default function ProjectIndexPage() {
  const [{ category, query }, setFilters] = useState(readProjectLocation)
  const [liveOnly, setLiveOnly] = useState(
    () => new URLSearchParams(window.location.search).get("live") === "1",
  )
  const [compareOpen, setCompareOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const searchInputRef = useRef<HTMLInputElement>(null)

  const matchingSummaries = filterProjects(projectCatalog, category, query)
  const matchingIds = new Set(matchingSummaries.map((p) => p.id))
  const reelProjects = projectsData.filter(
    (p) => matchingIds.has(p.id) && (!liveOnly || Boolean(p.liveUrl)),
  )
  const suffix = projectFilterSuffix({ category, query })
  const isFiltered = category !== "all" || query.trim().length > 0 || liveOnly

  useEffect(() => {
    const restoreFilters = () => setFilters(readProjectLocation())
    window.addEventListener("popstate", restoreFilters)
    return () => window.removeEventListener("popstate", restoreFilters)
  }, [])

  // Honour deep links like /projects#project-result-<id> when returning from a case study
  useEffect(() => {
    const hash = window.location.hash
    if (hash.startsWith("#project-result-")) {
      const targetId = hash.slice("#project-result-".length)
      const idx = reelProjects.findIndex((p) => p.id === targetId)
      if (idx >= 0) {
        setActiveIndex(idx)
        return
      }
    }
    const savedId = window.history.state?.selectedProjectId
    if (typeof savedId === "string") {
      const idx = reelProjects.findIndex((p) => p.id === savedId)
      if (idx >= 0) {
        setActiveIndex(idx)
        return
      }
    }
    setActiveIndex(0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, query])

  const safeIndex =
    reelProjects.length === 0
      ? 0
      : Math.min(activeIndex, reelProjects.length - 1)

  function rememberSelection() {
    const current = reelProjects[safeIndex]
    if (!current) return
    window.history.replaceState(
      { ...window.history.state, selectedProjectId: current.id },
      "",
    )
  }

  function updateFilters(
    nextCategory: ProjectCategory,
    nextQuery: string,
    checkpoint = false,
  ) {
    const next = { category: nextCategory, query: nextQuery }
    setFilters(next)
    setActiveIndex(0)
    const nextSuffix = projectFilterSuffix(next)
    if (nextSuffix === window.location.search && !window.location.hash) return
    const url = window.location.pathname + nextSuffix
    if (checkpoint) window.history.pushState(null, "", url)
    else window.history.replaceState(null, "", url)
  }

  const categoryCount = (value: ProjectCategory) =>
    value === "all"
      ? projectCatalog.length
      : projectCatalog.filter((p) => p.category === value).length

  const stepReel = (delta: number) => {
    if (reelProjects.length === 0) return
    setActiveIndex((prev) =>
      Math.max(0, Math.min(reelProjects.length - 1, prev + delta)),
    )
  }

  // Power-user keyboard shortcuts on /projects
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const tag = target?.tagName ?? ""
      const isTyping =
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        target?.isContentEditable

      if (event.key === "/" && !isTyping && !event.metaKey && !event.ctrlKey) {
        event.preventDefault()
        searchInputRef.current?.focus()
        return
      }

      if (event.key === "Escape" && isTyping && target === searchInputRef.current) {
        if (query) {
          event.preventDefault()
          updateFilters(category, "", true)
        } else {
          searchInputRef.current?.blur()
        }
        return
      }

      if (isTyping || event.metaKey || event.ctrlKey || event.altKey) return

      if (event.key === "ArrowRight") {
        event.preventDefault()
        stepReel(1)
      } else if (event.key === "ArrowLeft") {
        event.preventDefault()
        stepReel(-1)
      } else if (event.key === "Enter" && tag === "BODY") {
        const current = reelProjects[safeIndex]
        if (current) {
          rememberSelection()
          navigate(projectPath(current.id) + suffix)
        }
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, query, safeIndex, reelProjects.length, suffix])

  return (
    <PortfolioShell active="projects" title="Projects" theme="dark">
      <section className="projects-cinema" aria-labelledby="projects-title">
        <div className="projects-cinema-bar">
          <div className="projects-cinema-title">
            <h1 id="projects-title">Projects</h1>
            <span className="projects-cinema-hint">
              Hover, drag, or use ← / →
            </span>
          </div>

          <div className="projects-cinema-controls">
            <div
              className="projects-cat-pills"
              role="group"
              aria-label="Filter projects by category"
            >
              {filterTabs.map((tab) => {
                const active = category === tab.value
                return (
                  <button
                    key={tab.value}
                    type="button"
                    className={`projects-cat-pill${active ? " is-active" : ""}`}
                    aria-pressed={active}
                    onClick={() => updateFilters(tab.value, query, true)}
                  >
                    {tab.label} <span>{categoryCount(tab.value)}</span>
                  </button>
                )
              })}
              <button
                type="button"
                className={`projects-cat-pill is-live-filter${liveOnly ? " is-active" : ""}`}
                aria-pressed={liveOnly}
                onClick={() => {
                  const next = !liveOnly
                  setLiveOnly(next)
                  setActiveIndex(0)
                  const params = new URLSearchParams(window.location.search)
                  if (next) params.set("live", "1")
                  else params.delete("live")
                  const qs = params.size ? "?" + params : ""
                  window.history.replaceState(null, "", window.location.pathname + qs)
                }}
              >
                <i className="live-filter-dot" aria-hidden="true" />
                Live <span>{totalLiveCount}</span>
              </button>
            </div>

            <button
              type="button"
              className="projects-compare-btn"
              onClick={() => setCompareOpen(true)}
              title="Compare any two projects side by side"
            >
              ⇄ Compare
            </button>

            <div className="projects-search-wrap" role="search">
              <span className="projects-search-icon" aria-hidden="true">
                <SearchIcon size={14} />
              </span>
              <input
                ref={searchInputRef}
                id="project-search"
                type="search"
                aria-label="Search projects"
                placeholder="Search stack or name…"
                value={query}
                onChange={(event) => updateFilters(category, event.target.value)}
              />
              {query ? (
                <button
                  type="button"
                  className="projects-search-clear"
                  aria-label="Clear search"
                  onClick={() => updateFilters(category, "", true)}
                >
                  ×
                </button>
              ) : (
                <kbd className="projects-search-kbd" aria-hidden="true">
                  /
                </kbd>
              )}
            </div>

            {isFiltered && (
              <button
                type="button"
                className="projects-reset-btn"
                onClick={() => {
                  setLiveOnly(false)
                  updateFilters("all", "", true)
                }}
              >
                Reset
              </button>
            )}

            {reelProjects.length > 0 && (
              <div className="reels-stepper">
                <button
                  type="button"
                  className="reels-nav-btn"
                  onClick={() => stepReel(-1)}
                  disabled={safeIndex <= 0}
                  aria-label="Previous project"
                >
                  ←
                </button>
                <span className="reels-counter" aria-live="polite" id="project-results">
                  <strong>{String(safeIndex + 1).padStart(2, "0")}</strong> /{" "}
                  {String(reelProjects.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  className="reels-nav-btn"
                  onClick={() => stepReel(1)}
                  disabled={safeIndex >= reelProjects.length - 1}
                  aria-label="Next project"
                >
                  →
                </button>
              </div>
            )}
          </div>
        </div>

        {reelProjects.length === 0 ? (
          <div className="projects-cinema-empty">
            <h2>No matching projects</h2>
            <p>
              Try searching a different technology or clear your active filter.
            </p>
            <button
              type="button"
              className="reel-btn-primary"
              onClick={() => {
                setLiveOnly(false)
                updateFilters("all", "", true)
              }}
            >
              Show all {projectCatalog.length} projects
            </button>
          </div>
        ) : (
          <ProjectsReelShowcase
            projects={reelProjects}
            filterSuffix={suffix}
            activeIndex={safeIndex}
            onActiveIndexChange={setActiveIndex}
            onOpenProject={rememberSelection}
          />
        )}
      </section>
      {compareOpen && (
        <ProjectCompareModal
          projects={projectsData}
          initialLeftId={reelProjects[safeIndex]?.id ?? projectsData[0].id}
          onClose={() => setCompareOpen(false)}
        />
      )}
    </PortfolioShell>
  )
}
