import { journeyDestination } from "../data/chapters"

import { useEffect, type ReactNode } from "react"

import { profile, resumePath } from "../data/profile"

import { phase3Enabled, scrollToFragment, sitePath } from "../navigation"
import { openCommandPalette } from "./toast"

export function ResumeLink({ className }: { className?: string }) {
  return (
    <a
      className={className}
      href={sitePath(resumePath)}
      download={profile.resumeFile}
    >
      Download résumé (PDF)
    </a>
  )
}

export function ModeNavigation({
  active,
}: {
  active?: "projects" | "journey"
}) {
  return (
    <nav className="mode-navigation" aria-label="Portfolio views">
      <a
        href={sitePath("/")}
        aria-label={profile.name + " · Portfolio overview"}
      >
        {profile.name}
      </a>
      {phase3Enabled && (
        <div className="mode-navigation-links">
          <div className="editorial-mode-switcher" role="group" aria-label="Portfolio mode">
            <a href={sitePath("/")}>Overview</a>
            <a
              href={sitePath(journeyDestination())}
              aria-current={active === "journey" ? "page" : undefined}
            >
              Journey
            </a>
          </div>
          <a
            href={sitePath("/projects")}
            aria-current={active === "projects" ? "page" : undefined}
          >
            Projects
          </a>
          <button
            type="button"
            className="cmd-trigger-btn"
            aria-label="Open command palette (Ctrl+K)"
            title="Quick jump (⌘K / Ctrl+K)"
            onClick={openCommandPalette}
          >
            ⌘K
          </button>
        </div>
      )}
    </nav>
  )
}

export default function PortfolioShell({
  children,

  active,

  title,

  theme = "light",
}: {
  children: ReactNode

  active?: "projects" | "journey"

  title: string

  theme?: "light" | "dark"
}) {
  useEffect(() => {
    document.title = title + " · " + profile.name

    scrollToFragment()
  }, [title])

  return (
    <div className={theme === "dark" ? "professional professional--dark" : "professional"}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="editorial-wrap">
        <ModeNavigation active={active} />
      </header>
      <main className="editorial-wrap" id="main-content" tabIndex={-1}>
        {children}
      </main>
      <footer className="editorial-wrap editorial-footer">
        <span>{profile.name}</span>
        <ResumeLink />
        <a href={sitePath("/#contact")}>
          Contact
        </a>
      </footer>
    </div>
  )
}
