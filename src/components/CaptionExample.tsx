import { useState } from "react"
import { captionSample } from "../data/captionCraft"
import { sitePath } from "../navigation"
import "./projectEvidence.css"

const stages = ["Conversation", "Audio", "Transcription", "Structured notes"]

export default function CaptionExample({
  standalone = false,
}: {
  standalone?: boolean
}) {
  const id = standalone ? "caption-evidence" : "caption-process"
  const Heading = standalone ? "h2" : "h3"
  const StageHeading = standalone ? "h3" : "h4"
  const [stage, setStage] = useState(0)
  const [audioReady, setAudioReady] = useState(false)
  const [audioFailed, setAudioFailed] = useState(false)
  const clip = sitePath("/journey/caption-sample.wav")
  return (
    <section
      className="caption-beat"
      id={id}
      tabIndex={-1}
      aria-labelledby={id + "-title"}
    >
      <Heading id={id + "-title"}>From speech to notes</Heading>
      <p>Follow one short synthetic recording through the workflow.</p>
      <div
        className="caption-select"
        role="group"
        aria-label="Walkthrough stages"
      >
        {stages.map((name, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={index === stage}
            aria-controls="caption-example"
            onClick={() => setStage(index)}
          >
            {name}
          </button>
        ))}
      </div>
      <div
        className="caption-example"
        id="caption-example"
        aria-labelledby="caption-active-stage"
        role="region"
      >
        <StageHeading id="caption-active-stage" aria-live="polite">
          {stages[stage]}
        </StageHeading>
        {stage === 0 && (
          <>
            <p className="caption-note">
              Fictional meeting script · Synthetic voice · eSpeak NG
            </p>
            <blockquote>
              {captionSample.script.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </blockquote>
          </>
        )}
        {stage === 1 && (
          <>
            <p className="caption-note">
              Synthesized WAV · {captionSample.duration} · 16 kHz mono
            </p>
            <div className="caption-waveform" aria-hidden="true">
              {captionSample.waveform.map((value, index) => (
                <span
                  key={index}
                  style={{ height: Math.max(4, value) + "%" }}
                />
              ))}
            </div>
            {audioFailed ? (
              <p role="status">
                Audio unavailable. The script and transcript are still
                available.
              </p>
            ) : (
              <>
              {!audioReady && <p role="status">Loading audio metadata…</p>}
              <audio
                controls
                preload="metadata"
                onLoadStart={() => setAudioReady(false)}
                onLoadedMetadata={() => setAudioReady(true)}
                aria-label="Play the synthetic meeting sample"
                src={clip}
                onError={() => setAudioFailed(true)}
              />
              </>
            )}
            <p>
              Caption Craft starts with an audio upload. The Streamlit path
              decodes it and prepares a mono signal for recognition.
            </p>
          </>
        )}
        {stage === 2 && (
          <>
            <p className="caption-note">
              Actual local Whisper output on the synthetic clip
            </p>
            <blockquote>
              <p>{captionSample.transcript}</p>
            </blockquote>
            <p>
              The script says “send”. Whisper heard “end”, changing the action.
              The app can combine local Whisper with a custom BiLSTM and
              reconcile the two texts through Groq.
            </p>
          </>
        )}
        {stage === 3 && (
          <>
            <p className="caption-note">
              Hand-prepared notes with a human review flag
            </p>
            <dl>
              {captionSample.fields.map((field) => (
                <div key={field.label}>
                  <dt>{field.label}</dt>
                  <dd>{field.value}</dd>
                </div>
              ))}
            </dl>
            <p>
              The Groq analysis can return fields like these. Review each field
              against the transcript.
            </p>
          </>
        )}
      </div>
    </section>
  )
}
