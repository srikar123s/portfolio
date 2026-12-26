import { PortfolioFallback } from "../components/PortfolioFallback"
import PortfolioShell from "../components/PortfolioShell"
import ProjectDeepDivePage from "../components/ProjectDeepDivePage"
import { projectsData } from "../data/projectsData"
import { readProjectFilters, projectFilterSuffix } from "../data/projectFilters"
import { filterProjects, getProjectSummary } from "../data/projectCatalog"
import { projectPath, sitePath } from "../navigation"

export default function ProjectPage({ id }: { id: string }) {
  const project = projectsData.find((entry) => entry.id === id)
  if (!project) return <PortfolioFallback reason="missing" />

  const filters = readProjectFilters(window.location.search)
  const suffix = projectFilterSuffix(filters)
  const result = filterProjects(
    [getProjectSummary(project.id)],
    filters.category,
    filters.query,
  ).length
    ? "project-result-" + project.id
    : "project-results"

  return (
    <PortfolioShell active="projects" title={project.title} theme="dark">
      <ProjectDeepDivePage
        project={project}
        allProjects={projectsData}
        backHref={sitePath("/projects") + suffix + "#" + result}
        projectHref={(slug) => projectPath(slug) + suffix}
        embedded
      />
    </PortfolioShell>
  )
}
