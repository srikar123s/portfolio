const fs = require("node:fs"),
  assert = require("node:assert/strict")

const { chromium } = require(
  require("path").resolve(".tmp-phase9/tools/node_modules/playwright"),
)

const data = { cases: {}, ridge: [], errors: [] }
;(async () => {
  const { preview } = await import("vite")

  const server = await preview({
    build: { outDir: ".tmp-phase13/after" },
    preview: { host: "127.0.0.1", port: 0 },
  })

  const base = "http://127.0.0.1:" + server.httpServer.address().port

  const b = await chromium.launch({
    channel: "chrome",
    args: ["--disable-webgl"],
  })

  try {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 } })

    p.on("pageerror", (e) => data.errors.push(e.message))

    for (const [id, rev] of Object.entries(require("./after/revisions.json"))) {
      await p.goto(base + "/projects/" + id)

      await p.locator(".source-revision").waitFor()

      const row = (data.cases[id] = await p.evaluate(() => {
        const el = (selector) => document.querySelector(selector)

        const section = (t) =>
          [...document.querySelectorAll("h2")]
            .find((x) => x.textContent === t)
            .closest("section")

        return {
          architecture: el(".architecture-box").innerText.length,

          contribution: [
            ...section("Contribution and implementation").querySelectorAll("p"),
          ].map((x) => x.innerText.trim()),

          evaluation: section("Evaluation and evidence").querySelector("p")
            .innerText,

          source: el(".source-revision a").href,
          stage: el(".source-revision").innerText.split("·")[0].trim(),
          date: el(".source-revision time").dateTime,

          links: [...document.querySelectorAll(".case-source-links a")].map(
            (x) => x.getAttribute("href"),
          ),

          limits: el(".challenges-card").innerText,
        }
      }))

      assert.equal(row.date, rev.committed)

      assert.ok(
        row.source.endsWith("/tree/" + rev.sha) &&
          row.stage &&
          row.architecture &&
          row.evaluation &&
          row.limits,
      )

      assert.ok(
        row.contribution.length === 2 && row.contribution.every(Boolean),
      )
    }

    await p.route(/(maple|grass)\.webp$/, (r) => r.abort())

    await p.goto(base + "/journey#agro-horizon")

    await p.locator("#next").waitFor()

    await p.evaluate(() => document.fonts.ready)

    await p.waitForTimeout(800)

    for (const t of [0, 0.75, 1, 0.75, 0]) {
      await p.evaluate((t) => {
        const top = (id) => {
          const e = document.getElementById(id)
          return (
            scrollY +
            e.getBoundingClientRect().top -
            parseFloat(getComputedStyle(e).scrollMarginTop)
          )
        }

        scrollTo(0, top("agro-horizon") * (1 - t) + top("terrain") * t)
      }, t)

      await p.waitForTimeout(450)

      const current = await p
        .locator(".chapter-menu [aria-current]")
        .getAttribute("href")

      data.ridge.push([t, current])

      assert.equal(current, t === 0 ? "#agronexus" : "#terrain")
    }

    await p.goto(base + "/journey#next")

    await p.locator('#next a[href^="mailto:"]').waitFor()

    await p.waitForTimeout(600)

    data.contact = await p.locator('#next a[href^="mailto:"]').isVisible()

    assert.ok(data.contact)

    assert.deepEqual(data.errors, [])

    console.log(Object.keys(data.cases).length, data.ridge)
  } finally {
    fs.writeFileSync(
      "docs/phase-13/after/dossiers.json",
      JSON.stringify(data, null, 2),
    )
    await b.close()
    server.httpServer.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
