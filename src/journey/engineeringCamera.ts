import { smoothCue } from "./openingTimeline"

// Dimensions of the visible panel in the 1536 × 1024 desk photograph.
export const deskPanel = {
  left: 491 / 1536,
  top: 229 / 1024,
  width: 673 / 1536,
  height: 351 / 1024,
}

export const panelAspect = (deskPanel.width * 1.5) / deskPanel.height
export const farmFocus = (compact: boolean) => (compact ? 0.68 : 0.5)

export function engineeringCameraAt(
  progress: number,
  width: number,
  height: number,
  compact: boolean,
  nav = 0,
) {
  const approach = smoothCue(0.12, 1, progress)
  const farmWidth = Math.max(width, panelAspect * (height - nav)) + 2
  const limit = (farmWidth - width) / (2 * farmWidth)
  const focus = Math.min(farmFocus(compact), 0.5 + limit)
  const targetY = (height + nav) / 2
  const plateWidth = compact ? width * 1.12 : Math.max(width, 1.5 * height)
  const plateHeight = plateWidth / 1.5
  const centerX =
    (deskPanel.left + deskPanel.width * focus) * plateWidth
  const centerY = (deskPanel.top + deskPanel.height / 2) * plateHeight
  const startX = (width - plateWidth) / 2
  const startY = height * (compact ? 0.42 : 0.5) - plateHeight / 2
  const scale = Math.pow(farmWidth / (plateWidth * deskPanel.width), approach)

  const x = startX + centerX + (width / 2 - startX - centerX) * approach - centerX * scale
  const y = startY + centerY + (targetY - startY - centerY) * approach - centerY * scale
  return {
    plateWidth, scale, x, y,
    farmWidth, limit, focus,
    panelX: x + scale * plateWidth * deskPanel.left,
    panelY: y + scale * plateHeight * deskPanel.top,
    panelScale: scale * plateWidth * deskPanel.width / farmWidth,
  }
}
