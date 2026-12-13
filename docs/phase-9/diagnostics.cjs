const fs = require("node:fs")
const path = require("node:path")
const { chromium } = require(
  path.resolve(".tmp-phase9/tools/node_modules/playwright"),
)
;(async () => {
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--disable-webgl", "--no-proxy-server"],
  })
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    })
    const cdp = await page.context().newCDPSession(page)
    const events = []
    cdp.on("Tracing.dataCollected", ({ value }) => events.push(...value))
    await cdp.send("Tracing.start", {
      categories:
        "devtools.timeline,blink.user_timing,v8,toplevel,disabled-by-default-devtools.timeline",
      transferMode: "ReportEvents",
    })
    await page.goto("http://127.0.0.1:4183/journey")
    await page.locator("#intro-title").waitFor()
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(800)
    const done = new Promise((r) => cdp.once("Tracing.tracingComplete", r))
    await cdp.send("Tracing.end")
    await done
    const main = events.find(
      (e) => e.name === "thread_name" && e.args?.name === "CrRendererMain",
    )
    const renderer = events.filter(
      (e) => e.pid === main?.pid && e.tid === main?.tid && e.ph === "X",
    )
    const tasks = renderer
      .filter((e) => e.name === "RunTask" && e.dur >= 50000)
      .map((task) => ({
        ms: task.dur / 1000,
        events: renderer
          .filter(
            (e) =>
              e !== task &&
              e.ts >= task.ts &&
              e.ts < task.ts + task.dur &&
              e.dur > 5000,
          )
          .sort((a, b) => b.dur - a.dur)
          .slice(0, 8)
          .map((e) => ({ name: e.name, ms: e.dur / 1000 })),
      }))
    const passes = []
    for (let i = 0; i < 24; i++) {
      for (const id of [
        "intro",
        "education",
        "skills",
        "agro-horizon",
        "terrain",
        "workspace-return",
        "milestones",
        "next",
      ]) {
        await page.evaluate(async (id) => {
          document.getElementById(id).scrollIntoView({ behavior: "instant" })
          await new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(r)),
          )
        }, id)
      }
      const toggle = page.getByRole("checkbox", { name: "Prefer stills" })
      await toggle.check()
      await toggle.uncheck()
      if ([0, 3, 7, 11, 15, 19, 23].includes(i)) {
        await cdp.send("HeapProfiler.collectGarbage")
        passes.push({
          pass: i + 1,
          bytes: (await cdp.send("Runtime.getHeapUsage")).usedSize,
          dom: await cdp.send("Memory.getDOMCounters"),
        })
      }
    }
    fs.writeFileSync(
      "docs/phase-9/diagnostics.json",
      JSON.stringify(
        {
          browser: browser.version(),
          rendererIdentified: Boolean(main),
          coldTasks: tasks,
          passes,
        },
        null,
        2,
      ) + "\n",
    )
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
