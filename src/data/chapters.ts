const sequence = [
  ["intro", "This is me"],

  ["origins", "Origins"],

  ["education", "Education"],

  ["skills", "Engineering desk"],

  ["agronexus", "AgroNexus AI"],

  ["terrain", "Digital Twin"],

  ["caption-craft", "Caption Craft"],

  ["projects", "All projects"],

  ["milestones", "Milestones"],

  ["next", "What comes next"],
] as const

export const chapters = sequence.map(([id, title], index) =>
  [id, String(index + 1).padStart(2, "0"), title] as const)

export type ChapterId = (typeof chapters)[number][0]
export function chapterNumber(id: ChapterId) {
  return chapters.find(([key]) => key === id)![1]
}

export function chapterFor(id: string) {
  if (id === "akshara" || id === "happy-valley") return "origins"
  if (id === "vit-vellore") return "education"
  if (id === "gallery-door") return "milestones"
  return id
}

const key = "journey-reading-position"

export function rememberChapter(id: string) {
  try {
    sessionStorage.setItem(key, id)
  } catch {
    /* Storage can be disabled. */
  }
}

export function journeyDestination() {
  try {
    const id = sessionStorage.getItem(key)

    if (
      import.meta.env.VITE_JOURNEY_SLICE !== "false" &&
      id && chapters.some(([name]) => name === chapterFor(id))
    )
      return "/journey#" + id
  } catch {
    /* The unqualified URL always starts at the opening. */
  }

  return "/journey"
}
