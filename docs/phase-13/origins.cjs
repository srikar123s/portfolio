// Fully intercepted browser rehearsal on a reserved, unroutable name.

const { chromium } = require(
  require("path").resolve(".tmp-phase9/tools/node_modules/playwright"),
)

const fs = require("fs"),
  path = require("path"),
  assert = require("node:assert/strict")

const origin = "https://example.invalid"

const out = {}
;(async () => {
  const b = await chromium.launch({ channel: "chrome" })

  try {
    for (const name of ["indexing", "after"]) {
      const d = path.resolve(".tmp-phase13", name)

      const p = await b.newPage()

      await p.route("**/*", (route) => {
        const url = new URL(route.request().url())

        if (url.origin !== origin) return route.abort()

        const file = path.resolve(d, "." + decodeURIComponent(url.pathname))

        return route.fulfill({
          path:
            file.startsWith(d + path.sep) &&
            fs.existsSync(file) &&
            fs.statSync(file).isFile()
              ? file
              : path.join(d, "index.html"),
        })
      })

      const results = []

      out[name] = results

      const routes = [
        "/",

        "/journey",

        "/work",

        "/projects",

        ...require("./release-manifest.json").projectIds.map(
          (id) => "/projects/" + id,
        ),

        "/projects/unlisted",

        "/missing",
      ]

      if (name === "indexing") {
        const urls = [
          ...fs

            .readFileSync(path.join(d, "sitemap.xml"), "utf8")

            .matchAll(/<loc>([^<]+)/g),
        ].map((m) => m[1])

        assert.deepEqual(
          urls.sort(),

          routes

            .slice(0, 19)

            .map((r) => origin + r)

            .sort(),
        )
      } else assert.ok(!fs.existsSync(path.join(d, "sitemap.xml")))

      for (const [i, route] of routes.entries()) {
        await p.goto(origin + route + "?evidence=local")

        await p.locator("main").first().waitFor()

        await p.waitForTimeout(120)

        const row = await p.evaluate(() => ({
          path: location.pathname,

          canonical:
            document.querySelector('link[rel="canonical"]')?.href ?? null,

          title: document.title,

          robots:
            document.querySelector('meta[name="robots"]')?.content ?? null,
        }))

        results.push(row)

        assert.equal(
          row.canonical,

          name === "indexing" && i < 19 ? origin + route : null,
        )

        if (name === "after") assert.match(row.robots, /noindex/)
      }

      await p.close()
    }
  } finally {
    await b.close()

    fs.writeFileSync(
      "docs/phase-13/after/indexing.json",

      JSON.stringify(out, null, 2),
    )
  }
})().catch((e) => {
  console.error(e)

  process.exitCode = 1
})
