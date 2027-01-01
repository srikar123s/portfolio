import { lazy, Suspense, useEffect, useState } from "react"

import {
  navigate,
  NAVIGATE_EVENT,
  readRoute,
  shouldInterceptLinkClick,
  sitePath,
} from "./navigation"

import {
  PortfolioErrorBoundary,
  PortfolioFallback,
} from "./components/PortfolioFallback"

import RouteLoading from "./components/RouteLoading"
import CommandPalette from "./components/CommandPalette"

const LegacyPortfolio = lazy(() => import("./App"))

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

function PortfolioRouteView({ route }: { route: ReturnType<typeof readRoute> }) {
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
  }, [route.page, route.page === "project" ? route.id : ""])

  switch (route.page) {
    case "legacy":
      return <LegacyPortfolio />

    case "work":
      return <LegacyRedirect path="/" />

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
  const [route, setRoute] = useState(() => readRoute())
  const [locationKey, setLocationKey] = useState(
    () => window.location.pathname + window.location.search,
  )

  useEffect(() => {
    const syncRoute = () => {
      setRoute(readRoute())
      setLocationKey(window.location.pathname + window.location.search)
    }
    const handleClick = (event: MouseEvent) => {
      const target = event.target as Element | null
      const anchor = target?.closest<HTMLAnchorElement>("a[href]")
      if (!anchor || !shouldInterceptLinkClick(event, anchor)) return
      event.preventDefault()
      navigate(anchor.href)
    }

    window.addEventListener("popstate", syncRoute)
    window.addEventListener(NAVIGATE_EVENT, syncRoute)
    document.addEventListener("click", handleClick)
    return () => {
      window.removeEventListener("popstate", syncRoute)
      window.removeEventListener(NAVIGATE_EVENT, syncRoute)
      document.removeEventListener("click", handleClick)
    }
  }, [])

  // Scroll to top only after the new route has mounted and committed,
  // so leaving /journey cannot overwrite the remembered chapter before unmount.
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: "auto" })
    }
  }, [locationKey])

  return (
    <PortfolioErrorBoundary>
      <Suspense fallback={<RouteLoading page={route.page} />}>
        <PortfolioRouteView route={route} />
      </Suspense>
      <CommandPalette />
    </PortfolioErrorBoundary>
  )
}
