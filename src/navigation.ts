interface ProjectRoute {
  page: "project"
  id: string
}

interface RedirectRoute {
  page: "redirect"
  path: string
}

export type PortfolioRoute = {
  page: "legacy" | "work" | "projects" | "journey" | "not-found"
} | ProjectRoute | RedirectRoute

interface RouteOptions {
  base?: string
  enabled?: boolean
}

export const phase3Enabled = import.meta.env.VITE_PORTFOLIO_V3 !== "false"

function basePath() {
  return new URL(
    import.meta.env.BASE_URL,
    window.location.origin,
  ).pathname.replace(/\/$/, "")
}

export function sitePath(path: string) {
  return basePath() + path
}

export function resolveRoute(
  pathname: string,
  { base = "", enabled = true }: RouteOptions = {},
): PortfolioRoute {
  if (base && pathname !== base && !pathname.startsWith(base + "/"))
    return { page: "not-found" }
  const path = pathname.slice(base.length).replace(/\/+$/, "") || "/"
  if (path === "/") return { page: "legacy" }

  const id = /^\/projects\/([a-z0-9-]+)$/.exec(path)?.[1]
  if (id) {
    return enabled
      ? { page: "project", id }
      : { page: "redirect", path: "/#project/" + id }
  }

  switch (path) {
    case "/work":
      return enabled ? { page: "work" } : { page: "redirect", path: "/#work" }
    case "/projects":
      return enabled
        ? { page: "projects" }
        : { page: "redirect", path: "/#work" }
    case "/journey":
      return enabled ? { page: "journey" } : { page: "redirect", path: "/" }
    default:
      return { page: "not-found" }
  }
}

export function readRoute() {
  return resolveRoute(window.location.pathname, {
    base: basePath(),
    enabled: phase3Enabled,
  })
}

export function projectPath(id: string) {
  return sitePath("/projects/" + id)
}

export const NAVIGATE_EVENT = "portfolio:navigate"

export function scrollToFragment() {
  const hash = window.location.hash.slice(1)
  if (hash && /^[a-z0-9-]+$/i.test(hash))
    document.getElementById(hash)?.scrollIntoView()
}

export function navigate(to: string, { replace = false } = {}) {
  if (typeof window === "undefined") return
  const next = new URL(to, window.location.href)
  const sameDocument =
    next.pathname === window.location.pathname &&
    next.search === window.location.search

  if (replace) {
    window.history.replaceState(null, "", next.pathname + next.search + next.hash)
  } else if (next.href !== window.location.href) {
    window.history.pushState(null, "", next.pathname + next.search + next.hash)
  }

  if (sameDocument && next.hash) {
    scrollToFragment()
    return
  }

  window.dispatchEvent(new Event(NAVIGATE_EVENT))
  if (next.hash) {
    requestAnimationFrame(() => scrollToFragment())
  } else {
    window.scrollTo({ top: 0, behavior: "auto" })
  }
}

export function shouldInterceptLinkClick(
  event: MouseEvent,
  anchor: HTMLAnchorElement,
): boolean {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return false
  }
  if (anchor.hasAttribute("download")) return false
  const target = anchor.getAttribute("target")
  if (target && target !== "_self") return false

  const rawHref = anchor.getAttribute("href")
  if (!rawHref || rawHref.startsWith("#")) return false

  let url: URL
  try {
    url = new URL(anchor.href, window.location.href)
  } catch {
    return false
  }
  if (url.origin !== window.location.origin) return false
  if (url.protocol !== "http:" && url.protocol !== "https:") return false

  // Do not intercept static documents/media such as .pdf, .jpg, .mp4, .wav.
  if (/\.[a-z0-9]+$/i.test(url.pathname)) return false

  const resolved = resolveRoute(url.pathname, {
    base: basePath(),
    enabled: phase3Enabled,
  })
  return resolved.page !== "not-found"
}
