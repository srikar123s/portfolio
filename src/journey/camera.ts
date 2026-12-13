// All measurements are in the 1536 × 1024 workspace master. The three
// plates share one camera; higher-resolution inserts never follow scroll
// on independent timelines.
export const desk = { x: 0, y: 0, width: 1536, height: 1024 }
export const opening = { x: 865.5, y: 534, width: 153, height: 102 }
const closeScale = opening.width / 630
export const mat = {
  x: opening.x - 77 * closeScale,
  y: opening.y - 77 * closeScale,
  width: 782 * closeScale,
  height: 582 * closeScale,
}

export function clamp(value: number) {
  return Math.max(0, Math.min(1, value))
}

function ease(start: number, end: number, value: number) {
  const t = clamp((value - start) / (end - start))
  return t * t * (3 - 2 * t)
}

export function cameraAt(progress: number, width: number, height: number) {
  const p = clamp(progress)
  const wide = Math.max(width / desk.width, height / desk.height)
  const through =
    Math.max(width / opening.width, height / opening.height) * 1.025
  const scale = wide * Math.pow(through / wide, ease(0.11, 0.97, p))
  const cx = opening.x + opening.width / 2
  const cy = opening.y + opening.height / 2
  // Early in the dolly the bevel stays on the right third; it arrives on
  // axis before the plane crosses the viewport.
  const center = ease(0.44, 0.81, p)
  const left = (width - desk.width * wide) / 2
  const top = (height - desk.height * wide) / 2
  return {
    scale,
    x: (cx * wide + left) * (1 - center) + (width / 2) * center - cx * scale,
    y: (cy * wide + top) * (1 - center) + (height / 2) * center - cy * scale,
    matOpacity: ease(0.24, 0.52, p),
    paperOpacity: ease(0.55, 0.78, p),
    shot:
      p >= 0.93
        ? "reveal"
        : p >= 0.76
          ? "alignment"
          : p >= 0.25
            ? "approach"
            : "wide",
  }
}
