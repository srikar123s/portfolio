import { useEffect, useRef, useState } from "react"
import { chapterFor, chapters } from "../data/chapters"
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
  const [helpOpen, setHelpOpen] = useState(false)
  const glowRef = useRef<HTMLDivElement>(null)
  const hudBarRef = useRef<HTMLElement>(null)
  const scrollPctRef = useRef(0)
  const tourRafRef = useRef<number | null>(null)
  const tourLastTimeRef = useRef<number>(0)
  const tourFracYRef = useRef<number>(0)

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
      if (dest) {
        const mapped = chapterFor(dest)
        const idx = chapterTargets.findIndex((c) => c.id === mapped)
        if (idx >= 0) {
          setActiveIdx(idx)
          return
        }
      }

      // Fallback from anchor positions
      let idx = 0
      for (let i = 1; i < chapterTargets.length; i++) {
        const el = document.getElementById(chapterTargets[i].id)
        if (el && y + window.innerHeight * 0.2 >= position(el)) idx = i
      }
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
      // Gentle cinema glide (~145 px/sec — finishes 11,271px in ~75 seconds)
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

  // Keyboard shortcuts: '?' opens controls guide, 'p' toggles Play Story, 'Escape' closes guide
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

  const jumpToChapter = (id: string) => {
    setTouring(false)
    const el = document.getElementById(id)
    if (!el) return
    if (location.hash !== "#" + id) history.pushState(history.state, "", "#" + id)
    el.tabIndex = -1
    el.focus({ preventScroll: true })
    el.scrollIntoView({ behavior: "smooth" })
  }

  const activeChapter = chapterTargets[activeIdx] ?? chapterTargets[0]

  return (
    <>
      {/* Subtle 35mm Film Grain Texture */}
      {moving && <div className="journey-grain" aria-hidden="true" />}

      {/* Ambient Fine-Pointer Warm Gold Spotlight */}
      {moving && <div className="journey-cursor-glow" ref={glowRef} aria-hidden="true" />}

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

      {/* Subtle Bottom-Center Live Chapter Readout HUD (Chapters 02–10) */}
      {moving && activeIdx > 0 && (
        <div className="journey-hud-left" aria-hidden="true">
          <span className="hud-index">{activeChapter.num}</span>
          <span className="hud-sep">/</span>
          <span className="hud-total">10</span>
          <span className="hud-dot" />
          <span className="hud-title">{activeChapter.title}</span>
          <span className="hud-bar">
            <i ref={hudBarRef} style={{ transform: `scaleX(${scrollPctRef.current})` }} />
          </span>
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

      {/* Bottom-Right Play Story & Controls Hint */}
      {moving && (
        <div className="journey-hud-right">
          <button
            type="button"
            className={`hud-tour-btn${touring ? " is-playing" : ""}`}
            aria-pressed={touring}
            onClick={() => setTouring((prev) => !prev)}
            title={touring ? "Pause automatic story playback (P)" : "Auto-play the story film (P)"}
          >
            <span className="hud-tour-icon" aria-hidden="true">
              {touring ? "⏸" : "▶"}
            </span>
            <span>{touring ? "Pause film" : "Play film"}</span>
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
