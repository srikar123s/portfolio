// Run from the portfolio root against a production build. See REVIEW.md.
const fs = require("node:fs")
const path = require("node:path")
const os = require("node:os")
const crypto = require("node:crypto")
const tools = path.resolve(
  process.env.QA_TOOLS || ".tmp-phase9/tools/node_modules",
)
process.env.PLAYWRIGHT_BROWSERS_PATH ||= path.resolve(".tmp-phase9/browsers")
const { chromium, firefox, webkit } = require(path.join(tools, "playwright"))
const axePath = path.join(tools, "axe-core/axe.min.js")
const stage = process.argv[2] || "visual"
const out = path.resolve(process.env.QA_OUTPUT || "docs/phase-9")
const shots = path.join(out, "frames")
fs.mkdirSync(shots, { recursive: true })
const save = (name, data) =>
  fs.writeFileSync(
    path.join(out, name + ".json"),
    JSON.stringify(data, null, 2) + "\n",
  )
const shot = (p, name) =>
  p.screenshot({ path: path.join(shots, name + ".png") })
const ids = [
  "intro",
  "origins",
  "education",
  "akshara",
  "happy-valley",
  "vit-vellore",
  "library",
  "skills",
  "monitor",
  "agronexus",
  "agro-method",
  "agro-horizon",
  "terrain",
  "terrain-layers",
  "terrain-publication",
  "caption-craft",
  "caption-process",
  "workspace-return",
  "projects",
  "milestones",
  "gallery-door",
  "next",
]
const routes = [
  "/work",
  "/projects",
  "/projects/agronexus-ai",
  "/projects/multi-hazard-prediction-system",
  "/projects/caption-craft",
  "/",
  "/unknown",
]
const wait = (p, ms = 120) => p.waitForTimeout(ms)
const settle = async (p) => {
  await p.evaluate(() =>
    document.fonts.ready.then(
      () =>
        new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r)),
        ),
    ),
  )
  await wait(p)
}
async function open(p, url) {
  await p.goto(url, { waitUntil: "load" })
  await p.locator("main").first().waitFor()
  if (new URL(url).pathname === "/journey")
    await p.locator("#next").waitFor({ state: "attached" })
  await settle(p)
}
const noOverflow = (p) =>
  p.evaluate(() => ({
    viewport: innerWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }))
