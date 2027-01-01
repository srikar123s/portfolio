import { useLayoutEffect, useRef } from "react"
import EvidenceLibrary from "../components/EvidenceLibrary"
import { chapterNumber } from "../data/chapters"
import { certifications, mailto, profile, resumePath } from "../data/profile"
import { projectArtwork } from "../data/projectArtwork"
import { flagshipProjects, projectCatalog } from "../data/projectCatalog"
import { projectPath, sitePath } from "../navigation"
import { closingCameraAt } from "./closingCamera"
import { position, registerShot } from "./director"
import { useSizes } from "./Screen"
import "./milestoneEnding.css"

const stops = ["projects", "milestones", "gallery-door", "next"] as const
const liveDemoCount = projectCatalog.filter((p) => Boolean(p.liveUrl)).length
const clamp = (value: number) => Math.max(0, Math.min(1, value))
function ease(value: number) {
  const t = clamp(value)
  return t * t * (3 - 2 * t)
}

function EndingLinks() {
  return (
    <nav className="ending-links" aria-label="Résumé and contact">
      <a className="ending-link-primary" href={sitePath("/projects")}>
        Explore 3D Reels <span aria-hidden="true">↗</span>
      </a>
      <a href={sitePath(resumePath)} download={profile.resumeFile}>
        Résumé <span aria-hidden="true">↓</span>
      </a>
      <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a href={mailto}>Contact</a>
      <a href="#intro">Replay Journey <span aria-hidden="true">↑</span></a>
    </nav>
  )
}

