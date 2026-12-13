import { corridor } from "./projection"

import { useSizes } from "./Screen"

import { registerShot, position } from "./director"

import { useEffect, useLayoutEffect, useRef, useState } from "react"

import { academicTimeline } from "../data/profile"

import { sitePath } from "../navigation"

import { educationCameraAt } from "./educationCamera"

import { asset } from "./WorkspacePlate"

const plates = {
  classroom: {
    title: "Classroom · Class X",

    alt: "Leaf shadows fall over a blank exercise book, a pencil and timber benches in an empty classroom.",
  },

  school: {
    title: "Corridor · Class XII",

    alt: "An oak classroom doorway and sunlit terrazzo corridor.",
  },

  university: {
    title: "University reading gallery",

    alt: "A matching corridor with oak shelves and glazed reading booths.",
  },

  library: {
    title: "Library study desk",

    alt: "An open notebook beside a closed laptop on a sunlit library table.",
  },
} as const

type PlateName = keyof typeof plates

const anchorIds = [
  "education",

  ...academicTimeline.map((entry) => entry.id),

  "library",
]

function AcademicImage({
  name,

  still,

  onError,
}: {
  name: PlateName

  still?: boolean

  onError?: () => void
}) {
  return (
    <img
      width="1200"
      height="800"
      alt={still ? plates[name].alt : ""}
      src={asset(name + "-small")}
      srcSet={asset(name + "-small") + " 768w, " + asset(name) + " 1200w"}
      sizes={useSizes("(max-width: 60em) 90vw, 54vw")}
      loading={still ? "lazy" : "eager"}
      decoding="async"
      onError={onError}
    />
  )
}

function AcademicStill({ name }: { name: PlateName }) {
  const ref = useRef<HTMLElement>(null)

  const [nearby, setNearby] = useState(false)

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setNearby(true)

      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearby(true)

          observer.disconnect()
        }
      },

      { rootMargin: "240px" },
    )

    observer.observe(ref.current!)

    return () => observer.disconnect()
  }, [])

  const [failed, setFailed] = useState(false)

  return (
    <figure ref={ref} className="academic-still">
      {failed ? (
        <p role="status">Illustration unavailable.</p>
      ) : nearby ? (
        <AcademicImage name={name} still onError={() => setFailed(true)} />
      ) : (
        <div style={{ aspectRatio: "3/2" }} />
      )}
      <figcaption>Illustrative setting · {plates[name].title}</figcaption>
    </figure>
  )
}

function EducationCamera({ chapter }: { chapter: HTMLElement }) {
  const frame = useRef<HTMLDivElement>(null)

  const [failed, setFailed] = useState(false)

  const [title, setTitle] = useState<string>(plates.classroom.title)

  useLayoutEffect(() => {
    const box = frame.current

    if (!box || failed) return

    const anchors = anchorIds.map((id) => document.getElementById(id)!)

    let marks: number[] = []

    let width = 1,
      height = 1

    const planes = Array.from(
      box.querySelectorAll<HTMLElement>(".academic-corridor img"),
    )

    function paint() {
      const scroll = window.scrollY + 1

      const next = marks.findIndex((position) => scroll < position)

      const index = next === -1 ? marks.length - 1 : Math.max(0, next - 1)

      const length =
        (marks[index + 1] ?? marks[index] + innerHeight * 0.45) - marks[index]

      const progress =
        index + Math.max(0, (scroll - marks[index]) / Math.max(1, length))

      const shot = educationCameraAt(progress)

      box!.style.setProperty("--class-scale", String(2.19 - shot.classScale))

      if (progress >= 1.54 && progress < 4.05) {
        const poses = corridor(
          width,
          height,
          Math.min(1, Math.max(0, (progress - 1.55) / 2.45)),
        )

        planes.forEach((plane, i) => (plane.style.transform = poses[i % 4]))
      }

      box!.style.setProperty("--cut-edge", shot.edge + "%")

      if (shot.crossing) {
        const distance = (shot.edge - 50) / 72

        box!.style.setProperty("--jamb-angle", distance * 16 + "deg")

        box!.style.setProperty("--jamb-light", String(0.86 + distance * 0.12))
      }

      box!.style.setProperty("--corridor-scale", String(shot.scale))

      box!.style.setProperty("--corridor-x", shot.x + "%")

      box!.style.setProperty("--desk-scale", String(shot.libraryScale))

      if (box!.dataset.shot !== shot.shot) {
        box!.dataset.shot = shot.shot

        const name =
          shot.shot === "classroom"
            ? "classroom"
            : shot.shot === "library"
              ? "library"
              : shot.shot === "university"
                ? "university"
                : "school"

        setTitle(shot.crossing ? "School to university" : plates[name].title)
      }
    }

    function measure() {
      width = box!.clientWidth
      height = box!.clientHeight

      marks = anchors.map(position)
    }

    return registerShot(chapter, measure, paint)
  }, [chapter, failed])

  const onError = () => setFailed(true)

  if (failed)
    return (
      <p className="education-media-error" role="status">
        Illustrations unavailable. The education timeline remains readable.
      </p>
    )

  return (
    <figure className="academic-frame">
      <div
        className="academic-aperture"
        ref={frame}
        role="img"
        aria-label={"Illustrative setting · " + title}
      >
        <div className="academic-classroom">
          <AcademicImage name="classroom" onError={onError} />
        </div>
        <div className="academic-corridor">
          {[0, 1, 2, 3].map((i) => (
            <AcademicImage key={i} name="school" onError={onError} />
          ))}
        </div>
        <div className="academic-corridor academic-university">
          {[0, 1, 2, 3].map((i) => (
            <AcademicImage key={i} name="university" onError={onError} />
          ))}
        </div>
        <img
          className="academic-jamb"
          src={asset("oak-jamb")}
          alt=""
          onError={onError}
        />
        <div className="academic-library">
          <AcademicImage name="library" onError={onError} />
        </div>
      </div>
      <figcaption>
        <span>Illustrative setting</span>
        <span>{title}</span>
      </figcaption>
    </figure>
  )
}

