const fs = require("node:fs")

const path = require("node:path")

const assert = require("node:assert/strict")

const { chromium } = require(
  path.resolve(".tmp-phase9/tools/node_modules/playwright"),
)
;(async () => {
  const { preview } = await import("vite")

  const server = await preview({
    build: { outDir: ".tmp-phase13/after" },
    preview: { host: "127.0.0.1", port: 0 },
  })

  const base = "http://127.0.0.1:" + server.httpServer.address().port

  const results = []

  try {
    for (const zoom of [1, 2, 4]) {
      const profile = fs.mkdtempSync(path.resolve(".tmp-phase13/zoom-"))

      fs.mkdirSync(path.join(profile, "Default"))

      fs.writeFileSync(
        path.join(profile, "Default/Preferences"),
        JSON.stringify({
          partition: {
            default_zoom_level: { x: Math.log(zoom) / Math.log(1.2) },
          },
        }),
      )

      const c = await chromium.launchPersistentContext(profile, {
        channel: "chrome",
        viewport: null,
        ignoreDefaultArgs: ["--hide-scrollbars"],
        args: [
          "--window-size=1360,900",
          "--force-device-scale-factor=1",
          "--disable-webgl",
        ],
      })

      try {
        const p = c.pages()[0] || (await c.newPage())

        for (const route of [
          "/journey",
          "/work",
          "/projects",
          "/projects/multi-hazard-prediction-system",
          "/projects/caption-craft",
          "/",
        ]) {
          await p.goto(base + route)

          await p
            .locator(route === "/journey" ? "#next" : "main")
            .first()
            .waitFor()

          await p.evaluate(() => document.fonts.ready)

          await p.waitForTimeout(300)

          const row = await p.evaluate(() => ({
            dpr: devicePixelRatio,
            outer: outerWidth,
            inner: innerWidth,
            client: document.documentElement.clientWidth,
            total: document.documentElement.scrollWidth,
            mode: document.querySelector(".journey-book")?.dataset.mode,
          }))

          results.push({ zoom, route, ...row })

          if (route === "/journey" || route === "/work") {
            const client = await c.newCDPSession(p)

            const capture = await client.send("Page.captureScreenshot", {
              format: "png",
              fromSurface: true,
            })

            fs.writeFileSync(
              "docs/phase-13/after/zoom-" +
                zoom +
                "-" +
                route.slice(1) +
                ".png",
              Buffer.from(capture.data, "base64"),
            )

            await client.detach()

            row.offscreen = await p.evaluate(() =>
              [
                ...document.querySelectorAll(
                  "header a,header summary,header button",
                ),
              ]
                .filter(
                  (e) =>
                    e.offsetWidth &&
                    e.getBoundingClientRect().width &&
                    (e.getBoundingClientRect().x < 0 ||
                      e.getBoundingClientRect().right > innerWidth + 1),
                )
                .map((e) => e.textContent),
            )
          }

          if (row.dpr !== zoom) break
        }
      } finally {
        await c.close()
      }
    }
  } finally {
    fs.writeFileSync(
      "docs/phase-13/after/zoom.json",
      JSON.stringify(results, null, 2),
    )

    server.httpServer.close()
  }

  console.log(
    results.filter((r) => r.route === "/journey" || r.total > r.client),
  )

  assert.equal(results.length, 18)

  assert.ok(results.every((r) => r.dpr === r.zoom && r.client === r.total))
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
