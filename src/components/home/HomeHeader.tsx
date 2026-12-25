import { useEffect, useRef, useState } from "react"
import { journeyDestination } from "../../data/chapters"
import { profile } from "../../data/profile"
import { projectCatalog } from "../../data/projectCatalog"
import { phase3Enabled, sitePath } from "../../navigation"
import { ArrowUpRight, GitHubIcon, LinkedInIcon, MenuIcon } from "./HomeIcons"

export default function HomeHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuToggle = useRef<HTMLButtonElement>(null)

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
            <a href={sitePath("/work")} onClick={closeMenu}>
              Recruiter
            </a>
            <a href={sitePath(journeyDestination())} onClick={closeMenu}>
              Journey
            </a>
          </div>
        )}
        <a
          href={phase3Enabled ? sitePath("/projects") : "#work"}
          onClick={closeMenu}
        >
          Projects ({projectCatalog.length})
        </a>
        <a href="#skills" onClick={closeMenu}>
          Skills
        </a>
        <a href="#patent" onClick={closeMenu}>
          Patent
        </a>
        <a href="#education" onClick={closeMenu}>
          Education
        </a>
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
    </header>
  )
}
