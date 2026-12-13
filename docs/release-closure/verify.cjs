const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
const { pathToFileURL } = require("node:url")
const { execFile } = require("node:child_process")
const { promisify } = require("node:util")
const { chromium } = require(
  path.resolve(
    process.env.QA_TOOLS || ".tmp-phase9/tools/node_modules",
    "playwright",
  ),
)
const manifest = "docs/release-closure/release-manifest.json"
;(async () => {
  const { preview } = await import("vite")
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--disable-webgl"],
  })
  const report = {
    browser: browser.version(),
    loopback: [],
    screenshots: [],
    checklist: false,
  }
  try {
    for (const variant of ["candidate", "rollback-text", "rollback-legacy"]) {
      const folder =
        variant === "candidate" ? ".tmp-release-closure" : ".tmp-phase13"
      const server = await preview({
        build: { outDir: folder + "/" + variant },
        preview: { host: "127.0.0.1", port: 0 },
      })
      try {
        const origin = "http://127.0.0.1:" + server.httpServer.address().port
        const result = await promisify(execFile)(
          process.execPath,
          ["docs/phase-10/verify-host.mjs", origin, manifest, variant],
          { windowsHide: true },
        )
        report.loopback.push(JSON.parse(result.stdout))
        if (variant === "candidate") {
          const page = await browser.newPage()
          for (const [route, name, revision] of [
            [
              "crop-connect-v1",
              "Storefront screenshot from a later revision",
              "2bc934d",
            ],
            [
              "content-verse",
              "Wallet entry screenshot from a later revision",
              "c7ce86a",
            ],
          ]) {
            await page.goto(origin + "/projects/" + route)
            const href = await page
              .getByRole("link", { name })
              .getAttribute("href")
            assert.ok(href.startsWith("https://raw.githubusercontent.com/"))
            assert.ok(href.includes(revision) && href.endsWith(".png"))
            report.screenshots.push({ route, href })
          }
          await page.close()
        }
      } finally {
        await new Promise((resolve) => server.httpServer.close(resolve))
      }
    }
    const page = await browser.newPage()
    await page.goto(
      pathToFileURL(path.resolve("docs/release-closure/checklist.html")).href,
    )
    const total = await page
      .getByRole("checkbox", { includeHidden: true })
      .count()
    assert.equal(total, 12)
    for (const href of await page
      .locator("a")
      .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href")))) {
      assert.ok(fs.existsSync(path.resolve("docs/release-closure", href)), href)
    }
    await page.locator("#privacy").check()
    await page.reload()
    assert.ok(await page.locator("#privacy").isChecked())
    await page.getByRole("button", { name: "Hide marked items" }).click()
    assert.equal(await page.locator("#privacy").isVisible(), false)
    await page.getByRole("button", { name: "Show all items" }).click()
    assert.equal(await page.locator("#privacy").isVisible(), true)
    assert.equal(
      await page.locator("output").textContent(),
      "1 of 12 items marked",
    )
    report.checklist = true
  } finally {
    fs.writeFileSync(
      "docs/release-closure/review.json",
      JSON.stringify(report, null, 2),
    )
    await browser.close()
  }
  console.log(report)
})().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
