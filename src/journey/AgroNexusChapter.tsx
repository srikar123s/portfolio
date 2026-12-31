import { chapterNumber } from "../data/chapters"
import { useState, type RefObject } from "react"

import { agronexus } from "../data/agronexus"

import { getProjectSummary } from "../data/projectCatalog"

import { projectPath, sitePath } from "../navigation"

import { agroMedia, agroProgressAt, agroStages } from "./agroFilm"

import "./agro.css"

export const agroProject = getProjectSummary("agronexus-ai")

function FarmStill({ horizon = false }: { horizon?: boolean }) {
  const [failed, setFailed] = useState(false)

  return (
    <figure className="agro-still">
      {failed ? (
        <p role="status">Field illustration unavailable.</p>
      ) : (
        <img
          src={sitePath(horizon ? agroMedia.harvest : agroMedia.opening)}
          alt={horizon ? agroMedia.harvestAlt : agroMedia.openingAlt}
          width="1280"
          height="720"
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
      <figcaption>
        Rice lifecycle · {horizon ? "Harvest" : "Planting"}
      </figcaption>
    </figure>
  )
}

// A recorded resolver run, not a live model or a plot recommendation.

function DistrictTrace() {
  const [step, setStep] = useState(0)

  const stages = [
    [
      "Input",

      "Kakinada",

      "The example starts with a district in Andhra Pradesh. District boundaries matter when comparing records across years.",
    ],

    [
      "Match",

      agronexus.resolver.district_candidates.join(", "),

      "The resolver kept one district candidate. It used the normalized name directly, without an alias.",
    ],

    [
      "Decision",

      agronexus.resolver.match_status,

      "Check the district split before using older records. This run ends at the location check, before any crop ranking.",
    ],
  ]

  return (
    <figure className="district-trace">
      <figcaption>Recorded district lookup · Andhra Pradesh</figcaption>
      <ol aria-label="Inspect the district lookup">
        {stages.map(([label], i) => (
          <li key={label}>
            <button
              type="button"
              aria-pressed={step === i}
              aria-controls="district-result"
              onClick={() => setStep(i)}
            >
              {label}
            </button>
          </li>
        ))}
      </ol>
      <p id="district-result" aria-live="polite" aria-atomic="true">
        <strong>{stages[step][1]}</strong>
        {stages[step][2]}
      </p>
      <a
        href={
          agroProject.githubUrl +
          "/blob/e0535f86175bd4669e6d7fb1bcaac1aa8d043491/src/preprocessing.py"
        }
      >
        Inspect the resolver source ↗
      </a>
    </figure>
  )
}

export default function AgroNexusChapter({
  moving,

  entry,

  horizon,
}: {
  moving: boolean

  entry: RefObject<HTMLElement | null>

  horizon: RefObject<HTMLElement | null>
}) {
  if (moving) {
    return (
      <section
        className="agro-chapter agro-lifecycle"
        id="agronexus"
        tabIndex={-1}
        aria-labelledby="agro-title"
        ref={entry}
      >
        <div className="agro-film-run">
          <span
            id="agro-method"
            className="agro-film-bookmark"
            style={{ top: `${agroProgressAt(agroStages[1].frame) * 100}%` }}
            tabIndex={-1}
          />
          <span
            id="agro-evidence"
            className="agro-film-bookmark"
            style={{ top: `${agroProgressAt(agroStages[3].frame) * 100}%` }}
            tabIndex={-1}
          />
          <header className="agro-film-copy" inert>
            <p className="journey-chapter-label">
              <span>{chapterNumber("agronexus")}</span>Flagship project
            </p>
            <h2 id="agro-title">
              AgroNexus <em>AI</em>
            </h2>
            <ol className="agro-film-cues" aria-label="Project and crop stages">
              {agroStages.map(({ label, text }, index) => (
                <li data-cue={index} key={label}>
                  <p>{label}</p>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
            <div className="agro-film-actions">
              <a className="agro-case-link" href={projectPath(agroProject.id)}>
                Explore the case study <span aria-hidden="true">↗</span>
              </a>
              {agroProject.liveUrl && (
                <a
                  className="agro-case-link"
                  href={agroProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </header>
        </div>
        <section
          id="agro-horizon"
          className="agro-harvest-hold"
          aria-label="Harvest and hills"
          tabIndex={-1}
          ref={horizon}
        />
      </section>
    )
  }

  return (
    <section
      className="agro-chapter"
      id="agronexus"
      tabIndex={-1}
      aria-labelledby="agro-title"
      ref={entry}
    >
      <header className="agro-intro journey-copy">
        <p className="journey-chapter-label">
          <span>{chapterNumber("agronexus")}</span>Flagship project
        </p>
        <h2 id="agro-title">
          AgroNexus <em>AI</em>
        </h2>
        <p className="journey-focus">Screening crops with district evidence</p>
        <p className="journey-degree">{agronexus.problem}</p>
        <div className="agro-links">
          <a className="journey-primary" href={projectPath(agroProject.id)}>
            Read case study <span aria-hidden="true">↗</span>
          </a>
          {agroProject.liveUrl && (
            <a
              href={agroProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo <span aria-hidden="true">↗</span>
            </a>
          )}
          <a href={agroProject.githubUrl}>
            View source <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>
      <FarmStill />
      <section
        className="agro-panel"
        id="agro-method"
        tabIndex={-1}
        aria-labelledby="agro-method-title"
      >
        <h3 id="agro-method-title">From inputs to a decision</h3>
        <ol className="agro-process">
          {agronexus.architecture.map((step) => (
            <li key={step.name}>
              <h4>{step.name}</h4>
              <p>{step.detail}</p>
            </li>
          ))}
        </ol>
      </section>
      <section
        className="agro-panel"
        id="agro-evidence"
        tabIndex={-1}
        aria-labelledby="agro-evidence-title"
      >
        <h3 id="agro-evidence-title">What the code supports</h3>
        <DistrictTrace />
        <dl className="agro-evidence-list">
          <div>
            <dt>Implemented</dt>
            <dd>
              <ul>
                {agronexus.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt>Local code check</dt>
            <dd>{agronexus.boundaryCheck}</dd>
          </div>
          <div>
            <dt>My contribution</dt>
            <dd>{agronexus.role}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>{agronexus.stack.join(" · ")}</dd>
          </div>
          <div>
            <dt>Evaluation</dt>
            <dd>{agronexus.evaluation}</dd>
          </div>
          <div>
            <dt>Limits</dt>
            <dd>{agronexus.limitations}</dd>
          </div>
          <div>
            <dt>Planned</dt>
            <dd>{agronexus.planned}</dd>
          </div>
        </dl>
      </section>
      <section
        className="agro-panel agro-exit"
        id="agro-horizon"
        tabIndex={-1}
        aria-labelledby="agro-horizon-title"
        ref={horizon}
      >
        <h3 id="agro-horizon-title">At the field edge</h3>
        <p>
          For crop screening, I worked with evidence at the scale of a district.
          For flood and landslide research, I needed to follow water from one
          terrain cell to the next.
        </p>
        <FarmStill horizon />
        <div className="agro-links">
          <a href="#terrain">Continue into the valley ↓</a>
          <a href="#agronexus">
            Back to AgroNexus <span aria-hidden="true">↑</span>
          </a>
          <a href={sitePath("/projects")}>
            Browse all projects <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </section>
  )
}
