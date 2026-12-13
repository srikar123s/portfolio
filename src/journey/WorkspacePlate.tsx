import { academicTimeline } from "../data/profile"

import { registerShot } from "./director"

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react"

import { sitePath } from "../navigation"

import { cameraAt, clamp, desk, mat, opening } from "./camera"

export const asset = (name: string) => sitePath("/journey/" + name + ".webp")

export const paperSources = () =>
  asset("leaf-light-small") + " 768w, " + asset("leaf-light") + " 1536w"

const deskSources = () =>
  asset("desk-small") + " 960w, " + asset("desk-wide") + " 1536w"

const plateSizes = "(max-width: 59.99em) 90vw, (max-width: 98em) 52.2vw, 820px"

// Printed as a contemporary index, not a scan or a purported school record.

// This duplicates the accessible timeline immediately after the illustration.

function SchoolIndex() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1536 1024" className="school-index">
      <path
        d="M165 324V774M165 324H622"
        stroke="currentColor"
        fill="none"
        strokeWidth="2"
      />
      <text x="162" y="283" className="index-serif" fontSize="100">
        School years
      </text>
      {academicTimeline.slice(0, 2).map(({ role, institution, period }, i) => (
        <g key={role} transform={`translate(0 ${442 + i * 224})`}>
          <circle cx="165" r="10" />
          <text x="221" y="10" fontFamily="var(--v2-caption)" fontSize="39">
            {period} · {role}
          </text>
          <text x="219" y="94" className="index-serif" fontSize="66">
            {institution}
          </text>
        </g>
      ))}
    </svg>
  )
}

export function Still({ origins = false }: { origins?: boolean }) {
  const [failed, setFailed] = useState(false)

  const [nearby, setNearby] = useState(!origins)

  const figure = useRef<HTMLElement>(null)

  useEffect(() => {
    if (nearby) return

    if (!("IntersectionObserver" in window)) {
      setNearby(true)

      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNearby(true)
      },

      { rootMargin: "96px" },
    )

    observer.observe(figure.current!.querySelector("picture")!)

    return () => observer.disconnect()
  }, [nearby])

  return (
    <figure className="journey-still" ref={figure}>
      {failed ? (
        <p className="plate-missing">The illustration could not load.</p>
      ) : (
        <div className={origins ? "origins-still" : undefined}>
          <picture>
            {!origins && (
              <source
                media="(max-width: 59.99em)"
                srcSet={asset("desk-mobile")}
              />
            )}
            {nearby && (
              <img
                width="1536"
                height="1024"
                loading={origins ? "lazy" : "eager"}
                fetchPriority={origins ? "low" : "high"}
                src={asset(origins ? "leaf-light-small" : "desk-small")}
                srcSet={origins ? paperSources() : deskSources()}
                sizes={plateSizes}
                onError={() => setFailed(true)}
                alt={
                  origins
                    ? "A leaf shadow crosses a sheet of deckle-edged paper."
                    : "Morning light falls across a desk, a laptop and an empty paper mount."
                }
              />
            )}
          </picture>
          {origins && nearby && <SchoolIndex />}
        </div>
      )}
      <figcaption>
        {origins
          ? "Illustrative object · School years · Illustrated index"
          : "Illustrative setting · The workspace"}
      </figcaption>
    </figure>
  )
}

