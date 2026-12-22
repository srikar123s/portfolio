import { useEffect, useState } from "react"
import { academicTimeline, publication } from "../data/profile"
import { sitePath } from "../navigation"

import { CampusControls, CampusMotion } from "./CampusPlayback"
import { campusFile, campusPhotos, campusClips, type CampusClip } from "./campusMedia"
import "./education-film.css"

function CampusPhoto({ scene, decorative = false }: { scene: CampusClip; decorative?: boolean }) {
  const photo = campusPhotos[scene]
  return <img
    className="campus-photo"
    src={campusFile(scene + ".webp")}
    srcSet={campusFile(scene + "-small.webp") + " 640w, " + campusFile(scene + ".webp") + " " + photo.width + "w"}
    sizes="100vw" width={photo.width} height={photo.height}
    alt={decorative ? "" : photo.alt} loading={decorative ? "eager" : "lazy"} decoding={decorative ? "sync" : "async"}
  />
}

export function AcademicTrack({ scene, upcoming }: {
  scene: CampusClip | null
  upcoming: CampusClip | null
}) {
  // Keep decoded posters mounted after the first approach. A fast reverse
  // jump can then paint its fallback immediately, independent of React playback.
  const [armed, setArmed] = useState(false)
  useEffect(() => {
    if (scene || upcoming) setArmed(true)
  }, [scene, upcoming])
  const usePosters = armed || scene !== null || upcoming !== null
  return <div className="campus-film" aria-hidden="true" data-shot={scene ?? "inactive"}>
    {campusClips.map(id => (
      <div className={"campus-layer campus-layer-" + id} key={id} data-layer={id === scene ? "current" : "hidden"}>

            {usePosters && <CampusPhoto scene={id} decorative />}
            <CampusMotion id={id} active={scene === id} prepared={upcoming === id} />

      </div>
    ))}
  </div>
}

function SchoolRecord({ entry, moving }: { entry: (typeof academicTimeline)[0 | 1]; moving: boolean }) {
  return (
    <section id={entry.id} className="academic-record campus-beat" tabIndex={-1} aria-labelledby={entry.id + "-title"}>
      {entry.id === "akshara" && <>
        <span id="origins" tabIndex={-1} className="campus-bookmark" />
        <span id="workspace" tabIndex={-1} className="campus-bookmark" />
      </>}
      <div className="academic-record-copy opening-copy">
        <p className="academic-period">{entry.period} · {entry.role}</p>
        <h2 id={entry.id + "-title"}>{entry.institution}</h2>
        <p className="academic-result">Résumé-listed aggregate · {entry.aggregate}</p>
        {!moving && <figure className="campus-document">
          <CampusPhoto scene={entry.id} /><figcaption>Original campus photograph</figcaption>
        </figure>}
        <CampusControls id={entry.id} />
        <div className="academic-jumps">
          {entry.id === "akshara" ? <a href="#happy-valley">Continue to Class XII ↓</a>
            : <a href="#education">Continue to university ↓</a>}
        </div>
      </div>
    </section>
  )
}

export default function EducationChapter({ moving }: { moving: boolean }) {
  const university = academicTimeline[2]
  return (
    <div id="campus-route" className="education-chapter">
      <div className="education-layout">
        <div className="education-archive">
          <SchoolRecord entry={academicTimeline[0]} moving={moving} />
          <SchoolRecord entry={academicTimeline[1]} moving={moving} />
          <section id="vit-vellore" className="academic-record campus-beat" tabIndex={-1} aria-labelledby="vit-title">
            <span id="education" tabIndex={-1} className="campus-bookmark" />
            <div className="academic-record-copy opening-copy">
              <p className="academic-period">{university.period}</p>
              <h2 id="vit-title">{university.institution}</h2>
              <p>{university.role}</p>
              {!moving && <figure className="campus-document">
                <CampusPhoto scene="vit-block" /><figcaption>Dr. M.G.R. Block · Original campus photograph</figcaption>
              </figure>}
              <CampusControls id="vit-block" />
              <div className="academic-jumps">
                <a href="#skills">Continue to the engineering desk ↓</a>
              </div>
              {!moving && <>
                <p>My work at VIT took me from software development to terrain modelling for flood and landslide research.</p>
                <a href={sitePath(publication.document)}>Published Indian patent application excerpt ↗</a>
                <div className="academic-jumps">
                <a href={sitePath("/work#education")}>Education in Work ↗</a>
                </div>
              </>}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
