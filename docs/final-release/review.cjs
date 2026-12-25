const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict")
process.env.PLAYWRIGHT_BROWSERS_PATH ||= path.resolve(".tmp-phase9/browsers")
const tools = path.resolve(".tmp-phase9/tools/node_modules")
const pw = require(tools + "/playwright")
const [mode, build = "rc", device = "desktop", speed = "normal"] =
  process.argv.slice(2)
const out = __dirname + "/" + build
fs.mkdirSync(out, { recursive: true })
const save = (id, result) =>
  fs.writeFileSync(out + "/" + id + ".json", JSON.stringify(result, null, 2))
const sizes = [
  [320, 568],
  [360, 800],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1280, 720],
  [1440, 900],
  [1920, 1080],
  [2560, 1440],
]
const ids = [
  "intro",
  "akshara",
  "happy-valley",
  "vit-vellore",
  "skills",
  "agronexus",
  "agro-horizon",
  "terrain",
  "terrain-end",
  "caption-craft",
  "workspace-return",
  "projects",
  "milestones",
  "gallery-door",
  "next",
]
const photo = (page, name) =>
  page.screenshot({
    path: out + "/" + name + ".jpg",
    type: "jpeg",
    quality: 88,
  })
async function journey(page, url) {
  await page.goto(url + "/journey", { waitUntil: "domcontentloaded" })
  await page.locator("#next").waitFor({ state: "attached" })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(350)
}
const marks = (page) =>
  page.evaluate(
    (ids) =>
      Object.fromEntries(
        ids.map((id) => {
          const e = document.getElementById(id)
          return [
            id,
            e
              ? Math.round(
                  e.getBoundingClientRect().top +
                    scrollY -
                    (parseFloat(getComputedStyle(e).scrollMarginTop) || 0),
                )
              : null,
          ]
        }),
      ),
    ids,
  )
