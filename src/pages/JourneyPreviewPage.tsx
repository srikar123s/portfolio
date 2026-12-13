import { useState } from "react"
import PortfolioShell, { ResumeLink } from "../components/PortfolioShell"
import ProjectDirectory from "../components/ProjectDirectory"
import EvidenceLibrary from "../components/EvidenceLibrary"
import PublicContact from "../components/PublicContact"
import { profile } from "../data/profile"
import { sitePath } from "../navigation"

const preferenceKey = "portfolio-motion"

function readPreference() {
  try {
    return window.localStorage.getItem(preferenceKey) === "static"
  } catch {
    return false
  }
}

export default function JourneyPage() {
  const [staticMode, setStaticMode] = useState(readPreference)

  function updatePreference(checked: boolean) {
    setStaticMode(checked)
    try {
      window.localStorage.setItem(preferenceKey, checked ? "static" : "system")
    } catch {
      // The current page retains the choice when storage is unavailable.
    }
  }

  return (
    <PortfolioShell active="journey" title="A Story in Progress">
      <section className="editorial-intro journey-opening" id="intro">
        <p className="editorial-label">A Story in Progress</p>
        <h1>{profile.name}</h1>
        <p className="editorial-lede">{profile.focus}</p>
        <p>
          {profile.degree} · {profile.university}
        </p>
        <div className="editorial-actions">
          <a href={sitePath("/work")} className="editorial-button">
            Explore my work
          </a>
          <ResumeLink />
        </div>
        <fieldset className="journey-settings">
          <legend>Journey preference</legend>
          <label>
            <input
              type="checkbox"
              checked={staticMode}
              onChange={(event) => updatePreference(event.target.checked)}
            />
            Prefer static media and reduced motion
          </label>
          <p>
            This preview is text-based. Your system’s reduced-motion setting
            also applies.
          </p>
        </fieldset>
      </section>
      <ProjectDirectory />
      <section
        className="editorial-section"
        id="milestones"
        aria-labelledby="milestones-title"
      >
        <h2 id="milestones-title">Milestones along the way</h2>
        <EvidenceLibrary />
      </section>
      <section
        className="editorial-section"
        id="next"
        aria-labelledby="next-title"
      >
        <h2 id="next-title">What comes next</h2>
        <p>{profile.careerInterest}</p>
        <PublicContact />
      </section>
    </PortfolioShell>
  )
}
