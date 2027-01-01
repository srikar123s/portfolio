import { useState } from "react"
import { emitToast } from "./toast"

export default function CopyControl({
  label,
  value,
  className,
}: {
  label: string
  value: string
  className?: string
}) {
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle")

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setState("copied")
      emitToast(`Copied: ${value.length > 36 ? "link to clipboard" : value}`)
    } catch {
      setState("manual")
    }
  }

  return (
    <div className="copy-control">
      <button type="button" className={className} onClick={copy}>
        {label}
      </button>
      <span className="copy-status" role="status">
        {state === "copied"
          ? "Copied to clipboard."
          : state === "manual"
            ? "Select and copy the text below."
            : ""}
      </span>
      {state === "manual" && (
        <input
          aria-label={label + " manually"}
          value={value}
          readOnly
          onFocus={(event) => event.target.select()}
        />
      )}
    </div>
  )
}
