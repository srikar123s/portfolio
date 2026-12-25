import { clamp } from "./camera"

export const agroFrameRate = 24
export const agroLastFrame = 219
const entryHold = 0.05

export const agroStages = [
  {
    frame: 0,
    label: "Planting",
    text: "Screen crop options using district, season and available soil evidence.",
  },
  {
    frame: 39,
    label: "Green growth",
    text: "Combine seasonal climate context and agronomic rules to rank eligible crops.",
  },
  {
    frame: 139,
    label: "Golden maturity",
    text: "Keep a record of cultivation tasks and field observations.",
  },
  {
    frame: 176,
    label: "Harvest",
    text: "Link harvest observations to planting decisions. My capstone work focused on ADIE-1 and harvest feedback.",
  },
] as const

export const agroMedia = {
  opening: "/journey/agronexus/rice-entry.webp",
  harvest: "/journey/agronexus/rice-harvest.webp",
  video: "/journey/agronexus/rice-lifecycle.mp4",
  compact: "/journey/agronexus/rice-lifecycle-mobile.mp4",
  openingAlt:
    "Illustrative rice seedlings being transplanted into a flooded field below hazy hills.",
  harvestAlt:
    "Illustrative harvesters working in a golden rice field beneath distant hills.",
}

export function agroFrameAt(progress: number) {
  return Math.round(
    clamp((progress - entryHold) / (1 - entryHold)) * agroLastFrame,
  )
}

export function agroProgressAt(frame: number) {
  return entryHold + (frame / agroLastFrame) * (1 - entryHold)
}

export function agroStageAt(frame: number) {
  for (let index = agroStages.length - 1; index > 0; index--) {
    if (frame >= agroStages[index].frame) return index
  }
  return 0
}

// Keep a single paused decoder. While it seeks, retain the displayed image and
// replace intermediate requests with the latest scroll position.
export function attachAgroFilm(
  video: HTMLVideoElement,
  showFrame: (frame: number, decoded: boolean) => void,
) {
  let requested: number | null = null
  let displayed = -1
  let revealed = false
  let failed = video.error !== null

  function update() {
    if (requested === null) return
    if (!revealed || failed) showFrame(requested, false)
    if (failed) return
    if (video.seeking) return
    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      const actual = Math.min(
        agroLastFrame,
        Math.floor(video.currentTime * agroFrameRate + 0.01),
      )
      if (actual === requested || revealed) {
        if (displayed !== actual) showFrame(actual, true)
        displayed = actual
        revealed = true
      }
      if (actual === requested) return
    }
    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
      const time = requested === 0 ? 0 : (requested + 0.25) / agroFrameRate
      if (Math.abs(video.currentTime - time) > 0.001) video.currentTime = time
    }
  }

  function fail() {
    failed = true
    if (requested !== null) showFrame(requested, false)
  }

  video.addEventListener("loadeddata", update)
  video.addEventListener("loadedmetadata", update)
  video.addEventListener("seeked", update)
  video.addEventListener("error", fail)

  return {
    seek(frame: number) {
      requested = frame
      update()
    },
    dispose() {
      video.removeEventListener("loadeddata", update)
      video.removeEventListener("loadedmetadata", update)
      video.removeEventListener("seeked", update)
      video.removeEventListener("error", fail)
    },
  }
}
