import { useContext, useLayoutEffect, useRef, useState } from "react"
import { captionSample } from "../data/captionCraft"
import { projectPath, sitePath } from "../navigation"
import { position, registerShot } from "./director"
import { Quality, Screen } from "./Screen"
import { connectValley as connectScrollVideo } from "./valleyTimeline"
import "./captionFilm.css"

const source = (file: string) => sitePath("/journey/caption-craft/" + file)
const evidence = projectPath("caption-craft") + "#caption-evidence"
const stillFrames = [0, 48, 96, 144, 149]
const panelNames = ["Transcript", "Meeting notes", "Find context"] as const

function SamplePanel() {
  const [selection, select] = useState<number | null>(null)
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
            onClick={() => select(selection === index ? null : index)}>{name}</button>
        ))}
      </fieldset>
      <div className="caption-film-default" hidden={selection !== null}>
        <div className="caption-default-transcript">
          <p className="caption-film-label">Actual local Whisper transcript</p>
          <blockquote>{captionSample.transcript}</blockquote>
          <p className="caption-film-note">The synthetic speaker said “send”. Whisper heard “end”.</p>
        </div>
        <div className="caption-default-notes">
          <p className="caption-film-label">Hand-prepared notes from the sample</p>
          <dl>{captionSample.fields.filter(({ label }) => label !== "Owner").map(({ label, value }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}</dl>
        </div>
        <div className="caption-default-context">
          <p className="caption-film-label">Find context · Thursday</p>
          <blockquote>{sentences.find((sentence) => sentence.includes("Thursday"))}</blockquote>
          <p className="caption-film-note">Select Find context to search the saved transcript.</p>
        </div>
      </div>
      {selection === 0 && (
        <>
          <p className="caption-film-label">Actual local Whisper transcript</p>
          <blockquote>{captionSample.transcript}</blockquote>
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
  const [compact] = useState(() => detail === "low" || matchMedia("(max-width: 55em)").matches)

  useLayoutEffect(() => {
    const surface = layer.current!
    const section = surface.closest<HTMLElement>("#caption-craft")!
    const end = section.querySelector<HTMLElement>("#workspace-return")!
    const stills = Array.from(surface.querySelectorAll("img"))
    const demo = section.querySelector<HTMLElement>(".caption-film-demo")!
    let start = 0
    let span = 1
    for (const still of stills) void still.decode().catch(() => {})
    const track = connectScrollVideo(video.current!, (frame, decoded) => {
      if (surface.dataset.frame !== String(frame)) surface.dataset.frame = String(frame)
      const still = frame >= 149 ? 4 : Math.floor(frame / 48)
      stills.forEach((image, index) => { image.hidden = index !== still })
      surface.dataset.medium = decoded ? "video" : "still"
    })
    const unregister = registerShot(section, () => {
      start = position(section)
      span = Math.max(1, position(end) - start)
    }, (y) => {
      const time = Math.min(8, Math.max(0, 8 * (y + 0.75 - start) / span))
      const reading = time >= 6.08
      section.toggleAttribute("data-reading", reading)
      section.toggleAttribute("data-notes", time >= 6.7)
      section.toggleAttribute("data-context", time >= 7.3)
      demo.inert = !reading
      section.style.setProperty("--caption-reveal", String(Math.min(1, Math.max(0, (time - 6.08) / 0.22))))
      track.seek(Math.min(149, Math.floor(time * 24)))
    })
    return () => { unregister(); track.dispose() }
  }, [])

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
  return (
    <section id="caption-craft" className="caption-film" tabIndex={-1} aria-labelledby="caption-title">
      <div className="caption-film-viewport">
        <Screen overscan="520px">
          <StudioMedia />
        </Screen>
        <div className="caption-film-interface">
          <div className="caption-film-title">
            <h2 id="caption-title">Caption <em>Craft</em></h2>
            <p>AI-generated studio · Synthetic meeting sample</p>
            <a href="#caption-process">View the sample ↓</a>
          </div>
          <div className="caption-film-content">
            <SamplePanel />
            <div className="caption-film-links">
              <a href={evidence}>Case study and sample audio ↗</a>
              <a href="#projects">Project gallery ↓</a>
            </div>
          </div>
        </div>
      </div>
      <span id="caption-process" className="caption-film-anchor" style={{ insetBlockStart: "calc(var(--caption-run) * .79)" }} />
      <span id="caption-implementation" className="caption-film-anchor" style={{ insetBlockStart: "calc(var(--caption-run) * .87)" }} />
      <span id="workspace-return" className="caption-film-anchor" style={{ insetBlockStart: "var(--caption-run)" }} />
    </section>
  )
}
