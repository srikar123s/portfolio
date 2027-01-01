import {
  lazy,
  Suspense,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react"

import { profile, resumePath } from "../data/profile"

import { position } from "../journey/director"
import { scrollToFragment, sitePath } from "../navigation"



import EducationChapter from "../journey/EducationChapter"

import { CampusPlayback } from "../journey/CampusPlayback"

import RouteLoading from "../components/RouteLoading"
import ChapterMenu, { type ShotPosition } from "../journey/ChapterMenu"
import JourneyChrome from "../journey/JourneyChrome"

import "../journey/journey.css"

import { Passage, type Detail } from "../journey/Passage"

import "../journey/film.css"
import "../journey/opening-continuity.css"
import "../journey/transitions.css"

import { Quality } from "../journey/Screen"

import PortraitOpening from "../journey/PortraitOpening"

const LaterChapters = lazy(() => import("../journey/LaterChapters"))

const motionQuery =
  "(min-width: 22em) and (min-height: 36em) and (prefers-reduced-motion: no-preference)"

const preferenceKey = "portfolio-motion"
const videoQualityKey = "portfolio-video-quality"
type QualityChoice = Detail | "auto" | "4k"

function initialQuality(): QualityChoice {
  try {
    const saved = sessionStorage.getItem(videoQualityKey)
    if (
      saved === "auto" ||
      saved === "low" ||
      saved === "medium" ||
      saved === "high" ||
      saved === "4k"
    )
      return saved
  } catch {
    // Use the default when storage is unavailable.
  }
  return "4k"
}

function readPreference() {
  try {
    return localStorage.getItem(preferenceKey) === "static"
  } catch {
    return false
  }
}

interface Connection extends EventTarget {
  saveData?: boolean

  effectiveType?: string
}

const connection = (navigator as Navigator & { connection?: Connection })
  .connection

function automaticDetail(): Detail {
  if (navigator.hardwareConcurrency <= 4 || connection?.effectiveType === "3g")
    return "low"
  return innerWidth * devicePixelRatio > 1200 ? "high" : "medium"
}

function permitsCamera() {
  return (
    typeof ResizeObserver === "function" &&
    typeof IntersectionObserver === "function" &&
    CSS.supports("selector(:has(*))") &&
    CSS.supports("position", "sticky") &&
    matchMedia(motionQuery).matches &&
    !connection?.saveData &&
    !["slow-2g", "2g"].includes(connection?.effectiveType ?? "")
  )
}

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <span aria-hidden="true" className="journey-arrow">
      {down ? "↓" : "↗"}
    </span>
  )
}

function readingAnchor(headerHeight: number) {

  const landmarks = Array.from(
    document.querySelectorAll<HTMLElement>(
      "#education, .academic-record, #skills, #monitor, #agronexus, .agro-panel, .agro-film-bookmark, #agro-horizon, #terrain, #terrain-layers, #terrain-publication, #caption-craft, #caption-process, #caption-implementation, #workspace-return, #projects, #milestones, #gallery-door, #next",
    ),
  ).reverse()

  return (
    landmarks.find(
      (anchor) => anchor.getClientRects().length > 0 && anchor.getBoundingClientRect().top <= headerHeight + 4,
    )?.id ?? "intro"
  )
}

