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

import ChapterMenu from "../journey/ChapterMenu"

import "../journey/journey.css"

import { Passage, type Detail } from "../journey/Passage"

import "../journey/film.css"

import { Quality, Screen } from "../journey/Screen"

const LaterChapters = lazy(() => import("../journey/LaterChapters"))

const motionQuery =
  "(min-width: 22em) and (min-height: 36em) and (prefers-reduced-motion: no-preference)"

const preferenceKey = "portfolio-motion"

const [givenName, ...familyName] = profile.name.split(" ")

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

function permitsCamera() {
  return (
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
  const origins = document.getElementById("origins")!

  const landmarks = Array.from(
    document.querySelectorAll<HTMLElement>(
      "#education, .academic-record, #library, #skills, .creator-skills > li, #monitor, #agronexus, .agro-panel, #terrain, #terrain-layers, #terrain-publication, #caption-craft, #caption-process, #caption-implementation, #workspace-return, #projects, #milestones, #gallery-door, #next",
    ),
  ).reverse()

  return (
    landmarks.find(
      (anchor) => anchor.getBoundingClientRect().top <= headerHeight + 4,
    )?.id ??
    (origins.getBoundingClientRect().top < innerHeight * 0.65
      ? "origins"
      : "intro")
  )
}

export default function JourneyPage() {
  const [quality, setQuality] = useState<Detail | "auto">("auto")

  const detail =
    quality === "auto"
      ? navigator.hardwareConcurrency <= 4 || connection?.effectiveType === "3g"
        ? "low"
        : innerWidth * devicePixelRatio > 1200
          ? "high"
          : "medium"
      : quality

  const header = useRef<HTMLElement>(null)

  const story = useRef<HTMLDivElement>(null)

  const [staticMode, setStaticMode] = useState(readPreference)

  const [canMove, setCanMove] = useState(permitsCamera)

  const [posterFailed, setPosterFailed] = useState(false)

  const [overloaded, setOverloaded] = useState(false)

  const moving = !staticMode && canMove && !posterFailed && !overloaded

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

        header.current!.dataset.sticky = String(sticky)

        story.current?.style.setProperty(
          "--journey-nav",
          (sticky ? h : 0) + "px",
        )
      })
    }

    window.addEventListener("resize", sizeHeader)

    const resize = new ResizeObserver(sizeHeader)

    resize.observe(header.current!)

    if (location.hash) scrollToFragment()

    return () => {
      document.removeEventListener("visibilitychange", suspend)

      media.removeEventListener("change", update)

      connection?.removeEventListener("change", update)

      window.removeEventListener("resize", sizeHeader)

      cancelAnimationFrame(headerFrame)

      resize.disconnect()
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

    setOverloaded(false)

    setStaticMode(checked)

    try {
      localStorage.setItem(preferenceKey, checked ? "static" : "system")
    } catch {
      /* The preference still applies to this visit. */
    }
  }

  function visitOrigins(event: MouseEvent<HTMLAnchorElement>) {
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

    const target = document.getElementById("origins")!

    if (location.hash !== "#origins") history.pushState(null, "", "#origins")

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
          <ChapterMenu
            onSlow={() => {
              if (!moving) return

              pendingAnchor.current = readingAnchor(
                header.current!.offsetHeight,
              )

              setOverloaded(true)
            }}
          />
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
              onChange={(e) => setQuality(e.target.value as typeof quality)}
            >
              <option value="auto">Auto</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          )}
          <label className="journey-preference">
            <input
              type="checkbox"
              checked={staticMode || overloaded}
              onChange={(event) => preferStatic(event.target.checked)}
            />{" "}
            Prefer stills
          </label>
        </nav>
        <div aria-hidden="true" className="film-progress" />
        {overloaded && (
          <p className="quality-note" role="status">
            Using stills for smoother reading. Clear “Prefer stills” to retry
            motion.
          </p>
        )}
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
          <div className="early-years">
            {moving && (
              <Screen initial>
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
                <section
                  className="journey-chapter"
                  id="intro"
                  aria-labelledby="intro-title"
                >
                  <div className="journey-copy">
                    <p className="journey-chapter-label">
                      <span>01</span>Present day
                    </p>
                    <h2 id="intro-title">
                      {givenName}
                      <br />
                      <em>{familyName.join(" ")}</em>
                    </h2>
                    <p className="journey-focus">{profile.focus}</p>
                    <p className="journey-degree">
                      {profile.degree}
                      <br />
                      {profile.university}
                    </p>
                    <div className="journey-actions">
                      <a
                        className="journey-primary"
                        href="#origins"
                        onClick={visitOrigins}
                      >
                        Explore my journey <Arrow down />
                      </a>
                      <a href={sitePath("/work")}>
                        Explore my work <Arrow />
                      </a>
                    </div>
                  </div>
                  {!moving && <Still />}
                </section>
                <section
                  className="journey-chapter"
                  id="origins"
                  aria-labelledby="origins-title"
                  tabIndex={-1}
                >
                  <div className="journey-copy">
                    <p className="journey-chapter-label">
                      <span>02</span>Origins
                    </p>
                    <h2 id="origins-title">
                      Where it
                      <br />
                      <em>all began.</em>
                    </h2>
                    <p className="journey-focus">
                      From a schoolbook to a terrain graph.
                    </p>
                    <p className="journey-degree">
                      In 2020 I finished Class X at Akshara School. Six years
                      later, my name appeared on a published Indian patent
                      application for modelling floods and landslides.
                    </p>
                    <p className="archive-note">
                      Illustrated school years · 2019–2022
                    </p>
                    <div className="journey-actions">
                      <a className="journey-primary" href="#education">
                        Continue to education <Arrow down />
                      </a>
                    </div>
                  </div>
                  {!moving && <Still origins />}
                </section>
              </div>
            </div>
            {timeline && <EducationChapter moving={moving} />}
          </div>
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
