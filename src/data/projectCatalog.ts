import type { Project } from "../types/project.ts"

export type ProjectSummary = Pick<Project, "id" | "number" | "title" | "category" | "tags" | "githubUrl" | "liveUrl"> & {
  summary: string
  highlights: string[]
}

// Public summaries use the project scope reviewed in docs/CONTENT_LEDGER.md.
export const projectCatalog = [
  {
    id: "agronexus-ai",
    number: "01",
    title: "AgroNexus AI",
    category: "ai",
    tags: [
      "Machine Learning",
      "ADIE-1 Engine",
      "Harvest feedback (ACER)",
      "Evidence Sufficiency (ESD)",
      "Readiness and ranking explanations",
      "FastAPI",
      "Python",
      "SQLite",
    ],
    githubUrl: "https://github.com/srikar123s/AgroNexus-AI",
    summary: "District crop screening and decision support for agriculture.",
    highlights: [
      "District evidence and readiness",
      "Cultivation records",
      "Harvest feedback",
    ],
  },
  {
    id: "multi-hazard-prediction-system",
    number: "02",
    title: "Multi-Hazard Prediction System",
    category: "research",
    tags: [
      "Published Indian patent application",
      "Digital Twin (DTTGS)",
      "Experimental XGBoost",
      "Geospatial AI",
      "QGIS & GDAL",
      "Rasterio",
      "GeoPandas",
      "Hydrological Modeling",
      "Python",
    ],
    githubUrl: "https://github.com/srikar123s/Multi-Hazard-Prediction-System",
    summary:
      "Adaptive terrain graph research for flood and landslide scenarios, with a published Indian patent application.",
    highlights: [
      "Western Ghats elevation, CHIRPS rainfall and flow accumulation",
      "Adaptive spatial refinement",
      "FastAPI and Leaflet",
    ],
  },
  {
    id: "caption-craft",
    number: "03",
    title: "Caption Craft",
    category: "ai",
    tags: [
      "Speech Recognition",
      "PyTorch",
      "BiLSTM",
      "Whisper ASR",
      "Groq",
      "RAG",
      "ChromaDB",
      "LangChain",
      "FastAPI",
      "Streamlit",
    ],
    githubUrl: "https://github.com/srikar123s/Caption-Craft",
    summary:
      "A Python prototype for transcribing uploaded English audio and turning the transcript into meeting notes and searchable context.",
    highlights: [
      "Local English transcription",
      "Structured meeting notes",
      "Transcript Q&A",
    ],
  },
  {
    id: "crop-connect-v1",
    number: "04",
    title: "Crop Connect (v1)",
    category: "sde",
    tags: [
      "Full-Stack Web",
      "React 18",
      "Node.js & Express",
      "MongoDB & Mongoose",
      "FastAPI & Python",
      "Groq LLM",
      "Roboflow CV",
      "WeatherAPI",
      "Twilio WhatsApp API",
      "Vercel",
    ],
    githubUrl: "https://github.com/srikar123s/crop-connect-v1",
    liveUrl:
      "https://crop-connect-v1-git-main-crop-connects-projects.vercel.app/",
    summary: "A farm commerce project with weather and crop-advisory features.",
    highlights: [
      "Product catalog and checkout",
      "Weather forecast",
      "Leaf-image interface",
      "WhatsApp notifications",
    ],
  },
  {
    id: "smart-heal",
    number: "05",
    title: "Smart-Heal",
    category: "ai",
    tags: [
      "Deep Learning",
      "Transformers",
      "Natural Language Processing (NLP)",
      "Lemmatization",
      "Python",
      "Streamlit",
      "Healthcare AI",
    ],
    githubUrl: "https://github.com/srikar123s/Smart-Heal",
    summary:
      "An academic exploration of symptom classification and advisory interfaces.",
    highlights: [
      "Symptom-text preprocessing",
      "PyTorch Transformer classifier",
      "Groq chat interface",
    ],
  },
  {
    id: "crop-yield-predictor",
    number: "06",
    title: "Crop-Yield-Predictor",
    category: "ai",
    tags: [
      "Deep Learning",
      "TabNet",
      "Sequential Attention",
      "Feature Engineering",
      "PyTorch",
      "Python",
      "Streamlit",
    ],
    githubUrl: "https://github.com/srikar123s/Crop-Yield-Predictor",
    summary: "An agricultural yield-estimation project using tabular data.",
    highlights: [
      "Saved feature and target scalers",
      "Agricultural inputs",
      "Streamlit regression dashboard",
    ],
  },
  {
    id: "anonymous-ephemeral-chat",
    number: "07",
    title: "Anonymous Ephemeral Chat",
    category: "sde",
    tags: [
      "Decentralized P2P",
      "Applied Cryptography",
      "ECDH (SECP256R1)",
      "AES-256-GCM",
      "HKDF-SHA256",
      "Raw TCP Sockets",
      "Multi-Threading",
      "Python 3.8+",
      "Tkinter GUI",
      "Pytest",
    ],
    githubUrl: "https://github.com/srikar123s/anonymous_ephemeral_chat",
    summary: "An exploration of temporary messaging and session design.",
    highlights: [
      "Direct peer connections",
      "In-process session state",
      "CLI and desktop interface",
    ],
  },
  {
    id: "lossless-image-compression",
    number: "08",
    title: "Lossless Image Compression (CAP-RC+++)",
    category: "research",
    tags: [
      "Lossless Compression",
      "Entropy Coding",
      "Range Coding",
      "Information Theory",
      "YCoCg Transform",
      "Python",
      "Streamlit",
    ],
    githubUrl: "https://github.com/srikar123s/Lossless-Image-Compression",
    summary: "An exploration of reversible image coding and compression.",
    highlights: [
      "Gradient-aware pixel prediction",
      "Context-adaptive range coding",
      "RGB round-trip comparison",
    ],
  },
  {
    id: "webstore-ar-vr",
    number: "09",
    title: "Webstore AR/VR",
    category: "sde",
    tags: [
      "Three.js",
      "WebXR API",
      "Augmented Reality",
      "@google/model-viewer",
      "React 17",
      "Node.js & Express 5",
      "JWT & bcryptjs",
      "GLTF / GLB / USDZ",
      "JavaScript",
    ],
    githubUrl: "https://github.com/srikar123s/webstore",
    summary:
      "An e-commerce prototype exploring 3D and WebXR product interaction.",
    highlights: [
      "Product models and hotspots",
      "Single- and multi-object AR",
      "Cart and wishlist",
    ],
  },
  {
    id: "studymate",
    number: "10",
    title: "Studymate",
    category: "sde",
    tags: [
      "React 18 & Vite",
      "FastAPI & Python",
      "EasyOCR & Tesseract",
      "Scikit-learn (ML)",
      "React Big Calendar",
      "React DnD",
      "Chart.js",
      "JWT Authentication",
      "Hugging Face AI",
    ],
    githubUrl: "https://github.com/srikar123s/Studymate",
    summary:
      "A study-planning application exploring scheduling and document input.",
    highlights: [
      "OCR syllabus import",
      "Exam-focused scheduling",
      "Progress analytics and study assistant",
    ],
  },
  {
    id: "adaptive-layout-engine",
    number: "11",
    title: "Adaptive Layout Engine for Multi-Surface Ads",
    category: "sde",
    tags: ["TypeScript", "React", "Vite", "Vitest", "Constraint solving"],
    githubUrl:
      "https://github.com/srikar123s/Adaptive-Layout-Engine-for-Multi-Surface-Ads",
    liveUrl: "https://adaptive-layout-engine-lovat.vercel.app/",
    summary:
      "A TypeScript engine that resolves one ad specification across screens with different safe areas and size constraints.",
    highlights: [
      "Safe areas and collision checks",
      "Priority-based degradation",
      "Candidate scoring and decision log",
    ],
  },
  {
    id: "hardware-shop-os",
    number: "12",
    title: "Hardware Shop Operating System",
    category: "sde",
    tags: ["Flutter", "Dart", "SQLite", "Firebase", "Android"],
    githubUrl: "https://github.com/srikar123s/shop",
    summary:
      "An offline-first hardware shop app covering billing, procurement and contractor ledgers.",
    highlights: [
      "Order preview and partial delivery",
      "Customer rate history",
      "Local storage and wholesale sync outbox",
    ],
  },
  {
    id: "chronowidget",
    number: "13",
    title: "ChronoWidget",
    category: "sde",
    tags: ["Kotlin", "Android", "Jetpack Compose", "WorkManager", "Open-Meteo"],
    githubUrl: "https://github.com/srikar123s/widget",
    summary:
      "A configurable Android clock and weather widget with a live preview and cached forecasts.",
    highlights: [
      "Home-screen widget layouts",
      "Weather worker and cache",
      "Date, location and preferences tests",
    ],
  },
  {
    id: "content-verse",
    number: "14",
    title: "ContentVerse",
    category: "sde",
    tags: ["React", "TypeScript", "Solidity", "ethers.js", "IPFS"],
    githubUrl: "https://github.com/srikar123s/content-verse-",
    summary:
      "A wallet-connected prototype for registering digital content and checking its ownership record.",
    highlights: [
      "Content registration",
      "Marketplace and owned-content views",
      "Ownership lookup",
    ],
  },
  {
    id: "crop-connect-html",
    number: "15",
    title: "Crop Connect · HTML Storefront",
    category: "sde",
    tags: ["HTML", "CSS", "JavaScript", "JSON"],
    githubUrl: "https://github.com/srikar123s/crop-connect",
    summary:
      "A separate static Crop Connect prototype for browsing agricultural products and exploring the cart and checkout interface.",
    highlights: [
      "Seeds, fertilizers and tools pages",
      "Browser-side catalog",
      "Static storefront prototype",
    ],
  },
] satisfies ProjectSummary[]

