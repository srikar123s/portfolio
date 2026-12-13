import { useLayoutEffect, useRef, useState } from "react"

import { AcademicTrack } from "./EducationChapter"

import { asset } from "./WorkspacePlate"

import { registerShot, position } from "./director"

import { opening, mat, clamp } from "./camera"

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

  const full = detail !== "low"

  const [travel, setTravel] = useState(
    () => scrollY > 0 || location.hash.length > 1,
  )

  useLayoutEffect(() => {
    if (travel) return

    const begin = () => setTravel(true)

    const timeout = window.setTimeout(begin, 2200)

    window.addEventListener("scroll", begin, { once: true, passive: true })

    return () => {
      clearTimeout(timeout)
      window.removeEventListener("scroll", begin)
    }
  }, [travel])

  useLayoutEffect(() => {
    const stage = root.current!

    const get = (s: string) => stage.querySelector<HTMLElement>(s)!

    const mount = get(".page-mount"),
      near = get(".near-room"),
      far = get(".far-room"),
      leaf = get(".paper-leaf"),
      windowMask = get(".window-mask"),
      pin = get(".frame-pin"),
      edge = get(".close-paper")

    let end = 1,
      w = 1,
      h = 1,
      previous = -1

    function measure() {
      previous = -1
      w = stage.clientWidth
      h = stage.clientHeight

      end = position(document.getElementById("origins")!)

      const scale = Math.max(w / 1536, h / 1024)

      near.style.width = 1536 * scale + "px"

      near.style.height = 1024 * scale + "px"
    }

    function paint() {
      const p = clamp(scrollY / Math.max(1, end))

      if (previous === p) return

      previous = p

      const r = project(
        w,
        h,
        opening,
        p,
        w < h ? Math.min(0, w * 0.23 - (174 * h) / 1024) : 0,
      )

      near.style.transform = r.near

      Object.assign(mount.style, {
        width: r.width + "px",
        height: r.height + "px",
        left: r.l + "px",
        top: r.t + "px",
        visibility: p > 0.65 ? "hidden" : "visible",
      })

      near.style.visibility = p > 0.97 ? "hidden" : "visible"

      Object.assign(edge.style, {
        left: r.l - (opening.x - mat.x) * r.start * r.k + "px",
        top: r.t - (opening.y - mat.y) * r.start * r.k + "px",
        width: mat.width * r.start * r.k + "px",
        height: mat.height * r.start * r.k + "px",
        opacity: String(ease(p / 0.19)),
      })

      const angle = ease((p - 0.33) / 0.31)

      leaf.style.transform =
        "perspective(" +
        Math.max(w, h) * 1.8 +
        "px) rotateY(" +
        -100 * angle +
        "deg)"

      leaf.style.filter = "brightness(" + (1 - 0.44 * angle) + ")"

      windowMask.style.clipPath = r.mask

      windowMask.style.visibility = angle === 0 ? "hidden" : "visible"

      const distance = 1 - ease((p - 0.36) / 0.64)

      const fill = Math.max(r.width / 1.5, r.height)

      const height = Math.max(h, w / 1.5)

      const k = Math.max(Math.min(1, fill / height), 1 - 0.66 * distance)

      far.style.transform =
        "translate3d(" +
        (r.x - w / 2) +
        "px," +
        (r.y - h / 2) +
        "px,0) scale(" +
        k +
        ")"

      far.style.filter = "brightness(" + (1 - 0.48 * (1 - angle)) + ")"

      pin.style.left = r.x + "px"
      pin.style.top = r.y + "px"

      pin.hidden = p > 0.26

      stage.style.setProperty(
        "--read",
        String(1 - ease((p - 0.31) / 0.11) + ease((p - 0.63) / 0.18)),
      )

      stage
        .closest<HTMLElement>(".early-years")!
        .style.setProperty("--arrival", String(ease((p - 0.78) / 0.14)))

      stage.dataset.shot =
        p >= 0.97 ? "classroom" : angle > 0 ? "hinge" : "desk"
    }

    return registerShot(document.querySelector(".early-years")!, measure, paint)
  }, [])

  return (
    <div className="film-stage passage" ref={root}>
      <div className="near-room">
        <img
          className="plate"
          alt=""
          fetchPriority="high"
          src={asset(detail === "high" ? "desk-wide" : "desk-small")}
          onError={fail}
        />
      </div>
      <img
        onError={fail}
        className="close-paper"
        src={travel ? asset("mat-detail") : undefined}
        alt=""
      />
      <div className="window-mask">
        <img
          className="far-room"
          src={
            travel ? asset(full ? "classroom" : "classroom-small") : undefined
          }
          alt=""
          decoding="async"
          onError={fail}
        />
      </div>
      <div className="page-mount" aria-hidden="true">
        <img
          className="paper-leaf"
          onError={fail}
          alt=""
          src={travel ? asset("leaf-light-small") : undefined}
        />
      </div>
      {timeline && <AcademicTrack />}
      <a
        className="frame-pin"
        href="#origins"
        onPointerEnter={() => setTravel(true)}
        onFocus={() => setTravel(true)}
        aria-label="Open the frame and enter Origins"
      >
        <span>+</span>
        <b>Open the frame</b>
      </a>
    </div>
  )
}
