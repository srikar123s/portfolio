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
const stillFrames = [0, 48, 96, 144, 149]
const panelNames = ["Transcript", "Meeting notes", "Find context"] as const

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
    const track = connectScrollVideo(video.current!, (frame, decoded) => {
      if (surface.dataset.frame !== String(frame)) surface.dataset.frame = String(frame)
      const still = frame >= 149 ? 4 : Math.floor(frame / 48)
      if (poster !== still) {
        poster = still
        stills.forEach((image, index) => { image.hidden = index !== still })
      }
      const medium = decoded ? "video" : "still"
      if (surface.dataset.medium !== medium) surface.dataset.medium = medium
    })
    const unregister = registerShot(section, () => {
      start = position(section)
      span = Math.max(1, position(end) - start)

    }, (y) => {
      const time = Math.min(8, Math.max(0, 8 * (y + 0.75 - start) / span))
      const cue = time >= 7.1 ? "context" : time >= 6.2 ? "notes"
        : time >= 4.65 ? "transcript" : time >= 2.15 ? "recognition" : "audio"
      if (section.dataset.cue !== cue) section.dataset.cue = cue
      track.seek(Math.min(149, Math.floor(time * 24)))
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
            <p className="caption-film-credit">AI-generated studio · Synthetic meeting sample</p>
          </div>
          <div className="caption-film-cues" aria-label="Caption Craft workflow">
            <div data-step="audio">
              <h3>From recording to text</h3>
              <p>Find decisions in a recording without replaying the whole meeting.</p>
            </div>
            <div data-step="recognition">
              <h3>Speech recognition</h3>
              <p>Whisper turns the sample audio into readable text.</p>
            </div>
            <div data-step="transcript">
              <h3>Actual local Whisper transcript</h3>
              <blockquote>{captionSample.transcript}</blockquote>
            </div>
            <div data-step="notes">
              <h3>Meeting notes</h3>
              <p>{friday}. Deadline mentioned: {deadline}.</p>
              <p className="caption-film-note">Hand-prepared from the sample. The action needs audio review.</p>
            </div>
            <div data-step="context">
              <h3>Find context · {deadline}</h3>
              <blockquote>{captionSample.transcript.split(". ").at(-1)}</blockquote>
              <p className="caption-film-note">Whisper heard “end” for “send”. Review the audio.</p>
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
      <span id="caption-process" className="caption-film-anchor" style={{ insetBlockStart: "calc(var(--caption-run) * .63)" }} />
      <span id="caption-implementation" className="caption-film-anchor" style={{ insetBlockStart: "calc(var(--caption-run) * .82)" }} />
      <span id="workspace-return" className="caption-film-anchor" style={{ insetBlockStart: "var(--caption-run)" }} />
    </section>
  )
}
