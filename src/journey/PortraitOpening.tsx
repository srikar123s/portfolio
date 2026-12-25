import { useVideoRelease } from "./useVideoRelease"
import { chapterNumber } from "../data/chapters"
import { useEffect, useRef, useState, type MouseEvent } from "react"

import { registerShot } from "./director"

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
  useVideoRelease(video)

  const [visible, setVisible] = useState(!document.hidden)

  useEffect(() => {
    const update = () => setVisible(!document.hidden)

    document.addEventListener("visibilitychange", update)

    return () => document.removeEventListener("visibilitychange", update)
  }, [])

  const resumeTime = useRef(0)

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

    const opening = section.current!

    let last: boolean | undefined
    let retained = false

    const stop = registerShot(
      opening.closest("main")!,
      () => {},
      (_, story) => {
        const active = story.owner === "intro"

        const keep = active || story.standby === 0
        if (active === last && keep === retained) return
        last = active
        retained = keep
        setInView(active)
        setRequested(keep)
        if (!active) {
          if (video.current?.readyState) resumeTime.current = video.current.currentTime
          video.current?.pause()
          if (!keep) setFirstFrame(false)
          setPlayback(last => last === "paused" ? last : "waiting")
        }
      },
    )

    return stop
  }, [videoAllowed, posterReady])

  useEffect(() => {
    const clip = video.current

    if (!clip) return

    if (!videoAllowed || !inView || !visible) {
      clip.pause()

      return
    }

    if (playback !== "waiting" && (playback !== "playing" || !clip.paused))
      return

    let active = true

    const timeout =
      playback === "waiting"
        ? window.setTimeout(() => {
            if (!active) return

            if (format === "4k") setFormat(standardVideoFormat())
            else setPlayback("failed")
          }, 7500)
        : undefined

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
  }, [videoAllowed, visible, inView, requested, playback, format])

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

  const label =
    playback === "playing"
      ? "Pause portrait"
      : playback === "paused"
        ? "Resume portrait"
        : "Play portrait"

  return (
    <section
      id="intro"
      ref={section}
      tabIndex={-1}
      className="portrait-opening"
      aria-labelledby="intro-title"
    >
      <div className="portrait-track">
        <div className="portrait-stage" data-playback={playback}>
          {showPhoto ? (
            <img
              className="portrait-photo"
              src={media("photo-small.webp")}
              srcSet={
                media("photo-small.webp") +
                " 768w, " +
                media("photo-wide.webp") +
                " 1440w"
              }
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
          {requested && videoAllowed && (
            <video
              key={format}
              ref={video}
              src={media(
                format === "4k" ? "portrait-4k.mp4" : "portrait." + format,
              )}
              className="portrait-video"
              data-ready={videoAllowed && firstFrame && !showPhoto}
              muted
              playsInline
              loop
              preload={!inView || playback === "paused" ? "auto" : "none"}
              onLoadedMetadata={({ currentTarget }) => {
                if (resumeTime.current && resumeTime.current < currentTarget.duration)
                  currentTarget.currentTime = resumeTime.current
              }}
              onSeeked={() => setFirstFrame(true)}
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
          <p className="journey-chapter-label">
            <span>{chapterNumber("intro")}</span>Present day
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
            <a className="journey-primary" href="#akshara" onClick={onExplore}>
              Explore My Journey <span aria-hidden="true">↓</span>
            </a>
            <a href={sitePath("/work")}>
              Explore My Work <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        {videoAllowed && (
          <div className="portrait-credit">
            <span>AI-generated portrait motion{playback === "waiting" ? " · Loading" : ""}</span>
            {requested && playback !== "waiting" && (
              <button type="button" onClick={() => void playFromControl()}>
                {label}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
