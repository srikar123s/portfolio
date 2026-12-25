import { useVideoRelease } from "./useVideoRelease"
import { useLayoutEffect, useRef, type RefObject } from "react"
import { sitePath } from "../navigation"
import { position, registerShot } from "./director"
import type { StoryFrame } from "./openingTimeline"
import { connectValley, valleyFrame, valleyStages, valleyStep } from "./valleyTimeline"

export const valleyAsset = (name: string) => sitePath("/journey/digital-twin/" + name)

export default function TerrainFilm({
  entry,
  compact,
}: {
  entry: RefObject<HTMLElement | null>
  compact: boolean
}) {
  const layer = useRef<HTMLDivElement>(null)
  const film = useRef<HTMLVideoElement>(null)
  useVideoRelease(film)

  useLayoutEffect(() => {
    const surface = layer.current!
    const section = entry.current!
    const end = section.querySelector<HTMLElement>("#terrain-end")!
    const cues = section.querySelectorAll<HTMLElement>(".valley-cues li")
    const stills = surface.querySelectorAll("img")
    let start = 0, length = 1, step = -1

    for (const still of stills) void still.decode?.().catch(() => {})

    const decoder = connectValley(film.current!, (frame, decoded) => {
      const next = valleyStep(frame)
      if (step !== next) {
        step = next
        cues.forEach((cue, i) => { cue.hidden = i !== step })
        stills.forEach((still, i) => { still.hidden = i !== step })
      }
      const mode = decoded ? "video" : "still"
      if (surface.dataset.medium !== mode) surface.dataset.medium = mode
      if (surface.dataset.frame !== String(frame)) surface.dataset.frame = String(frame)
    })

    function measure() {
      start = position(section)
      length = Math.max(1, position(end) - start)
    }
    function paint(y: number, story: StoryFrame) {
      decoder.seek(story.owner === "terrain" ? valleyFrame((y + 0.75 - start) / length) : null)
    }
    const stop = registerShot(section, measure, paint)
    return () => {
      stop()
      decoder.dispose()
    }
  }, [entry])

  return (
    <div className="terrain-valley-layer" ref={layer} aria-hidden="true">
      {valleyStages.map(({ title }, i) => (
        <img key={title} src={valleyAsset("stage-" + (i + 1) + ".webp")}
          alt="" hidden={i !== 0} decoding="sync" width="1280" height="720" />
      ))}
      <video ref={film} muted playsInline disablePictureInPicture preload="auto"
        src={valleyAsset(compact ? "valley-mobile.mp4" : "valley.mp4")} />
    </div>
  )
}