export default function MilestoneEnding({ moving }: { moving: boolean }) {
  const stage = useRef<HTMLElement>(null)
  const aperture = useRef<HTMLDivElement>(null)
  const meadow = useRef<HTMLImageElement>(null)
  const sizes = useSizes("(max-width: 760px) 820px, 100vw")

  useLayoutEffect(() => {
    if (!moving) return

    const scene = stage.current!
    const outside = scene.querySelector<HTMLElement>(".ending-step")!
    const controls = scene.querySelector<HTMLElement>(".evidence-wall-frames")!
    const external = scene.querySelector<HTMLElement>(".ending-links")!
    const projects = scene.querySelector<HTMLElement>(".ending-projects")!
    const anchors = stops.map((id) => document.getElementById(id)!)
    let marks = [0, 0, 0, 0]
    let width = 1
    let height = 1

    let displayY: number | undefined
    let lastPose = ""
    let lastClose = -1
    let lastArrival = -1
    function measure() {
      lastPose = ""
      marks = anchors.map(position)
      width = aperture.current!.clientWidth
      height = aperture.current!.clientHeight
    }

    function setInert(node: HTMLElement, inert: boolean) {
      if (node.inert !== inert) node.inert = inert
    }
    function paint(y: number) {
      displayY = y
      const [entry, wall, door, end] = marks
      const scroll = y + 1
      const arrival = ease((scroll - entry) / Math.max(1, wall - entry))
      const close = clamp((scroll - door) / Math.max(1, end - door))
      const message = ease((close - .78) / .22)
      const pose = scroll < wall ? "projects" : scroll < door ? "wall" : scroll < end ? "door" : "closing"
      if (pose === lastPose && close === lastClose && arrival === lastArrival) return
      lastPose = pose
      lastClose = close
      lastArrival = arrival
      if (scene.dataset.ending !== pose) scene.dataset.ending = pose
      setInert(controls, pose !== "wall" && !(pose === "door" && close < .12))
      setInert(outside, (pose !== "wall" && pose !== "door") || close >= .52)
      setInert(external, pose !== "closing")
      setInert(projects, pose !== "projects")
      scene.toggleAttribute("data-ending-message", message > 0)

      const camera = closingCameraAt(meadow.current?.naturalWidth ? close : 0)
      const crop = Math.max(0, 1 - width / (height * 1.5)) / 2
      const offset = Math.min(.284, crop) * (1 - ease(close / .55))
      scene.style.setProperty("--ending-room", String(pose === "projects" ? 0 : 1))
      scene.style.setProperty("--ending-final", String(message))
      scene.style.setProperty("--ending-camera", "translateX(" + offset * 100 + "%)")
      scene.style.setProperty("--ending-approach", "translate(" + camera.roomX * 100 + "%, " + camera.roomY * 100 + "%) scale(" + camera.roomScale + ")")
      scene.style.setProperty("--ending-window", "inset(" + [camera.edge.top, camera.edge.right, camera.edge.bottom, camera.edge.left].map(edge => edge * 100 + "%").join(" ") + ")")
      scene.style.setProperty("--ending-sky", "translate(" + camera.skyX * 100 + "%, " + camera.skyY * 100 + "%) scale(" + camera.skyScale + ")")
      scene.style.setProperty("--ending-step", String(1 - ease((close - .38) / .14)))
      scene.toggleAttribute("data-through", camera.shot !== "gallery")
      scene.style.setProperty("--ending-cta", String(1 - .15 * arrival))
    }

    const sky = meadow.current
    function ready() {
      lastPose = ""
      if (displayY !== undefined) paint(displayY)
    }
    sky?.addEventListener("load", ready)
    const unregister = registerShot(scene, measure, paint)
    return () => {
      sky?.removeEventListener("load", ready)
      unregister()
      controls.inert = external.inert = projects.inert = outside.inert = false
      scene.removeAttribute("data-through")
      scene.dataset.ending = "projects"
      scene.removeAttribute("data-ending-message")
      for (const property of ["--ending-room", "--ending-final", "--ending-camera", "--ending-window", "--ending-sky", "--ending-approach", "--ending-step", "--ending-cta"]) {
        scene.style.removeProperty(property)
      }
    }
  }, [moving])

  return (
    <section ref={stage} className={"milestone-ending" + (moving ? " milestone-ending-motion" : "")}
      aria-label="Journey ending" data-ending="projects">
      {moving && stops.map((id) => <span className="ending-bookmark" id={id} tabIndex={-1} key={id} />)}
      <div className="ending-viewport">
        <div className="ending-projects" id={moving ? undefined : "projects"}>
          <div className="ending-directory">
            <p className="journey-chapter-label ending-kicker">
              <span>{chapterNumber("projects")}</span>Project archive
            </p>
            <p className="ending-directory-title">Beyond the three featured projects</p>
            <ul className="ending-stats-strip" aria-label="Portfolio highlights">
              <li><strong>{projectCatalog.length}</strong> Projects</li>
              <li><strong>{liveDemoCount}</strong> Live Demos</li>
              <li><strong>1</strong> Patent App</li>
              <li><strong>{certifications.length}</strong> Certifications</li>
            </ul>
            <div className="ending-preview-strip" aria-label="Featured projects preview">
              {flagshipProjects.map((item) => (
                <a
                  key={item.id}
                  className="ending-preview-card"
                  href={projectPath(item.id)}
                  onPointerMove={(e) => {
                    if (e.pointerType !== "mouse") return
                    const r = e.currentTarget.getBoundingClientRect()
                    const px = (e.clientX - r.left) / r.width - 0.5
                    const py = (e.clientY - r.top) / r.height - 0.5
                    e.currentTarget.style.setProperty("--tilt-x", `${(-py * 9).toFixed(2)}deg`)
                    e.currentTarget.style.setProperty("--tilt-y", `${(px * 9).toFixed(2)}deg`)
                    e.currentTarget.style.setProperty("--glare-x", `${(px + 0.5) * 100}%`)
                    e.currentTarget.style.setProperty("--glare-y", `${(py + 0.5) * 100}%`)
                  }}
                  onPointerLeave={(e) => {
                    e.currentTarget.style.removeProperty("--tilt-x")
                    e.currentTarget.style.removeProperty("--tilt-y")
                  }}
                >
                  <div className="ending-preview-media">
                    <img
                      src={sitePath(projectArtwork[item.id])}
                      alt=""
                      width="320"
                      height="200"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="ending-preview-num">/{item.number}</span>
                    {item.liveUrl && (
                      <span className="ending-preview-live" title="Live demo available">
                        <i aria-hidden="true" /> Live
                      </span>
                    )}
                  </div>
                  <span className="ending-preview-title">{item.title}</span>
                </a>
              ))}
            </div>
            <a className="ending-directory-cta" href={sitePath("/projects")}>
              Enter 3D Reels Showcase ({projectCatalog.length}) <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="ending-wall" id={moving ? undefined : "milestones"}>
          <h2 className="ending-wall-title">Milestones</h2>
          <div className="ending-image-window" ref={aperture}>
            <div className="ending-plate">
              <div className="ending-room">
                <img className="ending-room-image" src={sitePath("/journey/exhibition/room-864.webp")}
                  srcSet={sitePath("/journey/exhibition/room-864.webp") + " 864w, " + sitePath("/journey/exhibition/room-1536.webp") + " 1536w"}
                  sizes={sizes} width="1536" height="1024" loading="lazy" decoding="async" alt="" />
                <div className="ending-lamp-glow" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="ending-frame-mount">
                  <EvidenceLibrary framed />
                </div>
                <span className="ending-wall-hint" aria-hidden="true">
                  Select any frame to inspect
                </span>
              </div>
              {moving && <div className="ending-outside" aria-hidden="true">
                <img ref={meadow} src={sitePath("/journey/closing-horizon-small.webp")}
                  srcSet={sitePath("/journey/closing-horizon-small.webp") + " 768w, " + sitePath("/journey/closing-horizon.webp") + " 1440w"}
                  sizes={sizes} width="1440" height="960" loading="lazy" decoding="async" alt="" />
              </div>}
            </div>
          </div>
        </div>
        <a className="ending-step" id={moving ? undefined : "gallery-door"} href="#next">Step outside <span aria-hidden="true">→</span></a>
        <div className="ending-message" id={moving ? undefined : "next"}>
          <p className="ending-complete-pill">
            <span>{chapterNumber("next")}</span>Story complete
          </p>
          <h2 id="next-title">A story still <em>in progress.</em></h2>
          <p>{profile.name} · {profile.university} · CGPA {profile.cgpa}</p>
          <EndingLinks />
        </div>
      </div>
    </section>
  )
}
