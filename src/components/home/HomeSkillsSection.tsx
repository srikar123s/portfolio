import { useMemo, useState } from "react"
import { skillDomains, skillExamples } from "../../data/profile"
import { projectsData } from "../../data/projectsData"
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

const skillAliases: Record<string, string[]> = {
  "Machine Learning": ["machine learning", "ml", "scikit", "xgboost", "lightgbm", "tabnet", "random forest"],
  NLP: ["nlp", "natural language", "whisper", "lemma", "spacy", "nltk", "fuzzy"],
  LLMs: ["llm", "groq", "llama", "gemini", "gpt", "transformer"],
  RAG: ["rag", "retrieval", "chroma", "embedding"],
  LangChain: ["langchain"],
  "MCP (Model Context Protocol)": ["mcp", "model context protocol"],
  ChromaDB: ["chroma"],
  "Data Cleaning & Preprocessing": ["preprocessing", "pandas", "numpy", "cleaning", "ocr"],
  Python: ["python", "fastapi", "pytorch", "streamlit", "flask"],
  "Java (OOPS)": ["java"],
  SQL: ["sql", "mysql", "postgres", "sqlite", "sqlalchemy"],
  "Web Development": ["react", "html", "css", "javascript", "typescript", "vite", "node", "webxr"],
  FastAPI: ["fastapi"],
  "REST APIs": ["rest", "api", "fastapi", "express"],
  Docker: ["docker"],
  "Git / GitHub": ["git", "github"],
  Postman: ["postman"],
  "Data Structures & Algorithms (DSA)": ["algorithm", "graph", "tree", "compression", "huffman"],
  "Operating Systems": ["thread", "socket", "process", "memory"],
  DBMS: ["mongodb", "mysql", "sqlite", "sqlalchemy", "database"],
  MySQL: ["mysql"],
  MongoDB: ["mongodb", "mongoose"],
  "Computer Networks": ["tcp", "socket", "p2p", "http", "https", "network", "webrtc"],
  "Cyber Security": ["aes", "encrypt", "jwt", "bcrypt", "crypto", "ephemeral", "security"],
}

export default function HomeSkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)

  const skillProjectsMap = useMemo(() => {
    const map: Record<string, typeof projectsData> = {}
    for (const domain of skillDomains) {
      for (const skillName of domain.skills) {
        const directId = skillExamples[skillName]
        const needles = skillAliases[skillName] ?? [skillName.toLowerCase()]
        const matches = projectsData.filter((project) => {
          if (directId && project.id === directId) return true
          const hay = [
            project.title,
            project.subtitle,
            project.badge,
            project.tags.join(" "),
            project.techStack.join(" "),
            project.overview,
            project.implementation,
          ]
            .join(" ")
            .toLowerCase()
          return needles.some((needle) => hay.includes(needle))
        })
        // Keep direct mapped project first when present
        if (directId) {
          matches.sort((a, b) => (a.id === directId ? -1 : b.id === directId ? 1 : 0))
        }
        map[skillName] = matches
      }
    }
    return map
  }, [])

  const activeMatches = selectedSkill ? (skillProjectsMap[selectedSkill] ?? []) : []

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
          Click any skill pill to inspect every project where it was used.
        </p>

        {selectedSkill && (
          <div className="skill-evidence-bar" role="region" aria-live="polite" aria-label={`Projects using ${selectedSkill}`}>
            <div className="skill-evidence-head">
              <strong>{selectedSkill}</strong>
              <span>
                {activeMatches.length > 0
                  ? `Used in ${activeMatches.length} project${activeMatches.length === 1 ? "" : "s"}`
                  : "Core CS foundation applied across systems"}
              </span>
              <button
                type="button"
                className="skill-evidence-clear"
                onClick={() => setSelectedSkill(null)}
              >
                Clear ×
              </button>
            </div>
            {activeMatches.length > 0 && (
              <div className="skill-evidence-links">
                {activeMatches.map((project) => (
                  <a
                    key={project.id}
                    href={phase3Enabled ? projectPath(project.id) : `#project/${project.id}`}
                    className="skill-evidence-chip"
                  >
                    <span>/{project.number}</span> {project.title} <i aria-hidden="true">↗</i>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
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
                const count = skillProjectsMap[skillName]?.length ?? 0
                const isSelected = selectedSkill === skillName
                return (
                  <button
                    type="button"
                    key={skillName}
                    aria-pressed={isSelected}
                    className={`skill-arsenal-pill${count > 0 ? " is-linked" : ""}${isSelected ? " is-selected" : ""}`}
                    onClick={() =>
                      setSelectedSkill((prev) =>
                        prev === skillName ? null : skillName,
                      )
                    }
                    title={
                      count > 0
                        ? `Used in ${count} project${count === 1 ? "" : "s"} — click to view`
                        : "Core CS foundation"
                    }
                  >
                    {skillName}
                    {count > 0 && <span className="skill-count-tag">{count}</span>}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
