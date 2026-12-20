const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
process.env.PLAYWRIGHT_BROWSERS_PATH ||= path.resolve(".tmp-phase9/browsers")
const { chromium, firefox, webkit } = require(path.resolve(".tmp-phase9/tools/node_modules/playwright"))
const directory = ".tmp-phase15a/qa"
const proof = { checks: [], errors: [], performance: [] }
const checks = (name, value) => {
  proof.checks.push({ name, passed: Boolean(value) })
  assert.ok(value, name)
}

async function goto(page, base, suffix = "") {
  await page.goto(base + "/journey" + suffix, { waitUntil: "domcontentloaded" })
  await page.locator("#intro-title").waitFor()
}

async function playhead(page) {
  return page.locator(".portrait-video").evaluate(video => ({
    time: video.currentTime,
    duration: video.duration,
    ended: video.ended,
    paused: video.paused,
    rate: video.playbackRate,
    muted: video.muted,
    inline: video.playsInline,
    source: new URL(video.currentSrc).pathname,
  }))
}

async function track(page, to, duration) {
  await page.evaluate(async ({ to, duration }) => {
    const start = scrollY
    const target = typeof to === "number" ? to
      : scrollY + document.getElementById(to).getBoundingClientRect().top
    const t0 = performance.now()
    await new Promise(resolve => {
      function frame(now) {
        const t = Math.min(1, (now - t0) / duration)
        scrollTo(0, Math.round(start + (target - start) * t * t * (3 - 2 * t)))
        if (t < 1) requestAnimationFrame(frame)
        else resolve()
      }
      requestAnimationFrame(frame)
    })
  }, { to, duration })
  await page.waitForTimeout(240)
}

const sizes = {
  desktop: { viewport: { width: 1440, height: 900 } },
  phone: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
}

