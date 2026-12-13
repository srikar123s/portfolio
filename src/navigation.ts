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

export function scrollToFragment() {
  const hash = window.location.hash.slice(1)
  if (hash && /^[a-z0-9-]+$/i.test(hash))
    document.getElementById(hash)?.scrollIntoView()
}
