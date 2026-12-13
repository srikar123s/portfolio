import { Component, type ReactNode } from "react"
import { mailto } from "../data/profile"
import { phase3Enabled, sitePath } from "../navigation"
import PortfolioShell, { ResumeLink } from "./PortfolioShell"

export function PortfolioFallback({
  reason,
}: {
  reason: "missing" | "failure"
}) {
  const missing = reason === "missing"
  const title = missing ? "Page not found" : "This page could not load"
  return (
    <PortfolioShell title={title}>
      <div className="editorial-intro">
        <h1>{title}</h1>
        {missing ? (
          <p>Check the address or browse the project collection.</p>
        ) : (
          <p>Reload this page to try again.</p>
        )}
        <div className="editorial-actions">
          {!missing && (
            <button
              className="editorial-button secondary"
              type="button"
              onClick={() => window.location.reload()}
            >
              Reload page
            </button>
          )}
          {phase3Enabled && (
            <a className="editorial-button" href={sitePath("/projects")}>
              Browse projects
            </a>
          )}
          <a href={sitePath("/")}>Original portfolio</a>
          <ResumeLink />
          <a href={mailto}>Email Srikar</a>
        </div>
      </div>
    </PortfolioShell>
  )
}

export class PortfolioErrorBoundary extends Component<{ children: ReactNode }, {
  failed: boolean
}> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? (
      <PortfolioFallback reason="failure" />
    ) : (
      this.props.children
    )
  }
}
