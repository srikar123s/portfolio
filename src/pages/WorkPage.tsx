import { journeyDestination } from "../data/chapters"

import PortfolioShell, { ResumeLink } from "../components/PortfolioShell"

import EvidenceLibrary from "../components/EvidenceLibrary"

import PublicContact from "../components/PublicContact"

import {
  flagshipProjects,
  getProjectSummary,
  projectCatalog,
} from "../data/projectCatalog"

import {
  academicTimeline,
  profile,
  skillDomains,
  skillExamples,
} from "../data/profile"

import { projectPath, sitePath } from "../navigation"

export default function WorkPage() {
  return (
    <PortfolioShell active="work" title="Work">
      <section className="editorial-intro" aria-labelledby="work-title">
        <p className="editorial-label">Portfolio / Work</p>
        <h1 id="work-title">{profile.name}</h1>
        <p className="editorial-lede">{profile.focus}</p>
        <p>
          {profile.degree} · {profile.university}
        </p>
        <div className="editorial-actions">
          <ResumeLink className="editorial-button" />
          <a href="#contact">Contact</a>
          <a href={sitePath(journeyDestination())}>Explore the Journey</a>
        </div>
      </section>

      <section className="editorial-section" aria-labelledby="featured-title">
        <h2 id="featured-title">Featured projects</h2>
        <ul className="editorial-projects">
          {flagshipProjects.map((project) => (
            <li key={project.id}>
              <h3>
                <a href={projectPath(project.id)}>{project.title}</a>
              </h3>
              <p>{project.summary}</p>
            </li>
          ))}
        </ul>
        <a href={sitePath("/projects")}>
          Browse all {projectCatalog.length} projects
        </a>
      </section>

      <section
        className="editorial-section"
        id="education"
        aria-labelledby="education-title"
      >
        <h2 id="education-title">Education</h2>
        <ol className="editorial-list">
          {academicTimeline.map((entry) => (
            <li key={entry.id}>
              <span className="editorial-label">{entry.period}</span>
              <h3>{entry.institution}</h3>
              <p>{entry.role}</p>
              {"aggregate" in entry ? (
                <p>Self-reported aggregate · {entry.aggregate}</p>
              ) : (
                entry.id === "vit-vellore" && <p>CGPA · {profile.cgpa}</p>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section
        className="editorial-section"
        id="skills"
        aria-labelledby="skills-title"
      >
        <h2 id="skills-title">Skills and project evidence</h2>
        <p>
          Choose a linked skill to see the project where I used it. The
          remaining skills are self-reported.
        </p>
        <div className="editorial-skill-grid">
          {skillDomains.map((domain) => (
            <div key={domain.title}>
              <h3>{domain.title}</h3>
              <ul className="editorial-tags">
                {domain.skills.map((skill) => {
                  const id = skillExamples[skill]

                  return (
                    <li key={skill}>
                      {id ? (
                        <a
                          href={projectPath(id)}
                          aria-label={
                            skill + " in " + getProjectSummary(id).title
                          }
                        >
                          {skill}
                        </a>
                      ) : (
                        skill
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section
        className="editorial-section"
        id="patent"
        aria-labelledby="research-title"
      >
        <h2 id="research-title">Research and credentials</h2>
        <EvidenceLibrary />
      </section>

      <section
        className="editorial-section"
        id="contact"
        aria-labelledby="contact-title"
      >
        <h2 id="contact-title">Contact</h2>
        <PublicContact />
      </section>
    </PortfolioShell>
  )
}
