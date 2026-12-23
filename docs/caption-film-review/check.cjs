const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
process.env.PLAYWRIGHT_BROWSERS_PATH ||= path.resolve(".tmp-phase9/browsers")
const { chromium } = require(process.env.PLAYWRIGHT_PATH || path.resolve(".tmp-phase9/tools/node_modules/playwright"))
const output = process.env.CAPTION_REVIEW_OUTPUT || ".tmp-caption/evidence"
fs.mkdirSync(output, { recursive: true })

async function review(page, context, name, base) {
  await page.goto(base + "/journey#caption-craft")
  const movie = page.locator(".caption-film-media video")
  await movie.waitFor()
  const anchors = await page.evaluate(() => {
    function at(id) {
      const element = document.getElementById(id)
      return Math.ceil(scrollY + element.getBoundingClientRect().top - parseFloat(getComputedStyle(element).scrollMarginTop))
    }
    return { start: at("caption-craft"), finish: at("workspace-return"), gallery: at("projects"), vit: at("vit-vellore"), valley: at("terrain") }
  })
  const section = page.locator(".caption-film")
  const media = page.locator(".caption-film-media")
  const seek = async (position) => {
    await page.evaluate(y => scrollTo({top: y, behavior: "instant"}), position)
    await page.waitForTimeout(280)
  }
  const jump = async (progress) => seek(anchors.start + (anchors.finish - anchors.start) * progress / 8)
  const frames = []
  for (const seconds of [0, 1.8, 4.6, 5.9, 6.45, 6.95, 7.7, 5.2, 2.3, 0]) {
    await jump(seconds)
    const expected = Math.min(149, Math.floor(seconds * 24))
    try {
      await page.waitForFunction(frame => Math.abs(Number(document.querySelector(".caption-film-media")?.dataset.frame) - frame) <= 1, expected, {timeout: 1800})
    } catch {
      console.log(await movie.evaluate(el => ({time: el.currentTime, seeking: el.seeking, ready: el.readyState, scroll: scrollY, frame: el.parentElement.dataset.frame})), {seconds, anchors})
    }
    const frame = Number(await media.getAttribute("data-frame"))
    assert.ok(Math.abs(frame - Math.min(149, Math.floor(seconds * 24))) <= 1, name + " frame " + seconds + " " + frame)
    assert.equal(await section.getAttribute("data-cue"), seconds >= 7.35 ? "context" : seconds >= 6.75 ? "notes" : seconds >= 5.85 ? "transcript" : seconds >= 2.75 ? "recognition" : "audio")
    assert.ok(await movie.evaluate(v => v.paused && v.muted && !v.loop && Math.abs(v.duration - 6.25) < .05))
    frames.push(frame)
    if (seconds === 1.8 || seconds === 5.9) {
      const bounds = await section.locator(".caption-film-viewport").boundingBox()
      assert.ok(bounds.y < 100 && bounds.y + bounds.height >= 840, name + " sticky studio is clipped")
    }
    if ([1.8, 5.9, 6.95, 7.7].includes(seconds)) await page.screenshot({path: output + "/" + name + "-" + seconds + ".jpg", type: "jpeg", quality: 90})
  }
  await jump(7.8)
  await page.getByRole("button", {name:"Explore the sample"}).click()
  await page.getByRole("dialog", {name:"Caption Craft sample"}).waitFor()
  await page.getByRole("button", {name: "Find context", exact: true}).click()
  const search = page.getByRole("searchbox", {name: "Search the saved transcript"})
  await search.fill("Thursday")
  const demo = page.locator(".caption-film-demo")
  assert.equal(await demo.locator("blockquote:visible").count(), 1)
  assert.match(await demo.locator("blockquote:visible").textContent(), /Thursday/)
  await search.fill("Monday")
  assert.ok(await demo.getByText("No matching passage.").isVisible())
  await page.getByRole("button", {name: "Meeting notes", exact: true}).focus()
  await page.keyboard.press("Enter")
  assert.equal(await demo.locator("dd:visible").filter({hasText: "Thursday"}).count(), 1)
  await page.keyboard.press("Escape")
  assert.equal(await page.getByRole("dialog").count(), 0)
  for (const [y, owner] of [[anchors.vit + 45, "vit-vellore"], [anchors.valley + 40, "terrain"]]) {
    await seek(y)
    assert.equal(await page.locator(".journey-book").getAttribute("data-scene"), owner)
    assert.equal(await section.evaluate(el => el.getBoundingClientRect().top >= innerHeight), true)
  }

  await page.route("**/journey/caption-craft/*.mp4", route => route.abort())
  await page.reload()
  await page.locator(".caption-film-media").waitFor()
  await jump(5.2)
  assert.equal(await media.getAttribute("data-medium"), "still")
  assert.ok(await media.locator("img:not([hidden])").evaluate(img => img.complete && img.naturalWidth > 0))
  await context.close()
  return { frames, anchors }
}

