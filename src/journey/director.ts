import { sceneStops, storyAt, type SceneMarks, type StoryFrame } from "./openingTimeline"

// One passive native scroll source. Measure dirty geometry before any scene

// writes. An idle page never requests another frame.

type Shot = {
  section: Element

  measure: () => void

  paint: (scroll: number, story: StoryFrame) => void

  top: number

  bottom: number

  dirty: boolean
}

const shots = new Set<Shot>()

let active: (() => void) | undefined

export function registerShot(
  section: Element,

  measure: () => void,

  paint: (scroll: number, story: StoryFrame) => void,
) {
  const shot = { section, measure, paint, top: 0, bottom: 0, dirty: true }

  shots.add(shot)

  active?.()

  return () => {
    shots.delete(shot)
  }
}

export const position = (el: Element) =>
  scrollY +
  el.getBoundingClientRect().top -
  (parseFloat(getComputedStyle(el).scrollMarginTop) || 0)

export function frameStress(samples: readonly number[]) {
  // An occasional slow decode or a pause between scrolls is insufficient.

  return samples.length >= 24 && samples.filter((t) => t > 40).length >= 18
}

export function startDirector(
  root: HTMLElement,

  update: (remeasure: boolean, scroll: number, story: StoryFrame) => void,

  downgrade: () => void,
) {
  let frame = 0,
    previous = 0,
    dirty = true,
    scrolling = false

  let samples: number[] = []

  const marks = {} as SceneMarks
  let mode = root.dataset.mode
  let stageHeight = innerHeight

  function run(time: number) {
    frame = 0

    if (document.hidden) return

    // A fresh camera attempt must earn its own sample window. Do not

    // include static reading, tab restores or previous slow traversals.

    if (root.dataset.mode !== mode) {
      previous = 0

      samples = []

      mode = root.dataset.mode
    }

    if (scrolling && mode === "camera") {
      const delta = time - previous

      if (delta > 250 || !previous) samples = []
      else samples = [...samples.slice(-23), delta]

      previous = time

      scrolling = false

      if (frameStress(samples)) {
        samples = []

        downgrade()
      }
    }

    const changed = dirty
    const y = scrollY
    const height = innerHeight

    dirty = false

    const visible: Shot[] = []

    for (const shot of shots) {
      if (changed) {
        const rect = shot.section.getBoundingClientRect()

        shot.top = y + rect.top

        shot.bottom = y + rect.bottom

        shot.dirty = true
      }

      if (y + height + 96 < shot.top || y - 96 > shot.bottom)
        continue

      if (shot.dirty) {
        shot.measure()

        shot.dirty = false
      }

      visible.push(shot)
    }

    if (changed) {
      for (const id of sceneStops) {
        const el = document.getElementById(id)
        marks[id] = el ? Math.max(0, position(el)) : Infinity
      }
      stageHeight = root.querySelector<HTMLElement>(".creator-visual")?.clientHeight || height
    }
    const story = storyAt(y, marks, stageHeight)
    if (root.dataset.scene !== story.owner) root.dataset.scene = story.owner
    update(changed, y, story)
    for (const shot of visible) shot.paint(y, story)
  }

  function schedule() {
    if (!frame && !document.hidden) frame = requestAnimationFrame(run)
  }

  const refresh = () => {
    dirty = true
    schedule()
  }

  const scroll = () => {
    scrolling = true

    schedule()
  }

  const visibility = () => {
    previous = 0

    if (document.hidden) {
      cancelAnimationFrame(frame)

      frame = 0
    } else refresh()
  }

  // Older engines use the reading layout. Keep chapter tracking available
  // as deferred sections arrive without requiring either observer API.
  const observer = typeof ResizeObserver === "function" ? new ResizeObserver(refresh) : null
  const changes = !observer && typeof MutationObserver === "function"
    ? new MutationObserver(refresh)
    : null

  active = refresh
  observer?.observe(root)
  changes?.observe(root.querySelector("main")!, {childList: true, subtree: true})
  refresh()

  window.addEventListener("scroll", scroll, { passive: true })

  window.addEventListener("resize", refresh)

  document.addEventListener("visibilitychange", visibility)

  document.addEventListener("close", refresh, true)

  document.fonts.addEventListener("loadingdone", refresh)

  return () => {
    active = undefined

    cancelAnimationFrame(frame)

    observer?.disconnect()
    changes?.disconnect()

    window.removeEventListener("scroll", scroll)

    window.removeEventListener("resize", refresh)

    document.removeEventListener("visibilitychange", visibility)

    document.removeEventListener("close", refresh, true)

    document.fonts.removeEventListener("loadingdone", refresh)
  }
}
