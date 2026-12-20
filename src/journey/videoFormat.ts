export type VideoFormat = "4k" | "webm" | "mp4"

export function standardVideoFormat(): VideoFormat {
  return document.createElement("video").canPlayType('video/webm; codecs="vp9"')
    ? "webm" : "mp4"
}

