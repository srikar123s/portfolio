import { useSizes, Screen, Quality } from "./Screen"

import { registerShot, position } from "./director"

import {
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react"

import EvidenceLibrary from "../components/EvidenceLibrary"

import { sitePath } from "../navigation"

import PublicContact from "../components/PublicContact"

import { profile, publication } from "../data/profile"

import { asset } from "./WorkspacePlate"

import { closingCameraAt } from "./closingCamera"

import "./closing.css"

type Plate = "gallery" | "horizon"

const plateAlt = {
  gallery:
    "Warm timber and framed illustrations beside a glazed doorway that opens toward daylight.",

  horizon:
    "A gravel path crosses an open meadow toward low hills under a clear sky.",
}

function ClosingPlate({
  plate,

  onLoad,

  onError,

  decorative = false,
}: {
  plate: Plate

  onLoad?: () => void

  onError?: () => void

  decorative?: boolean
}) {
  const name = "closing-" + plate

  return (
    <img
      className={"closing-plate closing-" + plate + "-plate"}
      src={asset(name + "-small")}
      srcSet={asset(name + "-small") + " 768w, " + asset(name) + " 1440w"}
      sizes={useSizes(
        decorative ? "(min-width: 60em) min(100vw, 1440px), 90vw" : "90vw",
      )}
      width="1440"
      height="960"
      alt={decorative ? "" : plateAlt[plate]}
      loading={decorative ? "eager" : "lazy"}
      decoding="async"
      onLoad={onLoad}
      onError={onError}
    />
  )
}

function ClosingStill({ plate }: { plate: Plate }) {
  const [failed, setFailed] = useState(false)

  return (
    <figure className="closing-still">
      {failed ? (
        <p role="status">
          {plate === "gallery" ? "Gallery" : "Horizon"} illustration
          unavailable.
        </p>
      ) : (
        <ClosingPlate plate={plate} onError={() => setFailed(true)} />
      )}

      <figcaption>
        {plate === "gallery"
          ? "Illustrative gallery"
          : "Illustrative landscape"}
      </figcaption>
    </figure>
  )
}

function ClosingFrame({
  door,

  next,
}: {
  door: RefObject<HTMLElement | null>

  next: RefObject<HTMLElement | null>
}) {
  const frame = useRef<HTMLDivElement>(null)

  const detail = useContext(Quality)
  const [near, setNear] = useState(false)

  const [galleryReady, setGalleryReady] = useState(false)

  const [galleryFailed, setGalleryFailed] = useState(false)

  const [horizonReady, setHorizonReady] = useState(false)

  const [horizonFailed, setHorizonFailed] = useState(false)

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setNear(true)

      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true)

          observer.disconnect()
        }
      },

      { rootMargin: "440px" },
    )

    observer.observe(frame.current!.closest(".closing-layout")!)

    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    const aperture = frame.current!

    let entry = 0
    let start = 0

    let length = 1

    const percent = (value: number) => `${value * 100}%`

    function paint() {
      const progress = (scrollY - start) / length

      const pose = closingCameraAt(horizonReady ? progress : 0)

      aperture.style.setProperty(
        "--closing-room",

        `translate(${percent(pose.roomX)}, ${percent(pose.roomY)}) scale(${pose.roomScale})`,
      )

      aperture.style.setProperty(
        "--closing-sky",

        `translate(${percent(pose.skyX)}, ${percent(pose.skyY)}) scale(${pose.skyScale})`,
      )

      aperture.style.setProperty(
        "--closing-window",

        `inset(${percent(pose.edge.top)} ${percent(pose.edge.right)} ${percent(pose.edge.bottom)} ${percent(pose.edge.left)})`,
      )

      aperture.style.setProperty("--closing-exposure", String(pose.exposure))

      aperture.style.setProperty("--hinge", pose.glassAngle + "deg")

      aperture.style.setProperty("--glint", 12 + pose.swing * 80 + "%")

      aperture.style.setProperty("--reflection-x", pose.swing * 38 + "%")

      const exit = Math.min(1, Math.max(0, (progress - 0.64) / 0.36))

      const travel = exit * exit * (3 - 2 * exit)

      aperture.style.setProperty("--grass-x", -25 * travel + "%")

      aperture.style.setProperty("--grass-y", 104 - 88 * travel + "%")

      aperture.style.setProperty(
        "--grass-angle",

        4 * Math.sin(travel * Math.PI * 2) + "deg",
      )

      aperture.style.setProperty(
        "--entry",
        String(1 - Math.max(0, Math.min(1, progress * 1.8))),
      )

      aperture.dataset.overlay = scrollY - entry > innerHeight * 0.12 ? "covered" : "clear"
      aperture.dataset.shot = pose.shot
    }

    function measure() {
      entry = position(document.getElementById("milestones")!)
      start = position(door.current!) - innerHeight * 0.18

      length = Math.max(1, position(next.current!) - start - innerHeight * 0.04)
    }

    return registerShot(aperture.closest(".closing-layout")!, measure, paint)
  }, [door, next, horizonReady])

  return (
    <figure className="closing-frame">
      <div className="closing-aperture" ref={frame} data-ready={horizonReady}>
        {!galleryReady && !galleryFailed && (
          <p className="closing-placeholder">
            Illustrative gallery · Timber frames and a doorway into daylight.
          </p>
        )}
        {galleryFailed && (
          <p role="status">
            Gallery illustration unavailable. The evidence remains readable.
          </p>
        )}
        {near && !galleryFailed && (
          <ClosingPlate
            plate="gallery"
            decorative
            onLoad={() => setGalleryReady(true)}
            onError={() => setGalleryFailed(true)}
          />
        )}
        {near && !horizonFailed && (
          <div className="closing-window">
            <ClosingPlate
              plate="horizon"
              decorative
              onLoad={() => setHorizonReady(true)}
              onError={() => {
                setHorizonReady(false)

                setHorizonFailed(true)
              }}
            />
            {horizonReady && detail !== "low" && (
              <img
                className="meadow-grass"
                alt=""
                src={asset("grass")}
                decoding="async"
                fetchPriority="low"
                onError={(event) => {
                  event.currentTarget.hidden = true
                }}
              />
            )}
          </div>
        )}
        {galleryReady && horizonReady && (
          <div className="gallery-geometry" aria-hidden="true">
            <div className="door-plane">
              <div className="glass-leaf">
                <div
                  className="glass-reflection"
                  style={detail === "low" ? undefined : {
                    backgroundImage: `url("${asset("closing-gallery-small")}")`,
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
      {galleryReady && (
        <a
          className="proof-link frame-pin"
          href={sitePath(publication.document)}
          aria-label="Publication · PDF of the published application excerpt"
        >
          <span>+</span>
          <b>Publication · PDF</b>
        </a>
      )}
      {galleryReady && horizonReady && (
        <a
          className="door-link frame-pin"
          href="#next"
          aria-label="Step through the gallery door"
        >
          <span>→</span>
        </a>
      )}
      <figcaption>
        {horizonFailed ? (
          "Horizon illustration unavailable"
        ) : (
          <>
            <span>Illustrative gallery</span>
            <span>Illustrative landscape</span>
          </>
        )}
      </figcaption>
    </figure>
  )
}

export default function ClosingChapter({ moving }: { moving: boolean }) {
  const door = useRef<HTMLElement>(null)

  const next = useRef<HTMLElement>(null)

  return (
    <div className="closing-world">
      <div className="closing-layout">
        <div className="closing-copy">
          <section
            className="closing-beat journey-copy"
            id="milestones"
            tabIndex={-1}
            aria-labelledby="milestones-title"
          >
            <p className="journey-chapter-label">
              <span>06</span>Research and learning
            </p>
            <h2 id="milestones-title">
              Milestones
              <br />
              <em>along the way.</em>
            </h2>
            <p className="journey-degree">
              Browse the published research application and four credential
              records.
            </p>
            {!moving && <ClosingStill plate="gallery" />}
            <EvidenceLibrary />
          </section>
          <section
            className="closing-beat closing-threshold"
            id="gallery-door"
            tabIndex={-1}
            ref={door}
            aria-labelledby="gallery-door-title"
          >
            <h3 id="gallery-door-title">Through the gallery doors</h3>
            <p className="journey-degree">
              From modelling terrain to interpreting speech, I want to keep
              working where machine learning meets software engineering.
            </p>
            <div className="journey-actions">
              <a href="#next">What comes next ↓</a>
            </div>
          </section>
          <section
            className="closing-beat journey-copy closing-next"
            id="next"
            tabIndex={-1}
            ref={next}
            aria-labelledby="next-title"
          >
            <p className="journey-chapter-label">
              <span>07</span>Career and contact
            </p>
            <h2 id="next-title">
              What comes
              <br />
              <em>next.</em>
            </h2>
            <p className="journey-degree">{profile.careerInterest}</p>
            {!moving && <ClosingStill plate="horizon" />}
            <PublicContact />
            <div className="academic-jumps">
              <a href={sitePath("/work")}>Explore my work ↗</a>
            </div>
          </section>
        </div>
        {moving && (
          <Screen>
            <ClosingFrame door={door} next={next} />
          </Screen>
        )}
      </div>
    </div>
  )
}
