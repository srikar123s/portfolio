const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
const toolRoot = path.resolve(".tmp-phase9/tools/node_modules")
const { chromium } = require(path.join(toolRoot, "playwright"))
const output = ".tmp-phase15b/4k-media"
const evidence = { clips: [], checks: [] }
const waitForLoop = async (page, selector) =>
  page.locator(selector).evaluate(async video => {
    const deadline = performance.now() + (video.duration + 6) * 1000
    let previous = video.currentTime
    while (performance.now() < deadline) {
      await new Promise(resolve => setTimeout(resolve, 45))
      const time = video.currentTime
      if (previous > video.duration * 0.8 && time < previous - 0.65 && !video.paused && !video.ended) {
        return { wrappedFrom: previous, wrappedTo: time }
      }
      previous = time
    }
    throw Error("No playback loop detected for " + video.currentSrc)
  })

const waitForVideo = async (page, selector, suffix) => {
  await page.waitForFunction(({ selector, suffix }) => {
    const video = document.querySelector(selector)
    return video?.currentSrc.endsWith(suffix) && !video.paused && video.currentTime > .16
  }, { selector, suffix })
  return page.locator(selector).evaluate(video => ({
    url: new URL(video.currentSrc).pathname,
    size: [video.videoWidth, video.videoHeight],
    muted: video.muted,
    inline: video.playsInline,
    loop: video.loop,
  }))
}

;(async () => {
  const { preview } = await import("vite")
  const local = process.env.QA_URL
  const server = local ? null : await preview({
    build: { outDir: ".tmp-phase15b/4k-build" },
    preview: { host: "127.0.0.1", port: 0 },
  })
  const base = local || "http://127.0.0.1:" + server.httpServer.address().port
  const browser = await chromium.launch({ channel: "chrome", args: ["--disable-webgl", "--no-proxy-server"] })
  const errors = []
  const openPage = async options => {
    const page = await browser.newPage(options)
    page.setDefaultTimeout(20000)
    page.on("pageerror", error => errors.push(error.message))
    return page
  }
  const portrait = ".portrait-video[data-ready=true]"
  const mobile = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }
  try {
    const phone = await openPage(mobile)
    const phoneRequests = []
    phone.on("request", request => phoneRequests.push(request.url()))
    await phone.goto(base + "/journey")
    const standard = await waitForVideo(phone, portrait, "portrait.webm")
    assert.deepEqual(standard.size, [1280, 720])
    assert.ok(standard.muted && standard.inline && standard.loop)
    assert.ok(!phoneRequests.some(url => url.includes("-4k.mp4")))
    evidence.clips.push({ ...standard, ...await waitForLoop(phone, portrait) })
    evidence.checks.push("Phone Auto starts and loops the standard portrait without a tap or 4K transfer")
    await phone.close()

    const desktop = await openPage({ viewport: { width: 1440, height: 900 } })
    await desktop.goto(base + "/journey")
    await desktop.getByRole("combobox", { name: "Graphics quality" }).selectOption("4k")
    await waitForVideo(desktop, portrait, "portrait-4k.mp4")
    await desktop.reload()
    const opening = await waitForVideo(desktop, portrait, "portrait-4k.mp4")
    assert.deepEqual(opening.size, [3840, 2160])
    assert.ok(opening.muted && opening.inline && opening.loop)
    evidence.clips.push({ ...opening, ...await waitForLoop(desktop, portrait) })
    await desktop.screenshot({ path: output + "/desktop-portrait.jpg", quality: 93 })
    await desktop.locator("#workspace").evaluate(el => el.scrollIntoView({ behavior: "instant" }))
    await desktop.waitForFunction(() => document.querySelector(".portrait-video")?.paused)
    await desktop.evaluate(() => scrollTo(0, 0))
    await desktop.waitForFunction(() => document.querySelector(".portrait-video")?.paused === false)
    await desktop.getByRole("button", { name: "Pause portrait" }).click()
    await desktop.locator("#workspace").evaluate(el => el.scrollIntoView({ behavior: "instant" }))
    await desktop.waitForTimeout(200)
    await desktop.evaluate(() => scrollTo(0, 0))
    await desktop.getByRole("button", { name: "Resume portrait" }).waitFor()
    await desktop.waitForTimeout(200)
    assert.ok(await desktop.locator(portrait).evaluate(video => video.paused))
    await desktop.getByRole("button", { name: "Resume portrait" }).click()
    await desktop.waitForFunction(() => document.querySelector(".portrait-video")?.paused === false)
    evidence.checks.push("The portrait resumes when revisited and respects an explicit pause")
    for (const [anchor, clip] of [["akshara", "akshara"], ["happy-valley", "happy-valley"], ["vit-vellore", "vit-block"]]) {
      await desktop.goto(base + "/journey#" + anchor)
      const query = ".campus-layer-" + clip
      const campus = await waitForVideo(desktop, query + " video[data-ready=true]", clip + "-4k.mp4")
      assert.deepEqual(campus.size, [3840, 2160])
      assert.ok(campus.muted && campus.inline && campus.loop)
      evidence.clips.push({ ...campus, ...await waitForLoop(desktop, query + " video") })
      await desktop.screenshot({ path: output + "/desktop-" + clip + ".jpg", quality: 93 })
    }
    evidence.checks.push("All four 4K clips play through their first loop after selecting 4K and reloading")
    await desktop.getByRole("combobox", { name: "Graphics quality" }).selectOption("auto")
    const lower = await waitForVideo(desktop, ".campus-layer-vit-block video[data-ready=true]", "vit-block.webm")
    assert.deepEqual(lower.size, [1280, 720])
    evidence.checks.push("Returning to Auto switches the active campus to its standard file")
    await desktop.close()

    const failed = await openPage({ viewport: { width: 1440, height: 900 } })
    await failed.addInitScript(() => sessionStorage.setItem("portfolio-video-quality", "4k"))
    await failed.route("**/*-4k.mp4", route => route.abort())
    await failed.goto(base + "/journey")
    assert.deepEqual((await waitForVideo(failed, portrait, "portrait.webm")).size, [1280, 720])
    await failed.goto(base + "/journey#akshara")
    assert.deepEqual((await waitForVideo(failed, ".campus-layer-akshara video[data-ready=true]", "akshara.webm")).size, [1280, 720])
    evidence.checks.push("A missing 4K file falls back at both the opening and a campus scene")
    await failed.close()

    const stills = await openPage({ ...mobile, reducedMotion: "reduce" })
    await stills.addInitScript(() => sessionStorage.setItem("portfolio-video-quality", "4k"))
    const media = []
    stills.on("request", request => media.push(request.url()))
    await stills.goto(base + "/journey")
    await stills.locator(".portrait-photo").evaluate(photo => photo.decode())
    await stills.goto(base + "/journey#vit-vellore")
    await stills.locator("#vit-vellore .campus-photo").evaluate(photo => photo.decode())
    await stills.goto(base + "/work")
    await stills.locator("main").waitFor()
    assert.ok(!media.some(url => /\/journey\/.*\.(mp4|webm)$/.test(url)))
    assert.deepEqual(errors, [])
    evidence.checks.push("Reduced motion and recruiter routes skip all videos even with 4K selected")
  } finally {
    fs.writeFileSync(output + "/verify.json", JSON.stringify(evidence, null, 2))
    console.log(JSON.stringify(evidence, null, 2))
    await browser.close()
    if (server) server.httpServer.close()
  }
})().catch(error => { console.error(error); process.exitCode = 1 })

