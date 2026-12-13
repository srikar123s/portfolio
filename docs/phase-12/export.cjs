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
    for (const w of [1200, 768]) {
      const data = await p.evaluate(
        async ([src, w]) => {
          const img = new Image()
          img.src = src
          await img.decode()
          const surface = document.createElement("canvas")
          surface.width = w
          surface.height = (w * 2) / 3
          const c = surface.getContext("2d")
          c.imageSmoothingQuality = "high"
          c.drawImage(img, 0, 0, w, surface.height)
          return surface.toDataURL("image/webp", 0.86).split(",")[1]
        },
        [
          "data:image/png;base64," +
            fs.readFileSync("docs/phase-12/classroom.png").toString("base64"),
          w,
        ],
      )
      fs.writeFileSync(
        "public/journey/classroom" + (w === 768 ? "-small" : "") + ".webp",
        Buffer.from(data, "base64"),
      )
    }
  } finally {
    await b.close()
  }
})()
