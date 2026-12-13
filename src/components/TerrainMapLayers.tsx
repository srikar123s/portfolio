import { useState } from "react"
import maps from "../data/terrainMaps.json"
import { sitePath } from "../navigation"
import "./projectEvidence.css"

const asset = (id: string) => sitePath("/journey/terrain-" + id + ".webp")
const [west, south, east, north] = maps.boundsWgs84.map((coordinate) =>
  coordinate.toFixed(2),
)
const layerNotes = {
  elevation: {
    name: "Elevation",
    unit: "metres",
    source: "SRTM-derived DEM · approximately 184 m stored grid",
    detail:
      "Higher ground follows the eastern ridges. Elevation gives the model its slope and downhill connections.",
  },
  rainfall: {
    name: "Rainfall",
    unit: "mm total",
    source: "CHIRPS v2 · August 1–30, 2018 · daily estimates summed",
    detail:
      "The blocks follow the native 0.05° rainfall grid. A missing daily value leaves the total blank for that cell.",
  },
  flow: {
    name: "Flow accumulation",
    unit: "contributing DEM cells",
    source: "Cached Pysheds drainage accumulation · terrain-derived",
    detail:
      "Larger counts trace drainage paths. Each value counts contributing raster cells rather than measuring discharge.",
  },
  risk: {
    name: "Composite risk",
    unit: "unitless model index",
    source: "Historical-mode simulation · cached run date unavailable",
    detail:
      "This simulated output combines normalized flood and landslide indicators. The legend shows index ranges for this crop. They are descriptive bins, separate from warning thresholds.",
  },
}

export default function TerrainMapLayers() {
  const [selected, setSelected] = useState(0)
  const [failedLayer, setFailedLayer] = useState<string | null>(null)
  const layer = maps.layers[selected]
  const note = layerNotes[(layer.id as keyof typeof layerNotes)]
  return (
    <div className="terrain-maps">
      <div
        className="terrain-layer-controls"
        role="group"
        aria-label="Choose a map layer"
      >
        {maps.layers.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={index === selected}
            aria-controls="active-terrain-map"
            onClick={() => setSelected(index)}
          >
            {layerNotes[(item.id as keyof typeof layerNotes)].name}
          </button>
        ))}
      </div>
      <figure id="active-terrain-map">
        <figcaption className="terrain-map-heading" aria-live="polite">
          <strong>
            {note.name} · {note.unit}
          </strong>
          <span>{note.source}</span>
        </figcaption>
        <div className="terrain-map-picture">
          {failedLayer === layer.id ? (
            <p role="status">
              Map image unavailable. The source, units and legend are listed
              here.
            </p>
          ) : (
            <>
              <img
                key={layer.id}
                src={asset(layer.id)}
                width={maps.width}
                height={maps.height}
                alt={
                  note.name +
                  " over the Western Ghats study crop. " +
                  note.detail
                }
                loading="lazy"
                onError={() => setFailedLayer(layer.id)}
              />
              <span className="terrain-north" aria-label="Grid north is up">
                ↑ N
              </span>
              <span
                className="terrain-scale"
                style={{ width: (20 / maps.spanKm) * 100 + "%" }}
              >
                20 km
              </span>
            </>
          )}
        </div>
        <ul
          className="terrain-legend"
          aria-label={"Map legend in " + note.unit}
        >
          {layer.legend.map((bin) => (
            <li key={bin.label}>
              <span style={{ background: bin.color }} />
              {bin.label}
            </li>
          ))}
          <li>
            <span style={{ background: maps.noData }} />
            No data
          </li>
        </ul>
        <p className="terrain-map-scope">
          Western Ghats crop · approximately {west}–{east}° E, {south}–{north}°
          N · UTM 43N
        </p>
        <p className="terrain-map-note">{note.detail}</p>
        <p className="terrain-map-scope terrain-attribution">
          Inputs{" "}
          <a href="https://data.usgs.gov/datacatalog/data/USGS%3AEROS5e83a3ee1af480c5">
            USGS SRTM
          </a>
          {" · "}
          <a href="https://chc.ucsb.edu/data/chirps">UCSB CHIRPS v2</a>
        </p>
      </figure>
    </div>
  )
}
