const path = require("node:path"),
  fs = require("node:fs"),
  assert = require("node:assert/strict")
process.env.PLAYWRIGHT_BROWSERS_PATH ||= path.resolve(".tmp-phase9/browsers")
const tools = path.resolve(".tmp-phase9/tools/node_modules")
const { chromium } = require(tools + "/playwright")
const hash = (data) =>
  require("node:crypto").createHash("sha256").update(data).digest("hex")
const report = {}
async function verify(browser, folder) {
  const { preview } = await import("vite")
  const server = await preview({
    build: { outDir: ".tmp-phase20/" + folder },
    preview: { host: "127.0.0.1", port: 0 },
  })
  const origin = "http://127.0.0.1:" + server.httpServer.address().port
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  p.setDefaultTimeout(8000)
  const results = (report[folder] = { documents: [], routes: [], axe: {} })
  try {
    for (const file of fs
      .readdirSync("public")
      .filter((n) => n.endsWith(".pdf"))) {
      for (const query of ["", "?download=1", "?v=20"]) {
        const res = await p.request.get(
          origin + "/" + encodeURIComponent(file) + query,
        )
        assert.equal(
          hash(await res.body()),
          hash(fs.readFileSync("public/" + file)),
        )
        results.documents.push([file, query, res.status()])
      }
    }
    for (const pathname of [
      "/Srikar-Yalamarthi-Resume.pdf",
      "/.tmp-ending/cert0.pdf",
      "/.tmp-phase8/source/application-original.pdf",
      "/docs/PROJECT_STATE.md",
    ]) {
      const res = await p.request.get(origin + pathname)
      assert.ok(
        !res.ok() || res.headers()["content-type"].includes("text/html"),
      )
    }
    for (const pathname of [
      "/",
      "/journey",
      "/work",
      "/projects",
      "/projects/agronexus-ai",
    ]) {
      await p.goto(origin + pathname)
      await p.locator("main").first().waitFor({ state: "attached" })
      await p.waitForTimeout(330)
      results.routes.push([
        pathname,
        p.url().replace(origin, ""),
        await p.title(),
      ])
      if (folder === "rollback") assert.equal(new URL(p.url()).pathname, "/")
    }
    if (folder === "rollback") return
    await p.goto(origin + "/projects/saber-ids")
    await p.getByRole("heading", { name: "Page not found" }).waitFor()
    await p.goto(origin + "/projects")
    const input = p.locator("#project-search")
    await input.fill("Caption Craft")
    await p.waitForTimeout(350)
    await p.reload()
    assert.equal(await input.inputValue(), "Caption Craft")
    await input.fill("SABER-IDS")
    await p.waitForTimeout(350)
    assert.equal(await p.locator("a[href^='/projects/']").count(), 0)
    results.search = true
    await p.goto(origin + "/journey")
    await p.locator("#next").waitFor({ state: "attached" })
    await p.addScriptTag({ path: tools + "/axe-core/axe.min.js" })
    for (const id of [
      "intro",
      "akshara",
      "happy-valley",
      "vit-vellore",
      "skills",
      "agronexus",
      "terrain",
      "caption-craft",
      "projects",
      "milestones",
      "next",
      "stills",
    ]) {
      if (id === "stills") await p.locator(".journey-preference input").check()
      else
        await p.evaluate(
          (id) =>
            document.getElementById(id).scrollIntoView({ behavior: "instant" }),
          id,
        )
      await p.waitForTimeout(360)
      results.axe[id] = await p.evaluate(async () =>
        (
          await axe.run({
            runOnly: {
              type: "tag",
              values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
            },
          })
        ).violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
      )
      if (id === "milestones") {
        for (const frame of await p.locator(".evidence-wall-frame").all()) {
          await frame.hover()
          const img = frame.locator(".credential-preview img")
          await img.evaluate((e) => e.decode())
          assert.ok(await img.isVisible())
          await frame.focus()
          await p.keyboard.press("Enter")
          await p
            .getByRole("dialog")
            .locator("img")
            .evaluate((img) => img.decode())
          await p.keyboard.press("Escape")
          await p.getByRole("dialog").waitFor({ state: "hidden" })
          assert.ok(await frame.evaluate((el) => el === document.activeElement))
        }
        await p.mouse.move(1, 200)
      }
    }
    results.memory = []
    await p.locator(".journey-preference input").uncheck()
    const cdp = await p.context().newCDPSession(p)
    for (let i = 0; i < 4; i++) {
      for (const id of [
        "terrain",
        "vit-vellore",
        "agronexus",
        "skills",
        "milestones",
        "caption-craft",
        "intro",
      ]) {
        await p.evaluate(
          (id) =>
            document.getElementById(id).scrollIntoView({ behavior: "instant" }),
          id,
        )
        await p.waitForTimeout(160)
      }
      await p.waitForTimeout(350)
      await cdp.send("HeapProfiler.collectGarbage")
      results.memory.push([
        await cdp.send("Runtime.getHeapUsage"),
        await cdp.send("Memory.getDOMCounters"),
        await p.locator("video").count(),
      ])
    }
    const noJS = await browser.newPage({ javaScriptEnabled: false })
    await noJS.goto(origin + "/journey")
    results.noJS = await noJS.locator("noscript a").count()
    await noJS.close()
  } finally {
    await p.close()
    server.httpServer.close()
  }
}
;(async () => {
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--no-proxy-server"],
  })
  try {
    for (const folder of ["rollback", "candidate"])
      await verify(browser, folder)
  } finally {
    fs.writeFileSync(
      __dirname + "/acceptance.json",
      JSON.stringify(report, null, 2),
    )
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
