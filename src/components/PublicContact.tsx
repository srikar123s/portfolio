import { mailto, profile } from "../data/profile"
import CopyControl from "./CopyControl"
import { ResumeLink } from "./PortfolioShell"

export default function PublicContact() {
  return (
    <div className="public-contact">
      <p>
        <a href={mailto}>{profile.email}</a>
      </p>
      <div className="editorial-actions">
        <ResumeLink className="editorial-button" />
        <CopyControl
          label="Copy email address"
          value={profile.email}
          className="editorial-button secondary"
        />
      </div>
      <div className="editorial-actions public-profiles">
        <a href={profile.linkedin}>LinkedIn (may require sign-in)</a>
        <a href={profile.github}>GitHub</a>
      </div>
    </div>
  )
}
