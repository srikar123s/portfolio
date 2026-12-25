import { useLayoutEffect, type RefObject } from "react"

// Removing a video element alone can leave the paused decoder and its frame
// buffers alive. Let time-saving cleanups run first, then detach the source.
// A StrictMode replay or an in-place source change keeps its connected node.
export function useVideoRelease(ref: RefObject<HTMLVideoElement | null>) {
  useLayoutEffect(() => {
    const video = ref.current
    if (!video) return
    return () => queueMicrotask(() => {
      if (video.isConnected || !video.hasAttribute("src")) return
      video.pause()
      video.removeAttribute("src")
      video.load()
    })
  })
}
