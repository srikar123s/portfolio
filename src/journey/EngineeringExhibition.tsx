import { useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react"
import EvidenceLibrary from "../components/EvidenceLibrary"
import PublicContact from "../components/PublicContact"
import { agronexus } from "../data/agronexus"
import { captionSample } from "../data/captionCraft"
import { academicTimeline, certifications, profile, publication } from "../data/profile"
import { projectCatalog, type ProjectSummary } from "../data/projectCatalog"
import { projectsData } from "../data/projectsData"
import { projectPath, sitePath } from "../navigation"
import { closingCameraAt } from "./closingCamera"
import { position, registerShot } from "./director"
import { Screen } from "./Screen"
import "./exhibition.css"

const media = (name: string) => sitePath("/journey/" + name)

const groups = [
  { id: "ai", label: "AI & machine learning" },
  { id: "software", label: "Software & applications" },
  { id: "emerging", label: "Mobile & emerging tech" },
  { id: "research", label: "Research & innovation" },
] as const
type Group = typeof groups[number]["id"]
const emerging = new Set(["webstore-ar-vr", "hardware-shop-os", "chronowidget", "content-verse"])

function groupOf(project: ProjectSummary): Group {
  if (project.category === "sde") return emerging.has(project.id) ? "emerging" : "software"
  return project.category
}

function ExhibitProof({ id }: { id: string }) {
  if (id === "multi-hazard-prediction-system") {
    return <img src={media("terrain-elevation.webp")} alt="Western Ghats elevation map from the project evidence" width="740" height="510" />
  }
  if (id === "crop-connect-html") {
    return <img src={media("exhibition/crop-connect-storefront.webp")}
      alt="Seed listings in the archived Crop Connect storefront prototype" width="1000" height="584" />
  }
  if (id === "caption-craft") {
    return (
      <>
        <p>Saved Whisper transcription</p>
        <blockquote>{captionSample.transcript}</blockquote>
      </>
    )
  }
  if (id === "agronexus-ai") {
    return (
      <>
        <p>Recorded district resolver output</p>
        <dl>
          <div><dt>District</dt><dd>{agronexus.resolver.district_candidates[0]}</dd></div>
          <div><dt>Match status</dt><dd>{agronexus.resolver.match_status}</dd></div>
        </dl>
      </>
    )
  }
  const project = projectCatalog.find((item) => item.id === id)!
  return (
    <>
      <p>Project overview</p>
      <ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
    </>
  )
}

function GalleryDialog({ name, dialogRef, children }: {
  name: string
  dialogRef: RefObject<HTMLDialogElement | null>
  children: ReactNode
}) {
  return (
    <dialog className="exhibition-dialog" ref={dialogRef} aria-label={name}>
      <form method="dialog"><button autoFocus>Close <span aria-hidden="true">×</span></button></form>
      {children}
    </dialog>
  )
}

function ExhibitionMedia({ stage, projectId }: {
  stage: RefObject<HTMLElement | null>
  projectId: string
}) {
  const frame = useRef<HTMLElement>(null)
  const room = useRef<HTMLImageElement>(null)
  const landscape = useRef<HTMLImageElement>(null)

  useLayoutEffect(() => {
    const shell = stage.current!
    const layer = frame.current!
    const anchors = ["projects", "milestones", "gallery-door", "next"]
    let marks = [0, 0, 0, 0]
    let latest = scrollY
    function paint(y: number) {
      latest = y
      const [start, milestones, threshold, end] = marks
      const pivot = Math.max(1, end - threshold)
      const progress = Math.max(0, Math.min(1, (y + 1 - threshold) / pivot))
      const act = y + 1 >= end ? "closing" : y + 1 >= threshold ? "door" : y + 1 >= milestones ? "milestones" : "projects"
      if (shell.dataset.act !== act) shell.dataset.act = act
      const ready = !!landscape.current?.naturalWidth
      const pose = closingCameraAt(ready ? progress : 0)
      const canUseRoom = !!room.current?.naturalWidth
      const shot = ready && (!canUseRoom && act === "closing" || canUseRoom && pose.shot === "horizon") ? "horizon"
        : ready && canUseRoom ? pose.shot : "gallery"
      if (layer.dataset.shot !== shot) layer.dataset.shot = shot
      layer.style.setProperty("--room-pose", `translate3d(${pose.roomX * 100}%, ${pose.roomY * 100}%, 0) scale(${pose.roomScale})`)
      layer.style.setProperty("--sky-pose", `translate3d(${pose.skyX * 100}%, ${pose.skyY * 100}%, 0) scale(${pose.skyScale})`)
      layer.style.setProperty("--door-window", `inset(${pose.edge.top * 100}% ${pose.edge.right * 100}% ${pose.edge.bottom * 100}% ${pose.edge.left * 100}%)`)
      layer.style.setProperty("--phone-crop", ((1 - Math.min(1, progress * 1.45)) * 28) + "%")
      shell.toggleAttribute("data-entered", y + 1 >= start)
    }
    const stop = registerShot(shell, () => {
      marks = anchors.map((id) => position(document.getElementById(id)!))
    }, paint)
    const repaint = () => { if (marks[3] > 0) paint(latest) }
    const assets = [room.current!, landscape.current!]
    for (const asset of assets) asset.addEventListener("load", repaint)
    return () => {
      stop()
      for (const asset of assets) asset.removeEventListener("load", repaint)
    }
  }, [stage])

  return (
    <figure className="exhibition-frame" ref={frame} data-shot="gallery" aria-hidden="true">
      <div className="exhibition-aperture">
        <div className="exhibition-room">
          <img ref={room} src={media("exhibition/room-864.webp")}
            srcSet={media("exhibition/room-864.webp") + " 864w, " + media("exhibition/room-1536.webp") + " 1536w"}
            sizes="(max-width: 700px) 864px, 100vw" width="1536" height="1024" alt="" decoding="async" />
          <div className="exhibition-screen">
            <div className="exhibition-project-screen"><ExhibitProof id={projectId} /></div>
            <div className="exhibition-record-screen">
              <p>{publication.status}</p>
              <strong>{publication.title}</strong>
              <p>{publication.publicationNumber}</p>
            </div>
          </div>
        </div>
        <div className="exhibition-window">
          <img ref={landscape} src={media("closing-horizon-small.webp")}
            srcSet={media("closing-horizon-small.webp") + " 768w, " + media("closing-horizon.webp") + " 1440w"}
            sizes="100vw" width="1440" height="960" alt="" decoding="async" />
        </div>
      </div>
    </figure>
  )
}

export default function EngineeringExhibition({ moving }: { moving: boolean }) {
  const stage = useRef<HTMLElement>(null)
  const projectDialog = useRef<HTMLDialogElement>(null)
  const milestoneDialog = useRef<HTMLDialogElement>(null)
  const [group, setGroup] = useState<Group>("ai")
  const [projectId, setProjectId] = useState<string>(projectCatalog[0].id)
  const options = projectCatalog.filter((project) => groupOf(project) === group)
  const project = options.find((item) => item.id === projectId) ?? options[0]
  const dossier = projectsData.find((item) => item.id === project.id)!

  return (
    <section ref={stage} className={"engineering-exhibition" + (moving ? " exhibition-motion" : "")}
      data-act="projects" aria-label="Engineering exhibition">
      {moving && (
        <>
          <span className="exhibition-anchor" id="projects" tabIndex={-1} />
          <span className="exhibition-anchor" id="milestones" tabIndex={-1} />
          <span className="exhibition-anchor" id="gallery-door" tabIndex={-1} />
          <span className="exhibition-anchor" id="next" tabIndex={-1} />
        </>
      )}
      <div className="exhibition-viewport">
        {moving && <Screen overscan="800px"><ExhibitionMedia stage={stage} projectId={project.id} /></Screen>}
        <section className="exhibition-panel exhibit-projects" id={moving ? undefined : "projects"} aria-labelledby="project-directory-title">
          <header>
            <p className="exhibition-eyebrow">Selected work</p>
            <h2 id="project-directory-title">Engineering <em>exhibition.</em></h2>
          </header>
          <div className="exhibition-selector">
            <div className="exhibition-choices">
              <label>Category
                <select aria-label="Category" value={group} onChange={(event) => {
                  const next = event.currentTarget.value as Group
                  setGroup(next)
                  setProjectId(projectCatalog.find((item) => groupOf(item) === next)!.id)
                }}>
                  {groups.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
                </select>
              </label>
              <label>Project
                <select aria-label="Project" value={project.id} onChange={(event) => setProjectId(event.currentTarget.value)}>
                  {options.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
                </select>
              </label>
            </div>
            <p className="exhibit-summary">{project.summary}</p>
            <div className="exhibition-links">
              <button aria-haspopup="dialog" type="button" onClick={() => projectDialog.current?.showModal()}>View exhibit <span aria-hidden="true">↗</span></button>
              <a href={sitePath("/projects")}>All 15 projects</a>
              <a href="#next">Skip to closing <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>
        <section className="exhibition-panel exhibit-milestones" id={moving ? undefined : "milestones"} aria-labelledby="milestones-title">
          <header>
            <p className="exhibition-eyebrow">Research &amp; learning</p>
            <h2 id="milestones-title">Milestones.</h2>
          </header>
          <div className="exhibition-selector">
            <p className="exhibition-eyebrow">{publication.status}</p>
            <p>{publication.publicationNumber} · {publication.published}</p>
            <p>{profile.degree} · {profile.university}</p>
            <div className="exhibition-links">
              <button aria-haspopup="dialog" type="button" onClick={() => milestoneDialog.current?.showModal()}>Browse milestone records <span aria-hidden="true">↗</span></button>
              <a href="#next">Continue to closing <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>
        <section className="exhibition-panel exhibit-door" id={moving ? undefined : "gallery-door"} aria-label="Gallery doorway">
          <a className="exhibition-door-link" href="#next">Step outside <span aria-hidden="true">→</span></a>
        </section>
        <section className="exhibition-panel exhibit-closing" id={moving ? undefined : "next"} aria-labelledby="next-title">
          {!moving && <img className="exhibition-still" src={media("closing-horizon-small.webp")} alt="An open meadow and footpath toward the hills" width="768" height="512" loading="lazy" />}
          <div className="exhibition-portrait">
            <img src={media("present/photo-small.webp")} alt={profile.name} width="768" height="432" loading={moving ? "eager" : "lazy"} fetchPriority="low" />
          </div>
          <div className="exhibition-closing-copy">
            <h2 id="next-title">A story still <em>in progress.</em></h2>
            <p>Building intelligent systems to solve meaningful real-world problems.</p>
            <PublicContact />
            <div className="exhibition-links">
              <a href={sitePath("/projects")}>Complete project collection <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>
      </div>
      <GalleryDialog name="Project exhibit" dialogRef={projectDialog}>
        <h2>{project.title}</h2>
        <div className="exhibit-dialog-proof"><ExhibitProof id={project.id} /></div>
        <dl className="exhibition-project-facts">
          <div><dt>Problem</dt><dd>{dossier.problem}</dd></div>
          <div><dt>Solution</dt><dd>{dossier.solution}</dd></div>
          <div><dt>My contribution</dt><dd>{dossier.contribution}</dd></div>
          <div><dt>Technologies</dt><dd>{dossier.techStack.join(" · ")}</dd></div>
        </dl>
        <div className="exhibition-links">
          <a href={projectPath(project.id)}>Full case study ↗</a>
          <a href={project.githubUrl}>Source code ↗</a>
          {"liveUrl" in project && project.liveUrl && <a href={project.liveUrl}>Project demo ↗</a>}
        </div>
      </GalleryDialog>
      <GalleryDialog name="Milestone records" dialogRef={milestoneDialog}>
        <h2>Milestone records</h2>
        <div className="exhibition-academics">
          <h3>Academic record</h3>
          <ul>
            {academicTimeline.map((item) => <li key={item.id}><strong>{item.institution}</strong> · {item.role} · {item.period}</li>)}
          </ul>
          <h3>{certifications.length} credential records</h3>
        </div>
        <EvidenceLibrary />
      </GalleryDialog>
    </section>
  )
}
