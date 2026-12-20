import { useRef, useState, useLayoutEffect } from "react"

import { chapters, rememberChapter } from "../data/chapters"

import { terrainBlendAt } from "./terrainCamera"

import { startDirector, position } from "./director"
import { openingStops, openingTimeline } from "./openingTimeline"

export default function ChapterMenu({ onSlow }: { onSlow: () => void }) {
  const control = useRef<HTMLDetailsElement>(null)

  const [current, setCurrent] = useState(0)

  const slow = useRef(onSlow)

  useLayoutEffect(() => {
    slow.current = onSlow
  })

  useLayoutEffect(() => {
    let anchors: number[] = []
    let openingMarks: number[] = []

    let ridge = Infinity

    let last = -1

    let length = 1

    const root = control.current!.closest<HTMLElement>(".journey-book")!

    const meter = root.querySelector<HTMLElement>(".film-progress")

    const update = (changed: boolean, y: number) => {
      if (changed) {
        length = Math.max(1, root.offsetHeight - innerHeight)

        const horizon = document.getElementById("agro-horizon")

        ridge =
          root.dataset.mode === "camera" && horizon
            ? position(horizon)
            : Infinity

        anchors = chapters.map(([id]) => {
          const el = document.getElementById(id)

          return el ? position(el) : Infinity
        })
        openingMarks = openingStops.flatMap(id => {
          const element = document.getElementById(id)
          return element ? [position(element)] : []
        })
      }

      let index = 0

      for (let i = 1; i < anchors.length; i++) {
        const atValley =
          chapters[i][0] === "terrain" &&
          Number.isFinite(ridge) &&
          terrainBlendAt(y, ridge, anchors[i], innerHeight * 0.72) >= 0.5

        if (atValley || y + innerHeight * 0.12 >= anchors[i]) index = i
      }
      if (root.dataset.mode === "camera" && openingMarks.length === openingStops.length && y < anchors[3] - 1) {
        const { index: shot } = openingTimeline(y, openingMarks, anchors[3])
        index = shot < 2 ? 0 : shot < 4 ? 1 : 2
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
  }, [])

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