export default function JourneyPage() {
  const [quality, setQuality] = useState(initialQuality)

  const [automatic, setAutomatic] = useState(automaticDetail)
  const ultraVideo = quality === "4k"
  const detail = quality === "auto" || quality === "4k" ? automatic : quality

  const header = useRef<HTMLElement>(null)

  const story = useRef<HTMLDivElement>(null)

  const [staticMode, setStaticMode] = useState(readPreference)

  const [canMove, setCanMove] = useState(permitsCamera)


  const moving = !staticMode && canMove
  const compactVideo = innerWidth <= 720 || navigator.hardwareConcurrency <= 4 ||
    connection?.effectiveType === "3g"
  const campusTier = !moving ? null : ultraVideo ? "4k"
    : quality === "low" || (quality === "auto" && compactVideo) ? "mobile"
    : quality === "medium" ? "standard" : "1080"

  const pendingAnchor = useRef<string | null>(null)
  const currentShot = useRef<ShotPosition | null>(null)
  const returnShot = useRef<ShotPosition | null>(null)
  function savePlace() {
    const root = story.current!
    const id = root.dataset.destination ?? readingAnchor(header.current!.offsetHeight)
    pendingAnchor.current = id
    if (root.dataset.mode !== "camera") return
    returnShot.current = currentShot.current
  }

  // Stage the below-fold timeline separately from the first text layout.

  // Direct entries must still get all their landmarks in one commit.

  const [timeline, setTimeline] = useState(() => !moving || !!location.hash)

  useLayoutEffect(() => {
    if (timeline) return

    const reveal = () => setTimeline(true)

    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(reveal)
    })

    window.addEventListener("hashchange", reveal)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("hashchange", reveal)
    }
  }, [timeline])

  useLayoutEffect(() => {
    document.title = "A Story in Progress · " + profile.name

    const media = matchMedia(motionQuery)

    let allowed = permitsCamera()

    const update = () => {
      setAutomatic(automaticDetail())
      const next = permitsCamera()

      if (next === allowed) return

      allowed = next

      savePlace()

      setCanMove(next)
    }

    const suspend = () => {
      story.current!.dataset.suspended = String(document.hidden)
    }

    document.addEventListener("visibilitychange", suspend)

    suspend()

    media.addEventListener("change", update)

    connection?.addEventListener("change", update)

    let lastWidth = innerWidth
    let headerFrame = 0

    const sizeHeader = () => {
      const root = story.current!
      // Width changes can move a sticky wall by several screen heights.
      // A change to mobile browser chrome alone should never snap the scroll.
      if (lastWidth !== innerWidth && allowed === permitsCamera() && root.dataset.mode === "camera") {
        const id = root.dataset.destination
        const shot = currentShot.current
        if (id && id !== "intro") {
          const anchor = document.getElementById(id)
          const end = shot && document.getElementById(shot.end)
          if (anchor && shot && end && id === shot.id) {
            const start = position(anchor)
            window.scrollTo({top:start + (position(end)-start)*shot.fraction, behavior:"instant"})
          } else anchor?.scrollIntoView({behavior:"instant"})
        }
      }
      lastWidth = innerWidth
      cancelAnimationFrame(headerFrame)

      headerFrame = requestAnimationFrame(() => {
        const h = header.current!.offsetHeight

        const sticky =
          h < innerHeight * 0.35 && !matchMedia("(max-height:30em)").matches

        // The first hash jump can precede measurement of the wrapped bar.
        // Correct only a target still parked at its original scroll margin.
        const nav = sticky ? h : 0
        const root = story.current!
        const target = location.hash && document.getElementById(location.hash.slice(1))
        const prior = target ? parseFloat(getComputedStyle(root).getPropertyValue("--journey-nav")) : nav
        const docked = target && prior !== nav &&
          Math.abs(target.getBoundingClientRect().top - prior) < 2 &&
          Math.abs(parseFloat(getComputedStyle(target).scrollMarginTop) - prior) < 2

        header.current!.dataset.sticky = String(sticky)
        root.style.setProperty("--journey-nav", nav + "px")
        if (docked) window.scrollBy({top: prior - nav, behavior: "instant"})
      })
    }

    window.addEventListener("resize", sizeHeader)

    window.addEventListener("resize", update)
    const resize = typeof ResizeObserver === "function"
      ? new ResizeObserver(sizeHeader)
      : null

    if (resize) resize.observe(header.current!)
    else sizeHeader()

    if (location.hash) scrollToFragment()

    return () => {
      document.removeEventListener("visibilitychange", suspend)

      media.removeEventListener("change", update)

      connection?.removeEventListener("change", update)

      window.removeEventListener("resize", sizeHeader)

      cancelAnimationFrame(headerFrame)

      window.removeEventListener("resize", update)
      resize?.disconnect()
    }
  }, [])

  useLayoutEffect(() => {
    if (!pendingAnchor.current) return
    // The stills bar and camera bar have different heights. Apply the new
    // margin before restoring the landmark, ahead of ResizeObserver.
    const h = header.current!.offsetHeight
    const sticky = h < innerHeight * 0.35 && !matchMedia("(max-height:30em)").matches
    header.current!.dataset.sticky = String(sticky)
    story.current!.style.setProperty("--journey-nav", (sticky ? h : 0) + "px")
    const anchor = document.getElementById(pendingAnchor.current)
    const restore = anchor?.closest(".terrain-atlas") && !anchor.getClientRects().length
      ? document.getElementById("terrain") : anchor
    const shot = returnShot.current
    const end = shot && document.getElementById(shot.end)
    if (moving && restore && shot?.id === restore.id && end) {
      const start = position(restore)
      window.scrollTo({top: start + (position(end)-start)*shot.fraction, behavior: "instant"})
    } else restore?.scrollIntoView({behavior: "instant"})
    if (moving) returnShot.current = null
    pendingAnchor.current = null
  }, [moving])

  function preferStatic(checked: boolean) {
    if (canMove) {
      savePlace()
    }

    setStaticMode(checked)

    try {
      localStorage.setItem(preferenceKey, checked ? "static" : "system")
    } catch {
      /* The preference still applies to this visit. */
    }
  }

  function visitOpeningStop(event: MouseEvent<HTMLAnchorElement>) {
    if (
      !moving ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    )
      return

    event.preventDefault()

    const hash = event.currentTarget.hash
    const target = document.getElementById(hash.slice(1))!

    if (location.hash !== hash) history.pushState(null, "", hash)

    target.focus({ preventScroll: true })

    const root = story.current!
    if (!("onscrollend" in document)) {
      target.scrollIntoView({behavior: "instant"})
      return
    }
    root.setAttribute("data-jumping", "")
    const settle = () => {
      root.removeAttribute("data-jumping")
      const viewed = root.dataset.destination
      if (viewed && viewed !== hash.slice(1)) history.replaceState(history.state, "", "#" + viewed)
    }
    document.addEventListener("scrollend", settle, {once: true})
    target.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div
      className={"professional journey-book" + (moving ? " immersive" : "")}
      data-detail={detail}
      data-mode={moving ? "camera" : "stills"}
      ref={story}
    >
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <button type="button" className="skip-link" onClick={() => {
        const target = story.current?.dataset.destination ?? "intro"
        const section = document.getElementById(target)
        if (section) {
          section.tabIndex = -1
          section.focus({preventScroll:true})
        }
      }}>Skip to current scene</button>
      <header className="journey-header" ref={header}>
        <nav className="journey-bar" aria-label="Portfolio">
          <a
            className="journey-brand"
            href={sitePath("/")}
            aria-label="Sy. A Story in Progress · Original portfolio"
          >
            <span className="journey-monogram" aria-hidden="true">
              Sy.
            </span>
            <span>A Story in Progress</span>
          </a>
          <ChapterMenu shot={currentShot} onSlow={() => {
            // Starting in UHD must not bypass the sustained-stall safety
            // check. Retrying motion still uses the selected video tier.
            if (!moving || (quality !== "auto" && quality !== "4k")) return
            savePlace()
            setAutomatic("low")
            setStaticMode(true)
          }} />
          <div className="journey-navlinks">
            <a href={sitePath("/")}>Overview</a>
            <a href="#intro" aria-current="page">
              Journey
            </a>
            <a href={sitePath("/projects")}>Projects</a>
            <a href={sitePath(resumePath)} download={profile.resumeFile}>
              Résumé <Arrow />
            </a>
            <a className="journey-contact" href={sitePath("/#contact")}>
              Contact
            </a>
          </div>
          {moving && (
            <select
              aria-label="Graphics quality"
              className="film-quality"
              value={quality}
              onChange={(event) => {
                const next = event.target.value as QualityChoice
                setQuality(next)
                try {
                  sessionStorage.setItem(videoQualityKey, next)
                } catch {
                  // The current selection still applies without storage.
                }
              }}
            >
              <option value="auto">Auto</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High · 1080p</option>
              <option value="4k">4K video</option>
            </select>
          )}
          <label className="journey-preference" title={!canMove ? "Reduced motion, limited data or viewport size selected reading mode." : undefined}>
            <input
              type="checkbox"
              checked={staticMode || !canMove}
              disabled={!canMove}
              title={!canMove ? "Stills are automatic for reduced motion, small windows or limited data" : undefined}
              onChange={(event) => preferStatic(event.target.checked)}
            />{" "}
            {!canMove ? "Auto stills" : "Prefer stills"}
          </label>
        </nav>
        <div aria-hidden="true" className="film-progress" />
      </header>
      <Quality.Provider value={moving ? detail : null}>
        <main
          id="main-content"
          tabIndex={-1}
          onClick={(event) => {
            if (
              !moving ||
              event.defaultPrevented ||
              event.button !== 0 ||
              event.ctrlKey ||
              event.shiftKey ||
              event.altKey ||
              event.metaKey
            )
              return

            const link = (event.target as Element).closest<HTMLAnchorElement>(
              "a.frame-pin[href^='#']",
            )

            const target = link && document.getElementById(link.hash.slice(1))

            if (!link || !target) return

            event.preventDefault()

            if (location.hash !== link.hash)
              history.pushState(null, "", link.hash)

            target.focus({ preventScroll: true })

            target.scrollIntoView({ behavior: "smooth" })
          }}
        >
          <h1 className="sr-only">{profile.name} · A Story in Progress</h1>
          <CampusPlayback tier={campusTier}>
          <div className="early-years">
            {moving && (
              <div className="screen-track">
                <Passage timeline={timeline} />
              </div>
            )}
            <div className="journey-spread">
              <div className="journey-narrative">
                <PortraitOpening
                  key={ultraVideo ? "4k" : "standard"}
                  ultraVideo={ultraVideo}
                  allowVideo={moving}
                  onExplore={visitOpeningStop}
                />
              </div>
            </div>
            {timeline && <EducationChapter moving={moving} />}
          </div>
          </CampusPlayback>
          {timeline && (
            <Suspense
              fallback={location.hash ? <RouteLoading page="journey" /> :
                <p className="journey-bar-width" role="status">
                  Loading the project chapters…{" "}
                  <a href={sitePath("/")}>Go to Overview</a>
                </p>
              }
            >
              <LaterChapters moving={moving} />
            </Suspense>
          )}
        </main>
      </Quality.Provider>
      <footer className="journey-footer">
        <div className="journey-footlinks">
          <a href="#intro">Back to opening ↑</a>
          <a href="#education">Education ↑</a>
          <a href="#skills">Skills ↑</a>
          <a href="#projects">Project collection ↑</a>
          <a href="#milestones">Milestones ↑</a>
          <a href={sitePath("/")}>
            Overview <Arrow />
          </a>
          <a href={sitePath("/#contact")}>Contact</a>
        </div>
      </footer>
      <JourneyChrome moving={moving} />
    </div>
  )
}
