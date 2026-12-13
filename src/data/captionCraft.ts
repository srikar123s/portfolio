export const captionSample = {
  script: [
    "Let’s review the draft on Friday.",
    "I will send the revised draft on Thursday.",
  ],
  transcript:
    "Let's review the draft on Friday. I will end the revised draft on Thursday.",
  duration: "5.19 s",
  waveform: [
    61, 87, 37, 32, 56, 56, 35, 77, 57, 40, 54, 66, 72, 34, 22, 81, 57, 33, 36,
    83, 66, 43, 54, 58, 23, 0, 0, 0, 46, 63, 52, 51, 35, 71, 84, 56, 30, 45, 56,
    59, 52, 100, 68, 38, 20, 27, 71, 68, 23, 26, 82, 54, 29, 37, 65, 58, 34, 18,
    59, 53,
  ],
  fields: [
    { label: "Proposed review", value: "Review the draft on Friday" },
    {
      label: "Action",
      value: "Verify the verb against the audio before assigning this task",
    },
    { label: "Owner", value: "Speaker unnamed in the transcript" },
    { label: "Deadline", value: "Thursday" },
  ],
}

export const captionCraft = {
  problem:
    "A recording preserves what was said, but finding a decision or deadline can take a second listen. Caption Craft starts with an uploaded recording and makes the resulting transcript easier to review.",
  contribution:
    "I built the hybrid transcription path around a custom BiLSTM and local Whisper, implemented the Groq transcript analysis, and built transcript Q&A with LangChain, Sentence Transformers and ChromaDB.",
  limits:
    "The prototype is configured for English. Audio quality affects recognition, and the custom recognizer processes a fixed 300-frame feature window. Groq features require a key and send transcript text to the service. Extracted fields and answers can contain errors. The public source is available. The hosted preview showed a sleeping app. The walkthrough uses a recorded local run.",
  evaluation:
    "The walkthrough uses a synthetic recording. The checked-in Whisper Tiny English model produced the displayed transcript in a local inference check. Whisper heard “send” as “end”. This single example shows why an action item needs review. The structured example is hand-prepared from the Whisper text. The project checkout has no labeled accuracy or latency benchmark.",
  architecture: [
    {
      name: "Prepare uploaded audio",
      detail:
        "Streamlit previews the upload. SoundFile decodes it, and TorchAudio converts the signal to 16 kHz after downmixing to mono.",
    },
    {
      name: "Transcribe locally",
      detail:
        "A custom PyTorch BiLSTM decodes characters from Mel features. Faster-whisper runs the bundled Whisper Tiny English model. When both give text, optional Groq fusion reconciles them. Whisper is the fallback if fusion is unavailable.",
    },
    {
      name: "Structure the transcript",
      detail:
        "On request, Groq returns JSON for summaries, key points, decisions and actions with owner and deadline fields. Streamlit normalizes the response before display.",
    },
    {
      name: "Retrieve supporting passages",
      detail:
        "LangChain splits the final text into overlapping chunks. MiniLM embeds them and ChromaDB retrieves up to four passages in memory. Groq uses those passages to answer questions, and Streamlit displays the retrieved chunks.",
    },
    {
      name: "Expose a separate API",
      detail:
        "FastAPI POST /transcribe runs the custom recognizer for uploaded audio. It exposes its own preprocessing and transcription path.",
    },
  ],
}
