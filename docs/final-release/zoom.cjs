const fs = require("node:fs")

const { chromium } = require("../../.tmp-phase9/tools/node_modules/playwright")
;(async () => {
  const { preview } = await import("vite")

  const server = await preview({
    build: { outDir: ".tmp-phase20/candidate" },
    preview: { host: "127.0.0.1", port: 0 },
  })

  const url = "http://127.0.0.1:" + server.httpServer.address().port

  const report = []

  try {
    for (const z of [1, 2, 4]) {
      const dir = fs.mkdtempSync(".tmp-phase20/zoom-" + z + "-")

      fs.mkdirSync(dir + "/Default")

      fs.writeFileSync(
        dir + "/Default/Preferences",
        JSON.stringify({
          partition: { default_zoom_level: { x: Math.log(z) / Math.log(1.2) } },
        }),
      )

      const ctx = await chromium.launchPersistentContext(dir, {
        channel: "chrome",
        viewport: null,
        headless: true,
        args: ["--window-size=1280,900", "--force-device-scale-factor=1"],
      })

      try {
        const page = ctx.pages()[0]

        for (const path of [
          "/journey",
          "/projects",
          "/work",
          "/projects/agronexus-ai",
          "/",
        ]) {
          await page.goto(url + path)

          await page
            .locator(path === "/journey" ? "#next" : "main")
            .first()
            .waitFor({ state: "attached", timeout: 6500 })

          await page.waitForTimeout(320)

          const measurement = await page.evaluate(() => ({
            dpr: devicePixelRatio,
            w: innerWidth,
            h: innerHeight,
            overflow: document.documentElement.scrollWidth - innerWidth,
          }))

          report.push({ z, path, ...measurement })

          if (path === "/journey")
            for (const id of ["intro", "milestones", "next"]) {
              await page.evaluate(
                (id) =>
                  document
                    .getElementById(id)
                    .scrollIntoView({ behavior: "instant" }),
                id,
              )

              await page.waitForTimeout(360)

              if (id === "next") {
                await page.evaluate(() =>
                  scrollTo(0, document.body.scrollHeight),
                )
                await page.waitForTimeout(350)
              }

              const session = await ctx.newCDPSession(page)

              const image = await session.send("Page.captureScreenshot", {
                format: "jpeg",
                quality: 82,
                fromSurface: true,
              })

              fs.writeFileSync(
                __dirname + "/candidate/zoom-" + z + "-" + id + ".jpg",
                Buffer.from(image.data, "base64"),
              )

              await session.detach()

              report.at(-1)[id] = await page.evaluate(() => [
                scrollY,
                document.elementFromPoint(innerWidth / 2, innerHeight / 2)
                  ?.className,
                document.querySelector(".journey-book").dataset.mode,
              ])
            }
        }
      } finally {
        await ctx.close()
      }
    }
  } finally {
    server.httpServer.close()
    console.log(report)
    fs.writeFileSync(
      __dirname + "/candidate/zoom.json",
      JSON.stringify(report, null, 2),
    )
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
