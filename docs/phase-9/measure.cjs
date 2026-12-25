const fs = require("node:fs")

const path = require("node:path")

const { defaultOutputDir } = require("../phase-12/qa-env.cjs")
const out = path.resolve(defaultOutputDir)

const beats = [
  "intro",
  "origins",
  "education",
  "library",
  "skills",
  "monitor",
  "agronexus",
  "agro-horizon",
  "terrain",
  "terrain-layers",
  "caption-craft",
  "workspace-return",
  "projects",
  "milestones",
  "gallery-door",
  "next",
]

const cuts = [
  ["intro", "origins", 0.34, 1],
  ["happy-valley", "vit-vellore", 0.27, 1],
  ["monitor", "agronexus", 0.36, 1],
  ["agro-horizon", "terrain", 0.34, 1],
  ["gallery-door", "next", -0.22, 0.93],
]

async function scroll(p, id) {
  await p.evaluate(
    (id) => document.getElementById(id).scrollIntoView({ behavior: "instant" }),
    id,
  )
  await p.waitForTimeout(120)
}

async function traverse(p) {
  for (const id of beats) await scroll(p, id)
}

async function frames(p, cut, count) {
  return p.evaluate(
    async ([cut, count]) => {
      const pos = (id) => {
        const e = document.getElementById(id)
        return (
          scrollY +
          e.getBoundingClientRect().top -
          (parseFloat(getComputedStyle(e).scrollMarginTop) || 0)
        )
      }

      const [from, to, a, b] = cut

      const start = pos(from),
        range = pos(to) - start

      const sequence = []

      for (let i = 0; i <= count; i++) {
        const t = await new Promise((r) => requestAnimationFrame(r))

        sequence.push(t)

        scrollTo({
          top: start + range * (a + ((b - a) * i) / count),
          behavior: "instant",
        })
      }

      return sequence.slice(1).map((t, i) => +(t - sequence[i]).toFixed(2))
    },
    [cut, count],
  )
}

function summary(samples) {
  const sorted = [...samples].sort((a, b) => a - b)

  return {
    frames: samples.length,
    medianMs: sorted[Math.floor(sorted.length * 0.5)],
    p95Ms: sorted[Math.ceil(sorted.length * 0.95) - 1],
    maxMs: sorted.at(-1),
    over33ms: sorted.filter((t) => t > 33.5).length,
    over50ms: sorted.filter((t) => t > 50).length,
  }
}

async function resources(p) {
  return p.evaluate(() => {
    const nav = performance.getEntriesByType("navigation")[0]

    const entries = [nav, ...performance.getEntriesByType("resource")]
      .filter((e) => e.name.startsWith(location.origin))
      .map((e) => ({
        url: new URL(e.name).pathname,
        transfer: e.transferSize,
        encoded: e.encodedBodySize,
      }))

    return {
      bytes: entries.reduce((sum, x) => sum + x.transfer, 0),
      shellBytes: entries
        .filter((e) => !e.url.includes("/journey/"))
        .reduce((sum, x) => sum + x.transfer, 0),
      entries,
      lcpMs: window.measured.lcp,
      cls: window.measured.cls,
      loadMs: Math.round(nav.loadEventEnd),
      longTasksMs: window.measured.long,
    }
  })
}

async function start(ctx) {
  await ctx.addInitScript(() => {
    window.measured = { lcp: null, cls: 0, long: [] }

    for (const type of ["largest-contentful-paint", "layout-shift", "longtask"])
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) {
          if (type === "largest-contentful-paint")
            window.measured.lcp = e.startTime

          if (type === "layout-shift" && !e.hadRecentInput)
            window.measured.cls += e.value

          if (type === "longtask") window.measured.long.push(e.duration)
        }
      }).observe({ type, buffered: true })
  })
}

async function ready(p, url) {
  await p.goto(url, { waitUntil: "load" })

  await p.locator("main").first().waitFor()

  await p.evaluate(() => document.fonts.ready)

  await p.waitForTimeout(550)
}

