// Evidence reviewed in docs/CONTENT_LEDGER.md against the AgroNexus checkout.
export const agronexus = {
  problem:
    "Farmers need to narrow their crop options using local evidence before committing land and budget. District records often have gaps, especially for cultivation costs and plot-level soil.",
  // Recorded output from docs/phase-12/after/agro.json, revision e0535f8.
  resolver: {
    district_candidates: ["kakinada"],
    match_status: "boundary_review",
    alias_used: false,
  },
  boundaryCheck:
    "A local check passed Kakinada, Andhra Pradesh, to the project’s district resolver. It returned boundary_review and kept only kakinada as a candidate. The lookup flags a district split before older records can be used. This check tests location matching alone.",
  architecture: [
    {
      name: "Collect district evidence",
      detail:
        "Read state, district, budget and land area. Resolve a season from the calendar and look up crop records, seasonal climate and available soil evidence.",
    },
    {
      name: "Check readiness",
      detail:
        "Defer when mandatory district or climate evidence is missing. Report the available evidence and identify missing inputs.",
    },
    {
      name: "Rank supported crops",
      detail:
        "Combine model candidates and agronomic rules, then apply contextual scoring. Return eligible options with explanations and a budget-feasibility caveat when costs are missing.",
    },
    {
      name: "Record what happened",
      detail:
        "Save a confirmed planting and harvest observation. The harvest workflow records an Action-Context Effect Record (ACER) for traceable feedback.",
    },
  ],
  features: [
    "District crop screening and an advanced input path for available plot soil tests",
    "Cultivation records, season tasks and field activity",
    "Harvest records with linked decisions and revision history",
  ],
  stack: [
    "React",
    "Vite",
    "Python",
    "FastAPI",
    "SQLite",
    "pandas",
    "PyArrow",
    "scikit-learn",
  ],
  role: "My capstone work focused on the ADIE-1 decision workflow, evidence-readiness logic and the shape of the harvest feedback records. The project history records my commits to the full-stack application and data pipelines.",
  evaluation:
    "The repository includes chronological historical replay and controlled synthetic comparisons. Those runs study software and model behaviour. Field outcomes from an independent multi-season trial remain unverified.",
  limitations:
    "Screening requires local reference data. District soil categories describe samples across a district. Crop and season cost coverage is incomplete, so the application can leave budget feasibility unverified.",
  planned:
    "Harvest-period market-price forecasting is planned. The repository contains market-data preparation and an evaluation plan.",
} as const
