// Compare production builds on one browser with alternating cold starts.
const fs = require("node:fs")
const path = require("node:path")
const os = require("node:os")
const { chromium } = require(
  path.resolve(
    process.env.QA_TOOLS || ".tmp-phase9/tools/node_modules",
    "playwright",
  ),
)

async function sample(browser, url, build, trace) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  try {
    await page.addInitScript(() => {
      window.entryMetrics = { longTasks: [], lcp: 0, cls: 0 }
      for (const type of [
        "longtask",
        "largest-contentful-paint",
        "layout-shift",
      ]) {
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (type === "longtask")
              window.entryMetrics.longTasks.push({
                start: entry.startTime,
                duration: entry.duration,
              })
            if (type === "largest-contentful-paint")
              window.entryMetrics.lcp = entry.startTime
            if (type === "layout-shift" && !entry.hadRecentInput)
              window.entryMetrics.cls += entry.value
          }
        }).observe({ type, buffered: true })
      }
    })
    const events = []
    if (trace) {
      const cdp = await page.context().newCDPSession(page)
      cdp.on("Tracing.dataCollected", ({ value }) => events.push(...value))
      await cdp.send("Tracing.start", {
        categories:
          "devtools.timeline,blink.user_timing,disabled-by-default-devtools.timeline,disabled-by-default-devtools.timeline.stack,v8,loading",
      })
      await enter(page, url, 1300)
      const done = new Promise((resolve) =>
        cdp.once("Tracing.tracingComplete", resolve),
      )
      await cdp.send("Tracing.end")
      await done
    } else {
      await enter(page, url, 550)
    }

    const result = await page.evaluate(() => ({
      ...window.entryMetrics,
      transferBytes: [
        ...performance.getEntriesByType("navigation"),
        ...performance.getEntriesByType("resource"),
      ].reduce((total, entry) => total + entry.transferSize, 0),
    }))
    if (!trace) return { build, ...result }
    const threads = new Set(
      events
        .filter(
          (e) => e.name === "thread_name" && e.args.name === "CrRendererMain",
        )
        .map((e) => e.pid + ":" + e.tid),
    )
    const main = events.filter((e) => e.dur && threads.has(e.pid + ":" + e.tid))
    const round = (e) => +(e.dur / 1000).toFixed(1)
    const tasks = main
      .filter((e) => e.name === "RunTask")
      .sort((a, b) => b.dur - a.dur)
    const layouts = main
      .filter((e) => e.name === "Layout")
      .map((e) => ({
        duration: round(e),
        objects: e.args.beginData.dirtyObjects,
        caller: e.args.beginData.stackTrace?.[0] || null,
        task:
          tasks.find(
            (task) =>
              task.pid === e.pid &&
              task.tid === e.tid &&
              task.ts <= e.ts &&
              task.ts + task.dur >= e.ts + e.dur,
          )?.dur / 1000 || null,
      }))
    return { build, ...result, peakTask: round(tasks[0]), layouts }
  } finally {
    await page.close()
  }
}

async function enter(page, url, waitMs) {
  await page.goto(url + "/journey", { waitUntil: "load" })
  await page.locator("main").waitFor()
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(waitMs)
}
;(async () => {
  const { preview } = await import("vite")
  const builds = {
    before: process.env.QA_BASELINE || ".tmp-phase14/before",
    candidate: ".tmp-phase14/candidate",
  }
  const servers = {}
  const pairs = Number(process.argv[2] || 8)
  const trace = process.argv[3] !== "lab"
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--disable-webgl", "--no-proxy-server"],
  })
  const report = {
    browser: browser.version(),
    cpu: os.cpus()[0].model,
    trace,
    pairs,
    rows: [],
  }
  try {
    for (const [label, outDir] of Object.entries(builds)) {
      servers[label] = await preview({
        build: { outDir },
        preview: { host: "127.0.0.1", port: 0 },
      })
    }
    for (let index = 0; index < pairs; index++) {
      const order =
        index % 2 ? ["candidate", "before"] : ["before", "candidate"]
      for (const label of order) {
        const row = await sample(
          browser,
          "http://127.0.0.1:" + servers[label].httpServer.address().port,
          label,
          trace,
        )
        report.rows.push({ pair: index + 1, ...row })
        console.log(
          label,
          index + 1,
          row.peakTask ?? row.longTasks.map((x) => x.duration),
          row.lcp,
        )
      }
    }
  } finally {
    fs.writeFileSync(
      (process.env.QA_TRACE_PATH || "docs/phase-14/") +
        (trace ? "paired-trace" : "paired-lab") +
        ".json",
      JSON.stringify(report, null, 2),
    )
    await browser.close()
    for (const server of Object.values(servers)) server.httpServer.close()
  }
})().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
