import { clamp } from "./camera"
import { monitorPlane } from "./creatorCamera"

// Inner laptop bezel measured on the centered 3:2 export.
export const laptopPlane = {
  left: 0.46,
  top: 0.286,
  width: 0.354,
  height: 0.334,
}

export function captionCameraAt(progress: number) {
  function ease(start: number, end: number) {
    const p = clamp((progress - start) / (end - start))
    return p * p * (3 - 2 * p)
  }
  function pose(plane: typeof laptopPlane, amount: number) {
    const scale = 1 + (0.84 / plane.width - 1) * amount
    return {
      scale,
      x: (0.5 - plane.left - plane.width / 2) * scale * amount,
      y: (0.15 - 0.5 - (plane.top - 0.5) * scale) * amount,
    }
  }
  return {
    room: pose(laptopPlane, ease(0, 0.45)),
    workspace: pose(monitorPlane, 1 - ease(0.53, 0.98)),
    cut: progress >= 0.49,
  }
}
