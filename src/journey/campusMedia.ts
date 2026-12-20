import { sitePath } from "../navigation"

export const campusClips = ["akshara", "happy-valley", "vit-block"] as const
export const campusScenes = [...campusClips, "library"] as const
export type CampusScene = (typeof campusScenes)[number]
export type CampusClip = (typeof campusClips)[number]
export type CampusTier = "mobile" | "standard" | "1080" | "4k"

export const campusFile = (file: string) => sitePath("/journey/education/" + file)

export const campusPhotos = {
  akshara: { width: 1400, height: 614,
    alt: "Akshara School's low, light-coloured building and signed entrance." },
  "happy-valley": { width: 783, height: 255,
    alt: "The long, symmetrical Happy Valley School facade with hills behind it." },
  "vit-block": { width: 1024, height: 656,
    alt: "The Dr. M.G.R. Block facade beyond the circular fountain courtyard." },
} as const
