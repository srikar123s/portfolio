import { clamp } from "./camera"

export function terrainBlendAt(
  scroll: number,
  farmHorizon: number,
  terrainStart: number,
  viewportHeight: number,
) {
  const start = farmHorizon + viewportHeight * 0.44
  const p = clamp((scroll - start) / Math.max(1, terrainStart - start))
  return p * p * (3 - 2 * p)
}
