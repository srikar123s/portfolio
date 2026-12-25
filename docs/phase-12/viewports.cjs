const fs = require("node:fs")

const path = require("node:path")

const { chromium } = require(
  path.resolve(
    process.env.QA_TOOLS || ".tmp-phase9/tools/node_modules",

    "playwright",
  ),
)

const frames = path.join(
  process.env.QA_OUTPUT || ".tmp-phase12/e2e",

  "responsive",
)

const output = path.join(
  process.env.QA_OUTPUT || ".tmp-phase12/e2e",

  "independent.json",
)

const viewports = [
  [1920, 1080],

  [1440, 900],

  [1366, 768],

  [768, 1024],

  [430, 932],

  [390, 844],

  [360, 800],

  [320, 700],
]

const chapters = [
  "intro",

  "origins",

  "education",

  "skills",

  "agronexus",

  "terrain",

  "caption-craft",

  "milestones",

  "next",
]

async function review(page, origin, width, height) {
  const problems = []

  const errors = []

  page.on("pageerror", (error) => errors.push(error.message))

  for (const fragment of chapters) {
    await page.goto(origin + "/journey#" + fragment)

    await page.locator("#next").waitFor({ state: "attached" })

    await page.evaluate(() => document.fonts.ready)

    await page.waitForTimeout(300)

    const dimensions = await page.evaluate(
      (fragment) => {
        // The opening is full bleed. Its fixed text is the readable target.

        const target = document.getElementById(
          fragment === "intro" ? "intro-title" : fragment,
        )

        return {
          scrollWidth: document.documentElement.scrollWidth,

          width: innerWidth,

          header: document.querySelector("header").offsetHeight,

          anchorTop: target && Math.round(target.getBoundingClientRect().top),

          mode: document.querySelector(".journey-book").dataset.mode,
        }
      },
      fragment,
    )

    if (
      dimensions.scrollWidth > width ||
      dimensions.anchorTop < dimensions.header - 4
    ) {
      problems.push({ fragment, ...dimensions })
    }

    await page.screenshot({
      path: `${frames}/${width}-${fragment}.jpg`,

      type: "jpeg",

      quality: 87,
    })
  }

  await page.goto(origin + "/work")

  await page.locator("#work-title").waitFor()

  await page.evaluate(() => document.fonts.ready)

  await page.screenshot({
    path: `${frames}/${width}-work.jpg`,

    type: "jpeg",

    quality: 87,
  })

  const work = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,

    visible: [...document.querySelectorAll(".editorial-intro a")].map(
      (link) => ({
        label: link.textContent.trim(),

        onscreen: link.getBoundingClientRect().bottom < innerHeight,
      }),
    ),
  }))

  return { width, height, problems, errors, work }
}

async function run() {
  fs.mkdirSync(frames, { recursive: true })

  const { preview } = await import("vite")

  const server = await preview({
    build: { outDir: process.env.QA_BUILD || "dist" },

    preview: { host: "127.0.0.1", port: 0 },
  })

  const origin = "http://127.0.0.1:" + server.httpServer.address().port

  const browser = await chromium.launch({
    channel: "chrome",

    args: ["--disable-webgl"],
  })

  const result = { browser: browser.version(), sizes: [] }

  try {
    for (const [width, height] of viewports) {
      const touch = width < 960

      const context = await browser.newContext({
        viewport: { width, height },

        isMobile: touch,

        hasTouch: touch,

        deviceScaleFactor: 1,
      })

      try {
        result.sizes.push(
          await review(await context.newPage(), origin, width, height),
        )
      } finally {
        await context.close()
      }
    }

    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    })

    const requests = []

    page.on("request", (request) =>
      requests.push(new URL(request.url()).pathname),
    )

    const start = Date.now()

    await page.goto(origin + "/work")

    await page.locator("#work-title").waitFor()

    const identity = await page.locator(".editorial-intro").innerText()

    const names = await page

      .locator(".editorial-projects h3 a")

      .allTextContents()

    const workAssets = [...requests]

    await page.locator(".editorial-projects h3 a").first().click()

    const contribution = await page

      .getByRole("heading", { name: /contribution|responsibilit/i })

      .first()

      .innerText()

    await page.goBack()

    await page.locator('.editorial-intro a[href="#contact"]').click()

    const emailPresent = await page

      .locator('#contact a[href^="mailto:"]')

      .count()

    await page.goto(origin + "/work#patent")

    await page.getByRole("button", { name: "View publication record" }).click()

    const official = await page

      .getByRole("link", { name: /Official journal/ })

      .count()

    result.recruiter = {
      elapsedMs: Date.now() - start,

      method: "scripted walkthrough; no human comprehension test",

      identity,

      names,

      contribution,

      emailPresent,

      official,

      workAssets,
    }

    await page.keyboard.press("Escape")

    await page.goto(origin + "/journey#terrain")

    await page.locator("#terrain").waitFor()

    await page

      .locator(".journey-navlinks")

      .getByRole("link", { name: "Work", exact: true })

      .click()

    await page

      .getByRole("link", { name: "Journey", exact: true })

      .first()

      .click()

    await page.locator("#next").waitFor({ state: "attached" })

    await page.waitForTimeout(300)

    result.returnByNav = {
      hash: new URL(page.url()).hash,

      scrollY: await page.evaluate(() => scrollY),
    }

    result.links = await page

      .locator('a[href^="#"]')

      .evaluateAll((links) =>
        links

          .map((link) => link.getAttribute("href"))

          .filter(
            (href) =>
              href.length > 1 && !document.getElementById(href.slice(1)),
          ),
      )

    await page.goto(origin + "/journey#caption-craft")

    const details = page.getByRole("button", { name: "Explore the sample" })

    await details.focus()

    await page.keyboard.press("Enter")

    await page.locator("dialog[open]").waitFor()

    await page.keyboard.press("Escape")

    await page.locator("dialog[open]").waitFor({ state: "hidden" })

    result.sampleFocusAfterEscape = await details.evaluate(
      (el) => el === document.activeElement,
    )

    await page.close()

    if (
      result.sizes.some(
        (row) =>
          row.errors.length ||
          row.problems.length ||
          row.work.scrollWidth > row.width,
      ) ||
      result.returnByNav.hash !== "#terrain" ||
      result.links.length ||
      !result.sampleFocusAfterEscape ||
      !result.recruiter.emailPresent
    )
      throw Error("Review independent.json for failures")
  } finally {
    fs.writeFileSync(output, JSON.stringify(result, null, 2) + "\n")

    await browser.close()

    await new Promise((resolve) => server.httpServer.close(resolve))
  }
}

run().catch((error) => {
  console.error(error)

  process.exitCode = 1
})
