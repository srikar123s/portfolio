import { journeyDestination } from "../data/chapters"

import { useEffect, type ReactNode } from "react"

import { profile, resumePath } from "../data/profile"

import { phase3Enabled, scrollToFragment, sitePath } from "../navigation"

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
  active?: "work" | "projects" | "journey"
}) {
  return (
    <nav className="mode-navigation" aria-label="Portfolio views">
      <a
        href={sitePath("/")}
        aria-label={profile.name + " · Original portfolio home"}
      >
        {profile.name}
      </a>
      {phase3Enabled && (
        <div className="mode-navigation-links">
          <div className="editorial-mode-switcher" role="group" aria-label="Portfolio mode">
            <a href={sitePath("/")}>Overview</a>
            <a
              href={sitePath("/work")}
              aria-current={active === "work" ? "page" : undefined}
            >
              Recruiter
            </a>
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
        </div>
      )}
    </nav>
  )
}

export default function PortfolioShell({
  children,

  active,

  title,
}: {
  children: ReactNode

  active?: "work" | "projects" | "journey"

  title: string
}) {
  useEffect(() => {
    document.title = title + " · " + profile.name

    scrollToFragment()
  }, [title])

  return (
    <div className="professional">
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
        <a href={sitePath(phase3Enabled ? "/work#contact" : "/#contact")}>
          Contact
        </a>
      </footer>
    </div>
  )
}