const seek = async (p, id, delta = 0, next) => {
  const y = await p.evaluate(
    ([id, delta, next]) => {
      function pos(key) {
        const el = document.getElementById(key)
        return (
          scrollY +
          el.getBoundingClientRect().top -
          (parseFloat(getComputedStyle(el).scrollMarginTop) || 0)
        )
      }
      const start = pos(id)
      scrollTo({
        top: start + (next ? (pos(next) - start) * delta : delta),
        behavior: "instant",
      })
      return scrollY
    },
    [id, delta, next],
  )
  await settle(p)
  return y
}
async function snapshots(p, name) {
  const issues = []
  for (const id of ids) {
    await seek(p, id)
    if (
      name === "desktop" ||
      [
        "intro",
        "origins",
        "education",
        "akshara",
        "skills",
        "agronexus",
        "terrain",
        "caption-craft",
        "projects",
        "milestones",
        "next",
      ].includes(id)
    )
      await shot(p, name + "-" + id)
    const dims = await noOverflow(p)
    if (dims.document > dims.viewport) issues.push({ id, ...dims })
  }
  return issues
}
async function audit(p) {
  await p.addScriptTag({ path: axePath })
  return p.evaluate(async () => {
    const result = await axe.run(document, {
      runOnly: {
        type: "tag",
        values: [
          "wcag2a",
          "wcag2aa",
          "wcag21a",
          "wcag21aa",
          "wcag22aa",
          "best-practice",
        ],
      },
    })
    return result.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.map((n) => ({
        target: n.target,
        summary: n.failureSummary,
      })),
    }))
  })
}
async function accessibility(browser, base) {
  const p = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  })
  const result = {}
  await open(p, base + "/projects")
  const details = await p
    .locator('[aria-label="Project results"] h2 a')
    .evaluateAll((nodes) => nodes.map((n) => new URL(n.href).pathname))
  for (const route of new Set([
    ...routes,
    ...details,
    "/journey",
    "/work#patent",
  ])) {
    await open(p, base + route)
    if (route.endsWith("patent"))
      await p.getByRole("button", { name: "View publication record" }).click()
    result[route] = await audit(p)
  }
  await p.emulateMedia({ reducedMotion: "no-preference" })
  await open(p, base + "/journey#skills")
  result["camera skills"] = await audit(p)
  await p.setViewportSize({ width: 390, height: 844 })
  await open(p, base + "/journey#next")
  result["mobile next"] = await audit(p)
  const link = p.locator('a[href="#next"]').first()
  save("touch-target", {
    position: await link.boundingBox(),
    activeTarget: await p.locator("#next").boundingBox(),
    header: await p.locator(".journey-header").boundingBox(),
  })
  await p.close()
  return result
}
const cuts = [
  ["page", "origins", "education", 0.55, ".journey-visual"],
  ["glass", "gallery-door", "next", 0, ".closing-aperture"],
  [
    "valley",
    "agro-horizon",
    "terrain",
    0.9,
    ".creator-visual .creator-aperture",
  ],
  ["paper", "intro", "origins", 0.84, ".camera-aperture"],
  ["column", "happy-valley", "vit-vellore", 0.63, ".academic-aperture"],
  [
    "monitor",
    "monitor",
    "agronexus",
    0.78,
    ".creator-visual .creator-aperture",
  ],
  [
    "ridge",
    "agro-horizon",
    "terrain",
    0.75,
    ".creator-visual .creator-aperture",
  ],
  ["return", "workspace-return", null, 46, ".caption-aperture"],
  ["door", "gallery-door", "next", 0.18, ".closing-aperture"],
]
const hash = (bytes) => crypto.createHash("sha256").update(bytes).digest("hex")
async function transitions(p) {
  const results = {}
  for (const [label, from, to, offset, selector] of cuts) {
    const frame = p.locator(selector)
    const pose = async (direction) => {
      const pixels = await frame.screenshot({
        path: path.join(shots, label + "-" + direction + ".png"),
      })
      return {
        shot: await frame.getAttribute("data-shot"),
        pixels: hash(pixels),
        y: await p.evaluate(() => scrollY),
        style: await frame.getAttribute("style"),
      }
    }
    await seek(p, from, offset, to)
    await wait(p, 200)
    const f = await pose("forward")
    const revisit = async () => {
      await p.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), f.y)
      await settle(p)
    }
    await shot(p, "cut-" + label)
    await seek(p, from, to ? Math.min(1, offset + 0.18) : offset + 200, to)
    await revisit()
    const reverse = await pose("reverse")
    await seek(p, from === "intro" ? "next" : "intro")
    await revisit()
    const jump = await pose("jump")
    results[label] = {
      forward: f,
      reverse,
      jump,
      equal: f.pixels === reverse.pixels && f.pixels === jump.pixels,
    }
  }
  return results
}
async function focusAndRoutes(p, base) {
  const records = {}
  await open(p, base + "/work")
  await p.keyboard.press("Tab")
  records.firstTab = await p.evaluate(() => document.activeElement.textContent)
  await p.keyboard.press("Enter")
  records.skipTarget = await p.evaluate(() => document.activeElement.id)
  await p.getByRole("button", { name: "View publication record" }).focus()
  await p.keyboard.press("Enter")
  records.openFocus = await p.evaluate(() => document.activeElement.textContent)
  await p.keyboard.press("Shift+Tab")
  records.lastFocus = await p.evaluate(() => document.activeElement.textContent)
  await p.keyboard.press("Tab")
  await p.keyboard.press("Escape")
  records.restored = await p.evaluate(() => document.activeElement.textContent)
  await open(p, base + "/projects")
  const cases = await p
    .getByRole("list", { name: "Project results" })
    .locator("h2 a")
    .evaluateAll((a) => a.map((e) => ({ title: e.textContent, url: e.href })))
  records.cases = []
  for (const c of cases) {
    await open(p, c.url)
    await p.reload({ waitUntil: "load" })
    const title = await p.locator("h1").innerText()
    const id = new URL(c.url).pathname.split("/").pop()
    await open(p, base + "/#project/" + id)
    records.cases.push({
      id,
      canonical: title,
      legacy: await p.locator("h1").innerText(),
    })
  }
  await open(p, base + "/projects")
  await p.getByRole("searchbox").fill("zzzzmissing")
  records.empty = await p
    .getByRole("heading", { name: "No projects match these filters" })
    .isVisible()
  await p.getByRole("button", { name: "Reset filters" }).click()
  await p
    .getByRole("list", { name: "Project results" })
    .locator("h2 a")
    .first()
    .click()
  await p.goBack()
  records.back = await p.locator("h1").innerText()
  await p.goForward()
  records.forward = await p.locator("h1").innerText()
  records.pdfs = {}
  for (const name of [
    "multi-hazard.pdf",
    "multi%20hazard.pdf",
    "Multi-Hazard-Patent-Report.pdf",
    "Srikar-Yalamarthi-Resume.pdf",
  ]) {
    const r = await p.request.get(base + "/" + name)
    const body = await r.body()
    records.pdfs[name] = {
      status: r.status(),
      type: r.headers()["content-type"],
      header: body.subarray(0, 4).toString(),
      sha256: hash(body),
    }
  }
  return records
}
async function visual(browser, base) {
  const report = { errors: [], sizes: {} }
  for (const [name, w, h, touch] of [
    ["desktop", 1440, 900, false],
    ["tablet", 768, 1024, true],
    ["mobile", 390, 844, true],
  ]) {
    const p = await browser.newPage({
      viewport: { width: w, height: h },
      hasTouch: touch,
      isMobile: touch,
    })
    p.on("pageerror", (e) => report.errors.push(e.message))
    await open(p, base + "/journey")
    const layout = await p.locator(".journey-book").getAttribute("data-mode")
    const overflows = await snapshots(p, name)
    report.sizes[name] = { w, h, layout, overflows }
    if (name === "desktop") {
      report.cuts = await transitions(p)
      await seek(p, "terrain")
      await p.emulateMedia({ reducedMotion: "reduce" })
      await settle(p)
      report.preferenceChange = {
        mode: await p.locator(".journey-book").getAttribute("data-mode"),
        terrainTop: await p
          .locator("#terrain")
          .evaluate((e) => Math.round(e.getBoundingClientRect().top)),
      }
      await p.emulateMedia({ reducedMotion: "no-preference" })
      await settle(p)
      report.preferenceChange.reverseTop = await p
        .locator("#terrain")
        .evaluate((e) => Math.round(e.getBoundingClientRect().top))
      report.routes = await focusAndRoutes(p, base)
    }
    if (touch) {
      await open(p, base + "/journey#skills")
      await p.locator(".creator-skills button").first().tap()
      report.sizes[name].touchPanel = await p.locator("dialog[open]").count()
      await p.keyboard.press("Escape")
      await p.setViewportSize({ width: h, height: w })
      report.sizes[name].orientation = await noOverflow(p)
      await p.setViewportSize({ width: w, height: h })
    }
    await open(p, base + "/work")
    await shot(p, name + "-work")
    await p.close()
  }
  const p = await browser.newPage({
    viewport: { width: 320, height: 700 },
    hasTouch: true,
    reducedMotion: "reduce",
  })
  report.narrow = {}
  for (const route of [
    "/work",
    "/journey#next",
    "/projects",
    "/projects/multi-hazard-prediction-system",
  ]) {
    await open(p, base + route)
    report.narrow[route] = await noOverflow(p)
  }
  await p.setViewportSize({ width: 1366, height: 768 })
  await open(p, base + "/journey")
  await shot(p, "laptop-stills")
  await p.addStyleTag({ content: "html {font-size:200% !important}" })
  report.enlarged = await noOverflow(p)
  await p.close()
  const failed = await browser.newPage()
  await failed.route(/\/journey\/.*\.webp|publication-excerpt\.webp/, (r) =>
    r.abort(),
  )
  await open(failed, base + "/journey#next")
  report.failed = {
    mode: await failed.locator(".journey-book").getAttribute("data-mode"),
    contact: await failed.locator('#next a[href^="mailto:"]').count(),
    text: await failed.locator("#next").innerText(),
  }
  await failed.getByRole("button", { name: "View publication record" }).click()
  await failed.getByText("Preview unavailable.", { exact: false }).waitFor()
  report.failed.excerpt = await failed
    .getByRole("link", { name: /Open public-safe excerpt/ })
    .getAttribute("href")
  await failed.close()
  const offline = await browser.newContext()
  const shell = await offline.newPage()
  await open(shell, base + "/journey")
  await offline.setOffline(true)
  await seek(shell, "milestones")
  await shell.getByRole("button", { name: "View publication record" }).click()
  report.offline = { evidence: await shell.getByRole("dialog").innerText() }
  await shell.keyboard.press("Escape")
  await seek(shell, "next")
  report.offline.mailto = await shell
    .locator('#next a[href^="mailto:"]')
    .getAttribute("href")
  await offline.close()
  const noJS = await browser.newContext({ javaScriptEnabled: false })
  const text = await noJS.newPage()
  await text.goto(base + "/work")
  report.noJS = await text
    .locator("noscript main a")
    .evaluateAll((a) => a.map((n) => n.href.replace(location.origin, "")))
  await noJS.close()
  const chunk = await browser.newPage()
  await chunk.route(/ProjectPage-[^/]+\.js$/, (r) => r.abort())
  await open(chunk, base + "/projects/agronexus-ai")
  report.chunkFailure = await chunk.locator("h1").innerText()
  await chunk.unrouteAll()
  await chunk.getByRole("button", { name: "Reload page" }).click()
  await chunk
    .getByRole("heading", { name: "AgroNexus AI", exact: true })
    .waitFor()
  report.chunkRecovered = true
  await chunk.close()
  return report
}
async function run() {
  const { preview } = await import("vite")
  const server = await preview({
    build: { outDir: process.env.QA_BUILD || ".tmp-phase9/site" },
    preview: { port: 0, host: "127.0.0.1" },
  })
  const base = "http://127.0.0.1:" + server.httpServer.address().port
  let browser
  try {
    if (stage === "engines") {
      const results = {}
      for (const [name, engine, opts] of [
        ["edge", chromium, { channel: "msedge" }],
        ["firefox", firefox, {}],
        ["webkit", webkit, {}],
      ]) {
        try {
          browser = await engine.launch({ headless: true, ...opts })
          const p = await browser.newPage({
            viewport: { width: 1366, height: 768 },
          })
          const errors = []
          p.on("pageerror", (e) => errors.push(e.message))
          await open(p, base + "/journey")
          for (const id of ids) await seek(p, id)
          await shot(p, name + "-ending")
          await seek(p, "monitor")
          await seek(p, "origins")
          await open(p, base + "/work#patent")
          await p
            .getByRole("button", { name: "View publication record" })
            .click()
          await p.keyboard.press("Escape")
          await p.locator("dialog[open]").waitFor({ state: "hidden" })
          await settle(p)
          results[name] = {
            version: browser.version(),
            errors,
            restored: await p.evaluate(
              () => document.activeElement.textContent,
            ),
          }
        } catch (e) {
          results[name] = { failure: String(e).slice(0, 1200) }
        } finally {
          await browser?.close()
          browser = null
        }
      }
      save(stage, results)
    } else {
      browser = await chromium.launch({
        channel: "chrome",
        headless: true,
        args: ["--disable-webgl", "--no-proxy-server"],
      })
      const review =
        stage === "axe"
          ? accessibility
          : stage === "visual"
            ? visual
            : require("./measure.cjs")
      save(stage, {
        browser: browser.version(),
        cpu: os.cpus()[0].model,
        result: await review(browser, base),
      })
    }
  } finally {
    await browser?.close()
    await new Promise((r) => server.httpServer.close(r))
  }
}
run().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
