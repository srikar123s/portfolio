// Public profile and document identity are sourced from docs/CONTENT_LEDGER.md.

export const profile = {
  name: "Srikar Yalamarthi",

  degree: "Integrated M.Tech in Computer Science and Engineering",

  university: "VIT Vellore",

  cgpa: "8.5 / 10",

  focus: "Applied AI and software systems",

  careerInterest:
    "I’m interested in roles in AI/ML engineering and software development.",

  resumeFile: "Srikar-Yalamarthi.pdf",

  email: "srikaryalamarthi210704@gmail.com",

  linkedin: "https://www.linkedin.com/in/srikar-yalamarthi-1560ab275/",

  github: "https://github.com/srikar123s",
}

export const publication = {
  title: "Multi-Hazard Prediction System Using Adaptive Terrain Graph",

  status: "Published Indian patent application",

  applicationNumber: "202641065384",

  publicationNumber: "IN202641065384 A1",

  filed: "May 24, 2026",

  published: "June 5, 2026",

  journalIssue: "23/2026",

  applicant: "Vellore Institute of Technology",

  // Order on the publication cover and in Journal 23/2026, PDF page 882.
  inventors: ["Deepa", "Vulavala Sagar Reddy", "M Ashutosh Reddy", "Yalamarthi Srikar", "P Sravan"],

  statusDetail:
    "Publication is verified. The current examination and grant status have not been verified.",

  document: "/multi-hazard.pdf",

  journalUrl:
    "https://search.ipindia.gov.in/IPOJournal/Journal/ViewJournal?FileName=ipo-docs%5CIPIndia_Docs%5CPAT%5C2026%5C23_2026%5COfficial%20Journal%20%2823-2026%29%2005.06.2026%29%201st%20part.pdf#page=882",
}

// Skills with a specific documented application. The rest are self-listed study areas.

export const skillExamples: Record<string, string> = {
  "Machine Learning": "agronexus-ai",

  NLP: "smart-heal",
  LLMs: "caption-craft",
  RAG: "caption-craft",
  LangChain: "caption-craft",
  ChromaDB: "caption-craft",

  "Data Cleaning & Preprocessing": "crop-yield-predictor",

  Python: "multi-hazard-prediction-system",
  SQL: "hardware-shop-os",
  "Web Development": "crop-connect-v1",

  FastAPI: "agronexus-ai",
  "REST APIs": "crop-connect-v1",
  "Git / GitHub": "adaptive-layout-engine",

  "Data Structures & Algorithms (DSA)": "multi-hazard-prediction-system",

  DBMS: "hardware-shop-os",
  MongoDB: "crop-connect-v1",
  "Computer Networks": "anonymous-ephemeral-chat",
}

export const resumePath = "/" + profile.resumeFile

export const mailto = "mailto:" + profile.email

export const skillDomains = [
  {
    title: "AI, ML & GenAI",

    iconBg: "rgba(235, 120, 180, 0.12)",

    badge: "Core AI / ML",

    description:
      "Machine learning pipelines, language models, retrieval-augmented generation (RAG), and agent protocols.",

    skills: [
      "Machine Learning",

      "NLP",

      "LLMs",

      "RAG",

      "LangChain",

      "MCP (Model Context Protocol)",

      "ChromaDB",

      "Data Cleaning & Preprocessing",
    ],
  },

  {
    title: "Languages & Development",

    iconBg: "rgba(255, 180, 50, 0.15)",

    badge: "Backend & Systems",

    description:
      "Object-oriented software development, web engineering, RESTful backends, and containerized tools.",

    skills: [
      "Python",

      "Java (OOPS)",

      "SQL",

      "Web Development",

      "FastAPI",

      "REST APIs",

      "Docker",

      "Git / GitHub",

      "Postman",
    ],
  },

  {
    title: "Databases & Core CS Concepts",

    iconBg: "rgba(100, 110, 180, 0.12)",

    badge: "Computer Science",

    description:
      "Database architectures and foundational computer science principles from Integrated M.Tech at VIT Vellore.",

    skills: [
      "Data Structures & Algorithms (DSA)",

      "Operating Systems",

      "DBMS",

      "MySQL",

      "MongoDB",

      "Computer Networks",

      "Cyber Security",
    ],
  },
]

// Chronology cross-checked against the bundled résumé. School aggregates

// are résumé-listed. The university CGPA needs an official dated record.

export const academicTimeline = [
  {
    id: "akshara",

    period: "2019 — 2020",

    role: "Class X",

    institution: "Akshara School",

    aggregate: "80%",
  },

  {
    id: "happy-valley",

    period: "2021 — 2022",

    role: "Class XII",

    institution: "Dr. K.K.R’s Happy Valley School",

    aggregate: "90.4%",
  },

  {
    id: "vit-vellore",

    period: "Sep 2022 — Jul 2027 (expected)",

    role: profile.degree,

    institution: "Vellore Institute of Technology, Vellore",
  },
] as const

export const educationList = [
  {
    ...academicTimeline[2],

    detail: "CGPA: " + profile.cgpa,
  },

  {
    period: publication.published,

    role: publication.status,

    institution: "Application No. " + publication.applicationNumber,

    detail: publication.title,
  },

  {
    ...academicTimeline[1],

    detail: "Self-reported aggregate · " + academicTimeline[1].aggregate,
  },

  {
    ...academicTimeline[0],

    detail: "Self-reported aggregate · " + academicTimeline[0].aggregate,
  },
]

// Credential evidence and link limitations are recorded in docs/CONTENT_LEDGER.md.

export const certifications = [
  {
    name: "Microsoft Azure AI Fundamentals",

    issuer: "Microsoft",

    date: "April 24, 2026",

    id: "azure-ai",

    description:
      "Fundamentals of AI workloads, machine learning and AI services on Azure.",

    url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-fundamentals/",
  },

  {
    name: "AI Upskilling Certificate: Technical Foundations",

    issuer: "Qualcomm Technologies, Inc.",

    date: "February 10, 2026",

    id: "qualcomm-ai",

    description:
      "Training in foundational AI concepts and Qualcomm AI development tools.",

    url: "https://academy.qualcomm.com/course-catalog/AI-Upskilling-Certificate-Technical-Foundations",
  },

  {
    name: "Networking Basics",

    issuer: "Cisco Networking Academy",

    date: "February 11, 2026",

    id: "networking-basics",

    description: "Foundations of network devices, protocols and addressing.",

    url: "https://www.netacad.com/courses/networking-basics",
  },

  {
    name: "Introduction to Cybersecurity",

    issuer: "Cisco Networking Academy",

    date: "April 15, 2026",

    id: "cybersecurity-intro",

    description:
      "Introductory study of cybersecurity and protection of information.",

    url: "https://www.netacad.com/courses/introduction-to-cybersecurity",
  },
]