async function capture(browser, baseline, base, name, record) {
  const old = await browser.newPage(sizes[name])
  old.setDefaultTimeout(10000)
  await goto(old, baseline)
  await old.locator(".near-room img").evaluate(img => img.decode())
  await old.evaluate(() => document.fonts.ready)
  await old.waitForTimeout(450)
  await old.screenshot({ path: directory + "/" + name + "-before.jpg", quality: 92 })
  await old.close()

  const viewport = sizes[name].viewport
  const context = await browser.newContext({
    ...sizes[name],
    ...(record && { recordVideo: { dir: directory + "/raw", size: viewport } }),
  })
  const page = await context.newPage()
  page.setDefaultTimeout(13000)
  page.on("pageerror", e => proof.errors.push(e.message))
  await page.addInitScript(() => {
    window.entry = { cls: 0, lcp: [], tasks: [] }
    for (const type of ["largest-contentful-paint", "layout-shift", "longtask"])
      new PerformanceObserver(list => {
        for (const e of list.getEntries()) {
          if (type === "largest-contentful-paint") window.entry.lcp.push([e.startTime, e.element?.tagName])
          if (type === "layout-shift" && !e.hadRecentInput) window.entry.cls += e.value
          if (type === "longtask") window.entry.tasks.push(e.duration)
        }
      }).observe({ type, buffered: true })
  })
  const source = page.video()
  try {
    await goto(page, base)
    await page.locator(".portrait-video[data-ready=true]").waitFor({ state: "visible" })
    const initial = await playhead(page)
    checks(name + " silent inline playback", !initial.paused && initial.inline && initial.muted && !initial.ended)
    await page.waitForFunction(() => document.querySelector(".portrait-video").currentTime >= 2.1)
    const actions = await page.locator(".portrait-opening .journey-actions").boundingBox()
    const credit = await page.locator(".portrait-credit").boundingBox()
    checks(name + " media controls clear the CTA", credit.y >= actions.y + actions.height - 1)
    await page.screenshot({ path: directory + "/" + name + "-after.jpg", quality: 92, scale: "css" })
    await page.getByRole("button", { name: "Replay portrait" }).waitFor({ timeout: 18000 })
    const end = await playhead(page)
    await page.waitForTimeout(550)
    checks(name + " ends at final frame and stays there", end.ended && end.paused && end.time === end.duration && (await playhead(page)).time === end.time)
    await page.screenshot({ path: directory + "/" + name + "-final.jpg", quality: 92, scale: "css" })
    proof.performance.push(await page.evaluate(name => ({
      name, ...window.entry,
      resources: performance.getEntriesByType("resource")
        .filter(e => e.name.includes("/present/"))
        .map(e => ({ path: new URL(e.name).pathname, transfer: e.transferSize, responseEnd: Math.round(e.responseEnd) })),
    }), name))
    const workspace = await page.locator("#workspace").evaluate(e => scrollY + e.getBoundingClientRect().top)
    await track(page, Math.round(workspace * 0.71), 1800)
    await page.screenshot({ path: directory + "/" + name + "-handoff.jpg", quality: 92, scale: "css" })
    await track(page, "workspace", 1300)
    checks(name + " meets workspace at the desk", await page.locator(".passage").getAttribute("data-shot") === "desk")
    await page.screenshot({ path: directory + "/" + name + "-workspace.jpg", quality: 92, scale: "css" })
    await track(page, "origins", 2900)
    checks(name + " reaches classroom", await page.locator(".passage").getAttribute("data-shot") === "classroom")
    await page.screenshot({ path: directory + "/" + name + "-origins.jpg", quality: 92, scale: "css" })
    await track(page, 0, 3000)
    const returned = await playhead(page)
    checks(name + " reverse scroll keeps final frame", returned.ended && returned.rate === 1 && returned.time === end.time)
    checks(name + " no horizontal overflow", await page.evaluate(() => document.documentElement.scrollWidth === innerWidth))
    const replay = page.getByRole("button", { name: "Replay portrait" })
    if (name === "phone") await replay.tap()
    else { await replay.focus(); await page.keyboard.press("Enter") }
    const pause = page.getByRole("button", { name: "Pause portrait" })
    await pause.waitFor()
    if (name === "phone") await pause.tap()
    else await page.keyboard.press("Space")
    const stopped = await playhead(page)
    await page.waitForTimeout(200)
    checks(name + " replay starts from zero and pause freezes", !stopped.ended && stopped.time < 2 && stopped.paused && stopped.time === (await playhead(page)).time)
    await page.getByRole("button", { name: "Resume portrait" }).click()
    await pause.waitFor()
    await page.getByRole("link", {name: "Explore My Journey"}).click()
    await page.waitForFunction(() => Math.abs(document.getElementById("workspace").getBoundingClientRect().top) < 3)
    checks(name + " Journey CTA focuses workspace", await page.locator("#workspace").evaluate(e => document.activeElement === e))
    checks(name + " Work CTA targets recruiter", await page.getByRole("link", {name: "Explore My Work", exact: true}).getAttribute("href") === "/work")
  } finally {
    await context.close()
    if (source) {
      await source.saveAs(directory + "/" + name + "-opening.webm")
      await source.delete()
    }
  }
}