async function move(page, y, delay = 230) {
  await page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y)
  await page.waitForTimeout(delay)
}
async function traverse(page, duration) {
  return page.evaluate(async (duration) => {
    const gaps = [],
      states = [],
      decodes = []
    const max = document.documentElement.scrollHeight - innerHeight
    const sweep = (reverse) =>
      new Promise((resolve) => {
        let start, prev, prior
        function frame(t) {
          start ??= t
          const pos = Math.min(1, (t - start) / duration)
          if (prev) gaps.push(t - prev)
          prev = t
          scrollTo({
            top: max * (reverse ? 1 - pos : pos),
            behavior: "instant",
          })
          const state = [
            document.querySelector(".journey-book").dataset.scene,
            document.querySelector(".caption-film").dataset.cue,
            document.querySelector(".milestone-ending").dataset.ending,
            document.querySelector(".journey-header summary")?.innerText,
          ].join("/")
          if (state !== prior) {
            states.push([scrollY, state])
            prior = state
            for (const v of document.querySelectorAll("video")) {
              const q = v.getVideoPlaybackQuality?.()
              decodes.push([
                v.currentSrc.split("/").pop(),
                v.currentTime,
                q?.totalVideoFrames,
                q?.droppedVideoFrames,
                v.seeking,
              ])
            }
          }
          if (pos < 1) requestAnimationFrame(frame)
          else resolve()
        }
        requestAnimationFrame(frame)
      })
    await sweep(false)
    await new Promise((r) => setTimeout(r, 800))
    await sweep(true)
    gaps.sort((a, b) => a - b)
    return {
      states,
      decodes,
      n: gaps.length,
      p50: gaps[Math.floor(gaps.length * 0.5)],
      p95: gaps[Math.floor(gaps.length * 0.95)],
      worst: gaps.at(-1),
      over33: gaps.filter((x) => x > 33.5).length,
    }
  }, duration)
}
async function profile(browser, url, options) {
  const measurements = []
  for (let i = 0; i < 3; i++) {
    const ctx = await browser.newContext(options),
      p = await ctx.newPage(),
      cdp = await ctx.newCDPSession(p)
    await cdp.send("Network.enable")
    await cdp.send("Performance.enable")
    if (options.isMobile) {
      await cdp.send("Network.emulateNetworkConditions", {
        offline: false,
        latency: 60,
        downloadThroughput: 1250000,
        uploadThroughput: 500000,
      })
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 })
    }
    await p.addInitScript(() => {
      window.stats = { lcp: 0, cls: 0, tasks: [], events: [] }
      for (const type of [
        "largest-contentful-paint",
        "layout-shift",
        "longtask",
        "event",
      ]) {
        new PerformanceObserver((list) => {
          for (const e of list.getEntries()) {
            if (type === "largest-contentful-paint") stats.lcp = e.startTime
            if (type === "layout-shift" && !e.hadRecentInput)
              stats.cls += e.value
            if (type === "longtask") stats.tasks.push([e.startTime, e.duration])
            if (type === "event" && e.interactionId)
              stats.events.push(e.duration)
          }
        }).observe({ type, buffered: true, durationThreshold: 16 })
      }
    })
    for (const cache of ["cold", "warm"]) {
      const tracing = i === 0 && cache === "cold",
        events = []
      if (tracing) {
        cdp.on("Tracing.dataCollected", (e) => events.push(...e.value))
        await cdp.send("Tracing.start", {
          categories:
            "devtools.timeline,blink.user_timing,loading,media,cc,v8.execute",
          transferMode: "ReportEvents",
        })
      }
      await journey(p, url)
      await p.waitForTimeout(2200)
      const sample = await p.evaluate(() => ({
        ...stats,
        heap: performance.memory.usedJSHeapSize,
        resources: performance
          .getEntriesByType("resource")
          .map((r) => [r.name.split("/").pop(), r.transferSize]),
      }))
      await p.locator(".journey-header summary").click()
      await p.keyboard.press("Escape")
      await p.waitForTimeout(180)
      sample.events = await p.evaluate(() => stats.events)
      if (i === 0) {
        sample.motion = await traverse(p, 9500)
        sample.after = await p.evaluate(() => ({
          heap: performance.memory.usedJSHeapSize,
          cls: stats.cls,
          tasks: stats.tasks,
        }))
      }
      if (tracing) {
        const done = new Promise((resolve) =>
          cdp.once("Tracing.tracingComplete", resolve),
        )
        await cdp.send("Tracing.end")
        await done
        fs.writeFileSync(
          out + "/" + device + ".trace.json.gz",
          require("node:zlib").gzipSync(
            JSON.stringify({ traceEvents: events }),
          ),
        )
      }
      measurements.push({ cache, ...sample })
      save(device + "-performance", measurements)
    }
    await ctx.close()
  }
}
async function run() {
  const { preview } = await import("vite")
  const server = await preview({
    build: { outDir: ".tmp-phase20/" + build },
    preview: { host: "127.0.0.1", port: 0 },
  })
  const url = "http://127.0.0.1:" + server.httpServer.address().port
  const mobile = device === "mobile",
    viewport = mobile
      ? { width: 390, height: 844 }
      : { width: 1440, height: 900 }
  const options = { viewport, isMobile: mobile, hasTouch: mobile }
  const browser = await pw.chromium.launch({
    channel: "chrome",
    args: ["--no-proxy-server"],
  })
  try {
    if (mode === "profile") return await profile(browser, url, options)
    const ctx = await browser.newContext({
      ...options,
      ...(mode === "film"
        ? { recordVideo: { dir: ".tmp-phase20/raw", size: viewport } }
        : {}),
    })
    const p = await ctx.newPage()
    p.setDefaultTimeout(9000)
    const errors = []
    p.on("pageerror", (e) => errors.push(e.message))
    if (mode === "checks")
      return await require("./checks.cjs")({
        p,
        pw,
        browser,
        tools,
        save,
        photo,
        marks,
        move,
        journey,
        url,
        sizes,
        errors,
        ids,
      })
    await journey(p, url)
    const m = await marks(p)
    console.log(m)
    if (mode === "film") {
      const result = await traverse(
        p,
        { rapid: 7500, normal: 30000, slow: 56000 }[speed],
      )
      save(device + "-" + speed, { result, errors })
      const video = p.video()
      await ctx.close()
      await video.saveAs(out + "/" + device + "-" + speed + ".webm")
      await video.delete()
    } else {
      for (const [i, id] of ids.entries()) {
        if (!["terrain-end", "workspace-return"].includes(id)) {
          await move(
            p,
            m[id] +
              ((m[ids[i + 1]] ?? m[id]) - m[id]) *
                (id === "projects" ? 0.06 : 0.24),
            400,
          )
          await photo(p, device + "-" + id)
        }
      }
      for (const [id, next, portion] of [
        ["skills", "agronexus", 0.94],
        ["agronexus", "agro-horizon", 0.68],
        ["terrain", "terrain-end", 0.86],
        ["caption-craft", "workspace-return", 0.94],
        ["gallery-door", "next", 0.67],
      ]) {
        await move(p, m[id] + (m[next] - m[id]) * portion, 420)
        await photo(p, device + "-" + id + "-late")
      }
      save(device + "-screens", { m, errors })
    }
  } finally {
    await browser.close()
    server.httpServer.close()
  }
}
run().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
