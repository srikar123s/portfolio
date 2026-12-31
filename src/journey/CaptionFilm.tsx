import { useVideoRelease } from "./useVideoRelease"
import { useContext, useLayoutEffect, useRef, useState } from "react"
import { captionSample } from "../data/captionCraft"
import { chapterNumber } from "../data/chapters"
import { getProjectSummary } from "../data/projectCatalog"
import { projectPath, sitePath } from "../navigation"
import { position, registerShot } from "./director"
import { Quality, Screen } from "./Screen"
import { connectValley as connectScrollVideo } from "./valleyTimeline"
import "./captionFilm.css"

const source = (file: string) => sitePath("/journey/caption-craft/" + file)
const captionProject = getProjectSummary("caption-craft")
const evidence = projectPath("caption-craft") + "#caption-evidence"
const lastFrame = 149
const stillFrames = [0, 48, 96, 144, 149]
const cueKeys = ["audio", "recognition", "transcript", "notes", "context"] as const
const panelNames = ["Transcript", "Meeting notes", "Find context"] as const

function captionStep(frame: number) {
  if (frame >= 120) return 4
  if (frame >= 90) return 3
  if (frame >= 60) return 2
  if (frame >= 30) return 1
  return 0
}

function SamplePanel() {
  const [selection, select] = useState(0)
  const [query, setQuery] = useState("")
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const sentences = captionSample.transcript.match(/[^.!?]+[.!?]*/g)?.map((text) => text.trim()) ?? []
  const hits = sentences.filter((text) => words.every((word) => text.toLowerCase().includes(word)))
  return (
    <div className="caption-film-demo">
      <fieldset className="caption-film-options">
        <legend>Inspect the synthetic sample</legend>
        {panelNames.map((name, index) => (
          <button key={name} type="button" aria-pressed={selection === index}
            onClick={() => select(index)}>{name}</button>
        ))}
      </fieldset>
      {selection === 0 && (
        <>
          <p className="caption-film-label">Actual local Whisper transcript</p>
          <blockquote>{captionSample.transcript}</blockquote>
          <p className="caption-film-note">Whisper heard “end” instead of “send”. Check the audio before assigning the task.</p>
          <div className="caption-film-script">
            <p className="caption-film-label">Original synthetic script</p>
            {captionSample.script.map((line) => <p key={line}>{line}</p>)}
          </div>
        </>
      )}
      {selection === 1 && (
        <>
          <p className="caption-film-label">Hand-prepared notes from the sample</p>
          <dl>{captionSample.fields.map(({ label, value }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}</dl>
        </>
      )}
      {selection === 2 && (
        <>
          <label htmlFor="caption-film-search">Search the saved transcript</label>
          <input id="caption-film-search" type="search" value={query} placeholder="Try Thursday"
            onChange={(event) => setQuery(event.target.value)} />
          <div aria-live="polite">
            {hits.length ? hits.map((line) => <blockquote key={line}>{line}</blockquote>)
              : <p>No matching passage.</p>}
          </div>
          <p className="caption-film-note">This sample matches words locally. The GitHub app retrieves passages for transcript Q&amp;A.</p>
        </>
      )}
    </div>
  )
}

function StudioMedia() {
  const detail = useContext(Quality)
  const layer = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  useVideoRelease(video)
  const compact = detail === "low" || matchMedia("(max-width: 55em)").matches

  useLayoutEffect(() => {
    const surface = layer.current!
    const section = surface.closest<HTMLElement>("#caption-craft")!
    const end = section.querySelector<HTMLElement>("#workspace-return")!
    const stills = Array.from(surface.querySelectorAll("img"))
    let start = 0
    let span = 1

    for (const still of stills) void still.decode().catch(() => {})
    let poster = -1
    let activeStep = -1
    const track = connectScrollVideo(video.current!, (frame, decoded) => {
      if (surface.dataset.frame !== String(frame)) surface.dataset.frame = String(frame)
      const step = captionStep(frame)
      if (activeStep !== step) {
        activeStep = step
        section.dataset.cue = cueKeys[step]
        section.dataset.step = String(step + 1)
      }
      if (poster !== step) {
        poster = step
        stills.forEach((image, index) => { image.hidden = index !== step })
      }
      const medium = decoded ? "video" : "still"
      if (surface.dataset.medium !== medium) surface.dataset.medium = medium
    })
    const unregister = registerShot(section, () => {
      start = position(section)
      span = Math.max(1, position(end) - start)
    }, (y) => {
      const progress = Math.min(1, Math.max(0, (y + 0.75 - start) / span))
      track.seek(Math.min(lastFrame, Math.round(progress * lastFrame)))
    })
    return () => { unregister(); track.dispose() }
  }, [compact])

  return (
    <div className="caption-film-media" ref={layer} aria-hidden="true">
      {stillFrames.map((frame, index) => (
        <img key={frame} alt="" width="1280" height="720"
          src={source("frame-" + frame + ".webp")} hidden={index !== 0} />
      ))}
      <video ref={video} src={source(compact ? "studio-mobile.mp4" : "studio.mp4")}
        muted playsInline preload="auto" disablePictureInPicture />
    </div>
  )
}

export default function CaptionFilm() {
  const sample = useRef<HTMLDialogElement>(null)
  const friday = captionSample.fields.find(({ label }) => label === "Proposed review")?.value
  const deadline = captionSample.fields.find(({ label }) => label === "Deadline")?.value

  return (
    <section id="caption-craft" className="caption-film" data-cue="audio" tabIndex={-1} aria-labelledby="caption-title">
      <div className="caption-film-viewport">
        <Screen initial={location.hash.startsWith("#caption")} overscan="520px">
          <StudioMedia />
        </Screen>
        <div className="caption-film-interface">
          <div className="caption-film-title">
            <p className="caption-film-kicker journey-chapter-label">
              <span>{chapterNumber("caption-craft")}</span>Speech &amp; language
            </p>
            <h2 id="caption-title">Caption <em>Craft</em></h2>
            <p className="caption-film-credit">Meeting sample transcription</p>
          </div>
          <div className="caption-film-cues" aria-label="Caption Craft workflow">
            <div data-step="audio">
              <h3><span aria-hidden="true">01</span>From recording to text</h3>
              <p>Find decisions in a recording without replaying the whole meeting.</p>
            </div>
            <div data-step="recognition">
              <h3><span aria-hidden="true">02</span>Speech recognition</h3>
              <p>Whisper turns the sample audio into readable text.</p>
            </div>
            <div data-step="transcript">
              <h3><span aria-hidden="true">03</span>Transcript output</h3>
              <blockquote>{captionSample.transcript}</blockquote>
            </div>
            <div data-step="notes">
              <h3><span aria-hidden="true">04</span>Meeting notes</h3>
              <p>{friday}. Deadline mentioned: {deadline}.</p>
              <p className="caption-film-note">Structured notes extracted from the meeting sample.</p>
            </div>
            <div data-step="context">
              <h3><span aria-hidden="true">05</span>Find context · {deadline}</h3>
              <blockquote>{captionSample.transcript.split(". ").at(-1)}</blockquote>
              <p className="caption-film-note">Whisper heard “end” for “send” — easy to spot and review.</p>
            </div>
          </div>
          <div className="caption-film-links">
            <button type="button" onClick={() => sample.current?.showModal()}>Explore the sample</button>
            <a href={evidence}>Case study and audio <span aria-hidden="true">↗</span></a>
            {captionProject.liveUrl && (
              <a
                href={captionProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Demo <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </div>
      <dialog className="caption-film-dialog" ref={sample} aria-label="Caption Craft sample">
        <form method="dialog"><button className="caption-film-close">Close <span aria-hidden="true">×</span></button></form>
        <SamplePanel />
      </dialog>
      <span id="caption-process" className="caption-film-anchor" style={{ insetBlockStart: "calc(var(--caption-run) * .45)" }} />
      <span id="caption-implementation" className="caption-film-anchor" style={{ insetBlockStart: "calc(var(--caption-run) * .70)" }} />
      <span id="workspace-return" className="caption-film-anchor" style={{ insetBlockStart: "var(--caption-run)" }} />
    </section>
  )
}
