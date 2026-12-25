const fs = require("node:fs"),
  path = require("node:path")
process.env.PLAYWRIGHT_BROWSERS_PATH = path.resolve(".tmp-phase9/browsers")
const pw = require("../../.tmp-phase9/tools/node_modules/playwright")
;(async () => {
  const { preview } = await import("vite")
  const server = await preview({
    build: { outDir: ".tmp-phase20/candidate" },
    preview: { host: "127.0.0.1", port: 0 },
  })
  const report = {}
  try {
    for (const name of ["webkit", "firefox", "msedge", "chrome"]) {
      const browser = await (pw[name] || pw.chromium).launch(
        pw[name] ? {} : { channel: name, args: ["--no-proxy-server"] },
      )
      try {
        const page = await browser.newPage({
          viewport: { width: 1280, height: 720 },
        })
        await page.goto(
          "http://127.0.0.1:" + server.httpServer.address().port + "/journey",
        )
        await page.locator("#next").waitFor({ state: "attached" })
        report[name] = {}
        for (const id of [
          "intro",
          "akshara",
          "happy-valley",
          "vit-vellore",
          "agronexus",
          "terrain",
          "caption-craft",
        ]) {
          await page.evaluate((id) => {
            const el = document.getElementById(id)
            el.scrollIntoView({ behavior: "instant" })
            scrollBy({ top: 105, behavior: "instant" })
          }, id)
          await page.waitForTimeout(1450)
          const state = () =>
            page.evaluate(() =>
              [...document.querySelectorAll("video")].map((v) => [
                v.currentSrc.split("/").pop(),
                v.currentTime,
                v.readyState,
                v.paused,
                v.error?.code || null,
              ]),
            )
          const first = await state()
          await page.waitForTimeout(450)
          const second = await state()
          report[name][id] = [first, second]
          if (name === "webkit" && id === "vit-vellore")
            await page.screenshot({
              path: __dirname + "/candidate/webkit-vit.jpg",
              type: "jpeg",
            })
        }
        console.log(
          name,
          report[name]["vit-vellore"][1].filter((k) => k[0].includes("vit")),
        )
      } finally {
        await browser.close()
      }
    }
  } finally {
    fs.writeFileSync(
      __dirname + "/candidate/playback.json",
      JSON.stringify(report, null, 2),
    )
    server.httpServer.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