export type ProjectCategory = Project["category"] | "all"

interface CategoryOption {
  value: ProjectCategory
  label: string
}

export const projectCategories: CategoryOption[] = [
  { value: "all", label: "All projects" },
  { value: "ai", label: "AI & machine learning" },
  { value: "research", label: "Research & publications" },
  { value: "sde", label: "Full stack & systems" },
]

export const flagshipProjects = [
  { id: "agronexus-ai", anchor: "agronexus" },
  { id: "multi-hazard-prediction-system", anchor: "terrain" },
  { id: "caption-craft", anchor: "caption-craft" },
].map(({ id, anchor }) => ({ ...getProjectSummary(id), anchor }))

export function getProjectSummary(id: string): ProjectSummary {
  const project = projectCatalog.find((entry) => entry.id === id)
  if (!project) throw new Error("Missing project catalog entry: " + id)
  return project
}

export function filterProjects<T extends Pick<ProjectSummary, "id" | "category" | "title" | "tags" | "highlights"> & {
  summary?: string
  description?: string
},>(projects: readonly T[], category: ProjectCategory, query: string) {
  const terms = searchText(query).split(" ").filter(Boolean)
  return projects.filter((project) => {
    if (category !== "all" && project.category !== category) return false
    const categoryName = projectCategories.find(
      (option) => option.value === project.category,
    )?.label
    const searchable = searchText(
      [
        project.title,
        project.id,
        project.summary ?? project.description,
        categoryName,
        ...project.tags,
        ...project.highlights,
      ].join(" "),
    )
    return terms.every((term) => searchable.includes(term))
  })
}

function searchText(value: string) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/\p{M}/gu, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
}
