import { useEffect, useState, useLayoutEffect } from "react"

import CreatorChapter from "./CreatorChapter"

import TerrainAtlas from "./TerrainChapter"

import CaptionChapter from "./CaptionChapter"

import ProjectDirectory from "../components/ProjectDirectory"

import ClosingChapter from "./ClosingChapter"

import { scrollToFragment } from "../navigation"

// Mount in reading order. A bookmark or an explicit jump always takes priority.

const finalStage = 5

export default function LaterChapters({ moving }: { moving: boolean }) {
  const [stage, setStage] = useState(() => (location.hash ? finalStage : 0))

  useEffect(() => {
    if (stage === finalStage) return

    const jump = () => setStage(finalStage)

    window.addEventListener("hashchange", jump)

    const id = requestAnimationFrame(() =>
      setStage((s) => Math.min(s + 1, finalStage)),
    )

    return () => {
      cancelAnimationFrame(id)

      window.removeEventListener("hashchange", jump)
    }
  }, [stage])

  useLayoutEffect(() => {
    if (stage !== finalStage || !location.hash) return

    const hash = location.hash

    scrollToFragment()

    const y = scrollY

    let cancelled = false

    document.fonts.ready.then(() => {
      if (!cancelled && location.hash === hash && Math.abs(scrollY - y) < 4)
        scrollToFragment()
    })

    return () => {
      cancelled = true
    }
  }, [stage])

  return (
    <>
      {stage >= 1 && <CreatorChapter moving={moving} />}
      {stage >= 2 && <TerrainAtlas />}
      {stage >= 3 && <CaptionChapter moving={moving} />}
      {stage >= 4 && (
        <div className="journey-bar-width">
          <ProjectDirectory scenes />
        </div>
      )}
      {stage === finalStage && <ClosingChapter moving={moving} />}
    </>
  )
}
