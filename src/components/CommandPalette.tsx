import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react"
import { chapters } from "../data/chapters"
import { profile, publication, resumePath } from "../data/profile"
import { projectsData } from "../data/projectsData"
import { navigate, projectPath, sitePath } from "../navigation"
import { COMMAND_PALETTE_EVENT, emitToast, TOAST_EVENT } from "./toast"
import "./commandPalette.css"

type PaletteGroup = "Navigate" | "Journey Chapters" | "Projects" | "Actions"

interface PaletteItem {
  id: string
  group: PaletteGroup
  title: string
  subtitle: string
  keywords: string
  badge?: string
  run: () => void
}

function go(path: string) {
  if (path.startsWith("http")) {
    window.open(path, "_blank", "noopener,noreferrer")
    return
  }
  const url = new URL(path, window.location.origin)
  const samePath = url.pathname === window.location.pathname
  if (samePath && url.hash) {
    const target = document.getElementById(url.hash.slice(1))
    if (target) {
      if (window.location.hash !== url.hash) {
        window.history.pushState(window.history.state, "", url.hash)
      }
      target.tabIndex = -1
      target.focus({ preventScroll: true })
      target.scrollIntoView({ behavior: "smooth" })
      return
    }
  }
  navigate(url.href)
}

function downloadFile(href: string, filename: string, label: string) {
  const link = document.createElement("a")
  link.href = href
  link.download = filename
  document.body.append(link)
  link.click()
  link.remove()
  emitToast(`Downloading ${label}…`)
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)
  const [toast, setToast] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const toastTimerRef = useRef<number | null>(null)
  const listRef = useRef<HTMLDivElement>(null)

  const items = useMemo<PaletteItem[]>(() => {
    const navItems: PaletteItem[] = [
      {
        id: "nav-overview",
        group: "Navigate",
        title: "Overview",
        subtitle: "Recruiter-ready summary, skills, patent & contact",
        keywords: "home overview main recruiter summary",
        run: () => go(sitePath("/")),
      },
      {
        id: "nav-journey",
        group: "Navigate",
        title: "Journey Cinema",
        subtitle: "10-chapter interactive 4K visual narrative",
        keywords: "journey story film cinema 4k video",
        run: () => go(sitePath("/journey")),
      },
      {
        id: "nav-projects",
        group: "Navigate",
        title: "3D Reels Showcase",
        subtitle: `Explore all ${projectsData.length} projects in coverflow view`,
        keywords: "projects reels carousel showcase all portfolio",
        run: () => go(sitePath("/projects")),
      },
      {
        id: "nav-contact",
        group: "Navigate",
        title: "Contact & Hire",
        subtitle: profile.email,
        keywords: "contact email hire opportunity message",
        run: () => go(sitePath("/#contact")),
      },
    ]

    const chapterItems: PaletteItem[] = chapters.map(([id, num, title]) => ({
      id: `ch-${id}`,
      group: "Journey Chapters",
      title: `${num} · ${title}`,
      subtitle: "Jump inside Journey Cinema",
      keywords: `journey chapter ${num} ${title} ${id}`,
      badge: "Ch",
      run: () => go(sitePath(`/journey#${id}`)),
    }))

    const projectItems: PaletteItem[] = projectsData.flatMap((project) => {
      const base: PaletteItem = {
        id: `proj-${project.id}`,
        group: "Projects",
        title: project.title,
        subtitle: project.subtitle,
        keywords: `${project.title} ${project.tags.join(" ")} ${project.badge} ${project.category}`,
        badge: project.liveUrl ? "LIVE" : `/${project.number}`,
        run: () => go(projectPath(project.id)),
      }
      if (!project.liveUrl) return [base]
      return [
        base,
        {
          id: `live-${project.id}`,
          group: "Projects",
          title: `Live Demo · ${project.title}`,
          subtitle: project.liveUrl,
          keywords: `live demo app open ${project.title} ${project.tags.join(" ")}`,
          badge: "↗",
          run: () => go(project.liveUrl!),
        },
      ]
    })

    const actionItems: PaletteItem[] = [
      {
        id: "act-resume",
        group: "Actions",
        title: "Download Résumé (PDF)",
        subtitle: profile.resumeFile,
        keywords: "resume cv pdf download",
        run: () =>
          downloadFile(sitePath(resumePath), profile.resumeFile, "résumé PDF"),
      },
      {
        id: "act-patent",
        group: "Actions",
        title: "Download Patent Excerpt (PDF)",
        subtitle: `Indian Patent App · ${publication.publicationNumber}`,
        keywords: "patent pdf download publication multi-hazard",
        run: () =>
          downloadFile(
            sitePath(publication.document),
            "Multi-Hazard-Patent-Application-202641065384.pdf",
            "patent excerpt PDF",
          ),
      },
      {
        id: "act-copy-email",
        group: "Actions",
        title: "Copy Email Address",
        subtitle: profile.email,
        keywords: "copy email clipboard mail",
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email)
            emitToast(`Copied ${profile.email}`)
          } catch {
            emitToast(profile.email)
          }
        },
      },
      {
        id: "act-github",
        group: "Actions",
        title: "Open GitHub Profile",
        subtitle: "github.com/srikar123s",
        keywords: "github code repos profile",
        run: () => go(profile.github),
      },
      {
        id: "act-linkedin",
        group: "Actions",
        title: "Open LinkedIn Profile",
        subtitle: "linkedin.com/in/srikar-yalamarthi",
        keywords: "linkedin social profile",
        run: () => go(profile.linkedin),
      },
    ]

    return [...navItems, ...projectItems, ...chapterItems, ...actionItems]
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items.slice(0, 18)
    const terms = q.split(/\s+/)
    return items.filter((item) => {
      const hay = `${item.title} ${item.subtitle} ${item.keywords} ${item.group}`.toLowerCase()
      return terms.every((t) => hay.includes(t))
    })
  }, [items, query])

  const grouped = useMemo(() => {
    const order: PaletteGroup[] = [
      "Navigate",
      "Projects",
      "Journey Chapters",
      "Actions",
    ]
    return order
      .map((group) => ({
        group,
        items: filtered.filter((item) => item.group === group),
      }))
      .filter((section) => section.items.length > 0)
  }, [filtered])

  const flatFiltered = useMemo(
    () => grouped.flatMap((section) => section.items),
    [grouped],
  )

  useEffect(() => {
    setActiveIndex(0)
  }, [query, open])

  useEffect(() => {
    const openPalette = () => {
      openerRef.current = document.activeElement as HTMLElement | null
      setQuery("")
      setOpen(true)
    }

    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        if (open) {
          setOpen(false)
        } else {
          openPalette()
        }
      } else if (event.key === "Escape" && open) {
        event.preventDefault()
        setOpen(false)
      }
    }

    const onToast = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail
      if (!detail) return
      setToast(detail)
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current)
      }
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null)
        toastTimerRef.current = null
      }, 2600)
    }

    window.addEventListener("keydown", onKey)
    window.addEventListener(COMMAND_PALETTE_EVENT, openPalette)
    window.addEventListener(TOAST_EVENT, onToast)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener(COMMAND_PALETTE_EVENT, openPalette)
      window.removeEventListener(TOAST_EVENT, onToast)
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current)
      }
    }
  }, [open])

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => inputRef.current?.focus())
    } else if (openerRef.current) {
      openerRef.current.focus({ preventScroll: true })
      openerRef.current = null
    }
  }, [open])

  useEffect(() => {
    const activeEl = listRef.current?.querySelector<HTMLElement>(
      `[data-palette-idx="${activeIndex}"]`,
    )
    activeEl?.scrollIntoView({ block: "nearest" })
  }, [activeIndex])

  const execute = (item: PaletteItem) => {
    setOpen(false)
    openerRef.current = null
    item.run()
  }

  const onInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault()
      setActiveIndex((prev) =>
        flatFiltered.length ? (prev + 1) % flatFiltered.length : 0,
      )
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      setActiveIndex((prev) =>
        flatFiltered.length
          ? (prev - 1 + flatFiltered.length) % flatFiltered.length
          : 0,
      )
    } else if (event.key === "Enter" && flatFiltered[activeIndex]) {
      event.preventDefault()
      execute(flatFiltered[activeIndex])
    }
  }

  let runningIdx = -1

  return (
    <>
      {open && (
        <div
          className="cmd-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
          onClick={() => setOpen(false)}
        >
          <div className="cmd-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="cmd-input-row">
              <span className="cmd-search-glyph" aria-hidden="true">
                ⌘
              </span>
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder="Jump to project, chapter, live demo, or résumé…"
                aria-label="Search commands, projects, and chapters"
              />
              <button
                type="button"
                className="cmd-esc-btn"
                onClick={() => setOpen(false)}
                aria-label="Close command palette"
              >
                Esc
              </button>
            </div>

            <div className="cmd-results" ref={listRef} role="listbox">
              {flatFiltered.length === 0 ? (
                <p className="cmd-empty">No matches for “{query}”.</p>
              ) : (
                grouped.map((section) => (
                  <div className="cmd-group" key={section.group}>
                    <p className="cmd-group-label">{section.group}</p>
                    {section.items.map((item) => {
                      runningIdx++
                      const idx = runningIdx
                      const selected = idx === activeIndex
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="option"
                          aria-selected={selected}
                          data-palette-idx={idx}
                          className={`cmd-item${selected ? " is-selected" : ""}`}
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => execute(item)}
                        >
                          <div className="cmd-item-text">
                            <strong>{item.title}</strong>
                            <span>{item.subtitle}</span>
                          </div>
                          {item.badge && (
                            <span
                              className={`cmd-item-badge${item.badge === "LIVE" ? " is-live" : ""}`}
                            >
                              {item.badge}
                            </span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                ))
              )}
            </div>

            <div className="cmd-footer" aria-hidden="true">
              <span>
                <kbd>↑</kbd> <kbd>↓</kbd> Navigate
              </span>
              <span>
                <kbd>Enter</kbd> Open
              </span>
              <span>
                <kbd>Esc</kbd> Close
              </span>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="sy-toast" role="status" aria-live="polite">
          <i aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </>
  )
}
