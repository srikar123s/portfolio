import assert from "node:assert/strict"
import { createHash } from "node:crypto"
import { readFile } from "node:fs/promises"

const [, , baseArg, manifestPath, variant = "candidate"] = process.argv
if (!baseArg || !manifestPath) {
  throw new Error(
    "Usage: node verify-host.mjs <base URL> <release-manifest.json> [variant]",
  )
}

const base = new URL(baseArg.endsWith("/") ? baseArg : baseArg + "/")
const manifest = JSON.parse(await readFile(manifestPath, "utf8"))
const inventory = manifest.builds[variant]
assert.ok(inventory, "Known release variant")
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex")
const mime = {
  pdf: /^application\/pdf\b/i,
  webp: /^image\/webp\b/i,
  jpg: /^image\/jpeg\b/i,
  svg: /^image\/svg\+xml\b/i,
  wav: /^(audio\/(?:vnd\.wave|x-wav|wav|wave)|application\/octet-stream)\b/i,
  woff2: /^(font\/woff2|application\/(?:font-woff2|octet-stream))\b/i,
  html: /^text\/html\b/i,
  js: /^(text|application)\/javascript\b/i,
  css: /^text\/css\b/i,
  txt: /^text\/plain\b/i,
}

async function check(relative, expected, extension) {
  const url = new URL(
    relative.split("/").map(encodeURIComponent).join("/"),
    base,
  )
  const response = await fetch(url, {
    headers: {
      "Cache-Control": "no-cache",
      Accept: extension === "html" ? "text/html" : "*/*",
    },
    redirect: "manual",
    signal: AbortSignal.timeout(30000),
  })
  assert.equal(response.status, 200, url.href)
  assert.match(
    response.headers.get("content-type") ?? "",
    mime[extension],
    url.href,
  )
  const body = new Uint8Array(await response.arrayBuffer())
  assert.equal(body.length, expected.bytes, url.href + " size")
  assert.equal(digest(body), expected.sha256, url.href + " digest")
}

const paths = [
  "",
  "journey",
  "work",
  "projects",
  ...manifest.projectIds.map((id) => "projects/" + id),
]
await Promise.all(
  paths.map((route) => check(route, inventory["index.html"], "html")),
)
const files = Object.entries(inventory)
for (let offset = 0; offset < files.length; offset += 8) {
  await Promise.all(
    files
      .slice(offset, offset + 8)
      .map(([file, expected]) => check(file, expected, file.split(".").at(-1))),
  )
}
console.log(
  JSON.stringify({
    base: base.href,
    variant,
    matchingRouteShells: paths.length,
    matchingFiles: files.length,
  }),
)
