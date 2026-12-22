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
