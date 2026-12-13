// Each public statement points to project documentation or the published
// patent application. Attribution beyond those records is kept in the ledger.
export const workspaceSkills = [
  {
    id: "skill-terrain",
    object: "Notebook",
    title: "Geospatial modelling",
    techniques: "Terrain graphs · Rasterio · GeoPandas",
    summary:
      "I worked on the terrain graph and spatial refinement used to study flood and landslide scenarios.",
    detail:
      "My work on this project included modelling downhill flow and refining selected areas of the terrain graph. The published Indian patent application names me as a co-inventor.",
    projectId: "multi-hazard-prediction-system",
  },
  {
    id: "skill-web",
    object: "Monitor",
    title: "Full-stack development",
    techniques: "React · Express · MongoDB",
    summary:
      "I worked on the REST APIs behind Crop Connect, a farm commerce app with accounts, products and orders.",
    detail:
      "I worked on the REST APIs that connect the application to its data. The case study follows those routes and the MongoDB models behind the cart and account interfaces.",
    projectId: "crop-connect-v1",
  },
  {
    id: "skill-speech",
    object: "Microphone",
    title: "Speech and retrieval",
    techniques: "Whisper · ChromaDB · Retrieval-augmented generation",
    summary:
      "I worked on retrieval for transcript Q&A in Caption Craft, a speech project for Indian-accented English.",
    detail:
      "I worked on transcript Q&A using LangChain and ChromaDB. The case study shows how that retrieval layer works with the Whisper transcription pipeline.",
    projectId: "caption-craft",
  },
] as const

export type WorkspaceSkill = typeof workspaceSkills[number]
