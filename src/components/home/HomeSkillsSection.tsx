import { skillDomains, skillExamples } from "../../data/profile"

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
  )
}
