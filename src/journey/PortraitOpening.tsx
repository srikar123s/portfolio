import { useEffect, useRef, useState, type MouseEvent } from "react"
import { profile } from "../data/profile"
import { sitePath } from "../navigation"
import { standardVideoFormat, type VideoFormat } from "./videoFormat"
import "./portrait.css"

const [givenName, ...familyName] = profile.name.split(" ")
const media = (file: string) => sitePath("/journey/present/" + file)

type Playback = "waiting" | "playing" | "paused" | "blocked" | "failed"

export default function PortraitOpening({
  allowVideo,
  ultraVideo,
  onExplore,
}: {
  allowVideo: boolean
  ultraVideo: boolean
  onExplore: (event: MouseEvent<HTMLAnchorElement>) => void
}) {
  const section = useRef<HTMLElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [requested, setRequested] = useState(false)
  const [inView, setInView] = useState(false)
  const [format, setFormat] = useState<VideoFormat>(() =>
    ultraVideo ? "4k" : standardVideoFormat(),
  )
  const [playback, setPlayback] = useState<Playback>("waiting")
  const [firstFrame, setFirstFrame] = useState(false)
  const [posterReady, setPosterReady] = useState(false)
  const videoAllowed = allowVideo && playback !== "failed"
  const showPhoto = !videoAllowed || playback === "blocked"

  useEffect(() => {
    if (!videoAllowed || !posterReady) return
    // Let the opening image paint first. Deep links only request video when
    // the visitor actually returns to the portrait.
    const opening = section.current!
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      setInView(entry.intersectionRatio >= 0.08)
      if (!requested && entry.intersectionRatio >= 0.55) {
        frame = requestAnimationFrame(() => {
          frame = requestAnimationFrame(() => setRequested(true))
        })
      }
    }, { threshold: [0.08, 0.55] })
    observer.observe(opening)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [videoAllowed, requested, posterReady])

  useEffect(() => {
    const clip = video.current
    if (!clip) return
    if (!videoAllowed || !inView) {
      clip.pause()
      return
    }
    if (playback !== "waiting" && (playback !== "playing" || !clip.paused)) return

    let active = true
    const timeout = playback === "waiting" ? window.setTimeout(() => {
      if (!active) return
      if (format === "4k") setFormat(standardVideoFormat())
      else setPlayback("failed")
    }, 7500) : undefined

    clip.muted = true
    void clip.play().catch((error: unknown) => {
      if (!active) return
      if (error instanceof DOMException && error.name === "NotAllowedError")
        setPlayback("blocked")
      // Media errors use the same fallback sequence regardless of how play()
      // reports the failure. The deadline also covers a stalled connection.
    })

    return () => {
      active = false
      clearTimeout(timeout)
    }
  }, [videoAllowed, inView, requested, playback, format])

  async function playFromControl() {
    const clip = video.current
    if (!clip) return
    if (playback === "playing") {
      clip.pause()
      setPlayback("paused")
      return
    }
    try {
      await clip.play()
    } catch {
      setPlayback("failed")
    }
  }

  const label = playback === "playing" ? "Pause portrait"
    : playback === "paused" ? "Resume portrait"
    : "Play portrait"

  return (
    <section id="intro" ref={section} tabIndex={-1} className="portrait-opening" aria-labelledby="intro-title">
      <div className="portrait-track">
        <div className="portrait-stage" data-playback={playback}>
          {showPhoto ? (
            <img
              className="portrait-photo"
              src={media("photo-small.webp")}
              srcSet={media("photo-small.webp") + " 768w, " + media("photo-wide.webp") + " 1440w"}
              sizes="(max-width: 43em) 70vw, 100vw"
              alt={"Portrait of " + profile.name}
              width="1440"
              height="810"
              fetchPriority="high"
            />
          ) : (
            <img
              className="portrait-poster"
              src={media("opening.webp")}
              alt=""
              width="1008"
              height="567"
              fetchPriority="high"
              onLoad={() => setPosterReady(true)}
              onError={() => setPlayback("failed")}
            />
          )}
          {requested && playback !== "failed" && (
            <video
              key={format}
              ref={video}
              src={media(format === "4k" ? "portrait-4k.mp4" : "portrait." + format)}
              className="portrait-video"
              data-ready={videoAllowed && firstFrame && !showPhoto}
              muted
              playsInline
              loop
              preload="none"
              aria-hidden="true"
              disablePictureInPicture
              onPlaying={() => {
                setFirstFrame(true)
                setPlayback("playing")
              }}
              onError={() => {
                if (format === "4k") {
                  setFirstFrame(false)
                  setPlayback("waiting")
                  setFormat(standardVideoFormat())
                } else if (format === "webm" && !firstFrame) setFormat("mp4")
                else setPlayback("failed")
              }}
            />
          )}
        </div>
      </div>
      <div className="portrait-content opening-copy">
        <div className="journey-copy">
          <p className="journey-chapter-label"><span>01</span>Present day</p>
          <h2 id="intro-title">{givenName}<br /><em>{familyName.join(" ")}</em></h2>
          <p className="journey-focus">{profile.focus}</p>
          <p className="journey-degree">{profile.degree}<br />{profile.university}</p>
          <div className="journey-actions">
            <a className="journey-primary" href="#workspace" onClick={onExplore}>
              Explore My Journey <span aria-hidden="true">↓</span>
            </a>
            <a href={sitePath("/work")}>Explore My Work <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        {videoAllowed && (
          <div className="portrait-credit">
            <span>AI-generated portrait motion</span>
            {requested && playback !== "waiting" && (
              <button
                type="button"
                onClick={() => void playFromControl()}
              >
                {label}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

