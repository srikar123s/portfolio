import type { Project } from "../types/project"

import { getProjectSummary } from "./projectCatalog"

import { publication } from "./profile"

import { agronexus } from "./agronexus"

import { multiHazard } from "./multiHazard"

import { captionCraft } from "./captionCraft"

import { collectionDossiers } from "./collectionDossiers"

const captionSummary = getProjectSummary("caption-craft")

export const projectsData: Project[] = [
  {
    ...getProjectSummary("agronexus-ai"),

    subtitle: "District crop screening and cultivation records",

    badge: "AI / Capstone Project",

    description:
      "A capstone application for screening crop options with district evidence and following decisions through planting and harvest.",

    highlights: [...agronexus.features],

    academicMeta: {
      type: "Capstone Project",

      courseCode: "CSI4901 - Capstone Project",

      institution: "Vellore Institute of Technology (VIT), Vellore",

      department:
        "School of Computer Science and Engineering (SCOPE) · Integrated M.Tech CSE",
    },

    overview:
      "AgroNexus AI serves farmers comparing crop options. The farmer flow connects district screening with cultivation and harvest records. Historical replay and synthetic comparisons run separately.",

    problem: agronexus.problem,

    solution:
      "The system checks the evidence it can use, ranks supported crops when the required inputs are present, and records planting and harvest through the cultivation workflow.",

    architecture: {
      summary:
        "Farmer inputs + district reference data → readiness → supported crop options → cultivation and harvest records",

      steps: [...agronexus.architecture],
    },

    modules: [
      {
        title: "District crop screening",

        description: agronexus.architecture[0].detail,

        inputs: ["State and district", "Budget in INR", "Area in acres"],

        outputs: [
          "Season and evidence summary",

          "Ranked options or an explicit deferral",
        ],
      },

      {
        title: "Cultivation and harvest",

        description: agronexus.architecture[3].detail,

        inputs: ["Confirmed planting", "Harvest area, production and unit"],

        outputs: [
          "Owned cultivation and harvest records",

          "Linked feedback and revision history",
        ],
      },

      {
        title: "Research validation",

        description: agronexus.evaluation,
      },
    ],

    techStack: [...agronexus.stack],

    contribution: agronexus.role,

    implementation:
      "React/Vite serves the frontend. The Python/FastAPI backend reads local reference data, returns screening explanations and persists cultivation, decisions and harvest observations in SQLite.",

    results: [],

    evaluation: agronexus.evaluation + " " + agronexus.boundaryCheck,

    evidenceLinks: [
      {
        path: "https://github.com/srikar123s/AgroNexus-AI/blob/e0535f86175bd4669e6d7fb1bcaac1aa8d043491/backend/main.py",

        label: "FastAPI screening and cultivation routes",
      },

      {
        path: "https://github.com/srikar123s/AgroNexus-AI/blob/e0535f86175bd4669e6d7fb1bcaac1aa8d043491/src/preprocessing.py#L169-L197",

        label: "District boundary check in source",
      },

      { path: "/journey#agro-evidence", label: "AgroNexus project scene" },
    ],

    challenges: agronexus.limitations + " " + agronexus.planned,

    visual: (
      <div className="visual-bg-agri">
        <div className="atlas-window" aria-hidden="true">
          <div className="atlas-content">
            <div className="window-top">
              <span>AgroNexus AI</span>
              <small>Workflow illustration</small>
            </div>
            <div className="atlas-list">
              <span>District evidence</span>
              <span>Readiness check</span>
              <span>Supported crop options</span>
            </div>
          </div>
        </div>
      </div>
    ),
  },

  {
    ...getProjectSummary("multi-hazard-prediction-system"),

    subtitle: "Adaptive terrain graphs for flood and landslide research",

    badge: "Published Indian patent application",

    description: multiHazard.problem,

    highlights: [
      publication.status + " · " + publication.publicationNumber,

      "Downhill terrain graph with rainfall memory and flow accumulation",

      "Flood and landslide indicators with adaptive refinement",

      "Western Ghats map evidence with scoped units and legends",
    ],

    academicMeta: {
      type: "Mini Project",

      courseCode: "CSI1006 Mini Project",

      institution: "Vellore Institute of Technology (VIT), Vellore",

      department:
        "School of Computer Science and Engineering (SCOPE) · Integrated M.Tech CSE",

      patentNo: "Indian patent application " + publication.applicationNumber,

      patentStatus: publication.status,

      publicationDate: publication.published,

      patentDocUrl: publication.document,
    },

    overview:
      "The digital twin explores interacting flood and landslide indicators from terrain and rainfall. A React/Leaflet dashboard displays GeoJSON and charts served by a Python/FastAPI application. The prototype has historical, live-input and user-defined rainfall modes.",

    problem: multiHazard.problem,

    solution:
      "Route water-related state downhill, combine the flood and slope indicators, and refine selected cells for closer analysis.",

    architecture: {
      summary:
        "Elevation and rainfall → terrain graph → flood and landslide indicators → local refinement → GeoJSON and dashboard",

      steps: [...multiHazard.architecture],
    },

    formulas: [
      {
        title: "Composite risk index in the source code",

        latex: "C = 0.6 F_{norm} + 0.4 L_{norm}",

        explanation:
          "The engine normalizes flood index and landslide stress by their ranges in the run and combines them. The result is a relative, unitless model index.",

        variables: [
          { symbol: "F_{norm}", meaning: "Normalized flood index" },

          { symbol: "L_{norm}", meaning: "Normalized landslide stress" },
        ],
      },
    ],

    modules: [
      {
        title: "Terrain and drainage",

        description: multiHazard.architecture[0].detail,

        inputs: ["Digital elevation raster"],

        outputs: ["Terrain cells", "Downhill graph", "Drainage accumulation"],
      },

      {
        title: "Rainfall and model state",

        description: multiHazard.architecture[1].detail,

        inputs: ["CHIRPS or configured rainfall input", "Previous state"],

        outputs: ["Rainfall memory", "Flood index and slope stress"],
      },

      {
        title: "Refinement and export",

        description: multiHazard.architecture[3].detail,

        outputs: ["Refined grid", "GeoJSON", "Scenario plots"],
      },
    ],

    techStack: [...multiHazard.stack],

    contribution: multiHazard.role,

    implementation:
      "The local repository contains the full workflow, including terrain and rainfall processing, cached historical results and optional XGBoost enrichment. The publication identifies Vellore Institute of Technology as the applicant and names five inventors.",

    results: [],

    evaluation: multiHazard.evaluation,

    evidenceLinks: [
      {
        path: "/journey#terrain-layers",

        label: "Explore the Western Ghats map layers",
      },

      {
        path: "https://github.com/srikar123s/Multi-Hazard-Prediction-System/blob/8d8c406288a4775d98331495c08a234d196aca39/docs/screenshots/dashboard-3d-simulation.png",

        label: "Prototype dashboard screenshot (simulation)",
      },
    ],

    challenges: multiHazard.limits,

    visual: (
      <div className="visual-bg-hazard">
        <div className="hazard-card-mockup" aria-hidden="true">
          <span className="hazard-tag">
            PUBLISHED INDIAN PATENT APPLICATION
          </span>
          <div className="hazard-title">
            Digital Twin
            <br />
            <strong>Adaptive terrain graph</strong>
          </div>
          <small>
            {publication.publicationNumber} · {publication.published}
          </small>
        </div>
      </div>
    ),
  },

  {
    ...captionSummary,

    subtitle: "Hybrid English speech recognition and transcript Q&A",

    badge: "Speech recognition prototype",

    description: captionSummary.summary,

    heroNote:
      "The public source implements local English transcription, optional Groq analysis and retrieval-backed Q&A. The linked walkthrough uses a synthetic recording transcribed with the bundled Whisper model.",

    highlights: [
      "Uploaded audio and local BiLSTM and Whisper inference",

      "Optional Groq reconciliation and structured transcript analysis",

      "Transcript Q&A with in-memory ChromaDB retrieval and visible source passages",

      "Streamlit workflow and a separate FastAPI transcription endpoint",
    ],

    overview: captionSummary.summary,

    problem: captionCraft.problem,

    solution:
      "The Streamlit interface prepares an audio file for two local recognizers and lets the user review and download the final text. Optional cloud analysis adds structured fields and transcript questions.",

    architecture: {
      summary:
        "Uploaded recording → local English recognizers → final transcript → structured analysis or retrieval-backed Q&A",

      steps: captionCraft.architecture,
    },

    techStack: [
      "Python",

      "Streamlit",

      "FastAPI",

      "PyTorch",

      "TorchAudio",

      "faster-whisper",

      "Groq",

      "LangChain",

      "ChromaDB",

      "Sentence Transformers",
    ],

    contribution: captionCraft.contribution,

    implementation:
      "The custom recognizer reads a 128-band Mel representation. The Streamlit app uses Whisper Tiny English alongside it and stores the final text in session state. Analysis and Q&A are separate actions. The retrieval path uses 700-character chunks with 100-character overlap, and exposes each returned passage for review.",

    results: [],

    evaluation: captionCraft.evaluation,

    evidenceLinks: [
      {
        path: "/journey#caption-process",

        label: "See the synthetic recording walkthrough",
      },
    ],

    challenges: captionCraft.limits,

    visual: (
      <div className="visual-bg-speech" aria-hidden="true">
        <div className="hazard-card-mockup">
          <div className="hazard-title">Caption Craft</div>
          <small>Audio upload · Transcript · Structured notes</small>
        </div>
      </div>
    ),
  },

  ...Object.entries(collectionDossiers).map(([id, dossier]) => {
    const project = getProjectSummary(id)

    return {
      ...project,

      ...dossier,

      description: project.summary,

      overview: project.summary,

      techStack: project.tags,

      results: [],

      visual: (
        <ul className="project-card-workflow" aria-hidden="true">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      ),
    }
  }),
]
