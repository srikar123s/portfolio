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

  try {
    const p = await b.newPage()

    for (const [name, w] of [
      ["maple", 512],

      ["grass", 480],
    ]) {
      const data = await p.evaluate(
        async ([src, w]) => {
          const img = new Image()

          img.src = src

          await img.decode()

          const surface = document.createElement("canvas")

          surface.width = w

          surface.height = Math.round((w * 2) / 3)

          const c = surface.getContext("2d")

          c.imageSmoothingQuality = "high"

          c.drawImage(img, 0, 0, w, surface.height)

          return surface.toDataURL("image/webp", 0.78).split(",")[1]
        },

        [
          "data:image/png;base64," +
            fs

              .readFileSync("docs/phase-13/" + name + ".png")

              .toString("base64"),

          w,
        ],
      )

      fs.writeFileSync(
        "public/journey/" + name + ".webp",

        Buffer.from(data, "base64"),
      )
    }
  } finally {
    await b.close()
  }
})()
