const path = require("node:path")

process.env.PLAYWRIGHT_BROWSERS_PATH ||= path.resolve(".tmp-phase9/browsers")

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

  const b = await chromium.launch({
    channel: "chrome",

    args: ["--disable-webgl"],
  })

  try {
    const ctx = await b.newContext({
      viewport: { width: 1440, height: 900 },

      recordVideo: {
        dir: ".tmp-phase13/record",

        size: { width: 1152, height: 720 },
      },
    })

    const p = await ctx.newPage()

    await p.goto(
      "http://127.0.0.1:" + server.httpServer.address().port + "/journey",
    )

    await p.locator("#next").waitFor()

    await p.evaluate(() => document.fonts.ready)

    await p.waitForTimeout(450)

    await p.evaluate(async () => {
      const target = (id) => {
        const e = document.getElementById(id)

        return (
          scrollY +
          e.getBoundingClientRect().top -
          parseFloat(getComputedStyle(e).scrollMarginTop)
        )
      }

      const poses = ["intro", "origins", "education", "origins", "intro"].map(
        target,
      )

      for (let i = 1; i < poses.length; i++) {
        for (let j = 0; j <= 108; j++) {
          await new Promise(requestAnimationFrame)

          scrollTo({
            top:
              poses[i - 1] +
              ((poses[i] - poses[i - 1]) *
                (1 - Math.cos((Math.PI * j) / 108))) /
                2,

            behavior: "instant",
          })
        }

        await new Promise((r) => setTimeout(r, 420))
      }
    })

    const video = p.video()

    await ctx.close()

    await video.saveAs("docs/phase-13/after/paper.webm")

    await video.delete()
  } finally {
    await b.close()

    server.httpServer.close()
  }
})().catch((e) => {
  console.error(e)

  process.exitCode = 1
})
