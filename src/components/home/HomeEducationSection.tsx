import EvidenceLibrary from "../EvidenceLibrary"
import { educationList } from "../../data/profile"

export default function HomeEducationSection() {
  return (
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
  )
}
