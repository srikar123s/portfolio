import { clamp } from "./camera"
import { monitorPlane } from "./creatorCamera"

export const fieldInset = (1 - monitorPlane.height / monitorPlane.width) * 50

export function agroHandoffAt(progress: number) {
  const p = clamp(progress)
  const travel = p * p * (3 - 2 * p)
  const scale = (0.92 + 0.08 * travel) / monitorPlane.width
  return {
    scale,
    x: (0.5 - monitorPlane.left - monitorPlane.width / 2) * scale,
    y: (0.5 - monitorPlane.top - monitorPlane.height / 2) * scale,
    inset: fieldInset * travel,
  }
}
