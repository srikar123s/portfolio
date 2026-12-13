import { useSizes, Screen } from "./Screen"

import { registerShot, position } from "./director"

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type RefObject,
} from "react"

import { publication } from "../data/profile"

import { getProjectSummary } from "../data/projectCatalog"

import { workspaceSkills, type WorkspaceSkill } from "../data/workspaceSkills"

import { projectPath, sitePath } from "../navigation"

import { asset } from "./WorkspacePlate"

import { creatorCameraAt, monitorPlane } from "./creatorCamera"

import { clamp } from "./camera"

import { agroHandoffAt, fieldInset } from "./agroCamera"

import AgroNexusChapter, { FarmHorizon, fieldAlt } from "./AgroNexusChapter"

import { RiverValley, TerrainIntro } from "./TerrainChapter"

import { terrainBlendAt } from "./terrainCamera"

import "./creator.css"

const screenStyle = {
  left: monitorPlane.left * 100 + "%",

  top: monitorPlane.top * 100 + "%",

  width: monitorPlane.width * 100 + "%",

  height: monitorPlane.height * 100 + "%",
}

function CreatorFrame({
  monitor,

  entry,

  horizon,

  terrain,

  moving,

  aligned = false,

  onOpen,
}: {
  monitor: RefObject<HTMLElement | null>

  entry: RefObject<HTMLElement | null>

  horizon: RefObject<HTMLElement | null>

  terrain: RefObject<HTMLElement | null>

  moving: boolean

  aligned?: boolean

  onOpen: (skill: WorkspaceSkill, trigger: HTMLButtonElement) => void
}) {
  const textureSizes = useSizes("(max-width: 60em) 90vw, 52vw")

  const frame = useRef<HTMLDivElement>(null)

  const [loaded, setLoaded] = useState(false)

  const [failed, setFailed] = useState(false)

  const [fieldFailed, setFieldFailed] = useState(false)

  const [horizonNear, setHorizonNear] = useState(false)

  const [horizonReady, setHorizonReady] = useState(false)

  const [terrainNear, setTerrainNear] = useState(false)

  const [terrainReady, setTerrainReady] = useState(false)

  useEffect(() => {
    if (!moving || !horizon.current) return

    const observer = new IntersectionObserver(
      ([record]) => {
        if (record.isIntersecting) {
          setHorizonNear(true)

          observer.disconnect()
        }
      },

      { rootMargin: "440px" },
    )

    observer.observe(horizon.current)

    return () => observer.disconnect()
  }, [horizon, moving])

  useEffect(() => {
    if (!moving || !terrain.current) return

    const observer = new IntersectionObserver(
      ([record]) => {
        if (record.isIntersecting) {
          setTerrainNear(true)

          observer.disconnect()
        }
      },

      { rootMargin: "860px" },
    )

    observer.observe(terrain.current)

    return () => observer.disconnect()
  }, [terrain, moving])

  useLayoutEffect(() => {
    const aperture = frame.current

    const exit = monitor.current

    if (!aperture || !exit || !moving) return

    let deskStart = 0

    let end = 0

    let length = 1

    let fieldStart = 0

    let horizonStart = 0

    let terrainStart = 0

    function paint() {
      if (document.querySelector(".creator-panel[open]")) return

      const scroll = window.scrollY + 1

      const bridgeStart = end + innerHeight * 0.25

      const bridge = clamp(
        (scroll - bridgeStart) / Math.max(1, fieldStart - bridgeStart),
      )

      const onRidge =
        horizonReady && scroll >= horizonStart - innerHeight * 0.12

      const ridge = terrainBlendAt(
        scroll,

        horizonStart,

        terrainStart,

        innerHeight * 0.72,
      )

      // The two skies and ridge lines register at 39% of image height.

      // Cut on the dolly. No frame contains both foregrounds.

      const inValley = terrainReady && ridge >= 0.5

      const fieldHold = fieldStart + innerHeight * 0.35

      const dolly = clamp(
        (scroll - fieldHold) / Math.max(1, horizonStart - fieldHold),
      )

      const deskCamera = creatorCameraAt((scroll - end + length) / length)

      const fieldCamera = agroHandoffAt(bridge)

      const camera = bridge > 0 ? fieldCamera : deskCamera

      const pull = 1 - clamp((camera.scale - 1) / 1.1)

      aperture!.parentElement!.style.setProperty(
        "--track-start",
        Math.max(0, deskStart - scrollY) + "px",
      )

      aperture!.parentElement!.style.setProperty("--pull", String(pull))

      aperture!.style.setProperty("--truck", String(pull))

      aperture!.style.setProperty(
        "--film-fill",
        String(1 + fieldCamera.inset * 0.028),
      )

      aperture!.style.setProperty("--creator-x", camera.x * 100 + "%")

      aperture!.style.setProperty("--creator-y", camera.y * 100 + "%")

      aperture!.style.setProperty("--creator-scale", String(camera.scale))

      aperture!.style.setProperty("--farm-inset", fieldCamera.inset + "%")

      const approach = clamp((camera.scale - 1) / 1.1)

      aperture!.style.setProperty("--screen-reflection", String(1 - approach))

      aperture!.style.setProperty("--screen-glint", 78 - approach * 76 + "%")

      // Track past a branch close to the lens while the distant ridge stays level.

      const passage = Math.sin(Math.PI * ridge)

      aperture!.style.setProperty("--branch-x", 44 - ridge * 155 + "%")

      aperture!.style.setProperty("--branch-y", -110 + 82 * passage + "%")

      aperture!.style.setProperty("--branch-depth", String(1 + 0.24 * passage))

      aperture!.style.setProperty("--ridge-scale", String(1 + 0.105 * ridge))

      aperture!.style.setProperty("--ridge-track", -2.3 * ridge + "%")

      aperture!.style.setProperty("--field-scale", String(1 + 0.09 * dolly))

      aperture!.dataset.shot = inValley
        ? "terrain"
        : onRidge
          ? "horizon"
          : bridge >= 1
            ? "field"
            : bridge > 0
              ? "crossing"
              : deskCamera.shot
    }

    function measure() {
      deskStart = position(exit!.closest(".creator-layout")!)

      end = position(exit!)

      length = innerHeight * 0.75

      fieldStart = entry.current ? position(entry.current) : end + innerHeight

      horizonStart = horizon.current
        ? position(horizon.current)
        : fieldStart + innerHeight

      terrainStart = terrain.current
        ? position(terrain.current)
        : horizonStart + innerHeight
    }

    return registerShot(exit.closest(".creator-layout")!, measure, paint)
  }, [moving, monitor, entry, horizon, terrain, horizonReady, terrainReady])

  const initial = creatorCameraAt(aligned ? 1 : 0)

  const pose = {
    "--creator-x": initial.x * 100 + "%",

    "--creator-y": initial.y * 100 + "%",

    "--creator-scale": initial.scale,
  } as CSSProperties

  return (
    <figure className="creator-frame">
      <div
        className="creator-aperture"
        ref={frame}
        data-shot={initial.shot}
        style={pose}
      >
        {failed && (
          <p className="creator-image-error" role="status">
            Workspace illustration unavailable. Use the skills overview.
          </p>
        )}
        {fieldFailed && (
          <p className="agro-image-error" role="status">
            Field illustration unavailable. The project details remain readable.
          </p>
        )}
        <div className="creator-world">
          <div className="creator-camera-plate">
            {!failed && (
              <img
                className="creator-desk"
                width="1440"
                height="960"
                alt="A notebook, monitor and microphone on an oak desk in afternoon light."
                src={asset("creator-desk-small")}
                srcSet={
                  asset("creator-desk-small") +
                  " 768w, " +
                  asset("creator-desk") +
                  " 1440w"
                }
                sizes={textureSizes}
                loading="lazy"
                decoding="async"
                onLoad={() => setLoaded(true)}
                onError={() => setFailed(true)}
              />
            )}
            {!fieldFailed && (
              <div className="creator-screen" style={screenStyle}>
                <img
                  width="1200"
                  height="624"
                  src={asset("field-preview")}
                  alt={fieldAlt}
                  loading="lazy"
                  onError={() => setFieldFailed(true)}
                />
              </div>
            )}
          </div>
          {moving && horizonNear && (
            <div
              className="agro-horizon-layer"
              style={{ inset: `${fieldInset}% 0` }}
            >
              <FarmHorizon onLoad={() => setHorizonReady(true)} />
            </div>
          )}
          {moving && terrainNear && (
            <div
              className="terrain-valley-layer"
              style={{ inset: `${fieldInset}% 0` }}
            >
              <RiverValley onLoad={() => setTerrainReady(true)} />
            </div>
          )}
          {moving && horizonNear && (
            <div
              className="hedgerow"
              style={{ inset: `${fieldInset}% 0` }}
              aria-hidden="true"
            >
              <img
                alt=""
                src={asset("maple")}
                decoding="async"
                fetchPriority="low"
                onError={(event) => {
                  event.currentTarget.hidden = true
                }}
              />
            </div>
          )}
        </div>
        {moving && loaded && !failed && (
          <div
            className="creator-pins"
            aria-label="Workspace objects"
            role="group"
          >
            {workspaceSkills.map((skill) => (
              <button
                className={"creator-pin " + skill.id}
                key={skill.id}
                type="button"
                aria-label={skill.object + " · " + skill.title}
                aria-haspopup="dialog"
                onClick={(event) => onOpen(skill, event.currentTarget)}
              >
                <span className="creator-pin-mark" aria-hidden="true">
                  +
                </span>
                <span aria-hidden="true">{skill.object}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      {moving && (
        <>
          <a
            className="plot-link frame-pin"
            href="#agro-evidence"
            aria-label="District check from the documented crop screening workflow"
          >
            <span>+</span>
            <b>District check</b>
          </a>
          <a
            className="valley-link frame-pin"
            href="#terrain-layers"
            aria-label="Explore maps and inspect the terrain layers"
          >
            <span>+</span>
            <b>Explore maps</b>
          </a>
        </>
      )}
      <figcaption>
        <span className="creator-credit">Illustrative workspace</span>
        <span className="creator-credit">
          {fieldFailed
            ? "Screen image unavailable"
            : "Monitor image · Illustrative field"}
        </span>
        <span className="agro-credit">Illustrative farmland</span>
        <span className="agro-credit">
          District evidence → Readiness → Crop options
        </span>
        <span className="terrain-credit">Illustrative river valley</span>
      </figcaption>
    </figure>
  )
}

export default function CreatorChapter({ moving }: { moving: boolean }) {
  const monitor = useRef<HTMLElement>(null)

  const farm = useRef<HTMLElement>(null)

  const horizon = useRef<HTMLElement>(null)

  const terrain = useRef<HTMLElement>(null)

  const panel = useRef<HTMLDialogElement>(null)

  const caseStudyLink = useRef<HTMLAnchorElement>(null)

  const closeButton = useRef<HTMLButtonElement>(null)

  const opener = useRef<HTMLButtonElement | null>(null)

  const [selection, setSelection] = useState<WorkspaceSkill | null>(null)

  useLayoutEffect(() => {
    if (selection && panel.current && !panel.current.open) {
      panel.current.showModal()

      closeButton.current?.focus({ preventScroll: true })
    }
  }, [selection])

  function open(skill: WorkspaceSkill, trigger: HTMLButtonElement) {
    opener.current = trigger

    setSelection(skill)
  }

  function restoreFocus() {
    const trigger = opener.current

    const backup = document.getElementById(selection?.id + "-details")

    const visible =
      trigger?.isConnected && getComputedStyle(trigger).visibility === "visible"

    const target = visible ? trigger : backup

    target?.focus({ preventScroll: true })

    setSelection(null)
  }

  function wrapPanelFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return

    const from = event.shiftKey ? caseStudyLink.current : closeButton.current

    const to = event.shiftKey ? closeButton.current : caseStudyLink.current

    if (document.activeElement === from && to) {
      event.preventDefault()

      to.focus()
    }
  }

  const scene = (
    <CreatorFrame
      monitor={monitor}
      entry={farm}
      horizon={horizon}
      terrain={terrain}
      moving={moving}
      onOpen={open}
    />
  )

  return (
    <div className="creator-chapter">
      <div className="creator-layout">
        <div className="creator-copy">
          <section id="skills" tabIndex={-1} aria-labelledby="creator-heading">
            <header className="creator-heading journey-copy">
              <p className="journey-chapter-label">
                <span>04</span>Creator workspace
              </p>
              <h2 id="creator-heading">
                Learning
                <br />
                <em>to create.</em>
              </h2>
              <p className="journey-degree">
                At VIT, I worked on modelling how water moves downhill. A
                terrain graph turns that question into a programming problem.
                Which cells connect, and where should the model look more
                closely?
              </p>
              <a className="study-record" href={sitePath(publication.document)}>
                <span>Research record · {publication.published}</span>
                <strong>
                  Named co-inventor · {publication.publicationNumber} ↗
                </strong>
                Published application excerpt (PDF)
              </a>
              <nav
                className="academic-jumps"
                aria-label="Creator workspace sections"
              >
                <a href="#skill-terrain">Skills overview</a>
                <a href="#monitor">Monitor exit ↓</a>
              </nav>
            </header>
            {!moving && scene}
            <ul
              className="creator-skills"
              aria-label="Skills and project evidence"
            >
              {workspaceSkills.map((skill) => (
                <li id={skill.id} key={skill.id}>
                  <h3>{skill.title}</h3>
                  <p className="creator-techniques">{skill.techniques}</p>
                  <p>{skill.summary}</p>
                  <div className="creator-skill-links">
                    <a href={projectPath(skill.projectId)}>
                      {getProjectSummary(skill.projectId).title} ↗
                    </a>
                    <button
                      id={skill.id + "-details"}
                      type="button"
                      aria-haspopup="dialog"
                      aria-label={"Details · " + skill.title}
                      onClick={(event) => open(skill, event.currentTarget)}
                    >
                      Details +
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <section
              id="monitor"
              className="creator-exit"
              aria-labelledby="monitor-heading"
              ref={monitor}
              tabIndex={-1}
            >
              <h3 id="monitor-heading">Through the monitor</h3>
              <p className="journey-degree">
                The field on the screen introduces AgroNexus AI, a project for
                district crop screening.
              </p>
              {!moving && (
                <CreatorFrame
                  monitor={monitor}
                  entry={farm}
                  horizon={horizon}
                  terrain={terrain}
                  moving={false}
                  aligned
                  onOpen={open}
                />
              )}
              <div className="academic-jumps">
                <a href="#agronexus">Enter AgroNexus AI ↓</a>
                <a href={sitePath("/work#skills")}>All skills in Work ↗</a>
              </div>
            </section>
          </section>
          <AgroNexusChapter moving={moving} entry={farm} horizon={horizon} />
          <TerrainIntro moving={moving} entry={terrain} />
        </div>
        {moving && (
          <Screen>
            <div className="creator-visual">{scene}</div>
          </Screen>
        )}
      </div>
      <dialog
        ref={panel}
        className="creator-panel"
        aria-labelledby="creator-panel-title"
        onClose={restoreFocus}
        onKeyDown={wrapPanelFocus}
      >
        {selection && (
          <div className="creator-panel-body">
            <p className="creator-techniques">{selection.object}</p>
            <h3 id="creator-panel-title">{selection.title}</h3>
            <p>{selection.detail}</p>
            <a ref={caseStudyLink} href={projectPath(selection.projectId)}>
              Read the {getProjectSummary(selection.projectId).title} case study
              ↗
            </a>
            <form method="dialog">
              <button ref={closeButton} type="submit">
                Close
              </button>
            </form>
          </div>
        )}
      </dialog>
    </div>
  )
}
