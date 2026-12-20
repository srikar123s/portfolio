import { clamp } from "./camera"

export const openingStops = [
  "intro", "workspace", "akshara", "happy-valley", "vit-vellore", "library",
] as const

export function smoothCue(start: number, end: number, progress: number) {
  const ratio = clamp((progress - start) / (end - start))
  return ratio * ratio * (3 - 2 * ratio)
}

export function openingTimeline(scroll: number, marks: readonly number[], end: number) {
  let index = 0
  for (let i = 1; i < marks.length; i++) {
    if (scroll + 0.6 >= marks[i]) index = i
  }
  const start = index === 0 ? Math.max(0, marks[index]) : marks[index]
  const length = Math.max(1, (marks[index + 1] ?? end) - start)
  const progress = clamp((scroll - start) / length)
  // The campus changes on its own anchor. The gap is a quiet shot before the cut.
  const opacity = index === 0 ? 1 - smoothCue(0.24, 0.82, progress)
    : 1 - smoothCue(index === 1 ? 0.64 : 0.69, 0.93, progress)
  return { index, progress, stop: openingStops[index], opacity }
}
