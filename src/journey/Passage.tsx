import { useLayoutEffect, useRef, useState } from "react"

import { AcademicTrack } from "./EducationChapter"

import { asset } from "./WorkspacePlate"

import { registerShot, position } from "./director"

import { opening, clamp } from "./camera"
import { openingStops, openingTimeline, smoothCue } from "./openingTimeline"
import { campusClips, campusScenes, type CampusClip, type CampusScene } from "./campusMedia"

export type Detail = "low" | "medium" | "high"

export const ease = (v: number) => {
  const t = clamp(v)
  return t * t * (3 - 2 * t)
}

type Rect = typeof opening

// Register the physical frame to the furniture while approaching the insert.

// Positions are measured in the master. No layout reads in the scroll loop.

export function project(w: number, h: number, a: Rect, p: number, offset = 0) {
  const start = Math.max(w / 1536, h / 1024)

  const end = Math.max(w / a.width, h / a.height) * 1.001

  const cx = a.x + a.width / 2,
    cy = a.y + a.height / 2

  const advance = ease((p - 0.045) / 0.92)

  const k = Math.pow(end / start, advance)

  const aim = ease((p - 0.085) / 0.68)

  const travel = 1 - aim

  const x =
    w / 2 +
    ((cx - 768) * start + offset) * travel +
    Math.sin(aim * Math.PI) * w * (w < h ? -0.025 : 0.045)

  const y = h / 2 + (cy - 512) * start * travel

  const width = a.width * start * k,
    height = a.height * start * k

  const l = x - width / 2,
    t = y - height / 2

  // Pinhole projection. The far environment travels much less than the near

  // plane as the physical edge leaves the lens, revealing new sightlines.

  // Place the furniture behind the standing mount. Both start in

  // registration. Pin the foot to the desktop as the camera advances.

  const back = 1 / (1 - (1 - 1 / k) * 0.79)

  const depth = 1 - 1 / back

  const focal = Math.max(w, h)

  const tx = (x - w / 2) / back - (cx - 768) * start,
    ty =
      (y - h / 2 + (k - back) * start * a.height * 0.7) / back -
      (cy - 512) * start

  return {
    k,
    x,
    y,
    l,
    t,
    width,
    height,
    start,

    near:
      "perspective(" +
      focal +
      "px) translate3d(" +
      tx +
      "px," +
      ty +
      "px," +
      depth * focal +
      "px)",

    mask:
      "inset(" +
      [t, w - l - width, h - t - height, l]
        .map((n) => Math.max(0, n) + "px")
        .join(" ") +
      ")",
  }
}

export function Passage({
  detail,
  fail,
  timeline,
}: {
  detail: Detail
  fail: () => void
  timeline: boolean
}) {
  const root = useRef<HTMLDivElement>(null)
  const [film, setFilm] = useState<{ scene: CampusScene | null; upcoming: CampusClip | null }>({
    scene: null, upcoming: null,
  })

  useLayoutEffect(() => {
    const stage = root.current!
    const years = stage.closest<HTMLElement>(".early-years")!
    const desk = stage.querySelector<HTMLElement>(".near-room")!
    let stops: HTMLElement[] = []
    let marks: number[] = []
    let copies: (HTMLElement | null)[] = []
    let finish = 1
    let previousY = -1
    let direction = 1
    let scene: CampusScene | null = null
    let upcoming: CampusClip | null = null

    function measure() {
      const y = scrollY
      stops = openingStops.flatMap(id => {
        const element = document.getElementById(id)
        return element ? [element] : []
      })
      marks = stops.map(position)
      copies = stops.map(stop => stop.querySelector<HTMLElement>(".opening-copy"))
      const skills = document.getElementById("skills")
      finish = skills ? position(skills) : y + years.getBoundingClientRect().bottom
    }

    function paint(y: number) {
      if (marks.length < 2) return
      if (y > finish + innerHeight) {
        // The early stage stays available across near jumps into the studio
        // and farm. Its media must still pause on a direct jump past the arc.
        if (scene !== null || upcoming !== null) {
          scene = upcoming = null
          setFilm({ scene, upcoming })
        }
        return
      }
      if (previousY >= 0 && Math.abs(y - previousY) > 3) direction = Math.sign(y - previousY)
      previousY = y

      const cue = openingTimeline(y, marks, finish)
      if (years.dataset.openingShot !== cue.stop) years.dataset.openingShot = cue.stop
      const campus = campusScenes[cue.index - 2] ?? null
      const preloading = cue.index === 1 && cue.progress > .16 ? campusClips[0]
        : cue.index >= 2 && cue.progress > (direction > 0 ? .12 : 0)
          ? campusClips[cue.index - 2 + direction] ?? null : null
      if (scene !== campus || upcoming !== preloading) {
        scene = campus
        upcoming = preloading
        setFilm({ scene, upcoming })
      }

      for (let i = 0; i < copies.length; i++) {
        const copy = copies[i]
        if (!copy) continue
        const visible = i === cue.index && cue.opacity > .01
        if (copy.inert === visible) copy.inert = !visible
        copy.toggleAttribute("data-reading-active", visible)
        copy.style.opacity = visible ? String(cue.opacity) : "0"
      }

      const intro = stops[0]
      // Start uncovering the desk with the first scroll input. Playback
      // continues independently and never gates this transition.
      const cut = cue.stop === "intro" ? 1 - (1 - cue.progress) ** 2 : 1
      intro.style.setProperty("--portrait-cut", String(cut))
      intro.style.setProperty("--portrait-edge", (-4 + 108 * cut) + "%")

      const approach = cue.index === 0 ? 0 : cue.index === 1 ? smoothCue(.13, .98, cue.progress) : 1
      desk.style.transform = `translate3d(${-1.2 * approach}%,0,0) scale(${1 + .035 * approach})`
      const shot = campus ? "classroom" : "desk"
      if (stage.dataset.shot !== shot) stage.dataset.shot = shot
    }

    const stop = registerShot(years.closest("main")!, measure, paint)
    return () => {
      stop()
      delete years.dataset.openingShot
      for (const copy of copies) {
        if (!copy) continue
        copy.inert = false
        copy.style.removeProperty("opacity")
        copy.removeAttribute("data-reading-active")
      }
    }
  }, [])

  return <div className="film-stage passage" ref={root}>
    <div className="near-room">
      <img className="plate" alt="" fetchPriority="low"
        src={asset(detail === "high" ? "desk-wide" : "desk-small")} onError={fail} />
    </div>
    {timeline && <AcademicTrack scene={film.scene} upcoming={film.upcoming} />}
  </div>
}
