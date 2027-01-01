import { useEffect, useRef, useState } from "react"
import { journeyDestination } from "../../data/chapters"
import { profile } from "../../data/profile"
import { projectCatalog } from "../../data/projectCatalog"
import { phase3Enabled, sitePath } from "../../navigation"
import { openCommandPalette } from "../toast"
import { ArrowUpRight, GitHubIcon, LinkedInIcon, MenuIcon } from "./HomeIcons"

const spySections = ["work", "skills", "patent", "education", "contact"] as const

export default function HomeHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string>("")
  const menuToggle = useRef<HTMLButtonElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return
      setMenuOpen(false)
      menuToggle.current?.focus()
    }
    window.addEventListener("keydown", closeOnEscape)
    return () => window.removeEventListener("keydown", closeOnEscape)
  }, [menuOpen])

  useEffect(() => {
    let raf = 0
    const syncProgress = () => {
      raf = 0
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      const pct = Math.min(1, Math.max(0, window.scrollY / maxScroll))
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${pct})`
      }
      if (window.scrollY < 160) {
        setActiveSection("")
        return
      }
      let current = ""
      for (const id of spySections) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 220) current = id
      }
      setActiveSection(current)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(syncProgress)
    }
    syncProgress()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className="nav-wrap"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu()
      }}
    >
      <a
        className="brand"
        href="#top"
        onClick={closeMenu}
        aria-label={profile.name + " Home"}
      >
        {profile.name} <span>.</span>
      </a>
      <button
        className="menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        ref={menuToggle}
        aria-controls="legacy-navigation"
        aria-expanded={menuOpen}
        aria-label="Toggle navigation menu"
      >
        <MenuIcon open={menuOpen} />
      </button>
      <nav
        className={menuOpen ? "nav-links open" : "nav-links"}
        id="legacy-navigation"
        aria-label="Main navigation"
      >
        {phase3Enabled && (
          <div className="mode-switcher-pill" role="group" aria-label="Portfolio mode">
            <a href={sitePath("/")} aria-current="page" onClick={closeMenu}>
              Overview
            </a>
            <a href={sitePath(journeyDestination())} onClick={closeMenu}>
              Journey
            </a>
          </div>
        )}
        <a
          href={phase3Enabled ? sitePath("/projects") : "#work"}
          className={activeSection === "work" ? "is-spy-active" : undefined}
          onClick={closeMenu}
        >
          Projects ({projectCatalog.length})
        </a>
        <a
          href="#skills"
          className={activeSection === "skills" ? "is-spy-active" : undefined}
          onClick={closeMenu}
        >
          Skills
        </a>
        <a
          href="#patent"
          className={activeSection === "patent" ? "is-spy-active" : undefined}
          onClick={closeMenu}
        >
          Patent
        </a>
        <a
          href="#education"
          className={activeSection === "education" ? "is-spy-active" : undefined}
          onClick={closeMenu}
        >
          Education
        </a>
        <button
          type="button"
          className="cmd-trigger-btn"
          aria-label="Open command palette (Ctrl+K)"
          title="Quick jump (⌘K / Ctrl+K)"
          onClick={() => {
            closeMenu()
            openCommandPalette()
          }}
        >
          ⌘K
        </button>
        <a
          className="nav-social-btn"
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeMenu}
        >
          <LinkedInIcon size={15} /> LinkedIn
        </a>
        <a
          className="nav-social-btn"
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeMenu}
        >
          <GitHubIcon size={15} /> GitHub
        </a>
        <a className="nav-cta" href="#contact" onClick={closeMenu}>
          Get in touch <ArrowUpRight size={14} />
        </a>
      </nav>
      <div className="nav-progress-bar" ref={progressRef} aria-hidden="true" />
    </header>
  )
}
