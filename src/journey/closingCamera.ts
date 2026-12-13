import { clamp } from "./camera"

// Inner opening measured in the 1536 × 1024 gallery master.
const door = {
  left: 718 / 1536,
  right: 1366 / 1536,
  top: 139 / 1024,
  bottom: 842 / 1024,
}
const doorwayHorizon = door.top + (door.bottom - door.top) * 0.4
const doorCenter = (door.left + door.right) / 2
const exteriorHeight = door.bottom - door.top

function ease(value: number) {
  const p = clamp(value)
  return p * p * (3 - 2 * p)
}

export function closingCameraAt(progress: number) {
  const approach = ease(progress / 0.78)
  const swing = ease((progress - 0.045) / 0.46)
  const outside = ease((progress - 0.79) / 0.21)
  const roomScale = 1 + 2.16 * approach
  const roomX =
    doorCenter +
    (0.5 - doorCenter) * approach -
    (0.5 + (doorCenter - 0.5) * roomScale)
  const roomY =
    doorwayHorizon +
    (0.4 - doorwayHorizon) * approach -
    (0.5 + (doorwayHorizon - 0.5) * roomScale)
  const projectX = (x: number) => 0.5 + roomX + (x - 0.5) * roomScale
  const projectY = (y: number) => 0.5 + roomY + (y - 0.5) * roomScale
  const edge = {
    top: clamp(projectY(door.top)),
    right: 1 - clamp(projectX(door.right)),
    bottom: 1 - clamp(projectY(door.bottom)),
    left: clamp(projectX(door.left)),
  }
  const cleared =
    edge.top === 0 && edge.right === 0 && edge.bottom === 0 && edge.left === 0
  function settle(value: number, final: number) {
    return value + (final - value) * outside
  }
  return {
    roomX,
    roomY,
    roomScale,
    edge,
    swing,
    glassAngle: -94 * swing,
    skyX: settle(projectX(doorCenter - exteriorHeight * 0.57), -0.01),
    skyY: settle(projectY(door.top), -0.008),
    skyScale: settle(exteriorHeight * roomScale, 1.02),
    exposure: 0.95 + 0.05 * ease(progress / 0.8),
    shot: cleared ? "horizon" : progress > 0.04 ? "threshold" : "gallery",
  }
}
