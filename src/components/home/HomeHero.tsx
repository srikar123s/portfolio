import { useEffect, useState } from "react"
import { journeyDestination } from "../../data/chapters"
import {
  certifications,
  profile,
  resumePath,
} from "../../data/profile"
import { flagshipProjects, projectCatalog } from "../../data/projectCatalog"
import { phase3Enabled, sitePath } from "../../navigation"
import { ArrowUpRight, DownloadIcon } from "./HomeIcons"

function CountUpStat({ target, pad = 2 }: { target: number; pad?: number }) {
  const [value, setValue] = useState(target)

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const start = performance.now()
    const duration = 680
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(eased * target))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    setValue(0)
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target])

  return <>{String(value).padStart(pad, "0")}</>
}

export default function HomeHero() {
  return (
    <section className="hero" id="top">
      <div className="hero-kicker-wrap">
        <div className="status-pill">
          <span className="status-dot" /> Targeting AI / ML Engineer &amp;
          SDE Roles
        </div>
        <div className="hero-stats-badge">
          <span>
            {profile.university} (CGPA <strong>{profile.cgpa}</strong>)
          </span>
          <span>•</span>
          <span>
            <strong>{projectCatalog.length}</strong> Projects
          </span>
        </div>
      </div>

      <div className="hero-main-grid">
        <div className="hero-content-col">
          <h1>
            Engineering applied AI
            <br />
            models &amp; scalable
            <br />
            <em>software systems.</em>
          </h1>

          <div className="hero-summary">
            <p>
              I’m <strong>{profile.name}</strong>, studying for an{" "}
              {profile.degree} at {profile.university} (expected July 2027 ·{" "}
              <strong>CGPA {profile.cgpa}</strong>). I build applied AI
              systems across crop decision support, flood and landslide
              simulations, and audio transcription and retrieval.
            </p>
            <div className="hero-actions">
              <a className="btn-primary" href="#work">
                View featured work <ArrowUpRight size={16} />
              </a>
              <a
                className="btn-secondary"
                href={sitePath(resumePath)}
                download={profile.resumeFile}
              >
                <DownloadIcon size={16} /> Resume (PDF)
              </a>
              {phase3Enabled && (
                <a
                  className="btn-secondary"
                  href={sitePath(journeyDestination())}
                >
                  Explore Journey <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="hero-portrait-col">
          <div className="hero-portrait-card">
            <img
              src={sitePath("/srikar-photo.webp")}
              alt={"Portrait of " + profile.name}
              className="hero-portrait-img"
            />
            <div className="hero-portrait-overlay" />
            <div className="hero-portrait-badge">
              <div className="hero-portrait-badge-info">
                <strong>{profile.name}</strong>
                <small>
                  VIT VELLORE · CSE (CGPA {profile.cgpa})
                </small>
              </div>
              <a
                className="hero-mini-scroll-btn"
                href="#work"
                aria-label="Scroll to projects"
                title="Explore projects"
              >
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Metrics Bar for Recruiters */}
      <div className="stats-banner">
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-number">
              <CountUpStat target={projectCatalog.length} />
            </span>
            <span className="stat-label">Portfolio projects</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">
              <CountUpStat target={1} />
            </span>
            <span className="stat-label">Published Patent App</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">
              <CountUpStat target={flagshipProjects.length} />
            </span>
            <span className="stat-label">Featured projects</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">
              <CountUpStat target={certifications.length} />
            </span>
            <span className="stat-label">Credentials</span>
          </div>
        </div>
      </div>
    </section>
  )
}