export function WorkspacePlate({
  intro,

  onPosterError,
}: {
  intro: RefObject<HTMLElement | null>

  onPosterError: () => void
}) {
  const viewport = useRef<HTMLDivElement>(null)

  const background = useRef<HTMLImageElement>(null)

  const frame = useRef<HTMLImageElement>(null)

  const paper = useRef<HTMLDivElement>(null)

  const meter = useRef<HTMLSpanElement>(null)

  const captionKind = useRef<HTMLSpanElement>(null)

  const captionName = useRef<HTMLSpanElement>(null)

  const [loadDetail, setLoadDetail] = useState(false)

  const [paperFailed, setPaperFailed] = useState(false)

  const [matFailed, setMatFailed] = useState(false)

  useLayoutEffect(() => {
    const box = viewport.current

    const chapter = intro.current

    if (!box || !chapter) return

    const spread = chapter.closest<HTMLElement>(".journey-spread")!

    const stage = box.closest<HTMLElement>(".journey-visual")!

    let width = 0

    let height = 0

    let start = 0

    let range = 1

    let turnLength = 1

    function paint() {
      const p = clamp((window.scrollY - start) / range)

      const c = cameraAt(p, width, height)

      // The bound edge is fixed. The classroom is already behind the page.

      const turn = clamp(((scrollY - start - range) / turnLength - 0.12) / 0.64)

      const arc = turn * turn * (3 - 2 * turn)

      stage.style.setProperty("--page-angle", -91 * arc + "deg")

      stage.style.setProperty("--page-shade", String(0.29 * arc))

      const lift = Math.sin(Math.PI * arc)

      stage.style.setProperty("--paper-lift", String(lift))

      stage.style.setProperty(
        "--paper-shadow",

        100 * Math.cos((arc * Math.PI) / 2) + "%",
      )

      stage.dataset.page = turn === 1 ? "school" : turn > 0 ? "turn" : "paper"

      // Paint independent intrinsic-resolution surfaces in viewport space.

      // This avoids magnifying a low-resolution precomposited thumbnail.

      function place(
        img: HTMLElement | null,

        rect: typeof desk,

        sourceWidth: number,

        opacity: number,
      ) {
        if (!img) return

        const scale = (c.scale * rect.width) / sourceWidth

        img.style.transform = `matrix(${scale},0,0,${scale},${c.x + rect.x * c.scale},${c.y + rect.y * c.scale})`

        img.style.opacity = String(opacity)
      }

      place(background.current, desk, 1536, 1)

      place(frame.current, mat, 782, c.matOpacity)

      place(paper.current, opening, 1536, c.paperOpacity)

      if (meter.current) meter.current.style.transform = `scaleX(${p})`

      // Commit copy and camera together, including a multi-chapter jump

      // between paints. React does not need to rerender on scroll.

      const reveal = c.shot === "reveal"

      const kind = reveal ? "Illustrative object" : "Illustrative setting"

      const caption = reveal
        ? paperFailed
          ? "Detail unavailable · paper mount"
          : "School years · Illustrated index"
        : c.shot === "wide"
          ? "The workspace"
          : "The paper mount"

      if (
        box!.dataset.shot !== c.shot ||
        captionName.current!.textContent !== caption
      ) {
        box!.dataset.shot = c.shot

        spread.dataset.chapter = reveal ? "origins" : "intro"

        box!.setAttribute("aria-label", kind + ". " + caption)

        captionKind.current!.textContent = kind

        captionName.current!.textContent = caption
      }

      if (p > 0.08 && !loadDetail) setLoadDetail(true)
    }

    function measure() {
      width = box!.clientWidth

      height = box!.clientHeight

      const rect = chapter!.getBoundingClientRect()

      start =
        rect.top +
        window.scrollY -
        parseFloat(getComputedStyle(chapter!).scrollMarginTop)

      range = Math.max(1, rect.height)

      turnLength = Math.max(1, document.getElementById("origins")!.offsetHeight)
    }

    return registerShot(spread.closest(".early-years")!, measure, paint)
  }, [intro, loadDetail, paperFailed])

  return (
    <figure className="journey-camera">
      <div className="page-clip">
        <div
          className="camera-aperture"
          ref={viewport}
          role="img"
          aria-label="Illustrative setting. The workspace"
        >
          <img
            alt=""
            ref={background}
            className="desk-layer"
            width="1536"
            height="1024"
            fetchPriority="high"
            src={asset("desk-wide")}
            onError={onPosterError}
          />
          {loadDetail && !matFailed && (
            <img
              alt=""
              ref={frame}
              className="mat-layer"
              width="782"
              height="582"
              decoding="async"
              src={asset("mat-detail")}
              onError={() => setMatFailed(true)}
            />
          )}
          {loadDetail && !paperFailed && (
            <div className="paper-layer" ref={paper}>
              <img
                alt=""
                width="1536"
                height="1024"
                decoding="async"
                srcSet={paperSources()}
                sizes={plateSizes}
                src={asset("leaf-light-small")}
                onError={() => setPaperFailed(true)}
              />
              <SchoolIndex />
            </div>
          )}
        </div>
      </div>
      <figcaption>
        <span ref={captionKind}>Illustrative setting</span>
        <span ref={captionName}>The workspace</span>
      </figcaption>
      <span className="camera-meter" aria-hidden="true">
        <span ref={meter} />
      </span>
    </figure>
  )
}
