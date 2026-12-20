import {
  lazy,
  Suspense,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react"

import { profile, resumePath } from "../data/profile"

import { scrollToFragment, sitePath } from "../navigation"

import { Still } from "../journey/WorkspacePlate"

import EducationChapter from "../journey/EducationChapter"

import { CampusPlayback } from "../journey/CampusPlayback"

import ChapterMenu from "../journey/ChapterMenu"

import "../journey/journey.css"

import { Passage, type Detail } from "../journey/Passage"

import "../journey/film.css"
import "../journey/opening-continuity.css"

import { Quality, Screen } from "../journey/Screen"

import PortraitOpening from "../journey/PortraitOpening"

const LaterChapters = lazy(() => import("../journey/LaterChapters"))

const motionQuery =
  "(min-width: 22em) and (min-height: 36em) and (prefers-reduced-motion: no-preference)"

const preferenceKey = "portfolio-motion"
const videoQualityKey = "portfolio-video-quality"
type QualityChoice = Detail | "auto" | "4k"

function initialQuality(): QualityChoice {
  try {
    return sessionStorage.getItem(videoQualityKey) === "4k" ? "4k" : "auto"
  } catch {
    return "auto"
  }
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
  const origins = document.getElementById("origins")

  const landmarks = Array.from(
    document.querySelectorAll<HTMLElement>(
      "#education, .academic-record, #library, #skills, .creator-skills > li, #monitor, #agronexus, .agro-panel, #terrain, #terrain-layers, #terrain-publication, #caption-craft, #caption-process, #caption-implementation, #workspace-return, #projects, #milestones, #gallery-door, #next",
    ),
  ).reverse()

  return (
    landmarks.find(
      (anchor) => anchor.getBoundingClientRect().top <= headerHeight + 4,
    )?.id ??
    (origins && origins.getBoundingClientRect().top < innerHeight * 0.65
      ? "origins"
      : document.getElementById("workspace")!.getBoundingClientRect().top < innerHeight * 0.5
        ? "workspace"
        : "intro")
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

  const [posterFailed, setPosterFailed] = useState(false)

  const moving = !staticMode && canMove && !posterFailed
  const compactVideo = innerWidth <= 720 || navigator.hardwareConcurrency <= 4 ||
    connection?.effectiveType === "3g"
  const campusTier = !moving ? null : ultraVideo ? "4k"
    : quality === "low" || (quality === "auto" && compactVideo) ? "mobile"
    : quality === "medium" ? "standard" : "1080"

  const pendingAnchor = useRef<string | null>(null)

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

      pendingAnchor.current = readingAnchor(header.current!.offsetHeight)

      setCanMove(next)
    }

    const suspend = () => {
      story.current!.dataset.suspended = String(document.hidden)
    }

    document.addEventListener("visibilitychange", suspend)

    suspend()

    media.addEventListener("change", update)

    connection?.addEventListener("change", update)

    let headerFrame = 0

    const sizeHeader = () => {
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
    if (pendingAnchor.current) {
      document

        .getElementById(pendingAnchor.current)

        ?.scrollIntoView({ behavior: "instant" })

      pendingAnchor.current = null
    }
  }, [moving])

  function preferStatic(checked: boolean) {
    if (canMove && !posterFailed) {
      pendingAnchor.current = readingAnchor(header.current!.offsetHeight)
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
          <ChapterMenu onSlow={() => setAutomatic("low")} />
          <div className="journey-navlinks">
            <a href="#intro" aria-current="page">
              Journey
            </a>
            <a href={sitePath("/work")}>Work</a>
            <a href={sitePath(resumePath)} download={profile.resumeFile}>
              Résumé <Arrow />
            </a>
            <a className="journey-contact" href={sitePath("/work#contact")}>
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
                  if (next === "4k") sessionStorage.setItem(videoQualityKey, next)
                  else sessionStorage.removeItem(videoQualityKey)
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
          <label className="journey-preference">
            <input
              type="checkbox"
              checked={staticMode}
              onChange={(event) => preferStatic(event.target.checked)}
            />{" "}
            Prefer stills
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
              <Screen initial overscan={Math.round(innerHeight * 7) + "px 0px 1200px"}>
                <Passage
                  timeline={timeline}
                  detail={detail}
                  fail={() => {
                    pendingAnchor.current = readingAnchor(
                      header.current!.offsetHeight,
                    )
                    setPosterFailed(true)
                  }}
                />
              </Screen>
            )}
            <div className="journey-spread">
              <div className="journey-narrative">
                <PortraitOpening
                  key={ultraVideo ? "4k" : "standard"}
                  ultraVideo={ultraVideo}
                  allowVideo={moving}
                  onExplore={visitOpeningStop}
                />
                <section
                  className="journey-chapter"
                  id="workspace"
                  tabIndex={-1}
                  aria-labelledby="workspace-title"
                >
                  <div className="journey-copy opening-copy">
                    <p className="journey-chapter-label"><span>01</span>Present day</p>
                    <h2 id="workspace-title">At my <em>desk.</em></h2>
                    <div className="journey-actions">
                      <a className="journey-primary" href="#akshara">
                        Continue to the school years <Arrow down />
                      </a>
                    </div>
                  </div>
                  {!moving && <Still />}
                </section>
              </div>
            </div>
            {timeline && <EducationChapter moving={moving} />}
          </div>
          </CampusPlayback>
          {timeline && (
            <Suspense
              fallback={
                <p className="journey-bar-width" role="status">
                  Loading the project chapters…{" "}
                  <a href={sitePath("/work")}>Go to Work</a>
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
            Original portfolio <Arrow />
          </a>
          <a href={sitePath("/work#contact")}>Contact</a>
        </div>
      </footer>
    </div>
  )
}
