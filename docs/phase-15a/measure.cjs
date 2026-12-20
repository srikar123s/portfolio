const fs = require("node:fs")
const path = require("node:path")
const { chromium } = require(path.resolve(".tmp-phase9/tools/node_modules/playwright"))
const rows = []

async function measure(browser, base, viewport, candidate, phone) {
  const page = await browser.newPage({
    viewport,
    isMobile: phone,
    hasTouch: phone,
    deviceScaleFactor: phone ? 2 : 1,
  })
  try {
    if (phone) {
      const cdp = await page.context().newCDPSession(page)
      await cdp.send("Network.emulateNetworkConditions", {
        offline: false, latency: 120, downloadThroughput: 187500, uploadThroughput: 93750,
      })
    }
    await page.addInitScript(() => {
      window.entry = { cls: 0, lcp: [], tasks: [], playing: null }
      window.addEventListener("playing", (event) => {
        if (event.target.matches(".portrait-video")) window.entry.playing ??= performance.now()
      }, true)
      for (const type of ["largest-contentful-paint", "layout-shift", "longtask"]) {
        new PerformanceObserver(list => {
          for (const e of list.getEntries()) {
            if (type === "largest-contentful-paint")
              window.entry.lcp.push({ ms: Math.round(e.startTime), node: e.element?.tagName })
            if (type === "layout-shift" && !e.hadRecentInput) window.entry.cls += e.value
            if (type === "longtask") window.entry.tasks.push(e.duration)
          }
        }).observe({ type, buffered: true })
      }
    })
    const metrics = []
    for (const state of ["cold", "warm"]) {
      await page.goto(base + "/journey", { waitUntil: "domcontentloaded" })
      await page.locator(candidate ? ".portrait-stage img" : ".near-room img").first().evaluate(img => img.decode())
      await page.waitForTimeout(5600)
      metrics.push(await page.evaluate(state => {
        const entries = [...performance.getEntriesByType("navigation"), ...performance.getEntriesByType("resource")]
        return {
          state,
          ...window.entry,
          bytes: entries.reduce((sum, e) => sum + e.transferSize, 0),
          portrait: entries.filter(e => e.name.includes("/present/")).map(e => ({
            name: new URL(e.name).pathname,
            bytes: e.transferSize,
            start: Math.round(e.startTime),
            end: Math.round(e.responseEnd),
          })),
        }
      }, state))
    }
    rows.push({ candidate, viewport, metrics })
  } finally {
    await page.close()
  }
}

;(async () => {
  const { preview } = await import("vite")
  const servers = await Promise.all([".tmp-phase14/candidate", ".tmp-phase15a/candidate"].map(outDir => preview({
    build: { outDir }, preview: { host: "127.0.0.1", port: 0 },
  })))
  const browser = await chromium.launch({channel:"chrome",args:["--disable-webgl","--no-proxy-server"]})
  try {
    for (const phone of [true, false]) {
      const viewport = phone ? {width:390,height:844} : {width:1440,height:900}
      for (const index of phone ? [0,1] : [1,0]) {
        await measure(browser, "http://127.0.0.1:" + servers[index].httpServer.address().port, viewport, index === 1, phone)
      }
    }
    console.log(JSON.stringify(rows))
  } finally {
    fs.writeFileSync(".tmp-phase15a/qa/performance.json", JSON.stringify({ browser: browser.version(), rows }, null, 2))
    await browser.close()
    for (const server of servers) server.httpServer.close()
  }
})().catch(error => { console.error(error); process.exitCode = 1 })

