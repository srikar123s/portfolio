import { useLayoutEffect, useRef, useState } from "react"

import { certifications, publication } from "../data/profile"

import { projectPath, sitePath } from "../navigation"

import "./evidenceLibrary.css"

type EvidenceRecord = typeof certifications[number] | "publication"

export default function EvidenceLibrary({
  credentialsOnly = false,
}: {
  credentialsOnly?: boolean
}) {
  const [query, setQuery] = useState("")

  const [active, setActive] = useState<EvidenceRecord | null>(null)

  const [previewFailed, setPreviewFailed] = useState(false)

  const dialog = useRef<HTMLDialogElement>(null)

  const close = useRef<HTMLButtonElement>(null)

  const opener = useRef<HTMLButtonElement>(null)

  const term = query.trim().toLocaleLowerCase()

  const matching = certifications.filter((item) =>
    [item.name, item.issuer, item.date, item.description]
      .join(" ")
      .toLocaleLowerCase()
      .includes(term),
  )

  useLayoutEffect(() => {
    if (active && dialog.current && !dialog.current.open) {
      dialog.current.showModal()

      close.current?.focus({ preventScroll: true })
    }
  }, [active])

  function open(record: EvidenceRecord, button: HTMLButtonElement) {
    opener.current = button

    setPreviewFailed(false)

    setActive(record)
  }

  function onClose() {
    opener.current?.focus({ preventScroll: true })

    setActive(null)
  }

  return (
    <div className="evidence-library">
      {!credentialsOnly && (
        <article
          className="evidence-publication"
          aria-labelledby="publication-record-title"
        >
          <p className="editorial-label">
            {publication.status} · {publication.published}
          </p>
          <h3 id="publication-record-title">{publication.title}</h3>
          <p>{publication.publicationNumber} · Named co-inventor</p>
          <p>{publication.statusDetail}</p>
          <div className="evidence-actions">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={(event) => open("publication", event.currentTarget)}
            >
              View publication record
            </button>
            <a href={projectPath("multi-hazard-prediction-system")}>
              Research case study ↗
            </a>
          </div>
        </article>
      )}
      <div className="credential-filters">
        <label>
          Find a credential
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <p role="status">
          {matching.length} of {certifications.length} credentials
        </p>
      </div>
      {matching.length ? (
        <ul className="editorial-list evidence-records">
          {matching.map((item) => (
            <li key={item.id} id={"credential-" + item.id}>
              <p className="editorial-label">
                {item.issuer} · {item.date}
              </p>
              <h3>{item.name}</h3>
              <button
                type="button"
                aria-label={"View record for " + item.name}
                aria-haspopup="dialog"
                onClick={(event) => open(item, event.currentTarget)}
              >
                View record
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="evidence-empty">
          No credentials match this search.{" "}
          <button type="button" onClick={() => setQuery("")}>
            Clear search
          </button>
        </p>
      )}

      <dialog
        className="evidence-dialog"
        ref={dialog}
        aria-labelledby="document-title"
        onClose={onClose}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return

          const links = Array.from(
            event.currentTarget.querySelectorAll<HTMLElement>(
              "button, a[href]",
            ),
          )

          const first = links[0]

          const last = links.at(-1)

          if (
            event.shiftKey
              ? document.activeElement === first
              : document.activeElement === last
          ) {
            event.preventDefault()

            const target = event.shiftKey ? last : first

            target?.focus()
          }
        }}
      >
        {active && (
          <div className="evidence-dialog-body">
            <form method="dialog">
              <button type="submit" ref={close}>
                Close viewer
              </button>
            </form>
            {active === "publication" ? (
              <>
                <p className="editorial-label">{publication.status}</p>
                <h2 id="document-title">{publication.title}</h2>
                <dl className="evidence-facts">
                  <div>
                    <dt>Publication</dt>
                    <dd>{publication.publicationNumber}</dd>
                  </div>
                  <div>
                    <dt>Filed</dt>
                    <dd>{publication.filed}</dd>
                  </div>
                  <div>
                    <dt>Published</dt>
                    <dd>
                      {publication.published} · Journal{" "}
                      {publication.journalIssue}
                    </dd>
                  </div>
                  <div>
                    <dt>Applicant</dt>
                    <dd>{publication.applicant}</dd>
                  </div>
                  <div>
                    <dt>Contribution</dt>
                    <dd>
                      Named as one of five inventors. The research case study
                      documents my terrain graph and refinement work.
                    </dd>
                  </div>
                </dl>
                <p>{publication.statusDetail}</p>
                <div className="evidence-actions">
                  <a
                    href={sitePath(publication.document)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open public-safe excerpt (PDF) ↗
                  </a>
                  <a
                    href={publication.journalUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Official journal, page 882 ↗
                  </a>
                </div>
                {previewFailed ? (
                  <p role="status">
                    Preview unavailable. The record and PDF link are still
                    available.
                  </p>
                ) : (
                  <figure className="publication-preview">
                    <img
                      src={sitePath("/evidence/publication-excerpt.webp")}
                      alt="Selected heading and title from the published application cover."
                      width="1050"
                      height="462"
                      loading="lazy"
                      onError={() => setPreviewFailed(true)}
                    />
                    <figcaption>
                      Cover excerpt from the supplied publication
                    </figcaption>
                  </figure>
                )}
              </>
            ) : (
              <>
                <p className="editorial-label">Credential record</p>
                <h2 id="document-title">{active.name}</h2>
                <p>
                  <strong>{active.issuer}</strong> · {active.date}
                </p>
                <p>{active.description}</p>
                <p>
                  {active.id === "qualcomm-ai"
                    ? "The supplied certificate text confirms the recipient and date. The course title comes from the submitted résumé and issuer program page."
                    : "The supplied certificate confirms the title, recipient and date."}{" "}
                  The link below describes the program.
                </p>
                <div className="evidence-actions">
                  <a href={active.url} target="_blank" rel="noreferrer">
                    Issuer program information ↗
                  </a>
                </div>
              </>
            )}
          </div>
        )}
      </dialog>
    </div>
  )
}
