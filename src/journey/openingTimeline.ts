import { clamp } from "./camera"
import { terrainBlendAt } from "./terrainCamera"

export const fieldReveal = .92
export const openingStops = ["intro", "akshara", "happy-valley", "vit-vellore"] as const
export const sceneStops = [...openingStops, "skills", "agronexus", "agro-horizon", "terrain"] as const
export type SceneMarks = Record<typeof sceneStops[number], number>

export function smoothCue(start: number, end: number, progress: number) {
  const ratio = clamp((progress - start) / (end - start))
  return ratio * ratio * (3 - 2 * ratio)
}

// Resolve once per director tick. Decode readiness and preload distance never
// decide who owns a pixel. Fractional anchors can round down in the browser.
export function storyAt(y: number, marks: SceneMarks, height: number) {
  const scroll = y + 0.75
  const span = (from: number, to: number) =>
    clamp((scroll - from) / Math.max(1, to - from))
  let index = 0
  for (let i = 1; i < openingStops.length; i++) {
    if (scroll >= marks[openingStops[i]]) index = i
  }
  const opening = openingStops[index]
  const progress = span(marks[opening], marks[sceneStops[index + 1]])
  const desk = span(marks.skills, marks.agronexus)
  const field = span(marks.agronexus, marks["agro-horizon"])
  const ridge = scroll >= marks["agro-horizon"]
    ? terrainBlendAt(scroll, marks["agro-horizon"], marks.terrain, height * 0.72)
    : 0
  const owner = ridge >= 0.5 ? "terrain"
    : scroll >= marks.agronexus ? "agronexus"
    : scroll >= marks.skills ? "skills" : opening
  return { owner, index, progress, desk, field, ridge, harvest: scroll - marks["agro-horizon"] }
}

// Use a single standby slot. Retain the previous decoder for small reversals
// around a cut. Change neighbors only after entering the next shot.
export function standbyAt(pose: ReturnType<typeof storyAt>, prior: number, direction: number) {
  const { owner, index, progress, desk } = pose
  const last = openingStops.length - 1
  if (owner === "skills") return desk < .5 && (prior === last || direction < 0 || desk < .14) ? last : -1
  if (owner !== openingStops[index]) return -1
  if (index === 0) return progress > .025 || prior === 1 ? 1 : -1
  // Keep the previous shot at a just-crossed edge, then warm the next
  // shot in the actual direction of travel. Ignore tiny reversals.
  const before = progress < .20 || (progress < .80 && (
    (direction < 0 && progress < .67) ||
    (prior === index - 1 && progress < .33)
  ))
  return before ? index - 1 : index < last ? index + 1 : -1
}

export type StoryFrame = ReturnType<typeof storyAt> & { standby: number }
