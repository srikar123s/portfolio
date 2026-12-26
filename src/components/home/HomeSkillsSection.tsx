import { skillDomains, skillExamples } from "../../data/profile"
import { getProjectSummary } from "../../data/projectCatalog"
import { phase3Enabled, projectPath } from "../../navigation"

const skillIcons = [
  "🧠",
  "⚡",
  <svg
    key="cs-layers"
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

export default function HomeSkillsSection() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-header-wrap reveal">
        <p className="section-kicker">TECHNICAL ARSENAL &amp; EVIDENCE</p>
        <div className="section-heading" style={{ marginTop: "10px" }}>
          <h2>
            Skills tailored for
            <br />
            <em>AI / ML &amp; Backend Engineering.</em>
          </h2>
        </div>
        <p className="skills-header-subtitle">
          Select any linked skill (↗) to open the project where it was used.
          The remaining skills are self-reported study areas.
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
              {domain.skills.map((skillName) => {
                const projectId = skillExamples[skillName]
                const href = projectId
                  ? phase3Enabled
                    ? projectPath(projectId)
                    : "#project/" + projectId
                  : null
                return (
                  <span
                    className={`skill-arsenal-pill${projectId ? " is-linked" : ""}`}
                    key={skillName}
                  >
                    {href && projectId ? (
                      <a
                        href={href}
                        aria-label={
                          skillName + " in " + getProjectSummary(projectId).title
                        }
                        title={"View evidence in " + getProjectSummary(projectId).title}
                      >
                        {skillName} <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      skillName
                    )}
                  </span>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
