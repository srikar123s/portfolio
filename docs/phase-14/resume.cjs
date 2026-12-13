const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
const { createHash } = require("node:crypto")
const { chromium } = require(
  path.resolve(
    process.env.QA_TOOLS || ".tmp-phase9/tools/node_modules",
    "playwright",
  ),
)
const resume = "Srikar-Yalamarthi.pdf"
const old = "Srikar-Yalamarthi-Resume.pdf"
const digest = (contents) => createHash("sha256").update(contents).digest("hex")
const expected =
  "eb12c38ba9b17b6ca89166f92f268a0479b903e2ba64fda21491c5b7731c60a1"
const cases = Object.keys(require("../phase-13/after/revisions.json"))
const output = {}

async function checkPdf(request, url) {
  const response = await request.get(url)
  assert.equal(response.status(), 200, url)
  assert.match(response.headers()["content-type"], /^application\/pdf\b/)
  assert.equal(digest(await response.body()), expected)
}
;(async () => {
  const { preview } = await import("vite")
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--disable-webgl"],
  })
  try {
    for (const build of [
      ".tmp-phase14/candidate",
      ".tmp-phase14/before",
      ".tmp-phase14/legacy",
    ]) {
      const server = await preview({
        build: { outDir: build },
        preview: { host: "127.0.0.1", port: 0 },
      })
      const origin = "http://127.0.0.1:" + server.httpServer.address().port
      const context = await browser.newContext({
        reducedMotion: "reduce",
        acceptDownloads: true,
      })
      const page = await context.newPage()
      const result = { routes: {}, downloads: 0, oldUrl: [] }
      output[build] = result
      try {
        for (const suffix of ["", "?review=resume"]) {
          await checkPdf(context.request, origin + "/" + resume + suffix)
          const obsolete = await context.request.get(
            origin + "/" + old + suffix,
          )
          const type = obsolete.headers()["content-type"] ?? ""
          assert.ok(
            obsolete.status() === 404 ||
              (obsolete.ok() && type.startsWith("text/html")),
          )
          assert.notEqual(
            (await obsolete.body()).subarray(0, 5).toString(),
            "%PDF-",
          )
          result.oldUrl.push({ status: obsolete.status(), type })
        }
        for (const route of [
          "/",
          "/work",
          "/work#contact",
          "/journey",
          "/journey#next",
          "/projects",
          ...cases.map((id) => "/projects/" + id),
          "/not-listed",
        ]) {
          await page.goto(origin + route)
          await page.locator("main").first().waitFor({ timeout: 10000 })
          if (build === ".tmp-phase14/candidate" && route.startsWith("/journey"))
            await page.locator("#next").waitFor()
          const all = page.locator("a[href$='.pdf']")
          const pdfLinks = await all.evaluateAll((links) =>
            links.map((link) => [
              link.href,
              link.download,
              link.textContent.trim(),
            ]),
          )
          const matched = pdfLinks.filter(
            ([url, name, label]) =>
              /r[eé]sum[eé]/i.test(label) ||
              /srikar/i.test(name) ||
              url.endsWith(resume),
          )
          for (const [url, name] of matched) {
            assert.equal(new URL(url).pathname, "/" + resume)
            if (name) assert.equal(name, resume)
            await checkPdf(context.request, url)
          }
          assert.equal(await page.locator("a[href*='" + old + "']").count(), 0)
          result.routes[route] = matched.length
          if (["/", "/work", "/journey", "/journey#next"].includes(route)) {
            for (const link of await page
              .locator("a[download='" + resume + "']")
              .all()) {
              if (!(await link.isVisible())) continue
              const [download] = await Promise.all([
                page.waitForEvent("download"),
                link.click(),
              ])
              assert.equal(download.suggestedFilename(), resume)
              assert.equal(
                digest(fs.readFileSync(await download.path())),
                expected,
              )
              result.downloads++
            }
          }
        }
        const noScript = await browser.newContext({ javaScriptEnabled: false })
        const fallback = await noScript.newPage()
        await fallback.goto(origin + "/work")
        await checkPdf(
          context.request,
          await fallback
            .locator("noscript a[href$='.pdf']")
            .evaluate((link) => link.href),
        )
        result.noScript = true
        await noScript.close()
      } finally {
        await context.close()
        await new Promise((resolve) => server.httpServer.close(resolve))
      }
    }
  } finally {
    fs.writeFileSync(
      "docs/phase-14/browser.json",
      JSON.stringify(output, null, 2),
    )
    await browser.close()
  }
})().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
