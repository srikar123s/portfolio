import { clamp } from "./camera"

export const valleyStages = [
  {
    title: "Terrain and elevation",
    text: "SRTM elevation data shows where water can flow downhill.",
  },
  {
    title: "Rain and soil moisture",
    text: "CHIRPS supplies historical rainfall. Live mode samples soil moisture from Open-Meteo.",
  },
  {
    title: "Flood susceptibility",
    text: "The model follows water downhill to find where runoff collects.",
  },
  {
    title: "Landslide susceptibility",
    text: "The model estimates slope stress from saturation, steepness and terrain resistance.",
  },
  {
    title: "Combined risk",
    text: "The two indicators form a relative risk map for comparing locations.",
  },
] as const

// The supplied clip contains exactly 240 video frames. The extra container
// duration comes from audio, which is absent in both web encodes.
const fps = 24
const frameCount = 240

export const valleyFrame = (progress: number) =>
  Math.min(frameCount - 1, Math.floor(clamp(progress) * frameCount))

export const valleyStep = (frame: number) => Math.floor(frame / (2 * fps))

// One paused, scene-local decoder. Only the latest destination survives
// a seek. Do not issue a new seek for every event during fast scrolling.
export function connectValley(
  video: HTMLVideoElement,
  render: (frame: number, decoded: boolean) => void,
) {
  let target = 0
  let visible = false
  let failed = !!video.error
  let shown = -1

  function update() {
    if (!visible) return
    if (failed || !video.readyState || target === 0) {
      render(target, false)
      shown = -1
      if (failed) return
    }
    if (video.seeking || !video.readyState) return
    const actual = Math.floor(video.currentTime * fps + 0.001)
    if (actual === target) {
      if (video.readyState >= 2 && shown !== actual && target > 0) {
        shown = actual
        render(actual, true)
      }
      return
    }
    // Keep copy aligned with the frame reached during continuous scrubbing.
    // After a discontinuous jump, prefer the new stage still to stale video.
    if (Math.abs(target - actual) >= 48) {
      shown = -1
      render(target, false)
    } else if (
      actual > 0 && video.readyState >= 2 && actual !== shown &&
      (shown >= 0 || valleyStep(actual) === valleyStep(target))
    ) {
      shown = actual
      render(actual, true)
    }
    video.currentTime = target === 0 ? 0 : (target + 0.25) / fps
  }

  function onError() {
    failed = true
    update()
  }

  const events = ["loadedmetadata", "loadeddata", "seeked"]
  for (const event of events) video.addEventListener(event, update)
  video.addEventListener("error", onError)

  return {
    seek(frame: number | null) {
      if (frame === null) {
        visible = false
        shown = -1
        return
      }
      if (!visible || Math.abs(target - frame) >= 48) {
        shown = -1
        render(frame, false)
      }
      visible = true
      target = frame
      update()
    },
    dispose() {
      for (const event of events) video.removeEventListener(event, update)
      video.removeEventListener("error", onError)
    },
  }
}
