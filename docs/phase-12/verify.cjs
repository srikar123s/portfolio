const path = require("node:path"),
  fs = require("node:fs"),
  assert = require("node:assert/strict"),
  crypto = require("node:crypto")

const { loadPlaywright, configureBrowsersPath, defaultBuildDir, defaultOutputDir } = require("./qa-env.cjs")

configureBrowsersPath()

const { chromium } = loadPlaywright()

const build = defaultBuildDir

const dir = defaultOutputDir

const hash = (b) => crypto.createHash("sha256").update(b).digest("hex")

fs.mkdirSync(dir, { recursive: true })
;(async () => {
  const { preview } = await import("vite")

  const server = await preview({
    build: { outDir: build },

    preview: { host: "127.0.0.1", port: 0 },
  })

  const base = "http://127.0.0.1:" + server.httpServer.address().port

  const b = await chromium.launch({
    channel: "chrome",

    args: ["--disable-webgl", "--disable-features=OverlayScrollbar"],

    ignoreDefaultArgs: ["--hide-scrollbars"],
  })

  const log = {
    version: b.version(),

    hash: hash(fs.readFileSync(path.join(build, "index.html"))),

    errors: [],

    checks: [],

    observations: {},
  }

  const check = (name, ok, info) => {
    log.checks.push({ name, ok: !!ok, info })

    if (!ok) {
      console.error("FAILED", name, info)

      process.exitCode = 1
    }
  }

  const wait = async (p) => {
    await p.evaluate(() => document.fonts.ready)

    await p.waitForTimeout(225)
  }

  const open = async (p, route) => {
    await p.goto(base + route)

    await p

      .locator(route.startsWith("/journey") ? "#next" : "main")

      .first()

      .waitFor({ state: route.startsWith("/journey") ? "attached" : "visible" })

    await wait(p)
  }

  const active = (p) =>
    p.locator(".chapter-menu [aria-current]").getAttribute("href")

  const ctx = await b.newContext({
    viewport: { width: 1440, height: 900 },

    acceptDownloads: true,
  })

  ctx.setDefaultTimeout(9000)

  try {
    const p = await ctx.newPage()

    p.on("pageerror", (e) => log.errors.push(e.message))

    let requests = []

    p.on("request", (r) => requests.push(new URL(r.url()).pathname))

    await open(p, "/")

    check(
      "Overview excludes cinematic JS, video and audio",

      !requests.some((x) => /LaterChapters|JourneyPage|\.mp4|\.webm|\.wav/i.test(x)),

      requests,
    )

    const download = p.waitForEvent("download")

    await p.locator(".hero-actions a[download]").click()

    check(
      "Downloaded résumé digest",

      hash(fs.readFileSync(await (await download).path())) ===
        hash(fs.readFileSync("public/Srikar-Yalamarthi.pdf")),
    )

    await open(p, "/journey#terrain")

    check("direct terrain", (await active(p)) === "#terrain", await active(p))

    await p.locator('.journey-navlinks a[href="/"]').click()

    await p.locator('.mode-switcher-pill a', { hasText: "Journey" }).click()

    await p.locator("#next").waitFor({ state: "attached" })

    await wait(p)

    check(
      "Work return",

      p.url().endsWith("#terrain") && (await active(p)) === "#terrain",

      { url: p.url(), active: await active(p) },
    )

    const summary = p.locator(".chapter-menu summary")

    await summary.focus()

    await p.keyboard.press("Enter")

    await p.keyboard.press("Tab")

    await p.keyboard.press("Escape")

    check(
      "keyboard chapter Escape",

      await summary.evaluate(
        (e) => document.activeElement === e && !e.parentElement.open,
      ),
    )

    await summary.click()

    await p.locator('.chapter-menu a[href="#education"]').click()

    await wait(p)

    check(
      "chapter menu jump",

      (await active(p)) === "#education" &&
        (await p.evaluate(() => document.activeElement.id === "education")),

      [await active(p), await p.evaluate(() => document.activeElement.id)],
    )

    await p.goBack()

    await wait(p)

    check(
      "native chapter history",

      (await active(p)) === "#terrain",

      await active(p),
    )

    await p.goForward()

    await wait(p)

    check("native forward", (await active(p)) === "#education", await active(p))

    await p.keyboard.press("Home")

    await p.waitForFunction(() => scrollY === 0, null, { timeout: 5000 }).catch(() => {})
    await p.waitForTimeout(250)

    const thumb = await p.evaluate(() => ({
      w: innerWidth - document.documentElement.clientWidth,

      y: scrollY,

      doc: document.documentElement.scrollHeight,
    }))

    const x = 1440 - thumb.w / 2

    await p.mouse.move(x, 29)

    await p.mouse.down()

    await p.mouse.move(x, 555, { steps: 30 })

    await p.mouse.up()

    await wait(p)

    log.observations.thumb = {
      ...thumb,

      after: await p.evaluate(() => scrollY),

      chapter: await active(p),
    }

    check(
      "scroll thumb advances",

      thumb.w > 0 && log.observations.thumb.after > thumb.y + 900,

      log.observations.thumb,
    )

    await p.evaluate(() => {
      window.keyTrace = []

      for (const event of ["keydown", "scrollend", "keyup"]) {
        document.addEventListener(event, (e) => {
          window.keyTrace.push([
            performance.now(),
            event,
            e.key,
            scrollY,

            document.activeElement?.id,
            document.querySelector(".chapter-menu [aria-current]")?.hash,
          ])
        })
      }
    })

    await p.keyboard.press("End")

    await p
      .locator('.chapter-menu a[aria-current="location"][href="#next"]')
      .waitFor({ state: "attached", timeout: 3000 })

    check(
      "End reaches last chapter",

      (await active(p)) === "#next",

      await active(p),
    )

    // Complete the native End scroll before starting the opposite journey.

    await p.waitForFunction(
      () =>
        window.keyTrace.some(
          ([_, event, , y]) =>
            event === "scrollend" &&
            y + innerHeight >= document.documentElement.scrollHeight - 1,
        ),
      null,
      { timeout: 3000 },
    )

    await p.keyboard.press("Home")

    await p
      .locator('.chapter-menu a[aria-current="location"][href="#intro"]')
      .waitFor({ state: "attached", timeout: 3000 })
      .catch(async (error) => {
        console.error(
          await p.evaluate(() => [
            window.keyTrace,
            scrollY,
            document.querySelector(".journey-book").dataset.mode,
          ]),
        )

        throw error
      })

    await p.waitForFunction(
      () =>
        window.keyTrace.some(
          ([_, event, , y]) => event === "scrollend" && y === 0,
        ),
      null,
      { timeout: 3000 },
    )

    log.observations.keyboard = await p.evaluate(() => window.keyTrace)

    check(
      "Home reaches identity",

      (await active(p)) === "#intro",

      await active(p),
    )

    await p.keyboard.press("PageDown")

    await p.waitForTimeout(350)

    check("PageDown advances", await p.evaluate(() => scrollY > 0))

    await p.keyboard.press("ArrowUp")

    await p.waitForTimeout(250)

    await open(p, "/journey#skills")

    await p.getByRole("link", { name: "Into the field" }).focus()

    await p.keyboard.press("Enter")

    await p.waitForFunction(
      () =>
        location.hash === "#agronexus" &&
        document.querySelector(".creator-visual")?.dataset.stage === "world",
    )

    await wait(p)

    check(
      "desk link enters the farm by keyboard",

      (await active(p)) === "#agronexus",
    )

    await open(p, "/journey#skills")

    const c = await ctx.newCDPSession(p)

    const tree = (await c.send("Accessibility.getFullAXTree")).nodes

    log.observations.accessibility = tree

      .filter((n) =>
        ["heading", "navigation", "main", "DisclosureTriangle"].includes(
          n.role.value,
        ),
      )

      .map((n) => [n.role.value, n.name?.value])

    check(
      "AT tree exposes named navigation and main",

      tree.some(
        (n) => n.role.value === "navigation" && n.name?.value === "Portfolio",
      ) && tree.some((n) => n.role.value === "main"),
    )

    await p.evaluate(async () => {
      for (let i = 0; i < 32; i++) {
        await new Promise((r) => requestAnimationFrame(r))

        scrollBy(0, 3)

        const start = performance.now()

        while (performance.now() - start < 54) {
          /* controlled lab stress */
        }
      }
    })

    await wait(p)

    const mode = await p.locator(".journey-book").getAttribute("data-mode")

    check(
      "sustained slow frames select stills in same chapter",

      mode === "stills" && (await active(p)) === "#skills",

      [mode, await active(p)],
    )

    if (mode === "stills")
      await p.getByRole("checkbox", { name: "Prefer stills" }).uncheck()

    await wait(p)

    check(
      "motion retry",

      (await p.locator(".journey-book").getAttribute("data-mode")) === "camera",
    )

    await p.emulateMedia({ reducedMotion: "reduce" })

    await wait(p)

    check(
      "reduced motion removes moving geometry",

      (await p

        .locator(
          ".camera-aperture,.glass-leaf,.screen-track .engineering-plate",
        )

        .count()) === 0,
    )

    await p.setViewportSize({ width: 320, height: 700 })

    await wait(p)

    check(
      "320 mark intact",

      await p.locator(".journey-monogram").evaluate((e) => e.offsetHeight < 42),
    )

    await summary.click()

    check(
      "narrow chapter menu fits",

      await p

        .locator(".chapter-menu ol")

        .evaluate(
          (el) =>
            el.getBoundingClientRect().left >= 0 &&
            el.getBoundingClientRect().right <= innerWidth,
        ),
    )

    await p.keyboard.press("Escape")

    await p.addStyleTag({ content: "html{font-size:200%!important}" })

    await wait(p)

    check(
      "320px 200% root text reflows",

      await p.evaluate(() => document.documentElement.scrollWidth <= 320),

      await p.evaluate(() => [
        document.documentElement.scrollWidth,

        document.querySelector("header").offsetHeight,
      ]),
    )

    await p.screenshot({ path: path.join(dir, "enlarged.png") })

    const m = await b.newPage({
      viewport: { width: 390, height: 844 },

      isMobile: true,

      hasTouch: true,
    })

    await m.route("**/*.webp", async (r) => {
      await new Promise((res) => setTimeout(res, 300))

      await r.abort().catch(() => {})
    })

    await m.goto(base + "/journey#education")

    await m.locator("#next").waitFor({ state: "attached" })

    await wait(m)

    const touch = await m.context().newCDPSession(m)

    const before = await m.evaluate(() => {
      window.trusted = false

      window.addEventListener(
        "touchmove",

        (e) => (window.trusted = e.isTrusted),
      )

      return scrollY
    })

    await touch.send("Input.dispatchTouchEvent", {
      type: "touchStart",

      touchPoints: [{ x: 225, y: 680 }],
    })

    for (let y = 650; y >= 230; y -= 30) {
      await touch.send("Input.dispatchTouchEvent", {
        type: "touchMove",

        touchPoints: [{ x: 225, y }],
      })

      await m.waitForTimeout(20)
    }

    await touch.send("Input.dispatchTouchEvent", {
      type: "touchEnd",

      touchPoints: [],
    })

    await wait(m)

    const gesture = await m.evaluate(() => ({
      trusted: window.trusted,

      y: scrollY,
    }))

    check(
      "trusted emulated swipe with interrupted images",

      gesture.y > before && gesture.trusted,

      { before, gesture },
    )

    // During native fling scrolling Chrome consumes a tap to stop inertia.

    await m.waitForFunction(
      () => {
        const w = window

        if (w.previousY !== scrollY) {
          w.previousY = scrollY

          w.stable = 0
        }

        return ++w.stable > 6
      },

      null,

      { timeout: 4000 },
    )

    await m.locator(".chapter-menu summary").tap()

    await m.waitForTimeout(100)

    log.observations.touchMenu = await m

      .locator(".chapter-menu")

      .evaluate((el) => ({
        open: el.open,

        summary: el.querySelector("summary").getBoundingClientRect().toJSON(),

        target: el

          .querySelector('a[href="#next"]')

          .getBoundingClientRect()

          .toJSON(),

        y: scrollY,
      }))

    await m.screenshot({ path: path.join(dir, "touch-menu.png") })

    m.setDefaultTimeout(5000)

    await m.locator('.chapter-menu a[href="#next"]').tap()

    await wait(m)

    check(
      "touch menu reaches contact without images",

      (await active(m)) === "#next" &&
        (await m.locator('.ending-links a[href^="mailto:"]').isVisible()),

      await active(m),
    )

    await m.close()

    check("no uncaught errors", !log.errors.length)
  } finally {
    fs.writeFileSync(
      path.join(dir, "interaction.json"),

      JSON.stringify(log, null, 2),
    )

    console.log(log.checks.length, log.observations.thumb)

    await b.close()

    server.httpServer.close()
  }
})().catch((e) => {
  console.error(e)

  process.exitCode = 1
})
