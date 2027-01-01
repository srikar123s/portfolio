import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react"
import { chapterFor, chapters } from "../data/chapters"
import { disposeAmbientAudio, playChapterTick, setAmbientAudio } from "./ambientAudio"
import { position } from "./director"
import "./journeyChrome.css"

const chapterTargets = chapters.map(([id, num, title]) => ({
  id,
  num,
  title,
}))

export default function JourneyChrome({ moving }: { moving: boolean }) {
  const [activeIdx, setActiveIdx] = useState(0)
  const [showScrollCue, setShowScrollCue] = useState(true)
  const [touring, setTouring] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const [interlude, setInterlude] = useState<{ num: string; title: string } | null>(null)
  const [scrubHint, setScrubHint] = useState<{ pct: number; num: string; title: string } | null>(null)
  const [tickFractions, setTickFractions] = useState<number[]>(() =>
    chapterTargets.map((_, i) => i / Math.max(1, chapterTargets.length - 1)),
  )

  const glowRef = useRef<HTMLDivElement>(null)
  const hudBarRef = useRef<HTMLElement>(null)
  const scrubTrackRef = useRef<HTMLDivElement>(null)
  const scrollPctRef = useRef(0)
  const activeIdxRef = useRef(0)
  const scrubbingRef = useRef(false)
  const interludeTimerRef = useRef<number | null>(null)
  const tourRafRef = useRef<number | null>(null)
  const tourLastTimeRef = useRef<number>(0)
  const tourFracYRef = useRef<number>(0)

  // Measure real chapter tick positions on the timeline scrubber dynamically
  useEffect(() => {
    const measureTicks = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      const fracs = chapterTargets.map((ch) => {
        const el = document.getElementById(ch.id)
        if (!el) return null
        return Math.min(1, Math.max(0, position(el) / maxScroll))
      })
      if (fracs.every((f): f is number => f !== null && Number.isFinite(f))) {
        setTickFractions(fracs)
      }
    }
    const timer = window.setTimeout(measureTicks, 450)
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(measureTicks) : null
    ro?.observe(document.documentElement)
    window.addEventListener("resize", measureTicks)
    return () => {
      window.clearTimeout(timer)
      ro?.disconnect()
      window.removeEventListener("resize", measureTicks)
    }
  }, [moving])

  // Track active chapter + overall scroll progress cleanly with zero per-frame React state churn
  useEffect(() => {
    let raf = 0
    const sync = () => {
      raf = 0
      const y = window.scrollY
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      const pct = Math.min(1, Math.max(0, y / maxScroll))
      scrollPctRef.current = pct
      if (hudBarRef.current) {
        hudBarRef.current.style.transform = `scaleX(${pct})`
      }
      setShowScrollCue(pct < 0.04)

      const root = document.querySelector<HTMLElement>(".journey-book")
      const dest = root?.dataset.destination
      let idx = -1
      if (dest) {
        const mapped = chapterFor(dest)
        idx = chapterTargets.findIndex((c) => c.id === mapped)
      }
      if (idx < 0) {
        idx = 0
        for (let i = 1; i < chapterTargets.length; i++) {
          const el = document.getElementById(chapterTargets[i].id)
          if (el && y + window.innerHeight * 0.2 >= position(el)) idx = i
        }
      }
      activeIdxRef.current = idx
      setActiveIdx(idx)
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sync)
    }
    sync()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    const obs = new MutationObserver(onScroll)
    const root = document.querySelector(".journey-book")
    if (root) obs.observe(root, { attributes: true, attributeFilter: ["data-destination"] })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      obs.disconnect()
    }
  }, [])

  // Dispose Web Audio cleanly on unmount and pause when tab hides
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && soundOn) {
        void setAmbientAudio(false)
        setSoundOn(false)
      }
    }
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      document.removeEventListener("visibilitychange", onVisibility)
      disposeAmbientAudio()
      if (interludeTimerRef.current !== null) {
        window.clearTimeout(interludeTimerRef.current)
      }
    }
  }, [soundOn])

  // Ambient fine-pointer warm gold spotlight glow (60fps, transform only)
  useEffect(() => {
    if (!moving) return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    if (!window.matchMedia?.("(pointer: fine) and (hover: hover)").matches) return

    let targetX = window.innerWidth * 0.5
    let targetY = window.innerHeight * 0.5
    let curX = targetX
    let curY = targetY
    let raf = 0

    const tick = () => {
      curX += (targetX - curX) * 0.12
      curY += (targetY - curY) * 0.12
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${curX - 280}px, ${curY - 280}px, 0)`
      }
      if (Math.abs(targetX - curX) > 0.5 || Math.abs(targetY - curY) > 0.5) {
        raf = requestAnimationFrame(tick)
      } else {
        raf = 0
      }
    }

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      if (!raf) raf = requestAnimationFrame(tick)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("pointermove", onMove)
    }
  }, [moving])

  // Auto-Tour cinema playback (immediately yields to any user interaction)
  useEffect(() => {
    if (!touring) {
      if (tourRafRef.current !== null) {
        cancelAnimationFrame(tourRafRef.current)
        tourRafRef.current = null
      }
      return
    }

    tourLastTimeRef.current = performance.now()
    tourFracYRef.current = window.scrollY
    const stopTour = () => setTouring(false)

    const step = (now: number) => {
      const dt = Math.min(64, Math.max(0, now - tourLastTimeRef.current))
      tourLastTimeRef.current = now
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      tourFracYRef.current = Math.min(maxScroll, tourFracYRef.current + (dt * 145) / 1000)
      window.scrollTo({ top: Math.round(tourFracYRef.current), behavior: "instant" })
      if (tourFracYRef.current >= maxScroll - 2) {
        setTouring(false)
        return
      }
      tourRafRef.current = requestAnimationFrame(step)
    }

    tourRafRef.current = requestAnimationFrame(step)
    window.addEventListener("wheel", stopTour, { passive: true })
    window.addEventListener("touchstart", stopTour, { passive: true })
    window.addEventListener("pointerdown", stopTour, { passive: true })
    window.addEventListener("keydown", stopTour)

    return () => {
      if (tourRafRef.current !== null) {
        cancelAnimationFrame(tourRafRef.current)
        tourRafRef.current = null
      }
      window.removeEventListener("wheel", stopTour)
      window.removeEventListener("touchstart", stopTour)
      window.removeEventListener("pointerdown", stopTour)
      window.removeEventListener("keydown", stopTour)
    }
  }, [touring])

  // Keyboard shortcuts: '?' opens controls guide, 'p' toggles Play film, 'Escape' closes guide
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const tag = target?.tagName ?? ""
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target?.isContentEditable) return

      if (event.key === "?" && !event.metaKey && !event.ctrlKey) {
        event.preventDefault()
        setHelpOpen((open) => !open)
      } else if (event.key === "Escape" && helpOpen) {
        event.preventDefault()
        setHelpOpen(false)
      } else if (event.key.toLowerCase() === "p" && !event.metaKey && !event.ctrlKey && !event.altKey && moving) {
        event.preventDefault()
        setTouring((prev) => !prev)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [helpOpen, moving])

  const flashInterlude = (targetIdx: number) => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    if (Math.abs(targetIdx - activeIdxRef.current) < 2) return
    const target = chapterTargets[targetIdx]
    if (!target) return
    setInterlude({ num: target.num, title: target.title })
    if (interludeTimerRef.current !== null) {
      window.clearTimeout(interludeTimerRef.current)
    }
    interludeTimerRef.current = window.setTimeout(() => {
      setInterlude(null)
      interludeTimerRef.current = null
    }, 680)
  }

  const jumpToChapter = (id: string) => {
    setTouring(false)
    const targetIdx = chapterTargets.findIndex((c) => c.id === id)
    if (targetIdx >= 0) {
      flashInterlude(targetIdx)
      playChapterTick()
    }
    const el = document.getElementById(id)
    if (!el) return
    if (location.hash !== "#" + id) history.pushState(history.state, "", "#" + id)
    el.tabIndex = -1
    el.focus({ preventScroll: true })
    el.scrollIntoView({ behavior: "smooth" })
  }

  const toggleSound = async () => {
    const next = !soundOn
    const active = await setAmbientAudio(next)
    setSoundOn(active)
  }

  // Scrubbable film timeline helpers (compute live anchor offsets so labels are always exact)
  const chapterForPct = (pct: number) => {
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight,
    )
    const y = pct * maxScroll
    let best = 0
    for (let i = 1; i < chapterTargets.length; i++) {
      const el = document.getElementById(chapterTargets[i].id)
      const at = el ? position(el) : tickFractions[i] * maxScroll
      if (y + 12 >= at) best = i
    }
    return chapterTargets[best] ?? chapterTargets[0]
  }

  const pctFromEvent = (e: ReactPointerEvent<HTMLDivElement>) => {
    const rect = scrubTrackRef.current?.getBoundingClientRect()
    if (!rect || rect.width <= 0) return 0
    return Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
  }

  const scrubToPct = (pct: number) => {
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight,
    )
    window.scrollTo({ top: Math.round(pct * maxScroll), behavior: "instant" })
  }

  const onScrubDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    setTouring(false)
    scrubbingRef.current = true
    const pct = pctFromEvent(e)
    const ch = chapterForPct(pct)
    setScrubHint({ pct, num: ch.num, title: ch.title })
    scrubToPct(pct)
    playChapterTick()
  }

  const onScrubMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const pct = pctFromEvent(e)
    const ch = chapterForPct(pct)
    setScrubHint({ pct, num: ch.num, title: ch.title })
    if (scrubbingRef.current) scrubToPct(pct)
  }

  const onScrubUp = () => {
    scrubbingRef.current = false
  }

  const activeChapter = chapterTargets[activeIdx] ?? chapterTargets[0]

  return (
    <>
      {/* Subtle 35mm Film Grain Texture (fast tiled pattern, compositor-friendly) */}
      {moving && <div className="journey-grain" aria-hidden="true" />}

      {/* Ambient Fine-Pointer Warm Gold Spotlight */}
      {moving && <div className="journey-cursor-glow" ref={glowRef} aria-hidden="true" />}

      {/* Editorial Reel-Splice Interlude Card on Multi-Chapter Jumps */}
      {interlude && (
        <div className="journey-interlude" aria-hidden="true">
          <div className="journey-interlude-card">
            <span>{interlude.num} / 10</span>
            <strong>{interlude.title}</strong>
          </div>
        </div>
      )}

      {/* Floating Right-Edge Interactive Chapter Rail */}
      <nav className="journey-chapter-rail" aria-label="Chapter progress rail">
        {chapterTargets.map((ch, idx) => {
          const isActive = idx === activeIdx
          const isPassed = idx < activeIdx
          return (
            <button
              key={ch.id}
              type="button"
              className={`rail-node${isActive ? " is-active" : ""}${isPassed ? " is-passed" : ""}`}
              aria-current={isActive ? "location" : undefined}
              aria-label={`Jump to chapter ${ch.num}: ${ch.title}`}
              onClick={() => jumpToChapter(ch.id)}
            >
              <span className="rail-label">
                <em>{ch.num}</em> {ch.title}
              </span>
              <span className="rail-tick" aria-hidden="true" />
            </button>
          )
        })}
      </nav>

      {/* Bottom-Center Scrubbable Timeline HUD (Chapters 02–10) */}
      {moving && activeIdx > 0 && (
        <div className="journey-hud-left">
          <span className="hud-index">{activeChapter.num}</span>
          <span className="hud-sep">/</span>
          <span className="hud-total">10</span>
          <span className="hud-dot" aria-hidden="true" />
          <span className="hud-title">{activeChapter.title}</span>
          <div
            className="hud-scrub-wrap"
            ref={scrubTrackRef}
            role="slider"
            tabIndex={0}
            aria-label="Scrub story timeline"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(scrollPctRef.current * 100)}
            onPointerDown={onScrubDown}
            onPointerMove={onScrubMove}
            onPointerUp={onScrubUp}
            onPointerCancel={onScrubUp}
            onPointerLeave={() => {
              if (!scrubbingRef.current) setScrubHint(null)
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault()
                scrubToPct(Math.min(1, scrollPctRef.current + 0.05))
              } else if (e.key === "ArrowLeft") {
                e.preventDefault()
                scrubToPct(Math.max(0, scrollPctRef.current - 0.05))
              }
            }}
          >
            {scrubHint && (
              <span
                className="hud-scrub-tooltip"
                style={{ left: `${scrubHint.pct * 100}%` }}
                aria-hidden="true"
              >
                {scrubHint.num} · {scrubHint.title}
              </span>
            )}
            <span className="hud-bar">
              <i ref={hudBarRef} style={{ transform: `scaleX(${scrollPctRef.current})` }} />
              {tickFractions.map((frac, i) => (
                <b
                  key={chapterTargets[i].id}
                  className="hud-bar-tick"
                  style={{ left: `${frac * 100}%` }}
                  aria-hidden="true"
                />
              ))}
            </span>
          </div>
        </div>
      )}

      {/* Opening Scroll Cue (visible only on Chapter 01) */}
      {moving && activeIdx === 0 && showScrollCue && (
        <button
          type="button"
          className="journey-scroll-cue"
          aria-label="Scroll to Origins chapter"
          onClick={() => jumpToChapter("akshara")}
        >
          <span>Scroll to explore</span>
          <i aria-hidden="true" />
        </button>
      )}

      {/* Bottom-Right Play Story, Ambient Audio & Controls Hint */}
      {moving && (
        <div className="journey-hud-right">
          <button
            type="button"
            className={`hud-tour-btn${touring ? " is-playing" : ""}`}
            aria-pressed={touring}
            onClick={() => {
              playChapterTick()
              setTouring((prev) => !prev)
            }}
            title={touring ? "Pause automatic story playback (P)" : "Auto-play the story film (P)"}
          >
            <span className="hud-tour-icon" aria-hidden="true">
              {touring ? "⏸" : "▶"}
            </span>
            <span>{touring ? "Pause film" : "Play film"}</span>
          </button>
          <button
            type="button"
            className={`hud-audio-btn${soundOn ? " is-on" : ""}`}
            aria-pressed={soundOn}
            aria-label={soundOn ? "Mute ambient sound" : "Enable ambient sound"}
            title={soundOn ? "Mute ambient sound" : "Enable ambient sound"}
            onClick={toggleSound}
          >
            {soundOn ? "♪" : "⊘"}
          </button>
          <button
            type="button"
            className="hud-help-btn"
            aria-expanded={helpOpen}
            aria-label="Keyboard shortcuts"
            title="Keyboard shortcuts (?)"
            onClick={() => setHelpOpen((prev) => !prev)}
          >
            ?
          </button>
        </div>
      )}

      {/* Keyboard Controls Sheet */}
      {helpOpen && (
        <div
          className="journey-shortcuts-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Journey keyboard controls"
          onClick={() => setHelpOpen(false)}
        >
          <div className="journey-shortcuts-card" onClick={(e) => e.stopPropagation()}>
            <div className="shortcuts-head">
              <h3>Cinema Controls</h3>
              <button type="button" onClick={() => setHelpOpen(false)} aria-label="Close controls">
                ×
              </button>
            </div>
            <dl>
              <div><dt><kbd>⌘</kbd> + <kbd>K</kbd></dt><dd>Quick command palette</dd></div>
              <div><dt><kbd>J</kbd> / <kbd>K</kbd></dt><dd>Next / previous chapter</dd></div>
              <div><dt><kbd>P</kbd></dt><dd>Play or pause auto-tour film</dd></div>
              <div><dt><kbd>Home</kbd> / <kbd>End</kbd></dt><dd>Jump to opening / closing</dd></div>
              <div><dt><kbd>?</kbd></dt><dd>Toggle this guide</dd></div>
              <div><dt><kbd>Esc</kbd></dt><dd>Close guide</dd></div>
            </dl>
          </div>
        </div>
      )}
    </>
  )
}
