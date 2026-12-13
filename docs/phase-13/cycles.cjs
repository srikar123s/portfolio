// Sample only the processes of this fresh test browser, on Windows.

const path = require("node:path"),
  fs = require("node:fs")

const { execFileSync } = require("node:child_process")

const { chromium } = require(
  path.resolve(
    process.env.QA_TOOLS || ".tmp-phase9/tools/node_modules",

    "playwright",
  ),
)
;(async () => {
  const { preview } = await import("vite")

  const server = await preview({
    build: { outDir: ".tmp-phase13/after" },

    preview: { host: "127.0.0.1", port: 0 },
  })

  const base = "http://127.0.0.1:" + server.httpServer.address().port

  const b = await chromium.launch({
    channel: "chrome",

    args: ["--disable-webgl"],
  })

  const p = await b.newPage({ viewport: { width: 1440, height: 900 } })

  const browser = await b.newBrowserCDPSession(),
    c = await p.context().newCDPSession(p)

  const report = { version: b.version(), samples: [] }

  try {
    await p.goto(base + "/journey")

    await p.locator("#next").waitFor()

    await p.evaluate(() => document.fonts.ready)

    const getsize = () => p.evaluate(() => [innerWidth, devicePixelRatio])

    report.zoom = [await getsize()]

    for (let i = 0; i < 5; i++) await p.keyboard.press("Control+=")

    report.zoom.push(await getsize())

    await p.keyboard.press("Control+0")

    const start = Date.now()

    for (let i = 0; i <= 48; i++) {
      if (i) {
        for (const key of [
          "origins",

          "education",

          "skills",

          "agronexus",

          "terrain",

          "caption-craft",

          "milestones",

          "next",

          "skills",
        ]) {
          await p.evaluate(
            (key) =>
              document

                .getElementById(key)

                .scrollIntoView({ behavior: "instant" }),

            key,
          )

          await p.waitForTimeout(100)
        }

        const toggle = p.locator(".journey-preference input")

        await toggle.check()

        await p.waitForTimeout(160)

        await toggle.uncheck()

        await p.waitForTimeout(180)

        await p.locator('.journey-navlinks a[href$="/work"]').click()

        await p

          .locator(
            '.portfolio-nav a[href*="/journey"],header a[href*="/journey"]',
          )

          .first()

          .click()

        await p.locator("#next").waitFor()
      }

      await p.evaluate(() => document.fonts.ready)

      await p.waitForTimeout(650)

      await c.send("HeapProfiler.collectGarbage")

      const nodes = await c.send("Memory.getDOMCounters"),
        heap = await c.send("Runtime.getHeapUsage")

      const { processInfo } = await browser.send("SystemInfo.getProcessInfo")

      const ids = processInfo.map((r) => Number(r.id)).filter(Number.isInteger)

      const processes = JSON.parse(
        execFileSync(
          "powershell.exe",

          [
            "-NoProfile",

            "-Command",

            "Get-Process -Id " +
              ids.join(",") +
              " -ErrorAction SilentlyContinue | Select-Object Id,WorkingSet64 | ConvertTo-Json -Compress",
          ],

          { windowsHide: true, encoding: "utf8" },
        ),
      )

      const bytes = {}

      for (const x of processes) {
        const type = processInfo.find((r) => r.id === x.Id)?.type

        bytes[type] = (bytes[type] || 0) + x.WorkingSet64
      }

      report.samples.push({
        iteration: i,

        elapsed: Date.now() - start,

        url: new URL(p.url()).hash,

        mode: await p

          .locator("main")

          .evaluate(() => document.querySelector(".journey-book").dataset.mode),

        nodes,

        used: heap.usedSize,

        workingSets: bytes,
      })
    }
  } finally {
    fs.writeFileSync(
      "docs/phase-13/after/cycles.json",

      JSON.stringify(report, null, 2),
    )

    await b.close()

    server.httpServer.close()
  }
})().catch((err) => {
  console.error(err)

  process.exitCode = 1
})
