import { useLayoutEffect, useRef, useState } from "react"

import { certifications, publication } from "../data/profile"

import { projectPath, sitePath } from "../navigation"

import "./evidenceLibrary.css"

type EvidenceRecord = typeof certifications[number] | "publication"

function previewPath(record: EvidenceRecord) {
  const id = record === "publication" ? record : record.id

  return sitePath("/evidence/" + id + ".webp")
}

export default function EvidenceLibrary({
  credentialsOnly = false,

  framed = false,
}: {
  credentialsOnly?: boolean

  framed?: boolean
}) {
  const displayNames: Record<string, string> = {
    "azure-ai": "Azure AI Fundamentals",

    "qualcomm-ai": "AI Technical Foundations",

    "networking-basics": "Networking Basics",

    "cybersecurity-intro": "Introduction to Cybersecurity",
  }

  const [query, setQuery] = useState("")

  const [dismissedPreview, setDismissedPreview] =
    useState<EvidenceRecord | null>(null)

  const [previewInput, setPreviewInput] = useState<"pointer" | "keyboard">("pointer")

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

  function preview(record: EvidenceRecord) {
    const title = record === "publication" ? publication.title : record.name

    return (
      <span className="credential-preview" aria-hidden="true">
        <img
          src={previewPath(record)}
          alt={title}
          decoding="async"
          loading="lazy"
        />
      </span>
    )
  }

  function frameEvents(record: EvidenceRecord) {
    return {
      "data-dismissed": dismissedPreview === record,

      onPointerEnter: (event: React.PointerEvent<HTMLButtonElement>) => {
        setPreviewInput("pointer")
        setDismissedPreview(null)
        const image = event.currentTarget.querySelector("img")
        if (image) image.loading = "eager"
      },

      onFocus: (event: React.FocusEvent<HTMLButtonElement>) => {
        setPreviewInput("keyboard")
        setDismissedPreview(null)
        const image = event.currentTarget.querySelector("img")
        if (image) image.loading = "eager"
      },

      onKeyDown: (event: React.KeyboardEvent<HTMLButtonElement>) => {
        if (event.key === "Escape") setDismissedPreview(record)
      },

      onClick: (event: React.MouseEvent<HTMLButtonElement>) =>
        open(record, event.currentTarget),
    }
  }

  return (
    <div className="evidence-library">
      {framed ? (
        <div
          className="evidence-wall-frames"
          data-input={previewInput}
          role="group"
          aria-label="Framed documents"
        >
          <button
            className="evidence-wall-frame evidence-wall-patent"
            aria-haspopup="dialog"
            type="button"
            {...frameEvents("publication")}
          >
            <span className="evidence-wall-paper">
              <span>{publication.status}</span>
              <span className="evidence-wall-frame-title">
                {publication.title}
              </span>
              <span>{publication.publicationNumber}</span>
            </span>
            {preview("publication")}
          </button>
          {certifications.map((item) => (
            <button
              className={"evidence-wall-frame evidence-wall-" + item.id}
              key={item.id}
              aria-haspopup="dialog"
              type="button"
              {...frameEvents(item)}
            >
              <span className="evidence-wall-paper">
                <span>{item.issuer.split(" ")[0]}</span>
                <span className="evidence-wall-frame-title">
                  {displayNames[item.id] ?? item.name}
                </span>
              </span>
              {preview(item)}
            </button>
          ))}
        </div>
      ) : (
        <>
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
        </>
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
                    <dt>Inventors</dt>
                    <dd>{publication.inventors.join(" · ")}</dd>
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
                    href={sitePath(publication.document)}
                    download="Multi-Hazard-Patent-Application-202641065384.pdf"
                  >
                    Download PDF ↓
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
                      src={previewPath(active)}
                      alt="First page of the published Indian patent application listing all five inventors."
                      width="1190"
                      height="1684"
                      loading="lazy"
                      onError={() => setPreviewFailed(true)}
                    />
                    <figcaption>
                      First page of the published application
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
                {previewFailed ? (
                  <p role="status">Certificate image unavailable.</p>
                ) : (
                  <figure className="publication-preview">
                    <img
                      src={previewPath(active)}
                      alt={active.name + " certificate for Srikar Yalamarthi"}
                      onError={() => setPreviewFailed(true)}
                    />
                    <figcaption>
                      Certificate preview with private details removed
                    </figcaption>
                  </figure>
                )}
                <p>{active.description}</p>
                <p>
                  The supplied certificate confirms the title, recipient and
                  date. The link below describes the program.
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
