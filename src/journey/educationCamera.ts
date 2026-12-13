import { clamp } from "./camera"

export function educationCameraAt(progress: number) {
  const p = Math.min(5, Math.max(0, progress))
  const crossing = clamp((p - 2.34) / 0.56)
  const sweep = crossing * crossing * (3 - 2 * crossing)
  const exit = clamp(p - 4)
  return {
    // A near-plane oak jamb travels left as the camera moves right.
    // Its trailing edge conceals the seam between the two corridor plates.
    classScale: 1.19 - 0.19 * clamp(p / 1.54),
    edge: 122 - 146 * sweep,
    crossing: crossing > 0 && crossing < 1,
    scale: 1.025 + 0.16 * clamp((p - 1.55) / 2.45),
    x: 0.2 - 4.8 * clamp((p - 1.55) / 2.45),
    libraryScale: 1 + 0.08 * exit,
    shot:
      p < 1.55
        ? "classroom"
        : p >= 4
          ? "library"
          : crossing === 1
            ? "university"
            : crossing > 0
              ? "column"
              : p >= 2
                ? "senior-school"
                : "school",
  }
}
