import { clamp } from "./camera"
import { smoothCue } from "./openingTimeline"

export const studioStops = ["skills", "skill-terrain", "skill-web", "skill-speech", "monitor"] as const

export function studioTimeline(scroll: number, marks: readonly number[], fieldStart: number, height: number) {
  let index = 0
  for (let i = 1; i < marks.length; i++) {
    if (scroll + 0.65 >= marks[i]) index = i
  }

  const start = marks[index]
  const end = marks[index + 1] ?? fieldStart
  const progress = clamp((scroll - start) / Math.max(1, end - start))
  // The screen stations change independently from the camera. Start the
  // dolly after the full studio hold, then use one acceleration curve.
  const startDolly = marks[1]
  const travel = clamp((scroll - startDolly) / Math.max(1, marks[4] - startDolly))
  // Keep the screen within its reading area while the project caption is
  // present. The remaining distance belongs to the uncaptioned bezel shot.
  const approach = travel ** 3
  const arrival = smoothCue(-0.27, 0, (scroll - marks[0]) / height)
  const leaving = index === 4
    ? smoothCue(0.22, 0.34, progress)
    : index === 3 ? smoothCue(0.36, 0.54, progress)
    : smoothCue(0.55, 0.77, progress)
  const opacity = arrival === 1 ? 1 - leaving : 0
  const screenOpen = index === 3 ? smoothCue(0.65, 0.97, progress) : index === 4 ? 1 : 0
  const screenShade = index > 0 && index < 4 ? (1 - smoothCue(0, .16, progress)) * .62
    + (index < 3 ? smoothCue(.77, 1, progress) * .62 : 0)
    : index === 0 ? smoothCue(.77, 1, progress) * .62 : 0
  return { index, progress, approach, arrival, opacity, screenOpen, screenShade }
}
