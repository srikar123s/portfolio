import { chapterNumber } from "../data/chapters"
import { useState } from "react"
import { useSizes } from "./Screen"
import { captionCraft } from "../data/captionCraft"
import CaptionExample from "../components/CaptionExample"
import { getProjectSummary } from "../data/projectCatalog"
import { projectPath } from "../navigation"
import { asset } from "./WorkspacePlate"
import CaptionFilm from "./CaptionFilm"
import "./caption.css"

const project = getProjectSummary("caption-craft")

const roomAlt =
  "A tabletop microphone and open laptop in an empty oak and olive recording room."

const deskAlt =
  "An oak workspace with the familiar monitor, notebook and microphone."

function CaptionPlate({
  workspace = false,

  className,

  onLoad,

  onError,
}: {
  workspace?: boolean

  className?: string

  onLoad?: () => void

  onError: () => void
}) {
  const name = workspace ? "creator-desk" : "recording-room"

  return (
    <img
      className={className}
      width="1440"
      height="960"
      src={asset(name + "-small")}
      srcSet={asset(name + "-small") + " 768w, " + asset(name) + " 1440w"}
      sizes={useSizes(
        className
          ? "(min-width: 60em) min(105vw, 1440px), 90vw"
          : "(min-width: 60em) 52vw, 90vw",
      )}
      loading="lazy"
      decoding="async"
      onLoad={onLoad}
      onError={onError}
      alt={workspace ? deskAlt : roomAlt}
    />
  )
}

function CaptionStill({ workspace = false }: { workspace?: boolean }) {
  const [failed, setFailed] = useState(false)

  return (
    <figure className="caption-frame caption-still">
      {failed ? (
        <p role="status">
          {workspace ? "Workspace" : "Recording room"} illustration unavailable.
        </p>
      ) : (
        <CaptionPlate workspace={workspace} onError={() => setFailed(true)} />
      )}
      <figcaption>
        {workspace ? "Illustrative workspace" : "Illustrative recording room"}
      </figcaption>
    </figure>
  )
}

export default function CaptionChapter({ moving }: { moving: boolean }) {
  if (moving) return <CaptionFilm />

  return (
    <section
      className="caption-world"
      aria-labelledby="caption-title"
    >
      <div className="caption-layout">
        <div className="caption-copy">
          <header
            className="caption-beat journey-copy"
            id="caption-craft"
            tabIndex={-1}
          >
            <p className="journey-chapter-label">
              <span>{chapterNumber("caption-craft")}</span>Flagship project
            </p>
            <h2 id="caption-title">
              Caption
              <br />
              <em>Craft</em>
            </h2>
            <p className="journey-focus">
              From a recording to a reviewable transcript
            </p>
            <p className="journey-degree">{captionCraft.problem}</p>
            <div className="journey-actions">
              <a className="journey-primary" href="#caption-process">
                Follow the recording ↓
              </a>
              <a href={projectPath(project.id)}>Read case study ↗</a>
            </div>
            <CaptionStill />
          </header>
          <CaptionExample />
          <section
            className="caption-beat"
            id="caption-implementation"
            tabIndex={-1}
            aria-labelledby="caption-implementation-title"
          >
            <h3 id="caption-implementation-title">What I built</h3>
            <p>{captionCraft.contribution}</p>
            <ol
              className="caption-method"
              aria-label="Caption Craft architecture"
            >
              {captionCraft.architecture.map((step) => (
                <li key={step.name}>
                  <h4>{step.name}</h4>
                  <p>{step.detail}</p>
                </li>
              ))}
            </ol>
            <h4>Prototype limits</h4>
            <p>{captionCraft.limits}</p>
            <div className="journey-actions">
              <a href={project.githubUrl}>View GitHub source ↗</a>
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  Live Demo ↗
                </a>
              )}
              <a href={projectPath(project.id)}>Full case study ↗</a>
            </div>
          </section>
          <section
            className="caption-beat caption-return"
            id="workspace-return"
            tabIndex={-1}
            aria-labelledby="caption-return-title"
          >
            <div className="caption-return-content">
              <h3 id="caption-return-title">Back at the workspace</h3>
              <CaptionStill workspace />
              <div className="journey-actions">
                <a className="journey-primary" href="#skills">
                  Revisit the workspace ↑
                </a>
                <a href="#projects">Explore all projects ↓</a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}
