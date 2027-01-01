export const TOAST_EVENT = "sy-toast"
export const COMMAND_PALETTE_EVENT = "sy-open-palette"

export function emitToast(message: string) {
  if (typeof window === "undefined") return
  window.dispatchEvent(new CustomEvent<string>(TOAST_EVENT, { detail: message }))
}

export function openCommandPalette() {
  if (typeof window === "undefined") return
  window.dispatchEvent(new Event(COMMAND_PALETTE_EVENT))
}
