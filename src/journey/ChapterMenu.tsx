import { useRef, useState, useLayoutEffect } from "react"

import { chapterFor, chapters, rememberChapter } from "../data/chapters"

import { fieldReveal, type StoryFrame } from "./openingTimeline"

import { startDirector, position } from "./director"

export type ShotPosition = {id: string; end: string; fraction: number}
const ends: Record<string,string> = {
  agronexus: "agro-horizon", terrain: "terrain-end", "caption-craft": "workspace-return", skills: "agronexus",
}

export default function ChapterMenu({ onSlow, shot }: {
  onSlow: () => void
  shot: {current: ShotPosition | null}
}) {
  const later = chapters.findIndex(([id]) => id === "caption-craft")

  const control = useRef<HTMLDetailsElement>(null)

  const [current, setCurrent] = useState(0)

  const slow = useRef(onSlow)

  useLayoutEffect(() => {
    slow.current = onSlow
  })

  useLayoutEffect(() => {
    let anchors: number[] = []

    let last = -1

    let length = 1
    let lastScene = ""
    let secondSchool = Infinity
    const limits: Record<string,number> = {}
    let loaded = false
    const anchor = (id: string) => {
      const el = document.getElementById(id)
      return el ? position(el) : Infinity
    }

    const root = control.current!.closest<HTMLElement>(".journey-book")!

    const meter = root.querySelector<HTMLElement>(".film-progress")

    const update = (changed: boolean, y: number, story: StoryFrame) => {
      if (changed) {
        anchors = chapters.map(([id]) => anchor(id))
        loaded = Number.isFinite(anchors.at(-1))
        length = loaded ? Math.max(1, anchors.at(-1)!) : Math.max(1, root.offsetHeight - innerHeight)
        secondSchool = anchor("happy-valley")
        for (const end of Object.values(ends)) limits[end] = anchor(end)
      }

      const camera = root.dataset.mode === "camera"
      let index = camera ? chapters.findIndex(([id]) => id === chapterFor(story.owner)) : 0
      // Hand over the label with the image, while the final bezel leaves the view.
      if (camera && story.owner === "skills" && story.desk >= fieldReveal) index++
      for (let i = camera ? later : 1; i < anchors.length; i++) {
        if (y + (camera ? 1 : innerHeight * .12) >= anchors[i]) index = i
      }
      if (!camera && loaded && y + innerHeight >= document.documentElement.scrollHeight - 2) index = chapters.length - 1

      const key = chapters[index][0]
      const scene = key === "origins" && y + 1 >= secondSchool ? "happy-valley" : key
      // Save the fraction against the measured geometry, before zoom reflows the document.
      if (camera && loaded) {
        const end = ends[scene]
        shot.current = end ? {id: scene, end, fraction: Math.max(0, Math.min(1,
          (y - anchors[index]) / Math.max(1, limits[end] - anchors[index])))} : null
      }
      if (root.dataset.destination !== scene) root.dataset.destination = scene
      if (changed || scene !== lastScene) {
        for (const [selector, enabled] of [
          [".caption-film", key === "caption-craft"],
          [".valley-copy", key === "terrain"],
          [".milestone-ending", index > later],
        ] as const) {
          const section = root.querySelector<HTMLElement>(selector)
          if (section) section.inert = camera && !enabled
        }
      }

      meter?.style.setProperty(
        "transform",

        "scaleX(" + Math.min(1, Math.max(0, y / length)) + ")",
      )

      if (lastScene === scene || (!loaded && location.hash)) return
      const initial = !lastScene
      lastScene = scene
      rememberChapter(scene)
      if (last !== index) {
        last = index
        setCurrent(index)
      }
      // Ordinary scrolling replaces this entry. Explicit links keep native Back / Forward.
      // Leave deep sub-section links alone on first paint.
      if (!initial && location.hash !== "#" + scene && !root.hasAttribute("data-jumping")) {
        history.replaceState(history.state, "", "#" + scene)
      }
    }

    // Only redirect a deliberate Tab from the background, never scrolling or a dialog.
    function enterScene(event: KeyboardEvent) {
      if (event.key !== "Tab" || event.shiftKey || event.defaultPrevented ||
          document.activeElement !== document.body || !lastScene || lastScene === "intro" ||
          root.dataset.mode !== "camera") return
      const selectors: Record<string,string> = {
        origins: "#akshara .campus-controls button", "happy-valley": "#happy-valley .campus-controls button",
        education: "#vit-vellore .campus-controls button", skills: ".engineering-copy a",
        agronexus: ".agro-case-link", terrain: ".valley-case", "caption-craft": ".caption-film-links button",
        projects: ".ending-projects a", milestones: ".evidence-wall-frame", next: ".ending-links a",
      }
      const first = root.querySelector<HTMLElement>(selectors[lastScene])
      const target = first?.closest("[inert]") ? root.querySelector<HTMLElement>(".ending-step:not([inert])") : first
      if (!target || !target.getClientRects().length) return
      event.preventDefault()
      target.focus({preventScroll:true})
    }
    document.addEventListener("keydown", enterScene)

    function stepWithKeys(event: KeyboardEvent) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      const tag = target?.tagName ?? ""
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target?.isContentEditable) return
      if (event.key !== "j" && event.key !== "k") return
      const idx = Math.max(0, chapters.findIndex(([id]) => id === chapterFor(lastScene || "intro")))
      const nextIdx = event.key === "j"
        ? Math.min(chapters.length - 1, idx + 1)
        : Math.max(0, idx - 1)
      if (nextIdx === idx) return
      const nextId = chapters[nextIdx][0]
      const node = document.getElementById(nextId)
      if (!node) return
      event.preventDefault()
      if (location.hash !== "#" + nextId) history.pushState(history.state, "", "#" + nextId)
      node.scrollIntoView({ behavior: "smooth" })
    }
    document.addEventListener("keydown", stepWithKeys)
    const stop = startDirector(root, update, () => slow.current())

    // Explicit switches are still correct on a restored back/forward-cache page.

    const save = () => {
      if (lastScene) rememberChapter(lastScene)
    }

    window.addEventListener("pagehide", save)

    return () => {
      document.removeEventListener("keydown", enterScene)
      document.removeEventListener("keydown", stepWithKeys)
      stop()

      window.removeEventListener("pagehide", save)
    }
  }, [later, shot])

  const [, number, name] = chapters[current]

  const close = () => {
    control.current!.open = false
  }

  const prevChapter = current > 0 ? chapters[current - 1] : null
  const nextChapter = current < chapters.length - 1 ? chapters[current + 1] : null

  const jumpTo = (id: string) => {
    close()
    requestAnimationFrame(() => {
      const target = document.getElementById(id)
      if (target) {
        target.tabIndex = -1
        target.focus({ preventScroll: true })
      }
    })
  }

  return (
    <div className="chapter-nav-group">
      <details
        className="chapter-menu"
        ref={control}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) close()
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            close()

            control.current?.querySelector("summary")?.focus()
          }
        }}
      >
        <summary aria-label={number + " / " + chapters.length + " " + name + ", chapters"}>
          <span>{number} / {chapters.length}</span> <span>{name}</span>{" "}
          <span className="menu-chevron" aria-hidden="true" />
        </summary>
        <ol aria-label="Chapter links">
          {chapters.map(([id, n, title], i) => (
            <li key={id}>
              <a
                href={"#" + id}
                aria-current={i === current ? "location" : undefined}
                onClick={() => jumpTo(id)}
              >
                <span>{n}</span>
                {title}
              </a>
            </li>
          ))}
        </ol>
      </details>
      <div className="chapter-step-btns" aria-label="Step chapters">
        <a
          href={prevChapter ? "#" + prevChapter[0] : "#intro"}
          aria-disabled={!prevChapter}
          aria-label={prevChapter ? `Previous chapter: ${prevChapter[2]}` : "At first chapter"}
          tabIndex={prevChapter ? 0 : -1}
          title="Previous chapter (K)"
        >
          ↑
        </a>
        <a
          href={nextChapter ? "#" + nextChapter[0] : "#next"}
          aria-disabled={!nextChapter}
          aria-label={nextChapter ? `Next chapter: ${nextChapter[2]}` : "At last chapter"}
          tabIndex={nextChapter ? 0 : -1}
          title="Next chapter (J)"
        >
          ↓
        </a>
      </div>
    </div>
  )
}
