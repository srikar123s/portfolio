import { useSizes, Screen, Quality } from "./Screen"

import { registerShot, position } from "./director"

import {
  useContext,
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
import { smoothCue } from "./openingTimeline"

import { agroHandoffAt, fieldInset } from "./agroCamera"

import AgroNexusChapter, { FarmHorizon, fieldAlt } from "./AgroNexusChapter"

import { RiverValley, TerrainIntro } from "./TerrainChapter"

import { terrainBlendAt } from "./terrainCamera"

import StudioDisplay, { StudioEvidence, studioEvidence } from "./StudioDisplay"
import { studioStops, studioTimeline } from "./studioTimeline"

import "./creator.css"
import "./studio.css"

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
  const detail = useContext(Quality)
  const textureSizes = useSizes("(max-width: 60em) 90vw, 52vw")

  const frame = useRef<HTMLDivElement>(null)

  const [loaded, setLoaded] = useState(false)

  const [failed, setFailed] = useState(false)
  const [useExistingDesk, setUseExistingDesk] = useState(false)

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

    let marks: number[] = []
    let captions: (HTMLElement | null)[] = []
    const layout = exit.closest<HTMLElement>(".creator-layout")!
    const figure = aperture.parentElement!
    const sceneFrame = aperture.closest<HTMLElement>(".creator-visual")!
    const room = aperture.querySelector<HTMLElement>(".creator-camera-plate")!
    const display = aperture.querySelector<HTMLElement>(".studio-display")

    let fieldStart = 0

    let horizonStart = 0

    let terrainStart = 0

    let compactSize = 1
    let fullSize = 1
    let compactOffset = 0

    function marker(element: HTMLElement, key: string, value: string) {
      if (element.dataset[key] !== value) element.dataset[key] = value
    }

    function paint(y: number) {
      if (document.querySelector(".creator-panel[open]")) return

      // Snapshot scroll before any style write. Reading it again mid-paint
      // can flush the pending style changes on each motion frame.
      const scroll = y + .35
      const height = innerHeight

      const bridgeStart = end + (fieldStart - end) * 0.2

      const bridge = clamp(
        (scroll - bridgeStart) / Math.max(1, fieldStart - bridgeStart),
      )

      const onRidge =
        horizonReady && scroll >= horizonStart - height * 0.12

      const ridge = terrainBlendAt(
        scroll,

        horizonStart,

        terrainStart,

        height * 0.72,
      )

      // The two skies and ridge lines register at 39% of image height.

      // Cut on the dolly. No frame contains both foregrounds.

      const inValley = terrainReady && ridge >= 0.5

      const fieldHold = fieldStart + Math.min(height * 0.35, (horizonStart - fieldStart) * 0.2)

      const dolly = clamp(
        (scroll - fieldHold) / Math.max(1, horizonStart - fieldHold),
      )

      const cue = studioTimeline(scroll, marks, fieldStart, height)
      const deskCamera = creatorCameraAt(cue.approach)
      const studioVisible = cue.arrival > 0 && scroll < fieldStart
      const station = studioStops[cue.index]
      marker(sceneFrame, "studioVisible", String(studioVisible))
      marker(sceneFrame, "studioWaiting", String(scroll < deskStart && cue.arrival === 0))
      marker(sceneFrame, "studioEntering", String(cue.arrival > 0 && cue.arrival < 1))
      marker(aperture!, "studioView", station)
      marker(aperture!, "studioPins", String(cue.index === 0 && cue.arrival === 1 && cue.approach < 0.07))
      display?.style.setProperty("--studio-screen-open", (cue.screenOpen * 100) + "%")
      display?.style.setProperty("--studio-screen-shade", String(cue.screenShade))
      sceneFrame.style.setProperty("--studio-entry-edge", (100 - cue.arrival * 100) + "%")
      const widen = smoothCue(0.56, 1, cue.approach)
      figure.style.setProperty("--studio-fit", String((compactSize + (fullSize - compactSize) * widen) / fullSize))
      figure.style.setProperty("--studio-offset-y", (compactOffset * (1 - widen)) + "px")
      aperture!.style.setProperty("--studio-parallax", String(cue.approach))


      captions.forEach((caption, index) => {
        if (!caption) return
        const shown = index === cue.index && cue.opacity > 0.01 && studioVisible
        if (caption.inert === shown) caption.inert = !shown
        caption.toggleAttribute("data-reading-active", shown)
        if (shown) {
          caption.style.setProperty("--studio-copy-opacity", String(cue.opacity))
        } else if (caption.style.getPropertyValue("--studio-copy-opacity") !== "0") {
          caption.style.setProperty("--studio-copy-opacity", "0")
        }
      })

      const fieldCamera = agroHandoffAt(bridge)

      const camera = bridge > 0 ? fieldCamera : deskCamera

      const pull = 1 - clamp((camera.scale - 1) / 1.1)

      figure.style.setProperty("--track-start", Math.max(0, deskStart - y) + "px")
      figure.style.setProperty("--pull", String(pull))

      aperture!.style.setProperty("--truck", String(pull))

      aperture!.style.setProperty(
        "--film-fill",
        String(1 + fieldCamera.inset * 0.028),
      )

      const x = camera.x * 100
      const yPlane = camera.y * 100
      room.style.transform = `translate3d(${x}%,${yPlane}%,0) scale(${camera.scale})`
      // Pins are available while the initial workstation composition is held.
      // Screen, bezel and room share the same transform after that hold.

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

      // Travel on the ground below the measured tree line. The distant
      // texture stays registered with the monitor even in reverse.
      const advance = dolly * dolly * (3 - 2 * dolly)
      aperture!.style.setProperty("--row-pitch", 4.9 * advance + "deg")
      aperture!.style.setProperty("--row-truck", -2.6 * advance + "deg")

      marker(aperture!, "lookup", scroll > fieldHold ? "covered" : "clear")
      const shot = inValley
        ? "terrain"
        : onRidge
          ? "horizon"
          : bridge >= 1
            ? "field"
            : bridge > 0
              ? "crossing"
              : deskCamera.shot
      marker(aperture!, "shot", shot)
    }

    function measure() {
      const stations = studioStops.map(id => layout.querySelector<HTMLElement>("#" + id)!)
      marks = stations.map(position)
      captions = stations.map(station => station.querySelector<HTMLElement>(".studio-reading"))
      deskStart = marks[0]
      end = marks[4]

      compactSize = Math.min(innerWidth, innerHeight * 0.85)
      fullSize = Math.max(innerWidth, innerHeight * 1.5)
      const header = parseFloat(getComputedStyle(layout).getPropertyValue("--journey-nav")) || 0
      compactOffset = header + compactSize / 3 - innerHeight / 2

      fieldStart = entry.current ? position(entry.current) : end + innerHeight

      horizonStart = horizon.current
        ? position(horizon.current)
        : fieldStart + innerHeight

      terrainStart = terrain.current
        ? position(terrain.current)
        : horizonStart + innerHeight
    }

    const unregister = registerShot(layout, measure, paint)
    return () => {
      unregister()
      for (const caption of captions) {
        if (!caption) continue
        caption.inert = false
        caption.removeAttribute("data-reading-active")
        caption.style.removeProperty("--studio-copy-opacity")
      }
    }
  }, [moving, monitor, entry, horizon, terrain, horizonReady, terrainReady])

  const desk = useExistingDesk ? "creator-desk" : "studio-workstation"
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
        data-studio-pins={moving ? "true" : undefined}
        data-studio-view={moving ? "skills" : undefined}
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
                width={useExistingDesk ? 1440 : 1536}
                height={useExistingDesk ? 960 : 1024}
                alt={useExistingDesk
                  ? "A notebook, monitor and microphone on an oak desk in afternoon light."
                  : "A laptop, external monitor, notebook and microphone on an oak desk in afternoon light."}
                src={asset(desk + "-small")}
                srcSet={asset(desk + "-small") + " 768w, " +
                  asset(desk) + (useExistingDesk ? " 1440w" : " 1536w")}
                sizes={textureSizes}
                loading="lazy"
                decoding="async"
                onLoad={() => setLoaded(true)}
                onError={() => useExistingDesk ? setFailed(true) : setUseExistingDesk(true)}
              />
            )}
            {moving && <div className="studio-window-light" aria-hidden="true" />}
            {moving && !useExistingDesk && <div className="studio-laptop-glass" aria-hidden="true" />}
            <div className="creator-screen" style={screenStyle}>
              {!fieldFailed && <>

                <img
                  width="1200"
                  height="624"
                  src={asset("field-preview")}
                  alt={fieldAlt}
                  loading="lazy"
                  onError={() => setFieldFailed(true)}
                />
                {moving && detail !== "low" && (
                  <img
                    className="crop-plane"
                    src={asset("field-preview")}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </>}
              {moving && <StudioDisplay />}
            </div>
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
          {moving && detail !== "low" && horizonNear && (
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
                className={"creator-pin " + skill.id + (useExistingDesk ? " legacy-desk-pin" : "")}
                key={skill.id}
                type="button"
                aria-label={(useExistingDesk && skill.id === "skill-web" ? "Monitor" : skill.object) + " · " + skill.title}
                aria-haspopup="dialog"
                onClick={(event) => onOpen(skill, event.currentTarget)}
              >
                <span className="creator-pin-mark" aria-hidden="true">
                  +
                </span>
                <span aria-hidden="true">{useExistingDesk && skill.id === "skill-web" ? "Monitor" : skill.object}</span>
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
  const [paused, setPaused] = useState(false)

  const motionControl = moving && (
    <button className="studio-motion-toggle" type="button" aria-pressed={paused}
      onClick={() => setPaused(value => !value)}>
      Pause screen motion
    </button>
  )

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
      trigger?.isConnected && !trigger.closest("[inert]") &&
      getComputedStyle(trigger).visibility === "visible"

    const target = visible ? trigger : backup
    if (target?.closest("[inert]")) {
      document.getElementById("skills")?.focus({ preventScroll: true })
    } else {
      target?.focus({ preventScroll: true })
    }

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
      <div className="creator-layout" data-studio-paused={paused} data-studio-live={moving}>
        <div className="creator-copy">
          <section id="skills" tabIndex={-1} aria-labelledby="creator-heading">
            <div className="studio-intro">
            <header className="creator-heading journey-copy studio-reading">
              <p className="journey-chapter-label">
                <span>04</span>Engineering studio
              </p>
              <h2 id="creator-heading">
                Where ideas
                <br />
                <em>take shape.</em>
              </h2>
              <p className="journey-degree">
                Terrain modelling, full-stack software and speech systems.
                Open the desk objects to see the work behind each project.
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
                <a href="#skill-terrain">Skills and projects ↓</a>
                <a href="#monitor">Through the monitor</a>
              </nav>
              {motionControl}
            </header>
            </div>
            {!moving && scene}
            <ul
              className="creator-skills"
              aria-label="Skills and project evidence"
            >
              {workspaceSkills.map((skill, i) => (
                <li id={skill.id} key={skill.id}>
                  <div className="studio-reading">
                  <p className="studio-kicker">{skill.object}</p>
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
                  <div className="academic-jumps">
                    <a href={"#" + studioStops[i + 2]}>{i === workspaceSkills.length - 1 ? "Through the monitor" : "Next project"} ↓</a>
                  </div>
                  {motionControl}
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
              <div className="studio-reading">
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
              </div>
            </section>
          </section>
          <AgroNexusChapter moving={moving} entry={farm} horizon={horizon} />
          <TerrainIntro moving={moving} entry={terrain} />
        </div>
        {moving && (
          <Screen>
            <div className="creator-visual" data-studio-waiting="true">
              {scene}
              <div className="studio-arrival" aria-hidden="true"
                style={{
                  "--studio-wood-compact": "url(" + asset("studio-workstation-small") + ")",
                  "--studio-wood-wide": "url(" + asset("studio-workstation") + ")",
                } as CSSProperties}>
                <img
                  src={asset("library-small")}
                  srcSet={asset("library-small") + " 768w, " + asset("library") + " 1200w"}
                  sizes="100vw" alt="" loading="lazy" decoding="async" width="1200" height="800"
                />
              </div>
            </div>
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
            <figure className="studio-panel-evidence">
              <StudioEvidence view={selection.id} />
              <figcaption>
                <strong>{studioEvidence[selection.id].label}</strong>
                <span>{studioEvidence[selection.id].note}</span>
              </figcaption>
            </figure>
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