module.exports = async (browser, base) => {
  const result = {
    entries: {},
    motion: {},
    cleanup: [],
    anchors: [],
    privacy: {},
  }

  for (const [route, mobile] of [
    ["/work", false],
    ["/journey", false],
    ["/work", true],
    ["/journey", true],
  ]) {
    const ctx = await browser.newContext({
      viewport: mobile
        ? { width: 390, height: 844 }
        : { width: 1440, height: 900 },
      isMobile: mobile,
      hasTouch: mobile,
      deviceScaleFactor: mobile ? 2 : 1,
    })

    await start(ctx)

    const p = await ctx.newPage()

    const cdp = await ctx.newCDPSession(p)

    if (mobile)
      await cdp.send("Network.emulateNetworkConditions", {
        offline: false,
        latency: 120,
        downloadThroughput: 187500,
        uploadThroughput: 93750,
      })

    const label = route.slice(1) + (mobile ? "Mobile" : "Desktop")

    const runs = []

    for (const state of ["cold", "warm"]) {
      if (state === "warm") await p.goto("about:blank")

      await ready(p, base + route)

      runs.push({ state, ...(await resources(p)) })
    }

    result.entries[label] = runs

    if (mobile && route === "/journey") {
      result.mobileScroll = summary(
        await frames(p, ["intro", "origins", 0, 1], 100),
      )
    }

    await ctx.close()
  }

  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  })

  await start(ctx)

  const p = await ctx.newPage()

  const cdp = await ctx.newCDPSession(p)

  await ready(p, base + "/journey")

  result.webgl = await p.evaluate(() =>
    Boolean(document.createElement("canvas").getContext("webgl")),
  )

  await traverse(p)

  result.traversal = await resources(p)

  for (const cut of cuts) {
    await scroll(p, cut[0])

    const begin = await p.evaluate(() => window.measured.long.length)

    const forward = await frames(p, cut, 85)

    const reverse = await frames(p, [cut[0], cut[1], cut[3], cut[2]], 85)

    result.motion[cut[0]] = {
      forward: summary(forward),
      reverse: summary(reverse),
      longTasksMs: await p.evaluate(
        (n) => window.measured.long.slice(n),
        begin,
      ),
    }
  }

  for (let pass = 0; pass < 4; pass++) {
    await traverse(p)

    await scroll(p, "intro")

    const toggle = p.getByRole("checkbox", { name: "Prefer stills" })

    await toggle.check()

    await toggle.uncheck()

    await cdp.send("HeapProfiler.collectGarbage")

    const dom = await cdp.send("Memory.getDOMCounters")

    const heap = await cdp.send("Runtime.getHeapUsage")

    result.cleanup.push({
      pass: pass + 1,
      dom,
      usedHeapBytes: heap.usedSize,
      documentImages: await p.locator("img").count(),
    })
  }

  result.navigation = []

  for (let pass = 0; pass < 3; pass++) {
    for (const route of [
      "/work",
      "/projects",
      "/projects/caption-craft",
      "/journey#next",
    ])
      await ready(p, base + route)

    await cdp.send("HeapProfiler.collectGarbage")

    result.navigation.push({
      pass: pass + 1,
      dom: await cdp.send("Memory.getDOMCounters"),
      heap: (await cdp.send("Runtime.getHeapUsage")).usedSize,
    })
  }

  for (const id of beats) {
    await p.goto("about:blank")

    await ready(p, base + "/journey#" + id)

    result.anchors.push(
      await p.evaluate((id) => {
        const e = document.getElementById(id)

        return {
          id,
          offset: Math.round(e.getBoundingClientRect().top),
          margin: Math.round(
            parseFloat(getComputedStyle(e).scrollMarginTop) || 0,
          ),
          header: document.querySelector(".journey-header").offsetHeight,
        }
      }, id),
    )
  }

  await ctx.close()

  const motion = await browser.newContext({
    viewport: { width: 1366, height: 768 },
    recordVideo: {
      dir: path.join(out, "raw-motion"),
      size: { width: 1024, height: 576 },
    },
  })

  const film = await motion.newPage()

  await ready(film, base + "/journey")

  for (const cut of cuts) {
    await scroll(film, cut[0])
    await film.waitForTimeout(240)

    await frames(film, cut, 76)

    await frames(film, [cut[0], cut[1], cut[3], cut[2]], 54)
  }

  await scroll(film, "next")
  await scroll(film, "monitor")
  await scroll(film, "origins")

  await film.waitForTimeout(300)

  const video = film.video()

  await motion.close()

  const target = path.join(out, "motion.webm")

  await video.saveAs(target)

  await video.delete()

  return result
}
