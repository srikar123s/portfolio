// One passive native scroll source. Measure dirty geometry before any scene

// writes. An idle page never requests another frame.

type Shot = {
  section: Element

  measure: () => void

  paint: () => void

  top: number

  bottom: number

  dirty: boolean
}

const shots = new Set<Shot>()

let active: (() => void) | undefined

export function registerShot(
  section: Element,

  measure: () => void,

  paint: () => void,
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

  update: (remeasure: boolean) => void,

  downgrade: () => void,
) {
  let frame = 0,
    previous = 0,
    dirty = true,
    scrolling = false

  let samples: number[] = []

  let mode = root.dataset.mode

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

    dirty = false

    const visible: Shot[] = []

    for (const shot of shots) {
      if (changed) {
        const rect = shot.section.getBoundingClientRect()

        shot.top = scrollY + rect.top

        shot.bottom = scrollY + rect.bottom

        shot.dirty = true
      }

      if (scrollY + innerHeight + 96 < shot.top || scrollY - 96 > shot.bottom)
        continue

      if (shot.dirty) {
        shot.measure()

        shot.dirty = false
      }

      visible.push(shot)
    }

    update(changed)

    for (const shot of visible) shot.paint()
  }

  function schedule() {
    if (!dirty && !frame && !document.hidden) frame = requestAnimationFrame(run)
  }

  // React can mount the next chapter earlier in the same animation frame.

  // A geometry read in that frame would force the browser to lay it out.

  // Reobserve to get a post-layout sample even when the root size is unchanged.

  const refresh = () => {
    dirty = true

    cancelAnimationFrame(frame)

    frame = 0

    observer.unobserve(root)

    observer.observe(root)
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

  const observer = new ResizeObserver(() => {
    dirty = true

    cancelAnimationFrame(frame)

    run(performance.now())
  })

  active = refresh

  observer.observe(root)

  window.addEventListener("scroll", scroll, { passive: true })

  window.addEventListener("resize", refresh)

  document.addEventListener("visibilitychange", visibility)

  document.addEventListener("close", refresh, true)

  document.fonts.addEventListener("loadingdone", refresh)

  return () => {
    active = undefined

    cancelAnimationFrame(frame)

    observer.disconnect()

    window.removeEventListener("scroll", scroll)

    window.removeEventListener("resize", refresh)

    document.removeEventListener("visibilitychange", visibility)

    document.removeEventListener("close", refresh, true)

    document.fonts.removeEventListener("loadingdone", refresh)
  }
}
