const fs = require("node:fs")

module.exports = async function ({
  p,
  pw,
  browser,
  tools,
  save,
  photo,
  marks,
  move,
  journey,
  url,
  sizes,
  errors,
  ids,
}) {
  const report = {
    errors,
    views: [],
    cases: [],
    axe: {},
    engines: {},
    interactions: [],
  }

  const record = () => save("checks", report)

  const check = (label, ok) => {
    if (!ok) errors.push(label)
    else report.interactions.push(label)
  }

  const axe = async (page, label) => {
    await page.addScriptTag({ path: tools + "/axe-core/axe.min.js" })

    report.axe[label] = await page.evaluate(async () =>
      (
        await axe.run({
          runOnly: {
            type: "tag",
            values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
          },
        })
      ).violations.map((v) => [
        v.id,
        v.nodes.length,
        v.nodes[0].target,
        v.nodes[0].failureSummary,
      ]),
    )
  }

  const catalog = [
    ...fs
      .readFileSync("src/data/projectCatalog.ts", "utf8")
      .matchAll(/^    id: "([^"]+)"/gm),
  ].map((m) => m[1])

  const see = async (page, route, sel) => {
    await page.goto(url + route)
    await page.locator(sel).first().waitFor({ state: "visible", timeout: 4500 })
  }

  await see(p, "/work", "h1")

  await photo(p, "work")

  await axe(p, "work")

  report.workAssets = await p.evaluate(() =>
    performance
      .getEntriesByType("resource")
      .filter((x) => x.name.includes("/journey/"))
      .map((x) => x.name),
  )

  await see(p, "/projects", "a[href^='/projects/']")

  await axe(p, "projects")

  await photo(p, "projects")

  const projectLinks = await p
    .locator("a[href^='/projects/']")
    .evaluateAll((nodes) => nodes.map((x) => x.pathname))

  check(
    "15 catalog routes",
    catalog.length === 15 &&
      catalog.every((slug) => projectLinks.includes("/projects/" + slug)),
  )

  for (const slug of catalog) {
    try {
      await see(p, "/projects/" + slug, ".deep-dive-title")

      const title = await p.locator(".deep-dive-title").innerText()

      if (report.cases.length < 3) await axe(p, "case-" + slug)

      await p.setViewportSize({ width: 390, height: 844 })

      await p.reload()

      await p.locator(".deep-dive-title").waitFor()

      const info = await p.evaluate(() => ({
        title: document.title,
        overflow: document.documentElement.scrollWidth - innerWidth,
        github: Array.from(document.links, (l) => l.href).filter((x) =>
          x.includes("github.com"),
        ),
      }))

      await see(p, "/#project/" + slug, ".deep-dive-title")

      check(
        slug + " legacy",
        (await p.locator(".deep-dive-title").innerText()) === title,
      )

      report.cases.push({ slug, title, ...info })

      await p.setViewportSize({ width: 1440, height: 900 })
    } catch (e) {
      errors.push([slug, e.message.slice(0, 160)])
    }

    record()
  }

  await journey(p, url)

  await axe(p, "intro")

  const all = await marks(p)

  for (const id of [
    "akshara",
    "skills",
    "agronexus",
    "terrain",
    "caption-craft",
    "milestones",
    "next",
  ]) {
    await move(p, all[id] + 20)

    await axe(p, id)
  }

  for (const [width, height] of sizes.concat([
    [640, 360],
    [320, 180],
  ])) {
    await p.setViewportSize({ width, height })

    await p.waitForTimeout(200)

    const m = await marks(p)

    const view = {
      width,
      height,
      mode: await p.locator(".journey-book").getAttribute("data-mode"),
      issues: [],
    }

    for (const id of ids) {
      if (m[id] == null) continue

      await move(p, m[id] + 5, 90)

      const issues = await p.evaluate(() => {
        const issues = []

        if (document.documentElement.scrollWidth > innerWidth + 2)
          issues.push("overflow")

        for (const el of document.querySelectorAll(
          "h2,h3,.journey-header a,.evidence-wall-frame,.ending-links a,.opening-copy a,.opening-copy button",
        )) {
          if (
            !el.checkVisibility({
              visibilityProperty: true,
              opacityProperty: true,
            }) ||
            el.closest("[inert]")
          )
            continue

          const r = el.getBoundingClientRect()

          if (r.height < 3 || r.bottom <= 0 || r.top >= innerHeight) continue

          if (r.x < -2 || r.right > innerWidth + 2 || r.width < 3)
            issues.push([
              el.innerText.slice(0, 30),
              Math.round(r.x),
              Math.round(r.right),
            ])
        }

        return issues
      })

      if (issues.length) view.issues.push([id, issues])

      if (
        [320, 768, 1024].includes(width) &&
        ["intro", "milestones", "skills"].includes(id)
      )
        await photo(p, width + "x" + height + "-" + id)
    }

    report.views.push(view)
    record()
  }

  await p.setViewportSize({ width: 1440, height: 900 })

  await journey(p, url)

  await p.keyboard.press("Tab")

  check(
    "skip focus",
    await p.evaluate(() =>
      document.activeElement.classList.contains("skip-link"),
    ),
  )

  await p.locator("summary").first().click()

  await p.locator(".chapter-menu a[href='#milestones']").click()

  await p.waitForTimeout(650)

  await p.reload()

  await p.locator(".evidence-wall-frame").first().waitFor()

  await p.waitForTimeout(400)

  check(
    "reload wall",
    (await p.locator(".milestone-ending").getAttribute("data-ending")) ===
      "wall",
  )

  for (const item of await p.locator(".evidence-wall-frame").all()) {
    await item.hover()

    const img = item.locator(".credential-preview img")

    await img.evaluate((e) => e.decode())

    const box = await img.boundingBox()

    check(
      await item.getAttribute("aria-label"),
      box && box.y >= 0 && box.y + box.height <= 900,
    )

    await item.focus()
    await p.keyboard.press("Enter")

    const dialog = p.getByRole("dialog")

    await dialog.waitFor()

    await dialog.locator("img").evaluate((e) => e.decode())

    await p.keyboard.press("Escape")

    await dialog.waitFor({ state: "hidden" })

    check(
      "focus returned",
      await item.evaluate((el) => el === document.activeElement),
    )
  }

  await p.mouse.move(1, 200)

  await p.locator(".journey-preference input").check()

  await p.waitForTimeout(350)

  await axe(p, "stills")

  check("stills", (await p.locator("video").count()) === 0)

  record()

  for (const name of ["msedge", "firefox", "webkit", "chrome"]) {
    let b

    try {
      b = await (pw[name] || pw.chromium).launch(
        pw[name]
          ? {}
          : { channel: name, args: ["--disable-webgl", "--no-proxy-server"] },
      )

      const result = (report.engines[name] = {
        version: b.version(),
        scenes: [],
      })

      const page = await b.newPage({ viewport: { width: 1280, height: 720 } })

      page.setDefaultTimeout(8000)

      await journey(page, url)

      const m = await marks(page)

      for (const id of ids.concat(ids.toReversed())) {
        await move(page, m[id] + 6, 215)

        result.scenes.push(
          await page.evaluate(() => [
            scrollY,
            document.querySelector(".journey-book").dataset.scene,
            document.querySelector("summary")?.textContent,
            Array.from(document.querySelectorAll("video"), (v) => [
              v.currentSrc.split("/").pop(),
              v.readyState,
              v.paused,
              v.loop,
            ]),
          ]),
        )
      }

      await see(page, "/work", "h1")

      await see(page, "/projects", "a[href^='/projects/']")
    } catch (e) {
      report.engines[name] = { error: e.message.slice(0, 180) }
    } finally {
      await b?.close()
      record()
    }
  }

  const touch = await browser.newPage({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
  })

  await journey(touch, url)

  const cdp = await touch.context().newCDPSession(touch)

  for (const y of [670, 565, 410, 275, 156]) {
    await cdp.send("Input.dispatchTouchEvent", {
      type: y === 670 ? "touchStart" : "touchMove",
      touchPoints: [{ x: 120, y }],
    })

    await touch.waitForTimeout(60)
  }

  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  })

  await touch.waitForTimeout(400)

  check("touch scroll", await touch.evaluate(() => scrollY > 100))

  await touch.setViewportSize({ width: 844, height: 390 })

  await touch.waitForTimeout(350)

  await touch.setViewportSize({ width: 390, height: 844 })

  await touch.waitForTimeout(450)

  const m = await marks(touch)

  await move(touch, m.milestones + 10)

  for (const item of await touch.locator(".evidence-wall-frame").all()) {
    await item.tap()

    await touch
      .getByRole("dialog")
      .locator("img")
      .evaluate((e) => e.decode())

    await touch.getByText("Close viewer").tap()
  }

  check("touch wall", true)

  const fallback = await browser.newPage({ reducedMotion: "reduce" })

  await journey(fallback, url)

  report.reduced = await fallback.locator("video").count()

  await fallback.emulateMedia({ reducedMotion: "no-preference" })

  await fallback.route(/\.(webm|mp4)$/, (r) => r.abort())

  await fallback.reload()

  await fallback.locator("#next").waitFor({ state: "attached" })

  const f = await marks(fallback)

  for (const id of [
    "intro",
    "vit-vellore",
    "agronexus",
    "terrain",
    "caption-craft",
  ]) {
    await move(fallback, f[id] + 20, 450)

    await photo(fallback, "blocked-" + id)
  }

  record()

  console.log(
    JSON.stringify({
      errors,
      views: report.views.filter((v) => v.issues.length).length,
      cases: report.cases.length,
      axe: Object.entries(report.axe)
        .filter(([k, v]) => v.length)
        .map(([k, v]) => [k, v.map((i) => i[0])]),
    }),
  )

  if (errors.length) process.exitCode = 1
}
