import { clamp } from "./camera"

const plateWidth = 1536
const plateHeight = 1024

// Measured inside the physical bezel on the 1536 × 1024 source image.
const bezel = { left: 495, top: 232, width: 669, height: 348 }
export const monitorPlane = {
  left: bezel.left / plateWidth,
  top: bezel.top / plateHeight,
  width: bezel.width / plateWidth,
  height: bezel.height / plateHeight,
}

export function creatorCameraAt(progress: number) {
  const p = clamp(progress)
  const ease = p * p * (3 - 2 * p)
  const scale = 1 + (0.92 / monitorPlane.width - 1) * ease
  return {
    scale,
    x: (0.5 - monitorPlane.left - monitorPlane.width / 2) * scale * ease,
    y: (0.5 - monitorPlane.top - monitorPlane.height / 2) * scale * ease,
    shot: p >= 0.999 ? "monitor" : p > 0 ? "approach" : "desk",
  }
}
