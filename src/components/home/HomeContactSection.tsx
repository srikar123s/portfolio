import { mailto, profile, resumePath } from "../../data/profile"
import { sitePath } from "../../navigation"
import CopyControl from "../CopyControl"
import {
  ArrowUpRight,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
} from "./HomeIcons"

export default function HomeContactSection() {
  return (
    <>
      <section className="contact-section" id="contact">
        <div className="contact-inner">
          <p className="contact-kicker">CONNECT &amp; HIRE</p>
          <div className="contact-title reveal">
            <h2>
              Ready to contribute
              <br />
              <em>to your team.</em>
            </h2>
            <div className="contact-actions-large">
              <a
                className="contact-round-button"
                href={mailto}
                aria-label={"Email " + profile.name}
              >
                <ArrowUpRight size={44} />
              </a>
            </div>
          </div>

          <div className="recruiter-connect-cards reveal">
            <div className="connect-card">
              <small>DIRECT EMAIL</small>
              <strong>{profile.email}</strong>
              <CopyControl
                className="copy-button"
                label="Copy email address"
                value={profile.email}
              />
            </div>

            <div className="connect-card">
              <small>PROFILES &amp; RESUME</small>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  margin: "8px 0 14px",
                }}
              >
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "var(--ink)",
                    fontWeight: 600,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "14px",
                    textDecoration: "none",
                  }}
                >
                  <LinkedInIcon size={16} /> linkedin.com/in/srikar-yalamarthi
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "var(--ink)",
                    fontWeight: 600,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "14px",
                    textDecoration: "none",
                  }}
                >
                  <GitHubIcon size={16} /> github.com/srikar123s
                </a>
                <a
                  href={sitePath(resumePath)}
                  download={profile.resumeFile}
                  style={{
                    color: "var(--ink)",
                    fontWeight: 600,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "14px",
                    textDecoration: "none",
                  }}
                >
                  <DownloadIcon size={16} /> Download Resume PDF
                </a>
              </div>
              <a
                className="copy-button"
                href={mailto + "?subject=AI%2FML%20or%20SDE%20Opportunity"}
              >
                Send Direct Email →
              </a>
            </div>
          </div>

          <div className="contact-footer-bar reveal">
            <div>
              <strong>{profile.name}</strong> — {profile.degree} ·{" "}
              {profile.university}
            </div>
            <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn Profile ↗
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Profile ↗
              </a>
              <a href={sitePath(resumePath)} download={profile.resumeFile}>
                Download Resume ↗
              </a>
              <a href="#top">Back to top ↑</a>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <span>
          © {new Date().getFullYear()} {profile.name} · All rights reserved
        </span>
        <span>{profile.university} · Computer Science &amp; Engineering</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  )
}
