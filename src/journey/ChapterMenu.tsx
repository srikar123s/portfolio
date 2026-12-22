import { useRef, useState, useLayoutEffect } from "react"

import { chapters, rememberChapter } from "../data/chapters"

import type { StoryFrame } from "./openingTimeline"

import { startDirector, position } from "./director"


export default function ChapterMenu({ onSlow }: { onSlow: () => void }) {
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

    const root = control.current!.closest<HTMLElement>(".journey-book")!

    const meter = root.querySelector<HTMLElement>(".film-progress")

    const update = (changed: boolean, y: number, story: StoryFrame) => {
      if (changed) {
        length = Math.max(1, root.offsetHeight - innerHeight)

        anchors = chapters.map(([id]) => {
          const el = document.getElementById(id)

          return el ? position(el) : Infinity
        })
      }

      const key = story.owner === "akshara" || story.owner === "happy-valley"
        ? "origins" : story.owner === "vit-vellore" ? "education" : story.owner
      let index = root.dataset.mode === "camera"
        ? chapters.findIndex(([id]) => id === key) : 0
      // The later document sections retain their usual reading threshold.
      for (let i = root.dataset.mode === "camera" ? later : 1; i < anchors.length; i++) {
        if (y + innerHeight * 0.12 >= anchors[i]) index = i
      }

      meter?.style.setProperty(
        "transform",
        "scaleX(" + Math.min(1, Math.max(0, y / length)) + ")",
      )

      if (last === index) return

      last = index

      setCurrent(index)

      rememberChapter(chapters[index][0])
    }

    const stop = startDirector(root, update, () => slow.current())

    // Explicit switches are still correct on a restored back/forward-cache page.

    const save = () => {
      if (last >= 0) rememberChapter(chapters[last][0])
    }

    window.addEventListener("pagehide", save)

    return () => {
      stop()

      window.removeEventListener("pagehide", save)
    }
  }, [later])

  const [, number, name] = chapters[current]

  const close = () => {
    control.current!.open = false
  }

  return (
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
      <summary aria-label={number + " / 07 " + name + ", chapters"}>
        <span>{number} / 07</span> <span>{name}</span>{" "}
        <span className="menu-chevron" aria-hidden="true" />
      </summary>
      <ol aria-label="Chapter links">
        {chapters.map(([id, n, title], i) => (
          <li key={id}>
            <a
              href={"#" + id}
              aria-current={i === current ? "location" : undefined}
              onClick={() => {
                close()

                requestAnimationFrame(() => {
                  const target = document.getElementById(id)

                  if (target) {
                    target.tabIndex = -1

                    target.focus({ preventScroll: true })
                  }
                })
              }}
            >
              <span>{n}</span>
              {title}
            </a>
          </li>
        ))}
      </ol>
    </details>
  )
}
