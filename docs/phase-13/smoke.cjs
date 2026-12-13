const assert = require("node:assert/strict")

const fs = require("node:fs")

const path = require("node:path")

const { chromium } = require(
  path.resolve(
    process.env.QA_TOOLS || ".tmp-phase9/tools/node_modules",

    "playwright",
  ),
)

async function run() {
  const { preview } = await import("vite")

  const browser = await chromium.launch({
    channel: "chrome",

    args: ["--disable-webgl"],
  })

  const report = { browser: browser.version(), variants: {} }

  try {
    for (const variant of process.argv.includes("--candidate")
      ? ["candidate"]
      : ["candidate", "rollback-text", "rollback-legacy"]) {
      const server = await preview({
        build: {
          outDir:
            variant === "candidate"
              ? ".tmp-phase13/after"
              : ".tmp-phase13/" + variant,
        },

        preview: { host: "127.0.0.1", port: 0 },
      })

      const origin = "http://127.0.0.1:" + server.httpServer.address().port

      const context = await browser.newContext({
        reducedMotion: "reduce",

        acceptDownloads: true,
      })

      const page = await context.newPage()

      const errors = []

      page.on("pageerror", (error) => errors.push(error.message))

      const go = (route) => page.goto(origin + route)

      try {
        await go("/")

        await page.getByRole("heading", { level: 1 }).waitFor()

        assert.equal(
          await page

            .locator('a[href^="tel:"], a[href*="drive.google.com"]')

            .count(),

          0,
        )

        if (variant === "rollback-legacy") {
          await go("/projects/chronowidget")

          await page.waitForURL("**/#project/chronowidget")

          await page

            .getByRole("heading", { name: "ChronoWidget", exact: true })

            .waitFor()

          await go("/work")

          await page.waitForURL("**/#work")
        } else {
          await go("/work#contact")

          const contact = page.locator("#contact")

          assert.match(
            await contact.locator('a[href^="mailto:"]').getAttribute("href"),

            /^mailto:.+@.+$/,
          )

          const [download] = await Promise.all([
            page.waitForEvent("download"),

            contact.getByRole("link", { name: /Download résumé/ }).click(),
          ])

          assert.equal(
            download.suggestedFilename(),

            "Srikar-Yalamarthi-Resume.pdf",
          )

          assert.equal(await download.failure(), null)

          await go("/journey#projects")

          await page

            .getByRole("heading", { name: "The project collection" })

            .waitFor()

          assert.equal(
            await page

              .locator(".project-directory :is(h4,.project-directory-more) a")

              .count(),

            15,
          )

          if (variant === "rollback-text") {
            assert.equal(
              await page

                .locator('.journey-book,.project-directory a[href^="#"]')

                .count(),

              0,
            )
          }
        }

        if (variant === "candidate") {
          await go("/work#patent")

          const research = page.getByRole("button", {
            name: "View publication record",
          })

          await research.focus()

          await page.keyboard.press("Enter")

          const dialog = page.getByRole("dialog")

          const facts = await dialog.innerText()

          for (const claim of [
            "IN202641065384 A1",

            "June 5, 2026",

            "May 24, 2026",

            "Vellore Institute of Technology",

            "grant status have not been verified",
          ]) {
            assert.ok(facts.includes(claim), claim)
          }

          await page.keyboard.press("Escape")

          await dialog.waitFor({ state: "hidden" })

          await page.waitForFunction(
            () =>
              document.activeElement.textContent === "View publication record",
          )

          const credentials = page.getByRole("button", {
            name: /^View record for/,
          })

          assert.equal(await credentials.count(), 4)

          for (const button of await credentials.all()) {
            await button.click()

            await dialog

              .getByRole("link", { name: /Issuer program information/ })

              .waitFor()

            assert.match(
              await dialog.innerText(),

              /verification of this individual award remains unavailable/,
            )

            await page.getByRole("button", { name: "Close viewer" }).click()
          }

          await go("/projects/caption-craft#caption-evidence")

          await page.getByRole("button", { name: "Audio", exact: true }).click()

          const audio = page.locator("audio")

          await audio.evaluate((element) => element.play())

          const duration = await audio.evaluate((element) => {
            element.pause()

            return element.duration
          })

          assert.ok(Math.abs(duration - 5.1906875) < 0.001)

          report.audioDurationSeconds = duration

          await go("/projects/multi-hazard-prediction-system")

          for (const layer of [
            "Elevation",

            "Rainfall",

            "Flow accumulation",

            "Composite risk",
          ]) {
            await page.getByRole("button", { name: layer, exact: true }).click()

            await page

              .locator("#active-terrain-map img")

              .evaluate((element) => element.decode())
          }

          await go("/journey#next")

          await page

            .locator("#next img")

            .evaluate((element) => element.decode())

          assert.equal(
            await page.locator(".journey-book").getAttribute("data-mode"),

            "stills",
          )

          assert.equal(
            await page.locator('#next a[href^="mailto:"]').count(),

            1,
          )
        }

        assert.deepEqual(errors, [])

        report.variants[variant] = { passed: true, errors }
      } finally {
        await context.close()

        await new Promise((resolve) => server.httpServer.close(resolve))
      }
    }

    fs.writeFileSync(
      "docs/phase-13/after/smoke.json",

      JSON.stringify(report, null, 2) + "\n",
    )

    console.log(JSON.stringify(report))
  } finally {
    await browser.close()
  }
}

run().catch((error) => {
  console.error(error)

  process.exitCode = 1
})
