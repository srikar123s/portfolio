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
import { Still, WorkspacePlate } from "../journey/WorkspacePlate"
import EducationChapter, { AcademicTrack } from "../journey/EducationChapter"
import ChapterMenu from "../journey/ChapterMenu"
import "../journey/journey.css"

const LaterChapters = lazy(() => import("../journey/LaterChapters"))
const motionQuery =
  "(min-width: 60em) and (min-height: 38em) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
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
  const intro = useRef<HTMLDivElement>(null)
  const header = useRef<HTMLElement>(null)
  const story = useRef<HTMLDivElement>(null)
  const [staticMode, setStaticMode] = useState(readPreference)
  const [canMove, setCanMove] = useState(permitsCamera)
  const [posterFailed, setPosterFailed] = useState(false)
  const [overloaded, setOverloaded] = useState(false)
  const moving = !staticMode && canMove && !posterFailed && !overloaded
  const pendingAnchor = useRef<string | null>(null)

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
    media.addEventListener("change", update)
    connection?.addEventListener("change", update)
    const sizeHeader = () => {
      const h = header.current!.offsetHeight
      const sticky =
        h < innerHeight * 0.35 && !matchMedia("(max-height:30em)").matches
      header.current!.dataset.sticky = String(sticky)
      story.current?.style.setProperty("--journey-nav", (sticky ? h : 0) + "px")
    }
    window.addEventListener("resize", sizeHeader)
    const resize = new ResizeObserver(sizeHeader)
    resize.observe(header.current!)
    if (location.hash) scrollToFragment()
    return () => {
      media.removeEventListener("change", update)
      connection?.removeEventListener("change", update)
      window.removeEventListener("resize", sizeHeader)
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
      className="professional journey-book"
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
          <label className="journey-preference">
            <input
              type="checkbox"
              checked={staticMode || overloaded}
              onChange={(event) => preferStatic(event.target.checked)}
            />{" "}
            Prefer stills
          </label>
        </nav>
        {overloaded && (
          <p className="quality-note" role="status">
            Using stills for smoother reading. Clear “Prefer stills” to retry
            motion.
          </p>
        )}
      </header>
      <main id="main-content" tabIndex={-1}>
        <h1 className="sr-only">{profile.name} · A Story in Progress</h1>
        <div className="early-years">
          <div className="journey-spread">
            {moving && (
              <div className="journey-travel">
                <div id="intro" ref={intro} />
                <div
                  id="origins"
                  tabIndex={-1}
                  role="group"
                  aria-label="Chapter 02 · Origins"
                />
              </div>
            )}
            <div className="journey-narrative">
              <section
                className="journey-chapter"
                id={moving ? undefined : "intro"}
                aria-labelledby="intro-title"
              >
                <div className="journey-copy">
                  <p className="journey-chapter-label">
                    <span>01</span>This is me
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
                id={moving ? undefined : "origins"}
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
          <EducationChapter moving={moving} />
          {moving && (
            <div className="journey-visual">
              <AcademicTrack />
              <WorkspacePlate
                intro={intro}
                onPosterError={() => {
                  pendingAnchor.current = readingAnchor(
                    header.current!.offsetHeight,
                  )
                  setPosterFailed(true)
                }}
              />
            </div>
          )}
        </div>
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
      </main>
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
