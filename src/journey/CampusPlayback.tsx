import { useVideoRelease } from "./useVideoRelease"

import {
  createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState,
  type ReactNode,
} from "react"
import { campusFile, type CampusClip, type CampusTier } from "./campusMedia"
import { standardVideoFormat } from "./videoFormat"
import { sitePath } from "../navigation"

type Status = "loading" | "playing" | "paused" | "blocked" | "failed"
type Visit = { time: number; paused: boolean }

const Playback = createContext<{
  tier: CampusTier | null
  visible: boolean
  visit: (id: CampusClip) => Visit
  statuses: Partial<Record<CampusClip, Status>>
  publish: (id: CampusClip, state: Status | undefined) => void
  actions: Partial<Record<CampusClip, () => void>>
} | null>(null)

function usePlayback() {
  return useContext(Playback)!
}

export function CampusPlayback({ tier, children }: {
  tier: CampusTier | null
  children: ReactNode
}) {
  const visits = useRef<Partial<Record<CampusClip, Visit>>>({})
  const actions = useRef<Partial<Record<CampusClip, () => void>>>({})
  const [statuses, setStatuses] = useState<Partial<Record<CampusClip, Status>>>({})
  const [visible, setVisible] = useState(!document.hidden)
  const visit = useCallback((id: CampusClip) =>
    visits.current[id] ?? (visits.current[id] = { time: 0, paused: false }), [])
  const publish = useCallback((id: CampusClip, state: Status | undefined) => {
    setStatuses(previous => previous[id] === state ? previous : { ...previous, [id]: state })
  }, [])
  useEffect(() => {
    const update = () => setVisible(!document.hidden)
    document.addEventListener("visibilitychange", update)
    return () => document.removeEventListener("visibilitychange", update)
  }, [])
  return <Playback.Provider value={{ tier, visible, visit, statuses, publish, actions: actions.current }}>
    {children}
  </Playback.Provider>
}

export function CampusControls({ id }: { id: CampusClip }) {
  const { tier, statuses, actions } = usePlayback()
  if (!tier) return null
  const status = statuses[id] ?? "loading"
  const motion = status === "playing" || status === "paused"
  const label = status === "playing" ? "Pause scene"
    : status === "paused" ? "Resume scene" : status === "blocked" ? "Play scene"
    : status === "failed" ? "Retry scene" : "Loading scene"
  return (
    <div className="campus-controls">
      <p>{motion ? "AI-generated campus motion" : "Original campus photograph"}</p>
      <button type="button" aria-disabled={status === "loading"}
        onClick={() => actions[id]?.()}>
        {label}
      </button>
    </div>
  )
}

export function CampusMotion({ id, active, prepared }: {
  id: CampusClip
  active: boolean
  prepared: boolean
}) {
  const { tier } = usePlayback()
  return tier && <CampusVideo key={tier} id={id} tier={tier} active={active} prepared={prepared} />
}

function mediaSources(id: CampusClip, tier: CampusTier) {
  const standard = [campusFile(id + "." + standardVideoFormat()), campusFile(id + ".mp4")]
  const hd = sitePath("/journey/delivery/" + id + "-1080.mp4")
  const preferred = tier === "4k" ? [campusFile(id + "-4k.mp4"), hd]
    : tier === "1080" ? [hd] : tier === "mobile" ? [campusFile(id + "-mobile.mp4")] : []
  return [...new Set([...preferred, ...standard])]
}

function CampusVideo({ id, tier, active, prepared }: {
  id: CampusClip
  tier: CampusTier
  active: boolean
  prepared: boolean
}) {
  const { visible, visit, actions, publish } = usePlayback()
  const current = visit(id)
  const requested = active || prepared
  const [status, setStatus] = useState<Status>("loading")
  const [index, setIndex] = useState(0)
  const [ready, setReady] = useState(false)
  const clip = useRef<HTMLVideoElement>(null)
  useVideoRelease(clip)
  const sources = mediaSources(id, tier)
  const source = sources[index]

  useLayoutEffect(() => {
    if (!requested) {
      setReady(false)
      setStatus("loading")
      setIndex(0)
    }
  }, [requested])

  useEffect(() => {
    publish(id, active ? status : undefined)
  }, [id, status, publish, active])

  useEffect(() => () => publish(id, undefined), [id, publish])

  function useFallback() {
    setReady(false)
    setStatus(index + 1 === sources.length ? "failed" : "loading")
    setIndex(index + 1)
  }

  // Pause in layout cleanup. The next clip's passive effect starts only
  // after the previous clip is paused, even on a multi-chapter jump.
  useLayoutEffect(() => {
    const video = clip.current
    return () => {
      if (!video) return
      if (active && video.readyState >= 1) current.time = video.currentTime
      video.pause()
    }
  }, [active, visible, source, requested, current])

  useEffect(() => {
    const video = clip.current
    if (!video || !active || !visible || !requested) return
    if (current.paused) {
      if (ready) setStatus("paused")
      return
    }
    let live = true
    const fallback = window.setTimeout(() => {
      if (live && video.readyState < 2) {
        setReady(false)
        setStatus("loading")
        setIndex(index + 1)
      }
    }, 4500)
    // The shortest campus move covers the full facade in just 2.63 s.
    video.playbackRate = id === "happy-valley" ? 0.8 : 1
    void video.play().catch((error: unknown) => {
      if (live && error instanceof DOMException && error.name === "NotAllowedError") setStatus("blocked")
    })
    return () => { live = false; clearTimeout(fallback) }
  }, [requested, source, active, visible, ready, current, index, id])

  useEffect(() => {
    if (requested && !source) setStatus("failed")
  }, [requested, source])

  useLayoutEffect(() => {
    if (!active) return
    actions[id] = () => {
      const video = clip.current
      if (status === "failed") {
        setStatus("loading")
        setIndex(0)
        return
      }
      if (!video || status === "loading") return
      if (status === "playing") {
        current.paused = true
        video.pause()
        setStatus("paused")
      } else {
        current.paused = false
        void video.play().catch(() => setStatus("blocked"))
      }
    }
    return () => { delete actions[id] }
  }, [id, actions, current, active, status])

  return requested && source && (
    <video key={source} ref={clip} src={source} className="campus-motion-image"
      data-ready={ready && status !== "blocked"} muted playsInline loop preload="auto"
      aria-hidden="true" disablePictureInPicture
      onLoadedMetadata={event => {
        const video = event.currentTarget
        if (current.time > 0 && Number.isFinite(video.duration)) {
          video.currentTime = Math.max(0, Math.min(current.time, video.duration - .042))
        }
      }}
      onLoadedData={() => setReady(true)}
      onPlaying={() => { setReady(true); setStatus("playing") }}
      onTimeUpdate={event => { if (active && ready) current.time = event.currentTarget.currentTime }}
      onError={useFallback}
    />
  )
}

