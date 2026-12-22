import { useState } from "react"
import { captionSample } from "../data/captionCraft"
import { agroMedia } from "./agroFilm"
import { sitePath } from "../navigation"
import { deskPanel } from "./engineeringCamera"
import { useSizes } from "./Screen"
import { asset } from "./WorkspacePlate"

const screen = {
  left: `${deskPanel.left * 100}%`,
  top: `${deskPanel.top * 100}%`,
  width: `${deskPanel.width * 100}%`,
  height: `${deskPanel.height * 100}%`,
}

export default function EngineeringDesk({ moving }: { moving: boolean }) {
  const sizes = useSizes("(max-width: 56em) 100vw, 768px")
  const [missingDesk, setMissingDesk] = useState(false)
  const [missingField, setMissingField] = useState(false)

  return (
    <figure className="engineering-desk">
      <div className="engineering-plate" aria-hidden={moving || undefined}>
        {missingDesk ? (
          <p className="engineering-error">Study desk image unavailable.</p>
        ) : (
          <>
            <img
              className="engineering-room"
              alt="Sunlit oak desk with a widescreen monitor and a professional microphone"
              src={asset("engineering-desk-small")}
              srcSet={`${asset("engineering-desk-small")} 768w, ${asset("engineering-desk")} 1536w`}
              sizes={sizes}
              width="1536"
              height="1024"
              decoding={moving ? "sync" : "async"}
              onError={() => setMissingDesk(true)}
            />
            {!moving && <div className="engineering-monitor" style={screen}>
              {!missingField && (
                <img
                  src={sitePath(agroMedia.opening)}
                  width="1280"
                  height="720"
                  alt={agroMedia.openingAlt}
                  decoding={moving ? "sync" : "async"}
                  onError={() => setMissingField(true)}
                />
              )}
            </div>}
            <div className="engineering-maps">
              <figure>
                <img
                  src={asset("terrain-elevation")}
                  alt="Elevation layer of the Western Ghats study crop"
                  width="740"
                  height="510"
                  loading={moving ? "eager" : "lazy"}
                  decoding={moving ? "sync" : "async"}
                />
                <figcaption>Elevation</figcaption>
              </figure>
              <figure>
                <img
                  src={asset("terrain-flow")}
                  alt="Illustrative flow accumulation on the same terrain crop"
                  width="740"
                  height="510"
                  loading={moving ? "eager" : "lazy"}
                  decoding={moving ? "sync" : "async"}
                />
                <figcaption>Flow accumulation</figcaption>
              </figure>
            </div>
            <div className="engineering-transcript">
              <p>Caption Craft · Sample transcript</p>
              <div className="engineering-wave" aria-hidden="true">
                {captionSample.waveform.map((value, i) => (
                  <i key={i} style={{ height: `${Math.max(value, 5)}%` }} />
                ))}
              </div>
              <blockquote>{captionSample.transcript}</blockquote>
            </div>
          </>
        )}
      </div>
      {!moving && (
        <figcaption>
          Illustrative desk and farm imagery. Terrain layers use the project’s
          documented study crop.
        </figcaption>
      )}
    </figure>
  )
}