async function record(page, context, name, base) {
  await page.goto(base + "/journey#caption-craft")
  await page.locator(".caption-film-media video").waitFor()
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(800)
  const timing = await page.evaluate(async () => {
    const at = id => {
      const element = document.getElementById(id)
      return Math.ceil(scrollY + element.getBoundingClientRect().top - parseFloat(getComputedStyle(element).scrollMarginTop))
    }
    const start = at("caption-craft")
    const end = at("workspace-return")
    const gallery = at("projects")
    const pause = ms => new Promise(resolve => setTimeout(resolve, ms))
    const intervals = []
    const move = (from, to, duration) => new Promise(resolve => {
      let began, previous
      function tick(time) {
        began ??= time
        if (previous !== undefined && from === start) intervals.push(time - previous)
        previous = time
        const progress = Math.min(1, (time - began) / duration)
        scrollTo({top: from + progress * (to - from), behavior: "instant"})
        if (progress === 1) resolve()
        else requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
    await move(start - 150, start, 850)
    await move(start, end, 8000)
    await pause(900)
    await move(end, gallery, 1250)
    await pause(600)
    await move(gallery, end, 850)
    await move(end, start, 4900)
    await pause(450)
    intervals.sort((a, b) => a - b)
    return { count: intervals.length, p95: intervals[Math.floor(intervals.length * .95)], max: intervals.at(-1) }
  })
  const video = page.video()
  await context.close()
  await video.saveAs(output + "/" + name + ".webm")
  await video.delete()
  return timing
}

;(async () => {
  const {preview} = await import("vite")
  const server = await preview({build: {outDir: ".tmp-caption/build"}, preview: {host: "127.0.0.1", port: 0}})
  const base = "http://127.0.0.1:" + server.httpServer.address().port
  const browser = await chromium.launch({channel: "chrome", args: ["--no-proxy-server"]})
  const results = { browser: browser.version() }
  try {
    for (const [name, viewport] of Object.entries({desktop: {width:1440,height:900}, mobile: {width:390,height:844}})) {
      const mobile = name === "mobile"
      const capture = process.argv.includes("record")
      const context = await browser.newContext({viewport, isMobile:mobile, hasTouch:mobile,
        ...(capture ? {recordVideo: {dir: output + "/raw", size: viewport}} : {})})
      const page = await context.newPage()
      page.setDefaultTimeout(8000)
      const errors = []
      page.on("pageerror", error => errors.push(error.message))
      results[name] = capture ? await record(page, context, name, base) : await review(page, context, name, base)
      assert.deepEqual(errors, [])
    }
    const fallback = await browser.newPage({reducedMotion: "reduce"})
    const requests = []
    fallback.on("request", request => requests.push(request.url()))
    await fallback.goto(base + "/journey#caption-process")
    await fallback.getByRole("heading", {name:"From speech to notes"}).waitFor()
    assert.ok(!requests.some(url => url.includes("/caption-craft/studio")))
    console.log(results)
    fs.writeFileSync(output + (process.argv.includes("record") ? "/timing.json" : "/checks.json"), JSON.stringify(results, null, 2))
  } finally {
    await browser.close()
    server.httpServer.close()
  }
})().catch(error => { console.error(error); process.exitCode = 1 })
