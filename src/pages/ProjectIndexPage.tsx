import { useEffect, useLayoutEffect, useState, type MouseEvent } from "react"
import PortfolioShell from "../components/PortfolioShell"
import ProjectsReelShowcase from "../components/projects/ProjectsReelShowcase"
import {
  filterProjects,
  projectCatalog,
  projectCategories,
  type ProjectCategory,
} from "../data/projectCatalog"
import { projectsData } from "../data/projectsData"
import { projectFilterSuffix, readProjectFilters } from "../data/projectFilters"
import { projectPath } from "../navigation"

const readProjectLocation = () => readProjectFilters(window.location.search)

export default function ProjectIndexPage() {
  const [{ category, query }, setFilters] = useState(readProjectLocation)
  const projects = [...filterProjects(projectCatalog, category, query)]
  const matchingIds = new Set(projects.map((p) => p.id))
  const reelProjects = projectsData.filter((p) => matchingIds.has(p.id))
  const suffix = projectFilterSuffix({ category, query })

  useEffect(() => {
    const restoreFilters = () => setFilters(readProjectLocation())
    window.addEventListener("popstate", restoreFilters)
    return () => window.removeEventListener("popstate", restoreFilters)
  }, [])

  useLayoutEffect(() => {
    function restoreScroll() {
      const position = window.history.state?.projectListScroll
      if (typeof position === "number" && !window.location.hash) {
        window.scrollTo({ top: position, behavior: "instant" })
      }
    }
    restoreScroll()
    window.addEventListener("pageshow", restoreScroll)
    return () => window.removeEventListener("pageshow", restoreScroll)
  }, [])

  function rememberScroll(event?: MouseEvent<HTMLAnchorElement>) {
    if (
      event &&
      (event.button ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.shiftKey)
    )
      return
    window.history.replaceState(
      { ...window.history.state, projectListScroll: window.scrollY },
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
    const nextSuffix = projectFilterSuffix(next)
    if (nextSuffix === window.location.search && !window.location.hash) return
    const url = window.location.pathname + nextSuffix
    if (checkpoint) window.history.pushState(null, "", url)
    else window.history.replaceState(null, "", url)
  }

  return (
    <PortfolioShell active="projects" title="Projects">
      <section
        className="editorial-intro projects-page-intro"
        aria-labelledby="projects-title"
      >
        <div className="projects-page-header">
          <div>
            <h1 id="projects-title">Projects</h1>
            <p className="editorial-lede">
              Research, applied AI and software systems.
            </p>
          </div>
          <p
            id="project-results"
            className="project-results-status"
            role="status"
          >
            {projects.length} of {projectCatalog.length} projects
          </p>
        </div>

        <form
          className="project-filters"
          role="search"
          aria-label="Find projects"
          onSubmit={(event) => event.preventDefault()}
        >
          <label htmlFor="project-search">
            Search projects
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(event) => updateFilters(category, event.target.value)}
            />
          </label>
          <label htmlFor="project-category">
            Category
            <select
              id="project-category"
              value={category}
              onChange={(event) =>
                updateFilters(
                  event.target.value as ProjectCategory,
                  query,
                  true,
                )
              }
            >
              {projectCategories.map(({ value, label }) => (
                <option value={value} key={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <button
            className="editorial-button secondary"
            type="button"
            onClick={() => updateFilters("all", "", true)}
          >
            Reset filters
          </button>
        </form>

        {projects.length === 0 ? (
          <div className="project-empty">
            <h2>No projects match these filters</h2>
            <p>
              Try a project name or technology, or reset the filters to see the
              full collection.
            </p>
          </div>
        ) : (
          <>
            <ProjectsReelShowcase
              projects={reelProjects}
              filterSuffix={suffix}
              onOpenProject={() => rememberScroll()}
            />

            <div className="projects-index-heading">
              <span className="editorial-label">ALL MATCHING PROJECTS</span>
              <h2>Full index</h2>
            </div>
            <ul className="editorial-projects" aria-label="Project results">
              {projects.map((project) => (
                <li key={project.id} id={"project-result-" + project.id}>
                  <h2>
                    <a
                      href={projectPath(project.id) + suffix}
                      onClick={rememberScroll}
                    >
                      {project.title}
                    </a>
                  </h2>
                  <div>
                    {project.id === "crop-connect-v1" && (
                      <strong>Crop Connect · Full-stack application</strong>
                    )}
                    <p>{project.summary}</p>
                    <ul className="editorial-tags">
                      {project.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </PortfolioShell>
  )
}