async function fallbacks(browser, base) {
  for (const mode of ["reduced", "low", "codec", "mp4", "blocked", "deep", "work"]) {
    const page = await browser.newPage({ ...sizes.phone, reducedMotion: mode === "reduced" ? "reduce" : "no-preference" })
    page.setDefaultTimeout(12000)
    page.on("pageerror", e => proof.errors.push(e.message))
    const requests = []
    page.on("request", request => requests.push(request.url()))
    if (mode === "low") await page.addInitScript(() => Object.defineProperty(navigator, "hardwareConcurrency", { value: 2 }))
    if (mode === "codec") await page.route("**/present/*.{webm,mp4}", route => route.abort())
    if (mode === "mp4") await page.route("**/present/*.webm", route => route.abort())
    if (mode === "blocked") await page.addInitScript(() => {
      const play = HTMLVideoElement.prototype.play
      let firstRequest = true
      HTMLVideoElement.prototype.play = function () {
        if (firstRequest) {
          firstRequest = false
          return Promise.reject(new DOMException("Needs user activation", "NotAllowedError"))
        }
        return play.call(this)
      }
    })
    if (mode === "work") {
      await page.goto(base + "/work")
      await page.getByRole("main").waitFor()
    } else {
      await goto(page, base, mode === "deep" ? "#origins" : "")
    }
    if (["reduced", "low", "codec", "blocked"].includes(mode)) {
      await page.locator(".portrait-photo").evaluate(e => e.decode())
      checks(mode + " authentic photo", /photo-small|photo-wide/.test(await page.locator(".portrait-photo").evaluate(e => e.currentSrc)))
      if (mode !== "blocked") await page.screenshot({ path: directory + "/" + mode + ".jpg", quality: 91, scale: "css" })
    }
    if (mode === "blocked") {
      await page.getByRole("button", {name: "Play portrait"}).click()
      await page.locator(".portrait-video[data-ready=true]").waitFor()
      checks("blocked autoplay can be started manually", !(await playhead(page)).paused)
    }
    if (mode === "mp4") {
      await page.locator(".portrait-video[data-ready=true]").waitFor()
      checks("MP4 plays after WebM network failure", (await playhead(page)).source.endsWith(".mp4"))
    }
    await page.waitForTimeout(400)
    if (["reduced","low","deep","work"].includes(mode))
      checks(mode + " avoids portrait video requests", requests.every(url => !/\/present\/.*\.(webm|mp4)/.test(url)))
    if (mode === "work")
      checks("Work avoids all present-day media", !requests.some(url => url.includes("/journey/present/")))
    await page.close()
  }
}

async function smoke(base) {
  for (const [name, type, options] of [
    ["Edge", chromium, {channel:"msedge"}],
    ["Firefox", firefox, {}],
    ["WebKit", webkit, {}],
  ]) {
    const browser = await type.launch(options)
    try {
      const page = await browser.newPage(sizes.desktop)
      page.on("pageerror", e => proof.errors.push(e.message))
      await goto(page, base)
      const quality = page.getByRole("combobox", {name: "Graphics quality"})
      if (await quality.isVisible()) await quality.selectOption("high")
      await page.waitForFunction(() => {
        const stage = document.querySelector(".portrait-stage")
        return ["playing", "blocked", "failed"].includes(stage?.dataset.playback)
          || !document.querySelector(".journey-book.immersive")
      }, null, {timeout:16000})
      if (await page.getByRole("button", {name: "Play portrait"}).isVisible()) {
        await page.getByRole("button", {name: "Play portrait"}).click()
        await page.locator(".portrait-video[data-ready=true]").waitFor({timeout:12000})
      }
      const state = await page.locator(".portrait-stage").getAttribute("data-playback")
      if (state === "playing") {
        checks(name + " plays", !(await playhead(page)).paused)
        proof.checks.at(-1).source = (await playhead(page)).source
      } else {
        await page.locator(".portrait-photo").evaluate(img => img.decode())
        checks(name + " uses original-photo fallback", state === "failed" || !await quality.isVisible())
        proof.checks.at(-1).state = state
      }
      proof.checks.at(-1).version = browser.version()
    } finally { await browser.close() }
  }
}

;(async () => {
  const { preview } = await import("vite")
  async function serve(outDir) {
    return preview({ build: { outDir }, preview: { host: "127.0.0.1", port: 0 } })
  }
  const before = await serve(".tmp-phase14/candidate")
  const after = await serve(".tmp-phase15a/candidate")
  const url = server => "http://127.0.0.1:" + server.httpServer.address().port
  const b = await chromium.launch({channel:"chrome",args:["--disable-webgl","--no-proxy-server"]})
  proof.chrome = b.version()
  try {
    const mode = process.argv[2]
    if (!mode || mode === "desktop" || mode === "phone")
      for (const name of mode ? [mode] : Object.keys(sizes)) await capture(b, url(before), url(after), name, true)
    if (mode === "fallback") await fallbacks(b, url(after))
    if (mode === "engines") await smoke(url(after))
    checks("no uncaught exceptions", !proof.errors.length)
  } finally {
    fs.writeFileSync(directory + "/" + (process.argv[2] || "tours") + ".json", JSON.stringify(proof, null, 2))
    console.log(proof.checks.map(e => e.name + " " + e.passed))
    await b.close()
    before.httpServer.close()
    after.httpServer.close()
  }
})().catch(error => { console.error(error); process.exitCode = 1 })

