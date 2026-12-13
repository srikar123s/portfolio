import { useSizes, Screen } from "./Screen"

import { registerShot, position } from "./director"

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react"

import { captionCraft, captionSample } from "../data/captionCraft"

import CaptionExample from "../components/CaptionExample"

import { getProjectSummary } from "../data/projectCatalog"

import { projectPath, sitePath } from "../navigation"

import { asset } from "./WorkspacePlate"

import { captionCameraAt } from "./captionCamera"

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

function Listen() {
  const audio = useRef<HTMLAudioElement>(null)

  const [playing, setPlaying] = useState(false)

  const [error, setError] = useState(false)

  useEffect(() => {
    const clip = audio.current!

    const stop = () => {
      if (document.hidden) clip.pause()
    }

    document.addEventListener("visibilitychange", stop)

    return () => {
      clip.pause()
      document.removeEventListener("visibilitychange", stop)
    }
  }, [])

  return (
    <div className="studio-link">
      <audio
        ref={audio}
        preload="none"
        src={sitePath("/journey/caption-sample.wav")}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => setError(true)}
      />
      <div className="desk-wave" aria-hidden="true">
        {captionSample.waveform.map((h, i) => (
          <i key={i} style={{ height: h + "%" }} />
        ))}
      </div>
      {error ? (
        <a href="#caption-process">Read the transcript</a>
      ) : (
        <button
          type="button"
          onClick={() => {
            const el = audio.current!
            if (el.paused) void el.play().catch(() => setError(true))
            else el.pause()
          }}
        >
          {playing ? "Pause" : "Play"} synthetic clip · {captionSample.duration}
        </button>
      )}
    </div>
  )
}

function CaptionCamera({
  chapter,

  exit,
}: {
  chapter: RefObject<HTMLElement | null>

  exit: RefObject<HTMLElement | null>
}) {
  const aperture = useRef<HTMLDivElement>(null)

  const [near, setNear] = useState(false)

  const [roomFailed, setRoomFailed] = useState(false)

  const [deskFailed, setDeskFailed] = useState(false)

  const [deskReady, setDeskReady] = useState(false)

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setNear(true)

      return
    }

    const observer = new IntersectionObserver(
      ([record]) => {
        if (record.isIntersecting) {
          setNear(true)

          observer.disconnect()
        }
      },

      { rootMargin: "560px" },
    )

    observer.observe(chapter.current!)

    return () => observer.disconnect()
  }, [chapter])

  useLayoutEffect(() => {
    const frame = aperture.current!

    const anchor = exit.current!

    const container = frame.closest(".caption-world")!

    let start = 0

    let length = 1

    let entry = 0

    function paint() {
      const { room, workspace, cut } = captionCameraAt(
        (scrollY - start) / length,
      )

      // Track toward the microphone during the text walkthrough, then

      // settle back on axis before the laptop and monitor planes align.

      const interior = Math.min(
        1,

        Math.max(0, (scrollY - entry) / Math.max(1, start - entry)),
      )

      const detail = Math.sin(Math.PI * interior) ** 2

      frame.style.setProperty(
        "--room-pose",

        `translate(${100 * room.x + detail * 2}%, ${100 * room.y - detail * 2}%) scale(${room.scale + detail * 0.18})`,
      )

      frame.style.setProperty(
        "--desk-pose",

        `translate(${100 * workspace.x}%, ${100 * workspace.y}%) scale(${workspace.scale})`,
      )

      frame.style.setProperty(
        "--studio-offset",
        String(1 - Math.max(0, Math.min(1, (scrollY - start) / length))),
      )

      frame.dataset.overlay = scrollY - entry > innerHeight * 0.1 ? "covered" : "clear"
      frame.dataset.shot =
        deskReady && cut
          ? "workspace"
          : room.scale > 1.01
            ? "laptop"
            : "recording"
    }

    function measure() {
      const offset = parseFloat(getComputedStyle(anchor).scrollMarginTop) || 0

      const anchorY = position(anchor)

      entry = scrollY + container.getBoundingClientRect().top - offset

      length = innerHeight * 0.83

      start = anchorY - length
    }

    return registerShot(container, measure, paint)
  }, [exit, deskReady])

  return (
    <figure className="caption-frame caption-moving">
      <div className="caption-aperture" ref={aperture}>
        {roomFailed && (
          <p role="status">Recording room illustration unavailable.</p>
        )}
        {near && !roomFailed && (
          <CaptionPlate
            className="caption-room-layer"
            onError={() => setRoomFailed(true)}
          />
        )}
        {near && !deskFailed && (
          <CaptionPlate
            workspace
            className="caption-desk-layer"
            onLoad={() => setDeskReady(true)}
            onError={() => {
              setDeskReady(false)

              setDeskFailed(true)
            }}
          />
        )}
        {near && !roomFailed && <Listen />}
      </div>
      <figcaption>
        <span>Illustrative recording room</span>
        <span>Illustrative workspace</span>
      </figcaption>
    </figure>
  )
}

export default function CaptionChapter({ moving }: { moving: boolean }) {
  const chapter = useRef<HTMLElement>(null)

  const exit = useRef<HTMLElement>(null)

  return (
    <section
      className="caption-world"
      ref={chapter}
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
              <span>05C</span>Flagship project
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
            {!moving && <CaptionStill />}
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
              <a href={projectPath(project.id)}>Full case study ↗</a>
            </div>
          </section>
          <section
            className="caption-beat caption-return"
            id="workspace-return"
            tabIndex={-1}
            ref={exit}
            aria-labelledby="caption-return-title"
          >
            <div className="caption-return-content">
              <h3 id="caption-return-title">Back at the workspace</h3>
              {!moving && <CaptionStill workspace />}
              <div className="journey-actions">
                <a className="journey-primary" href="#skills">
                  Revisit the workspace ↑
                </a>
                <a href="#projects">Explore all projects ↓</a>
              </div>
            </div>
          </section>
        </div>
        {moving && (
          <Screen>
            <CaptionCamera chapter={chapter} exit={exit} />
          </Screen>
        )}
      </div>
    </section>
  )
}
