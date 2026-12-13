import { flagshipProjects, projectCatalog } from "../data/projectCatalog"
import { projectPath, sitePath } from "../navigation"

export default function ProjectDirectory({
  scenes = false,
}: {
  scenes?: boolean
}) {
  const remaining = projectCatalog.filter(
    (project) => !flagshipProjects.some(({ id }) => id === project.id),
  )
  return (
    <section
      className="editorial-section project-directory"
      id="projects"
      tabIndex={-1}
      aria-labelledby="project-directory-title"
    >
      <h2 id="project-directory-title">The project collection</h2>
      <div className="editorial-actions">
        <a className="editorial-button" href={sitePath("/projects")}>
          Search all {projectCatalog.length} projects
        </a>
        <a href={sitePath("/work")}>Recruiter overview</a>
        {scenes && <a href="#milestones">Continue to milestones ↓</a>}
      </div>
      <div className="project-directory-spread">
        <div>
          <h3>Flagship projects</h3>
          <ul className="project-directory-flagships">
            {flagshipProjects.map((project) => (
              <li key={project.id}>
                <h4>
                  <a href={projectPath(project.id)}>{project.title}</a>
                </h4>
                <p>{project.summary}</p>
                {scenes && (
                  <a href={"#" + project.anchor}>Revisit the scene ↑</a>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>More projects</h3>
          <ul className="project-directory-more">
            {remaining.map((project) => (
              <li key={project.id}>
                <a href={projectPath(project.id)}>{project.title}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
