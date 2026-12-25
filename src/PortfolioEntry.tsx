import { lazy, Suspense, useEffect } from "react"

import { readRoute, sitePath } from "./navigation"

import {
  PortfolioErrorBoundary,
  PortfolioFallback,
} from "./components/PortfolioFallback"

import RouteLoading from "./components/RouteLoading"

const LegacyPortfolio = lazy(() => import("./App"))

const WorkPage = lazy(() => import("./pages/WorkPage"))

const ProjectIndexPage = lazy(() => import("./pages/ProjectIndexPage"))

const ProjectPage = lazy(() => import("./pages/ProjectPage"))

const JourneyPage = lazy(() =>
  import.meta.env.VITE_JOURNEY_SLICE === "false"
    ? import("./pages/JourneyPreviewPage")
    : import("./pages/JourneyPage"),
)

function LegacyRedirect({ path }: { path: string }) {
  useEffect(() => {
    window.location.replace(sitePath(path))
  }, [path])

  return <a href={sitePath(path)}>Continue to the original portfolio</a>
}

function PortfolioRouteView() {
  const route = readRoute()

  useEffect(() => {
    const origin = document.querySelector<HTMLMetaElement>(
      'meta[name="portfolio-origin"]',
    )?.content

    if (
      !origin ||
      origin !== location.origin ||
      route.page === "not-found" ||
      route.page === "redirect"
    )
      return

    if (route.page === "project" && !document.querySelector(".deep-dive-title"))
      return

    const existing = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    )

    if (existing) {
      existing.href = origin + (location.pathname.replace(/\/+$/, "") || "/")

      return
    }

    const canonical = document.createElement("link")

    canonical.rel = "canonical"

    canonical.href = origin + (location.pathname.replace(/\/+$/, "") || "/")

    document.head.append(canonical)

    return () => canonical.remove()
  }, [route.page])

  switch (route.page) {
    case "legacy":
      return <LegacyPortfolio />

    case "work":
      return <WorkPage />

    case "projects":
      return <ProjectIndexPage />

    case "project":
      return <ProjectPage id={route.id} />

    case "journey":
      return <JourneyPage />

    case "redirect":
      return <LegacyRedirect path={route.path} />

    case "not-found":
      return <PortfolioFallback reason="missing" />
  }
}

export default function PortfolioEntry() {
  return (
    <PortfolioErrorBoundary>
      <Suspense fallback={<RouteLoading page={readRoute().page} />}>
        <PortfolioRouteView />
      </Suspense>
    </PortfolioErrorBoundary>
  )
}
