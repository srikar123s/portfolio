import { preview } from "vite"

import { execFile } from "node:child_process"

import { promisify } from "node:util"

import { writeFile } from "node:fs/promises"

const runs = []

for (const variant of ["candidate", "rollback-text", "rollback-legacy"]) {
  const server = await preview({
    build: {
      outDir: ".tmp-phase13/" + (variant === "candidate" ? "after" : variant),
    },

    preview: { host: "127.0.0.1", port: 0 },
  })

  try {
    const origin = "http://127.0.0.1:" + server.httpServer.address().port

    const result = await promisify(execFile)(
      process.execPath,

      [
        "docs/phase-10/verify-host.mjs",

        origin,

        "docs/phase-13/release-manifest.json",

        variant,
      ],

      { windowsHide: true },
    )

    runs.push(JSON.parse(result.stdout))
  } finally {
    await new Promise((r) => server.httpServer.close(r))
  }
}

console.log(runs)

await writeFile(
  "docs/phase-13/after/loopback.json",

  JSON.stringify(runs, null, 2) + "\n",
)
