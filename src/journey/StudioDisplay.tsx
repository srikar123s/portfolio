import type { CSSProperties } from "react"
import { agronexus } from "../data/agronexus"
import { captionSample } from "../data/captionCraft"
import terrainMaps from "../data/terrainMaps.json"
import { asset } from "./WorkspacePlate"

const elevation = terrainMaps.layers.find(layer => layer.id === "elevation")!
const productsExcerpt = `router.get('/', async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);`

export const studioEvidence = {
  "skill-terrain": {
    label: "Elevation · Western Ghats",
    note: "SRTM-derived elevation in metres, rendered from the project’s stored terrain grid.",
  },
  "skill-web": {
    label: "GET /api/products",
    note: "Crop Connect mounts this router at /api/products. The excerpt shows the catalogue read against the MongoDB Product model.",
  },
  "skill-speech": {
    label: "Caption Craft · local Whisper run",
    note: "A waveform from the portfolio’s synthetic audio sample. The recorded transcription heard “end” for “send”.",
  },
} as const

export function StudioEvidence({ view }: { view: keyof typeof studioEvidence }) {
  if (view === "skill-terrain") return (
    <div className="studio-map">
      <img
        src={asset("terrain-elevation")}
        width={terrainMaps.width}
        height={terrainMaps.height}
        alt="Elevation across the Western Ghats study crop, with higher ground along the eastern ridges."
        loading="lazy"
      />
      <ul aria-label="Elevation bins in metres">
        {elevation.legend.map(bin => (
          <li key={bin.label}>
            <i style={{ backgroundColor: bin.color }} />{bin.label}
          </li>
        ))}
        <li><i style={{ backgroundColor: terrainMaps.noData }} />No data</li>
      </ul>
    </div>
  )

  if (view === "skill-web") return (
    <pre className="studio-source" aria-label="Excerpt from Crop Connect productRoutes.js">
      <code>{productsExcerpt.split("\n").map(line => <span key={line}>{line}</span>)}</code>
    </pre>
  )

  return (
    <div className="studio-transcription">
      <div className="studio-waveform" aria-hidden="true">
        {captionSample.waveform.map((value, i) => (
          <i key={i} style={{ "--amplitude": value + "%" } as CSSProperties} />
        ))}
      </div>
      <blockquote>{captionSample.transcript}</blockquote>
    </div>
  )
}

export default function StudioDisplay() {
  return (
    <div className="studio-display" aria-hidden="true">
      <section className="studio-terminal studio-resolver" data-view="skills">
        <header>AGRONEXUS AI <span>District resolver · local trace</span></header>
        <dl>
          <div><dt>District candidate</dt><dd>{agronexus.resolver.district_candidates[0]}</dd></div>
          <div><dt>Resolver status</dt><dd>{agronexus.resolver.match_status}</dd></div>
          <div><dt>Alias used</dt><dd>{String(agronexus.resolver.alias_used)}</dd></div>
        </dl>
      </section>
      {Object.entries(studioEvidence).map(([id, row]) => (
        <section className="studio-terminal" key={id} data-view={id}>
          <header>{row.label}<span>{id === "skill-terrain" ? "SRTM · metres" : id === "skill-web" ? "Source excerpt" : "Synthetic audio · 5.19 s"}</span></header>
          <StudioEvidence view={id as keyof typeof studioEvidence} />
        </section>
      ))}
    </div>
  )
}
