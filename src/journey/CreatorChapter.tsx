import { useVideoRelease } from "./useVideoRelease"
import { chapterNumber } from "../data/chapters"
import {
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react"

import { captionSample } from "../data/captionCraft"

import { projectPath, sitePath } from "../navigation"

import AgroNexusChapter from "./AgroNexusChapter"

import EngineeringDesk from "./EngineeringDesk"

import { Quality, Screen } from "./Screen"

import { TerrainIntro } from "./TerrainChapter"

import TerrainFilm from "./TerrainFilm"

import { agroFrameAt, agroMedia, agroStageAt, attachAgroFilm } from "./agroFilm"

import { registerShot } from "./director"

import { engineeringCameraAt, panelAspect } from "./engineeringCamera"

import { fieldReveal, smoothCue, type StoryFrame } from "./openingTimeline"

import "./creator.css"

function useNear(target: RefObject<HTMLElement | null>, margin: string) {
  const [near, setNear] = useState(false)

  useEffect(() => {
    const anchor = target.current

    if (!anchor) return

    const observer = new IntersectionObserver(
      ([record]) => {
        setNear(record.isIntersecting)
      },

      { rootMargin: margin },
    )

    observer.observe(anchor)

    return () => observer.disconnect()
  }, [target, margin])

  return near
}

function CreatorFrame({
  copy,

  farm,

  terrain,
}: {
  copy: RefObject<HTMLElement | null>

  farm: RefObject<HTMLElement | null>

  terrain: RefObject<HTMLElement | null>
}) {
  const detail = useContext(Quality)

  const stage = useRef<HTMLDivElement>(null)

  const field = useRef<HTMLDivElement>(null)

  const film = useRef<HTMLVideoElement>(null)
  useVideoRelease(film)
  const playback = useRef<ReturnType<typeof attachAgroFilm> | null>(null)
  const frame = useRef(0)
  const present = useRef<(frame: number, decoded: boolean) => void>(() => {})

  // The desk already has the exact entry poster. Wait for the field itself
  // to approach before allocating a decoder, keeping VIT's cut independent.
  const fieldNear = useNear(farm, "280px 0px 120px")
  const terrainNear = useNear(terrain, "220px 0px 250px")

  const smallFilm = detail === "low" || matchMedia("(max-width: 55em)").matches

  // Network completion does not guarantee decoded pixels. Warm the hidden

  // desk and the actual selected srcset candidates before the ownership cut.

  useEffect(() => {
    const images = stage.current!.querySelectorAll<HTMLImageElement>(
      ".engineering-desk img, .agro-planting-poster",
    )

    for (const image of images) void image.decode?.().catch(() => {})
  }, [detail])

  useLayoutEffect(() => {
    const visual = stage.current!

    const plate = visual.querySelector<HTMLElement>(".engineering-plate")!

    const aperture = field.current!

    const plane = aperture.querySelector<HTMLElement>(".agro-video-plane")!

    const layout = visual.closest<HTMLElement>(".creator-layout")!

    const caption = copy.current!

    const agroCopy = layout.querySelector<HTMLElement>(".agro-film-copy")!

    const terrainCopy = terrain.current!

    let width = 1,
      height = 1,
      nav = 0,
      compact = false

    function showFrame(frame: number, decoded: boolean) {
      const cue = String(agroStageAt(frame))

      if (layout.dataset.agroCue !== cue) layout.dataset.agroCue = cue

      if (aperture.dataset.mediaFrame !== String(frame))
        aperture.dataset.mediaFrame = String(frame)

      const status = decoded ? "video" : "poster"

      if (aperture.dataset.agroMedia !== status)
        aperture.dataset.agroMedia = status
    }

    present.current = showFrame

    function measure() {
      width = visual.clientWidth

      height = visual.clientHeight

      compact = width / height <= 1.3

      lastProgress = -1
      nav =
        parseFloat(
          getComputedStyle(visual).getPropertyValue("--journey-nav"),
        ) || 0
    }

    let lastPhase = ""
    let lastProgress = -1
    let lastField = -1
    frame.current = -1
    let lastHarvest = -1

    function paint(_y: number, story: StoryFrame) {
      const {
        owner,
        desk: progress,
        field: fieldProgress,
        harvest,
      } = story

      const world = owner === "agronexus" || owner === "terrain"

      const phase = world ? "world" : owner === "skills" ? "desk" : "waiting"

      // The hidden or completed plate must not invalidate the foreground
      // while the terrain decoder and the studio own the screen.
      const look = Math.max(0, Math.min(height * .3, harvest))
      if (lastPhase === phase && lastProgress === progress &&
          lastField === fieldProgress && lastHarvest === look &&
          aperture.dataset.shot === (owner === "terrain" ? "terrain" : harvest >= 0 ? "horizon" : "field")) return
      lastPhase = phase
      lastProgress = progress
      lastField = fieldProgress
      lastHarvest = look

      if (visual.dataset.stage !== phase) visual.dataset.stage = phase

      visual.style.setProperty(
        "--world-grade",

        String(smoothCue(0.68, 1, progress)),
      )

      const deskHold = String(phase === "desk" && progress < 0.31)

      if (visual.dataset.deskHold !== deskHold)
        visual.dataset.deskHold = deskHold

      const opacity = phase === "desk" ? 1 - smoothCue(0.22, 0.5, progress) : 0

      caption.style.setProperty("--engineering-copy", String(opacity))

      caption.toggleAttribute("data-reading-active", opacity > 0.01)

      if (caption.inert !== (opacity <= .01)) caption.inert = opacity <= .01

      // The final harvest frame stays in place while the distant hills lead

      // to the existing terrain handoff. There is no intermediate farm plate.

      const inValley = owner === "terrain"

      terrainCopy.style.setProperty(
        "--terrain-arrival",

        String(inValley ? 1 : 0),
      )

      const filmOpacity =
        owner === "agronexus" || (owner === "skills" && progress >= fieldReveal) ? 1 : 0

      agroCopy.style.setProperty("--agro-opacity", String(filmOpacity))

      agroCopy.toggleAttribute("data-reading-active", filmOpacity > 0.01)

      if (agroCopy.inert !== (filmOpacity <= .01)) agroCopy.inert = filmOpacity <= .01

      const shot = inValley ? "terrain" : harvest >= 0 ? "horizon" : "field"

      if (aperture.dataset.shot !== shot) aperture.dataset.shot = shot

      const target = agroFrameAt(fieldProgress)

      // Project the same full-resolution plane onto the bezel and then the

      // viewport. Scaling down from native delivery avoids magnifying a small

      // composited desk texture or swapping layers at the cut.

      const camera = engineeringCameraAt(progress, width, height, compact, nav)

      const track = compact
        ? Math.min(0.055, 0.5 + camera.limit - camera.focus) *
          smoothCue(0.62, 0.96, fieldProgress)
        : 0

      plane.style.width = camera.farmWidth + "px"

      plane.style.height = camera.farmWidth / panelAspect + "px"

      plane.style.transform = `translate3d(${camera.panelX - track * camera.farmWidth}px,${camera.panelY}px,0) scale(${camera.panelScale})`

      const revealHills = smoothCue(0, height * 0.3, harvest)

      aperture.style.setProperty("--harvest-look", 50 - 42 * revealHills + "%")

      // Returning from a seek must never put a late harvest frame in the bezel.

      aperture.toggleAttribute("data-entry", target === 0)

      if (target !== frame.current) {
        frame.current = target
        if (playback.current) playback.current.seek(target)
        else showFrame(target, false)
      }

      if (world) visual.style.setProperty("--screen-shine", "0")
      else {
        plate.style.width = camera.plateWidth + "px"

        plate.style.transform = `translate3d(${camera.x}px,${camera.y}px,0) scale(${camera.scale})`

        visual.style.setProperty(
          "--screen-shine",

          String(0.25 * (1 - smoothCue(0, 0.69, progress))),
        )
      }
    }

    const stop = registerShot(layout.closest("main")!, measure, paint)

    return () => {
      stop()

      caption.inert = false

      caption.removeAttribute("data-reading-active")

      caption.style.removeProperty("--engineering-copy")

      agroCopy.inert = true

      agroCopy.removeAttribute("data-reading-active")

      terrainCopy.style.removeProperty("--terrain-arrival")
    }
  }, [copy, terrain])

  // Register the camera once. Warming a decoder midway through the desk
  // approach must not tear down its transforms, text or visibility.
  useLayoutEffect(() => {
    const video = film.current
    if (!video) {
      if (frame.current >= 0) present.current(frame.current, false)
      return
    }
    const decoder = attachAgroFilm(video, present.current)
    playback.current = decoder
    if (frame.current >= 0) decoder.seek(frame.current)
    return () => {
      decoder.dispose()
      playback.current = null
    }
  }, [fieldNear, smallFilm])

  return (
    <div className="creator-visual" ref={stage} data-stage="waiting">
      <EngineeringDesk moving />
      <figure className="creator-frame">
        <div
          className="creator-aperture"
          ref={field}
          data-shot="field"
          data-agro-media="poster"
        >
          <div className="creator-world">
            <div className="creator-screen agro-video-plane">
              <img
                className="agro-planting-poster"
                width="1280"
                height="720"
                src={sitePath(agroMedia.opening)}
                alt={agroMedia.openingAlt}
                decoding="sync"
              />
              {fieldNear && ["growth", "golden"].map(stage => (
                <img key={stage} className={"agro-" + stage + "-poster"}
                  src={sitePath("/journey/agronexus/rice-" + stage + ".webp")}
                  width="960" height="540" alt="" />
              ))}
              {fieldNear && (
                <img
                  className="agro-harvest-poster"
                  width="1280"
                  height="720"
                  src={sitePath(agroMedia.harvest)}
                  alt={agroMedia.harvestAlt}
                  decoding="sync"
                />
              )}
              {fieldNear && (
                <video
                  ref={film}
                  src={sitePath(
                    smallFilm ? agroMedia.compact : agroMedia.video,
                  )}
                  muted
                  playsInline
                  preload="auto"
                  aria-hidden="true"
                  width="1280"
                  height="720"
                />
              )}
            </div>
            {terrainNear && <TerrainFilm key={String(smallFilm)} entry={terrain} compact={smallFilm} />}
          </div>
        </div>
      </figure>
    </div>
  )
}

export default function CreatorChapter({ moving }: { moving: boolean }) {

  const copy = useRef<HTMLElement>(null)

  const farm = useRef<HTMLElement>(null)

  const horizon = useRef<HTMLElement>(null)

  const terrain = useRef<HTMLElement>(null)

  return (
    <div className="creator-chapter">
      <div className="creator-layout" data-desk-motion={moving}>
        <div className="creator-copy">
          <section
            id="skills"
            className="engineering-beat"
            tabIndex={-1}
            aria-labelledby="creator-heading"
          >
            {["library", "skill-terrain", "skill-web", "skill-speech"].map(
              (id) => (
                <span
                  className="engineering-bookmark"
                  id={id}
                  key={id}
                  tabIndex={-1}
                />
              ),
            )}
            <header className="engineering-copy journey-copy" ref={copy}>
              <p className="journey-chapter-label">
                <span>{chapterNumber("skills")}</span>Engineering workspace
              </p>
              <h2 id="creator-heading">At the desk.</h2>
              <p className="journey-degree">
                Crop screening, terrain modelling and speech transcription.
              </p>
              <blockquote className="engineering-readable-transcript">
                <p>{captionSample.transcript}</p>
                <p className="engineering-transcript-source">
                  Caption Craft · Transcript of synthetic audio
                </p>
              </blockquote>
              {moving && (
                <div className="journey-actions">
                  <a href="#agronexus">Into the field ↓</a>
                </div>
              )}
            </header>
            {!moving && (
              <>
                <EngineeringDesk moving={false} />
                <ul className="engineering-projects" aria-label="Desk projects">
                  <li>
                    <a href={projectPath("agronexus-ai")}>AgroNexus AI</a>
                  </li>
                  <li>
                    <a href={projectPath("multi-hazard-prediction-system")}>
                      Multi-Hazard Digital Twin
                    </a>
                  </li>
                  <li>
                    <a href={projectPath("caption-craft")}>Caption Craft</a>
                  </li>
                </ul>
              </>
            )}
            <span className="engineering-bookmark" id="monitor" tabIndex={-1} />
          </section>
          <AgroNexusChapter moving={moving} entry={farm} horizon={horizon} />
          <TerrainIntro moving={moving} entry={terrain} />
        </div>
        {moving && (
          <Screen initial={/^#(skills|monitor|agro|terrain|library)/.test(location.hash)} overscan="900px 0px 120px">
            <CreatorFrame
              copy={copy}
              farm={farm}
              terrain={terrain}
            />
          </Screen>
        )}
      </div>
    </div>
  )
}
