// Shared by the case study and the terrain chapter. Repository claims and
// the published application are recorded separately in the content ledger.
export const multiHazard = {
  problem:
    "Rain can collect in low channels while saturating nearby slopes. The project explores flood and landslide indicators together on a terrain graph.",
  architecture: [
    {
      name: "Build the terrain grid",
      detail:
        "Reproject the elevation raster to metric coordinates, divide the region into cells and derive elevation and slope. Connect neighbouring cells downhill.",
    },
    {
      name: "Advance rain and water state",
      detail:
        "Sample rainfall into the grid. Carry rainfall memory forward and pass part of the previous flood state downstream along the graph.",
    },
    {
      name: "Compare hazard indicators",
      detail:
        "Estimate flood index and landslide stress, normalize the two fields and combine them into a relative risk index. The dashboard can add experimental XGBoost enrichment.",
    },
    {
      name: "Refine selected areas",
      detail:
        "Subdivide selected high-scoring cells and recompute local terrain and hazard indicators before exporting the grid.",
    },
  ],
  stack: [
    "Python",
    "Rasterio",
    "GeoPandas",
    "NetworkX",
    "Pysheds",
    "xarray",
    "NumPy",
    "XGBoost",
    "FastAPI",
    "React",
    "Leaflet",
  ],
  role: "I am one of five inventors named in the published application. I worked on the terrain graph, adaptive spatial refinement and experimental XGBoost integration. The application covers the team’s research.",
  evaluation:
    "The archived layers show what the prototype computed over one Western Ghats crop. They support comparison of the inputs and model output. Event-level calibration, independent regional validation and operational warning accuracy remain unverified.",
  limits:
    "The rainfall grid is coarse relative to the terrain. Drainage accumulation counts contributing DEM cells, and the composite index is relative to the model domain. Use the layers for research interpretation.",
} as const
