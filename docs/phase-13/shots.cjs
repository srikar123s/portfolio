const path = require("node:path"),
  fs = require("node:fs"),
  assert = require("node:assert/strict")

const { chromium } = require(
  path.resolve(
    process.env.QA_TOOLS || ".tmp-phase9/tools/node_modules",

    "playwright",
  ),
)

const groups = {
  worlds: [
    "skills",

    "monitor",

    "agro-horizon",

    "caption-process",

    "milestones",

    "next",
  ],

  early: [
    "intro",

    "origins",

    ["origins", "education", 0.48],

    "education",

    "akshara",

    "happy-valley",

    ["happy-valley", "vit-vellore", 0.63],

    "vit-vellore",

    "library",
  ],

  match: [
    ["intro", "origins", 0.84],

    ["monitor", "agronexus", 0.78],

    ["agro-horizon", "terrain", 0.68],

    ["agro-horizon", "terrain", 0.75],

    ["agro-horizon", "terrain", 0.86],

    "terrain",

    "gallery-door",

    ["gallery-door", "next", 0.18],

    ["gallery-door", "next", 0.55],

    "next",
  ],
}
;(async () => {
  const { preview } = await import("vite")

  const server = await preview({
    build: { outDir: ".tmp-phase13/after" },

    preview: { host: "127.0.0.1", port: 0 },
  })

  const browser = await chromium.launch({
    channel: "chrome",

    args: ["--disable-webgl"],
  })

  const dir = "docs/phase-13/after/beats/"

  fs.mkdirSync(dir, { recursive: true })

  try {
    const p = await browser.newPage({ viewport: { width: 1440, height: 900 } })

    const errors = []

    p.on("pageerror", (e) => errors.push(e.message))

    await p.goto(
      "http://127.0.0.1:" + server.httpServer.address().port + "/journey",
    )

    await p.locator("#next").waitFor()

    await p.evaluate(() => document.fonts.ready)

    for (let shot of groups[process.argv[2]] || Object.values(groups).flat()) {
      const [id, to, t] = Array.isArray(shot) ? shot : [shot, null, 0]

      await p.evaluate(
        ([id, to, t]) => {
          const top = (id) => {
            let el = document.getElementById(id)

            return (
              el.getBoundingClientRect().top +
              scrollY -
              parseFloat(getComputedStyle(el).scrollMarginTop)
            )
          }

          scrollTo(0, top(id) + (to ? t * (top(to) - top(id)) : 0))
        },

        [id, to, t],
      )

      await p.waitForTimeout(360)

      const dims = await p.evaluate(() => [
        document.documentElement.scrollWidth,

        document.querySelector(".journey-book").dataset.mode,
      ])

      assert.deepEqual(dims, [1440, "camera"])

      await p.screenshot({
        path: dir + id + (to ? "-" + t : "") + ".jpg",

        quality: 92,

        type: "jpeg",
      })
    }

    assert.deepEqual(errors, [])
  } finally {
    await browser.close()

    server.httpServer.close()
  }
})().catch((e) => {
  console.error(e)

  process.exitCode = 1
})
