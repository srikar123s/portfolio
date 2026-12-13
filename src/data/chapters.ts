export const chapters = [
  ["intro", "01", "This is me"],
  ["origins", "02", "Origins"],
  ["education", "03", "Education"],
  ["skills", "04", "Learning to create"],
  ["agronexus", "05", "AgroNexus AI"],
  ["terrain", "05", "Digital Twin"],
  ["caption-craft", "05", "Caption Craft"],
  ["projects", "05", "All projects"],
  ["milestones", "06", "Milestones"],
  ["next", "07", "What comes next"],
] as const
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
      chapters.some(([name]) => name === id)
    )
      return "/journey#" + id
  } catch {
    /* The unqualified URL always starts at the opening. */
  }
  return "/journey"
}
