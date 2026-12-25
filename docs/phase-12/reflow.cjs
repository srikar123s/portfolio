const { loadPlaywright, configureBrowsersPath, defaultBuildDir, defaultOutputDir } = require("./qa-env.cjs")

configureBrowsersPath()

const { chromium } = loadPlaywright()
;(async () => {
  const { preview } = await import("vite")

  const server = await preview({
    build: { outDir: defaultBuildDir },

    preview: { host: "127.0.0.1", port: 0 },
  })

  const base = "http://127.0.0.1:" + server.httpServer.address().port

  const b = await chromium.launch({
    channel: "chrome",

    ignoreDefaultArgs: ["--hide-scrollbars"],
  })

  try {
    const p = await b.newPage({ viewport: { width: 320, height: 700 } })

    const report = {}

    for (const route of [
      "/journey",

      "/work",

      "/projects",

      "/projects/caption-craft",

      "/projects/multi-hazard-prediction-system",

      "/",
    ]) {
      await p.goto(base + route)

      await p

        .locator(route === "/journey" ? "#next" : "main")

        .first()

        .waitFor({
          state: route === "/journey" ? "attached" : "visible",
          timeout: 9000,
        })

      await p.addStyleTag({ content: "html{font-size:200%!important}" })

      await p.waitForTimeout(350)

      report[route] = await p.evaluate(() => ({
        width: document.documentElement.clientWidth,

        total: document.documentElement.scrollWidth,

        overflow: [...document.querySelectorAll("body *")]

          .filter(
            (e) =>
              e.getBoundingClientRect().right >
                document.documentElement.clientWidth + 1 && e.clientWidth > 0,
          )

          .map((e) => [
            e.tagName,

            e.className.toString(),

            Math.round(e.getBoundingClientRect().right),
          ])

          .slice(0, 12),
      }))
    }

    console.log(JSON.stringify(report))

    require("fs").mkdirSync(defaultOutputDir, { recursive: true })
    require("fs").writeFileSync(
      require("path").join(
        defaultOutputDir,

        "reflow.json",
      ),

      JSON.stringify(report, null, 2),
    )

    if (Object.values(report).some((row) => row.width < row.total))
      process.exitCode = 1
  } finally {
    await b.close()

    server.httpServer.close()
  }
})()
