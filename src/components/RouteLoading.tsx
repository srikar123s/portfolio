import { sitePath } from "../navigation"
import { ResumeLink } from "./PortfolioShell"

const posters: Record<string, string> = {
  origins: "education/akshara-small", akshara: "education/akshara-small",
  "happy-valley": "education/happy-valley-small",
  education: "education/vit-block-small", "vit-vellore": "education/vit-block-small",
  skills: "engineering-desk-small", agronexus: "agronexus/rice-entry",
  "agro-horizon": "agronexus/rice-harvest", terrain: "digital-twin/stage-1",
  "terrain-end": "river-valley-small", "caption-craft": "caption-craft/frame-0",
  projects: "caption-craft/frame-149", milestones: "exhibition/room-864",
  "gallery-door": "exhibition/room-864", next: "closing-horizon-small",
}

export default function RouteLoading({page}: {page:string}) {
  const poster = posters[location.hash.slice(1)] || "present/opening"
  return (
    <div className="professional route-loading" data-route={page}>
      {page === "journey" && <img src={sitePath("/journey/" + poster + ".webp")} alt="" />}
      <p role="status">{page === "journey" ? "Loading the journey…" : "Loading portfolio…"}</p>
      <a href={sitePath("/work")}>Work</a>
      <ResumeLink />
    </div>
  )
}
