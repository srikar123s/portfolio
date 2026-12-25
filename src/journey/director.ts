import { sceneStops, standbyAt, storyAt, type SceneMarks, type StoryFrame } from "./openingTimeline"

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

// A wheel notch can otherwise apply a large fraction of a camera push in
// one paint. Interpolate only the display position. Never write scrollY,
// queue wheel deltas or carry velocity through a direction change.
export function wheelPosition(current: number, target: number, elapsed: number) {
  const gap = target - current
  if (Math.abs(gap) < 1 || Math.abs(gap) > 180) return target
  const step = Math.min(Math.max(elapsed, 1), 18)
  const speed = Math.max(.46, Math.min(1.04, Math.abs(gap) / 42), Math.abs(gap) / 112)
  return current + Math.sign(gap) * Math.min(Math.abs(gap), speed * step)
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
  let standby = -1
  let displayY = scrollY
  let wheelUntil = 0
  let lastPaint = 0
  let lastDirection = 1
  let extremeY = displayY
  let tracks: [number, number][] = []
  const wheel = (event: WheelEvent) => {
    const coarse = event.deltaMode !== 0 || Math.abs(event.deltaY) >= 35
    wheelUntil = !event.ctrlKey && coarse ? performance.now() + 180 : 0
  }
  const direct = () => { wheelUntil = 0 }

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

    if ((scrolling || displayY !== scrollY) && mode === "camera") {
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
    const target = scrollY
    const height = innerHeight

    dirty = false

    const visible: Shot[] = []

    for (const shot of shots) {
      if (changed) {
        const rect = shot.section.getBoundingClientRect()

        shot.top = target + rect.top

        shot.bottom = target + rect.bottom

        shot.dirty = true
      }

      if (target + height + 96 < shot.top || target - 96 > shot.bottom)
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
      const mark = (id: string) => {
        const node = document.getElementById(id)
        return node ? position(node) : Infinity
      }
      tracks = [
        [marks.skills, marks.agronexus],
        [marks.agronexus, marks["agro-horizon"]],
        [marks.terrain, mark("terrain-end")],
        [mark("caption-craft"), mark("workspace-return")],
        [mark("gallery-door"), mark("next")],
      ]
    }
    // Interpolate only within a pinned track. Cuts, jumps, keyboard,
    // touch, layout changes and reading mode always resolve immediately.
    // Ignore trackpad noise when choosing a standby decoder. A new
    // IntersectionObserver registration is not a jump or a change of intent.
    if (lastDirection * (target - extremeY) > 0) extremeY = target
    if (Math.abs(target - extremeY) >= 24) {
      lastDirection = Math.sign(target - extremeY)
      extremeY = target
    }
    const smooth = mode === "camera" && wheelUntil > time &&
      tracks.some(([start, end]) => target >= start && displayY >= start &&
        target < end && displayY < end)
    const y = smooth ? wheelPosition(displayY, target,
      time - lastPaint > 48 ? 16 : time - lastPaint) : target
    displayY = y
    lastPaint = time
    if (y !== target) schedule()
    const pose = storyAt(y, marks, stageHeight)
    standby = standbyAt(pose, standby, lastDirection)
    const story = { ...pose, standby }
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

  window.addEventListener("wheel", wheel, {passive: true})
  window.addEventListener("keydown", direct)
  window.addEventListener("pointerdown", direct, {passive:true})
  window.addEventListener("hashchange", direct)
  window.addEventListener("scroll", scroll, { passive: true })

  window.addEventListener("resize", direct)
  window.addEventListener("resize", refresh)

  document.addEventListener("visibilitychange", visibility)

  document.addEventListener("close", refresh, true)

  document.fonts.addEventListener("loadingdone", refresh)

  return () => {
    active = undefined

    cancelAnimationFrame(frame)

    observer?.disconnect()
    changes?.disconnect()

    window.removeEventListener("wheel", wheel)
    window.removeEventListener("keydown", direct)
    window.removeEventListener("pointerdown", direct)
    window.removeEventListener("hashchange", direct)
    window.removeEventListener("scroll", scroll)

    window.removeEventListener("resize", direct)
    window.removeEventListener("resize", refresh)

    document.removeEventListener("visibilitychange", visibility)

    document.removeEventListener("close", refresh, true)

    document.fonts.removeEventListener("loadingdone", refresh)
  }
}