export function AcademicTrack() {
  const [chapter, setChapter] = useState<HTMLElement | null>(null)

  useEffect(() => {
    const anchor = document.getElementById("education")!

    const ready = () => setChapter(anchor)

    if (!("IntersectionObserver" in window)) {
      ready()

      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ready()
        } else setChapter(null)
      },

      { rootMargin: "480px 0px 1100px" },
    )

    observer.observe(anchor)

    return () => observer.disconnect()
  }, [])

  return chapter && <EducationCamera chapter={chapter} />
}

export default function EducationChapter({ moving }: { moving: boolean }) {
  return (
    <section
      id="education"
      className="education-chapter"
      aria-labelledby="education-heading"
      tabIndex={-1}
    >
      <div className="education-layout">
        <div className="education-archive">
          <div className="education-heading journey-copy">
            <p className="journey-chapter-label">
              <span>03</span>Education
            </p>
            <h2 id="education-heading">
              The years
              <br />
              <em>that shaped me.</em>
            </h2>
            <nav className="academic-jumps" aria-label="Education stages">
              <a href="#akshara">Class X</a>
              <a href="#happy-valley">Class XII</a>
              <a href="#vit-vellore">VIT Vellore</a>
            </nav>
          </div>
          <ol className="academic-list">
            {academicTimeline.map((entry, index) => (
              <li id={entry.id} key={entry.id} className="academic-record">
                <div className="academic-record-copy">
                  <p className="academic-period">{entry.period}</p>
                  <h3>{entry.institution}</h3>
                  <p>{entry.role}</p>
                  {"aggregate" in entry && (
                    <p className="academic-result">
                      Résumé-listed aggregate · {entry.aggregate}
                    </p>
                  )}
                </div>
                {!moving && (
                  <AcademicStill
                    name={
                      index === 0
                        ? "classroom"
                        : index === 1
                          ? "school"
                          : "university"
                    }
                  />
                )}
              </li>
            ))}
          </ol>
          <section id="library" className="academic-exit">
            <h3>At the study desk</h3>
            <p className="journey-degree">
              The next desk brings three strands of my work together. A notebook
              for terrain models, a monitor for web applications and a
              microphone for speech recognition.
            </p>
            {!moving && <AcademicStill name="library" />}
            <div className="academic-jumps">
              <a href="#skills">Continue to the workspace ↓</a>
              <a href={sitePath("/work#education")}>Education in Work ↗</a>
              <a href="#education">Back to education ↑</a>
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}
