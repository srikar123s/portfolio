// Identical startup window, plus diagnostic-only counterfactuals on the old build.

const fs = require("node:fs"),
  path = require("node:path")

const { chromium } = require(
  path.resolve(
    process.env.QA_TOOLS || ".tmp-phase9/tools/node_modules",

    "playwright",
  ),
)

const variant = process.argv[2] || "after"
;(async () => {
  const { preview } = await import("vite")

  const server = await preview({
    build: {
      outDir:
        process.env.QA_BUILD ||
        ".tmp-phase13/" + (variant === "diagnose" ? "before" : "after"),
    },

    preview: { host: "127.0.0.1", port: 0 },
  })

  const b = await chromium.launch({
    channel: "chrome",

    args: ["--disable-webgl", "--no-proxy-server"],
  })

  const data = {}

  try {
    for (const [label, css] of Object.entries({
      cold: "",

      trial3: "",

      trial4: "",

      trial5: "",

      trial6: "",

      repeat: "",

      ...(variant === "diagnose"
        ? {
            noImages: "img{visibility:hidden!important}",

            heroOnly: ".journey-spread ~ *{display:none!important}",

            plainType: "*{font-family:Arial!important}",

            noBalance: "*{text-wrap:wrap!important}",

            noAudio: "audio,video,dialog{display:none!important}",
          }
        : {}),
    })) {
      const p = await b.newPage({ viewport: { width: 1440, height: 900 } })

      if (css)
        await p.addInitScript(
          (css) =>
            document.addEventListener(
              "readystatechange",

              () => {
                if (document.head) {
                  const el = document.createElement("style")

                  el.textContent = css

                  document.head.append(el)
                }
              },

              { once: true },
            ),

          css,
        )

      const c = await p.context().newCDPSession(p),
        events = []

      c.on("Tracing.dataCollected", ({ value }) => events.push(...value))

      await c.send("Tracing.start", {
        categories:
          "devtools.timeline,blink.user_timing,disabled-by-default-devtools.timeline,disabled-by-default-devtools.timeline.stack,v8,loading",
      })

      await p.goto(
        "http://127.0.0.1:" + server.httpServer.address().port + "/journey",
      )

      await p.locator("main").waitFor()

      await p.evaluate(() => document.fonts.ready)

      await p.waitForTimeout(1300)

      const done = new Promise((r) => c.once("Tracing.tracingComplete", r))

      await c.send("Tracing.end")

      await done

      const main = events.filter(
        (e) => e.name === "thread_name" && e.args.name === "CrRendererMain",
      )

      const rows = events.filter(
        (e) => e.dur && main.some((m) => m.pid === e.pid && m.tid === e.tid),
      )

      const total = {}

      for (const e of events.filter(
        (e) =>
          e.dur &&
          /Layout$|Decode Image|RasterTask|CompileScript|EvaluateScript|FunctionCall|UpdateLayoutTree|Shader|Paint$|FireAnimationFrame|Upload/.test(
            e.name,
          ),
      ))
        total[e.name] =
          Math.round(((total[e.name] || 0) + e.dur / 1000) * 10) / 10

      const summary = rows

        .filter((e) => e.dur >= 5000)

        .sort((a, b) => b.dur - a.dur)

        .slice(0, 30)

        .map((e) => [
          e.name,

          +(e.dur / 1000).toFixed(1),

          e.args?.beginData?.dirtyObjects,

          e.args?.data?.functionName,

          e.args?.beginData?.stackTrace?.slice(0, 2),
        ])

      data[label] = { total, summary }

      if (label === "cold")
        fs.writeFileSync(
          ".tmp-phase13/" + variant + ".json.gz",

          require("zlib").gzipSync(JSON.stringify({ traceEvents: events })),
        )

      console.log(label, summary.slice(0, 6))

      await p.close()
    }
  } finally {
    fs.writeFileSync(
      "docs/phase-13/" + variant + "/trace.json",

      JSON.stringify(data, null, 2),
    )

    await b.close()

    server.httpServer.close()
  }
})().catch((e) => {
  console.error(e)

  process.exitCode = 1
})
