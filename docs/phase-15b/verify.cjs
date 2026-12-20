const assert = require("node:assert/strict")
const path = require("node:path")
const fs = require("node:fs")
process.env.PLAYWRIGHT_BROWSERS_PATH ||= path.resolve(".tmp-phase9/browsers")
const { chromium } = require(path.resolve(".tmp-phase9/tools/node_modules/playwright"))
const qa = process.env.QA_OUTPUT || ".tmp-phase15b/loop-review/qa"
fs.mkdirSync(qa, { recursive: true })
const report = { checks: [], errors: [], timing: {} }

const sizes = {
  desktop: { viewport: {width: 1440, height: 900} },
  tablet: { viewport: {width: 820, height: 1180}, hasTouch: true },
  mobile: { viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
}

function check(label, value) {
  report.checks.push({ label, passed: Boolean(value) })
  assert.ok(value, label)
}

async function move(page, id, duration = 0, fraction = 0) {
  await page.evaluate(async ({ id, duration, fraction }) => {
    const el = document.getElementById(id)
    const from = scrollY
    const start = from + el.getBoundingClientRect().top - parseFloat(getComputedStyle(el).scrollMarginTop)
    const to = Math.round(start + fraction * innerHeight)
    if (!duration) { scrollTo(0, to); return }
    const started = performance.now()
    await new Promise(resolve => {
      function frame(time) {
        const t = Math.min(1, (time - started) / duration)
        scrollTo(0, from + (to - from) * t * t * (3 - 2 * t))
        if (t === 1) resolve()
        else requestAnimationFrame(frame)
      }
      requestAnimationFrame(frame)
    })
  }, { id, duration, fraction })
  await page.waitForTimeout(170)
}

async function film(browser, base, baseline, name) {
  const viewport = sizes[name].viewport
  const before = await browser.newPage(sizes[name])
  await before.goto(baseline + "/journey#happy-valley")
  await before.locator(".academic-aperture").waitFor()
  await before.evaluate(() => document.fonts.ready)
  await before.waitForTimeout(430)
  await before.screenshot({ path: qa + "/" + name + "-before.jpg", quality: 91, scale: "css" })
  await before.close()
  const record = name !== "tablet"
  const context = await browser.newContext({
    ...sizes[name], ...(record && { recordVideo: { dir: qa + "/raw", size: viewport } }),
  })
  const page = await context.newPage()
  page.setDefaultTimeout(12000)
  page.on("pageerror", error => report.errors.push(error.message))
  const video = page.video()
  const shot = async id => page.screenshot({ path: qa + "/" + name + "-" + id + ".jpg", quality: 92, scale: "css" })
  const requests = []
  page.on("request", request => { if (request.url().includes("/education/")) requests.push(request.url().split("/").at(-1)) })
  const clips = () => requests.filter(url => /webm|mp4/.test(url))
  try {
    await page.goto(base + "/journey")
    await page.locator("#library").waitFor({state:"attached"})
    await page.evaluate(() => document.fonts.ready)
    check(name + " no startup campus videos", clips().length === 0)
    await move(page, "workspace")
    check(name + " preserves the workspace", await page.locator(".passage").getAttribute("data-shot") === "desk")
    await shot("workspace")
    const fraction = await page.evaluate(() => {
      const a = document.getElementById("workspace").getBoundingClientRect().top
      const b = document.getElementById("origins").getBoundingClientRect().top
      return (b - a) / innerHeight
    })
    await move(page, "workspace", 1200, fraction * 0.57)
    await shot("frame")
    await move(page, "origins", 900)
    await page.locator(".campus-film[data-shot=akshara]").waitFor()
    check(name + " original photo before campus video", clips().length === 0 && await page.locator(".campus-window img").evaluate(img => img.naturalWidth > 0))
    await shot("origins")
    const started = Date.now()
    const visit = async (scene, anchor, duration) => {
      await move(page, anchor, duration)
      const layer = page.locator(".campus-layer-" + scene)
      const element = layer.locator("video")
      await layer.locator('video[data-ready="true"]').waitFor()
      await page.waitForFunction(() =>
        document.querySelectorAll(".campus-film video").length > 0 &&
        Array.from(document.querySelectorAll(".campus-film video")).filter(v => !v.paused && !v.ended).length === 1,
      )
      check(name + " only active " + scene + " plays", await element.evaluate(v =>
        v.muted && v.playsInline && !v.paused && v.loop && v.playbackRate === 1,
      ))
      check(name + " correct " + scene + " size", await element.evaluate((v, mobile) =>
        v.currentSrc.includes("-mobile.") === mobile, name === "mobile"))
      await shot(scene + "-motion")
      const selector = ".campus-layer-" + scene + " video"
      await page.waitForFunction(selector => {
        const v = document.querySelector(selector)
        return v.currentTime >= v.duration * .8
      }, selector)
      await page.waitForFunction(selector => {
        const v = document.querySelector(selector)
        return v.currentTime < v.duration * .4 && !v.paused && !v.ended
      }, selector)
      check(name + " " + scene + " loops past the first playthrough",
        await element.evaluate(v => v.loop && !v.paused && !v.ended))
      await shot(scene + "-loop")
    }
    await visit("akshara","akshara",430)
    check(name + " only Akshara has requested video", clips().length > 0 && clips().every(req => req.startsWith("akshara")))
    const transitionFraction = (from,to) => page.evaluate(([from,to]) =>
      (document.getElementById(to).getBoundingClientRect().top -
        document.getElementById(from).getBoundingClientRect().top) / innerHeight * .83, [from,to])
    await move(page, "akshara", 510, await transitionFraction("akshara","happy-valley"))
    check(name + " split campus pages remain separate", await page.locator('.campus-film[data-turning=true] .campus-layer[data-layer=incoming]').count() === 1)
    await shot("paper-edge")
    await visit("happy-valley","happy-valley",630)
    await move(page, "education", 1000)
    await shot("monument")
    check(name + " original VIT gate photograph", await page.locator(".campus-layer-vit-gate[data-layer=current] img").evaluate(img => img.naturalWidth === 392))
    await move(page, "education", 510, await transitionFraction("education","vit-vellore"))
    await shot("vit-edge")
    await visit("vit-block","vit-vellore",650)
    await move(page, "library",750)
    await shot("library")
    await move(page, "skills", 650)
    check(name + " reaches existing skills", await page.locator(".creator-visual").isVisible())
    report.timing[name] = { forwardMs: Date.now() - started, requests: clips() }

    await move(page, "happy-valley", 1800)
    const happy = page.locator(".campus-layer-happy-valley video")
    await page.waitForFunction(() => {
      const video = document.querySelector(".campus-layer-happy-valley video")
      return video && video.loop && !video.paused && !video.ended
    })
    check(name + " reverse resumes the active campus only",
      await page.evaluate(() => Array.from(document.querySelectorAll(".campus-film video")).filter(v => !v.paused).length === 1))
    await shot("reverse")
    const section = page.locator("#happy-valley")
    const pause = section.getByRole("button",{name:"Pause scene"})
    await pause.focus()
    await page.keyboard.press("Space")
    await section.getByRole("button",{name:"Resume scene"}).waitFor()
    check(name + " keyboard pause stays available", await happy.evaluate(v => v.paused))
    await page.keyboard.press("Enter")
    await pause.waitFor()
    await section.getByRole("button",{name:"Show photo"}).click()
    check(name + " can return to original photograph", await happy.getAttribute("data-ready") === "false")
    check(name + " no horizontal overflow", await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  } finally {
    await context.close()
    if (video) { await video.saveAs(qa + "/" + name + "-education.webm"); await video.delete() }
  }
}

async function fallbacks(browser, base) {
  for (const kind of ["reduced","failure","low","mp4","direct","work"]) {
    const page = await browser.newPage({ ...sizes.mobile, reducedMotion: kind === "reduced" ? "reduce" : "no-preference" })
    page.on("pageerror", error => report.errors.push(error.message))
    const clips = []
    page.on("request", request => {
      if (/\/education\/.*\.(webm|mp4)/.test(request.url())) clips.push(request.url())
    })
    if (kind === "failure") await page.route("**/education/*.{mp4,webm}", route => route.abort())
    if (kind === "mp4") await page.route("**/education/*.webm", route => route.abort())
    if (kind === "low") await page.addInitScript(() => Object.defineProperty(navigator, "hardwareConcurrency", {value: 2}))
    await page.goto(base + (kind === "work" ? "/work" : kind === "direct" ? "/journey#education" : "/journey#happy-valley"))
    if (kind === "work") await page.locator("main").waitFor()
    else if (kind === "direct") {
      await page.locator(".campus-layer-vit-gate[data-layer=current]").waitFor()
      const offset = await page.evaluate(() => document.getElementById("education").getBoundingClientRect().top)
      check("VIT gate direct anchor", offset >= 0 && offset < 110)
    } else if (kind === "reduced") {
      const pic = page.locator("#happy-valley .campus-photo")
      await pic.evaluate(img => img.decode())
      check("reduced keeps original photograph and timeline", await pic.isVisible() && !await page.locator(".campus-film").count())
    } else if (kind === "mp4") {
      const clip = page.locator(".campus-layer-happy-valley video[data-ready=true]")
      await clip.waitFor()
      check("MP4 after VP9 failure", await clip.evaluate(el => el.currentSrc.endsWith("-mobile.mp4")))
    } else {
      await page.locator(".campus-layer-happy-valley[data-layer=current]").waitFor()
      await page.waitForTimeout(1500)
      const still = page.locator(".campus-layer-happy-valley .campus-photo")
      check(kind + " shows campus photograph", await still.evaluate(img => img.complete && img.naturalWidth > 0))
      check(kind + " has no visible failed video", !await page.locator(".campus-layer-happy-valley video[data-ready=true]").count())
    }
    await page.waitForTimeout(300)
    if (["low","reduced","direct","work"].includes(kind)) check(kind + " requests no campus video", clips.length === 0)
    await page.screenshot({path:qa+"/"+kind+".jpg",scale:"css",quality:90})
    await page.close()
  }
}

;(async()=>{
  const { preview } = await import("vite")
  const before = await preview({build:{outDir:".tmp-phase15a/candidate"},preview:{host:"127.0.0.1",port:0}})
  const after = await preview({build:{outDir:process.env.QA_BUILD || ".tmp-phase15b/loop-build"},preview:{host:"127.0.0.1",port:0}})
  const url = p => "http://127.0.0.1:" + p.httpServer.address().port
  const browser = await chromium.launch({channel:"chrome",args:["--disable-webgl","--no-proxy-server"]})
  report.browser = browser.version()
  const mode = process.argv[2] || "desktop"
  try {
    if (mode === "fallback") await fallbacks(browser, url(after))
    else await film(browser, url(after), url(before), mode)
    check("no page errors", !report.errors.length)
  } finally {
    fs.writeFileSync(qa + "/" + mode + ".json", JSON.stringify(report,null,2))
    console.log(mode, report.checks.length, report.errors)
    await browser.close(); before.httpServer.close(); after.httpServer.close()
  }
})().catch(error=>{console.error(error);process.exitCode=1})

