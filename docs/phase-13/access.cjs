// Ordinary unauthenticated page loads. Record status, never cookies or tokens.

const path = require("node:path"),
  fs = require("node:fs")

const { chromium } = require(
  path.resolve(
    process.env.QA_TOOLS || ".tmp-phase9/tools/node_modules",

    "playwright",
  ),
)
;(async () => {
  const b = await chromium.launch({ channel: "chrome" })

  const report = []

  try {
    for (const url of [
      "https://www.linkedin.com/in/srikar-yalamarthi-1560ab275/",

      "https://www.usgs.gov/centers/eros/science/usgs-eros-archive-digital-elevation-shuttle-radar-topography-mission-srtm-1",

      "https://caption-craft1.streamlit.app/",

      "https://soft-r5l5x2g3l53jhyg3yagzcx.streamlit.app/",

      "https://iprsearch.ipindia.gov.in/publicsearch",
    ]) {
      const p = await b.newPage()

      try {
        const r = await p.goto(url, {
          waitUntil: "domcontentloaded",

          timeout: 30000,
        })

        await p.waitForTimeout(1700)

        const u = new URL(p.url())

        const text = await p.locator("body").innerText({ timeout: 1800 })

        report.push({
          url,

          status: r.status(),

          destination: u.origin + u.pathname,

          title: (await p.title()).slice(0, 100),

          requiresAuth: /auth|login|signin/.test(u.pathname),

          captcha: /captcha/i.test(text),

          profile: /srikar yalamarthi/i.test(text),

          srtm: /Shuttle Radar Topography Mission/i.test(text),
        })
      } catch (e) {
        report.push({ url, error: e.message.split("\n")[0].split("?")[0] })
      }

      await p.close()
    }
  } finally {
    fs.writeFileSync(
      "docs/phase-13/after/access.json",

      JSON.stringify(report, null, 2),
    )

    console.log(report)

    await b.close()
  }
})()
