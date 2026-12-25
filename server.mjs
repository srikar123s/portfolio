import http from "node:http"
import { createReadStream, existsSync, statSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(__dirname, "dist")
const indexHtml = path.join(distDir, "index.html")

const host = process.env.HOST || "0.0.0.0"
const port = Number.parseInt(process.env.PORT || "8443", 10)

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".wav": "audio/wav",
  ".mp3": "audio/mpeg",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
}

const STREAMABLE_EXTS = new Set([".mp4", ".webm", ".wav", ".mp3"])

function safeFilePath(urlPathname) {
  let decoded
  try {
    decoded = decodeURIComponent(urlPathname)
  } catch {
    return null
  }
  const normalized = path.posix.normalize(decoded).replace(/^(\.\.(\/|\\|$))+/, "")
  const resolved = path.resolve(distDir, "." + normalized)
  if (resolved !== distDir && !resolved.startsWith(distDir + path.sep)) {
    return null
  }
  return resolved
}

function sendFile(req, res, filePath, isFallback = false) {
  const stat = statSync(filePath)
  const ext = path.extname(filePath).toLowerCase()
  const contentType = MIME_TYPES[ext] || "application/octet-stream"
  const isAsset = filePath.startsWith(path.join(distDir, "assets") + path.sep)

  const headers = {
    "Content-Type": contentType,
    "X-Content-Type-Options": "nosniff",
    "Cache-Control":
      isFallback || ext === ".html"
        ? "no-cache"
        : isAsset
          ? "public, max-age=31536000, immutable"
          : "public, max-age=3600",
  }

  if (STREAMABLE_EXTS.has(ext)) {
    headers["Accept-Ranges"] = "bytes"
    const range = req.headers.range
    if (range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range)
      if (!match) {
        res.writeHead(416, { "Content-Range": `bytes */${stat.size}` })
        res.end()
        return
      }
      const start = match[1] ? Number.parseInt(match[1], 10) : 0
      const end = match[2] ? Math.min(Number.parseInt(match[2], 10), stat.size - 1) : stat.size - 1
      if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= stat.size) {
        res.writeHead(416, { "Content-Range": `bytes */${stat.size}` })
        res.end()
        return
      }
      headers["Content-Range"] = `bytes ${start}-${end}/${stat.size}`
      headers["Content-Length"] = String(end - start + 1)
      res.writeHead(206, headers)
      if (req.method === "HEAD") {
        res.end()
        return
      }
      createReadStream(filePath, { start, end }).pipe(res)
      return
    }
  }

  headers["Content-Length"] = String(stat.size)
  res.writeHead(200, headers)
  if (req.method === "HEAD") {
    res.end()
    return
  }
  createReadStream(filePath).pipe(res)
}

const server = http.createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" })
    res.end("Method Not Allowed")
    return
  }

  const parsedUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`)
  const target = safeFilePath(parsedUrl.pathname)
  if (!target) {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" })
    res.end("Bad Request")
    return
  }

  if (existsSync(target) && statSync(target).isFile()) {
    sendFile(req, res, target)
    return
  }

  // Only fall back to index.html for extensionless SPA routes (not missing assets/PDFs).
  if (!path.extname(parsedUrl.pathname) && existsSync(indexHtml)) {
    sendFile(req, res, indexHtml, true)
    return
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" })
  res.end("Not Found")
})

server.listen(port, host, () => {
  console.log(`Portfolio server running at http://${host}:${port}`)
})
