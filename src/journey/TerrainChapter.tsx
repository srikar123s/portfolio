import { useSizes } from "./Screen"

import { useState, type RefObject } from "react"

import { multiHazard } from "../data/multiHazard"

import { publication } from "../data/profile"

import TerrainMapLayers from "../components/TerrainMapLayers"

import { projectPath, sitePath } from "../navigation"

import { asset } from "./WorkspacePlate"

import "./terrain.css"

const projectId = "multi-hazard-prediction-system"

export function RiverValley({
  onLoad,

  onError,
}: {
  onLoad?: () => void

  onError?: () => void
}) {
  return (
    <img
      width="1440"
      height="749"
      src={asset("river-valley-small")}
      srcSet={
        asset("river-valley-small") +
        " 768w, " +
        asset("river-valley") +
        " 1440w"
      }
      sizes={useSizes("(max-width: 60em) 90vw, 52vw")}
      loading={onLoad ? "eager" : "lazy"}
      decoding={onLoad ? "sync" : "async"}
      onLoad={onLoad}
      onError={onError}
      alt="A shallow river winding between green banks and rolling foothills."
    />
  )
}

export function TerrainIntro({
  moving,

  entry,
}: {
  moving: boolean

  entry: RefObject<HTMLElement | null>
}) {
  const [failed, setFailed] = useState(false)

  return (
    <section
      id="terrain"
      className="terrain-intro journey-copy"
      tabIndex={-1}
      ref={entry}
      aria-labelledby="terrain-title"
    >
      <p className="journey-chapter-label">
        <span>05B</span>Flagship project
      </p>
      <h2 id="terrain-title">
        Multi-Hazard
        <br />
        <em>Digital Twin</em>
      </h2>
      <p className="journey-focus">How water moves across terrain</p>
      <p className="journey-degree">{multiHazard.problem}</p>
      <div className="agro-links">
        <a className="journey-primary" href="#terrain-layers">
          Explore the layers ↓
        </a>
        <a href={projectPath(projectId)}>Read case study ↗</a>
      </div>
      {!moving && (
        <figure className="agro-still terrain-still">
          {failed ? (
            <p role="status">Valley illustration unavailable.</p>
          ) : (
            <RiverValley onError={() => setFailed(true)} />
          )}
          <figcaption>Illustrative river valley</figcaption>
        </figure>
      )}
    </section>
  )
}

export default function TerrainAtlas() {
  return (
    <section
      className="terrain-atlas"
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
