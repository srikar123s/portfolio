import { chapterNumber } from "../data/chapters"
import { useEffect, useState, type RefObject } from "react"
import { multiHazard } from "../data/multiHazard"
import { publication } from "../data/profile"
import { getProjectSummary } from "../data/projectCatalog"
import TerrainMapLayers from "../components/TerrainMapLayers"
import { projectPath, sitePath } from "../navigation"
import { valleyAsset } from "./TerrainFilm"
import { valleyStages } from "./valleyTimeline"
import "./terrain.css"

const projectId = "multi-hazard-prediction-system"
const terrainProject = getProjectSummary(projectId)

export function TerrainIntro({
  moving,
  entry,
}: {
  moving: boolean
  entry: RefObject<HTMLElement | null>
}) {
  return (
    <section id="terrain" className="valley-chapter" tabIndex={-1} ref={entry}
      aria-labelledby="terrain-title">
      <div className="valley-copy">
        <p className="journey-chapter-label">
          <span>{chapterNumber("terrain")}</span>Research prototype
        </p>
        <h2 id="terrain-title">Multi-Hazard <br /><em>Digital Twin</em></h2>
        {!moving && <img className="valley-still" src={valleyAsset("stage-1.webp")}
          loading="lazy" width="1280" height="720"
          alt="View along a river between wooded slopes and a hillside town." />}
        <ol key={moving ? "film" : "stills"} className="valley-cues" aria-label="Five stages of the model">
          {valleyStages.map(({title, text}, i) => (
            <li key={title} hidden={moving && i !== 0}>
              <h3><span aria-hidden="true">0{i + 1}</span>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <div className="valley-actions">
          <a className="valley-case" href={projectPath(projectId) + "#terrain-evidence"}>
            View the Western Ghats maps <span aria-hidden="true">↗</span>
          </a>
          {terrainProject.liveUrl && (
            <a
              className="valley-case valley-live"
              href={terrainProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
      {moving && <span className="valley-end" id="terrain-end" aria-hidden="true" />}
    </section>
  )
}

const atlasBookmark = () => ["#terrain-layers", "#terrain-publication"].includes(location.hash)

export default function TerrainAtlas() {
  // The lazy chapter may mount after the browser resolved :target.
  const [bookmarked, setBookmarked] = useState(atlasBookmark)
  useEffect(() => {
    const sync = () => setBookmarked(atlasBookmark())
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  }, [])
  return (
    <section
      className="terrain-atlas"
      data-bookmarked={bookmarked}
      id="terrain-layers"
      tabIndex={-1}
      aria-labelledby="terrain-layers-title"
    >
      <div className="atlas-spread">
        <div className="atlas-intro">
          <h3 id="terrain-layers-title">Read the terrain</h3>
          <p>
            Compare four layers over the same inland Western Ghats crop in
            southern India.
          </p>
        </div>
        <TerrainMapLayers />
        <div className="atlas-method">
          <ol className="agro-process" aria-label="Terrain workflow">
            {multiHazard.architecture.map((step) => (
              <li key={step.name}>
                <h4>{step.name}</h4>
                <p>{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <section
        id="terrain-publication"
        className="terrain-publication"
        tabIndex={-1}
        aria-labelledby="terrain-publication-title"
      >
        <div>
          <p className="journey-chapter-label">{publication.status}</p>
          <h3 id="terrain-publication-title">{publication.title}</h3>
          <p>
            {publication.publicationNumber} · Published {publication.published}
          </p>
          <p className="terrain-map-scope">
            Filed {publication.filed} · Applicant {publication.applicant}
          </p>
          <div className="agro-links">
            <a href={sitePath(publication.document)}>
              Open publication excerpt (PDF) ↗
            </a>
            {terrainProject.liveUrl && (
              <a
                href={terrainProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Demo ↗
              </a>
            )}
            <a href={projectPath(projectId)}>Full case study ↗</a>
          </div>
        </div>
        <div>
          <h4>My contribution</h4>
          <p>{multiHazard.role}</p>
          <h4>How to read the results</h4>
          <p>
            {multiHazard.evaluation} {multiHazard.limits}
          </p>
          <p>
            The next project takes a different kind of input. Instead of tracing
            water through a grid, I follow words through a recording.
          </p>
          <div className="agro-links">
            <a href="#caption-craft">Continue to Caption Craft ↓</a>
          </div>
        </div>
      </section>
    </section>
  )
}
