interface FlowNode {
  title: string
  sub: string
  accent?: boolean
}

const diagrams: Record<string, { caption: string; nodes: FlowNode[] }> = {
  "agronexus-ai": {
    caption: "End-to-end agricultural evidence, modeling & recommendation pipeline",
    nodes: [
      { title: "District & Soil Inputs", sub: "GeoJSON · Weather · NPK" },
      { title: "Evidence Resolution", sub: "Boundary & Missing Check" },
      { title: "ML Yield & Crop Ranker", sub: "Multi-factor Scoring", accent: true },
      { title: "Advisory Output", sub: "Crop Plan & Risk Notes" },
    ],
  },
  "multi-hazard-prediction-system": {
    caption: "Adaptive terrain graph & physics-informed hazard simulation architecture",
    nodes: [
      { title: "Geospatial Layers", sub: "DEM · Rainfall · Flow" },
      { title: "Adaptive Terrain Graph", sub: "EPSG:32643 Mesh", accent: true },
      { title: "Flood & Slope Model", sub: "Susceptibility Scoring" },
      { title: "Digital Twin UI", sub: "4-Layer Map Inspection" },
    ],
  },
  "caption-craft": {
    caption: "Hybrid speech recognition, LLM transcript fusion & grounded transcript RAG",
    nodes: [
      { title: "Audio Stream", sub: "Mono 16 kHz Resample" },
      { title: "Dual ASR Engines", sub: "BiLSTM + Whisper Tiny" },
      { title: "Groq Fusion & Extract", sub: "Llama 3.3 70B", accent: true },
      { title: "Chroma Transcript RAG", sub: "Chunked Q&A · k=4" },
    ],
  },
}

export default function ArchitectureDiagram({ projectId }: { projectId: string }) {
  const spec = diagrams[projectId]
  if (!spec) return null

  return (
    <figure className="arch-svg-wrap" aria-label={spec.caption}>
      <svg
        viewBox="0 0 880 148"
        role="img"
        aria-label={spec.caption}
        className="arch-svg"
      >
        <defs>
          <marker
            id={`arch-arrow-${projectId}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 1L10 5L0 9z" fill="#ffdda4" />
          </marker>
        </defs>

        {spec.nodes.map((node, idx) => {
          const x = 16 + idx * 218
          const y = 26
          const w = 186
          const h = 84
          return (
            <g key={node.title}>
              <rect
                x={x}
                y={y}
                width={w}
                height={h}
                rx="14"
                fill={node.accent ? "#1f2318" : "#151712"}
                stroke={node.accent ? "#dfff45" : "rgba(255,221,164,0.34)"}
                strokeWidth={node.accent ? "1.6" : "1.1"}
              />
              <text
                x={x + 16}
                y={y + 24}
                fill={node.accent ? "#dfff45" : "#ffdda4"}
                fontFamily="DM Mono, monospace"
                fontSize="10"
                letterSpacing="1.2"
              >
                {`0${idx + 1}`}
              </text>
              <text
                x={x + 16}
                y={y + 49}
                fill="#fff8e9"
                fontFamily="Manrope, sans-serif"
                fontSize="13.5"
                fontWeight="700"
              >
                {node.title}
              </text>
              <text
                x={x + 16}
                y={y + 70}
                fill="#c7c2b5"
                fontFamily="DM Mono, monospace"
                fontSize="10.5"
              >
                {node.sub}
              </text>
              {idx < spec.nodes.length - 1 && (
                <line
                  x1={x + w + 4}
                  y1={y + h / 2}
                  x2={x + 218 - 6}
                  y2={y + h / 2}
                  stroke="#ffdda4"
                  strokeWidth="1.4"
                  strokeDasharray="4 3"
                  markerEnd={`url(#arch-arrow-${projectId})`}
                />
              )}
            </g>
          )
        })}
      </svg>
      <figcaption>{spec.caption}</figcaption>
    </figure>
  )
}
