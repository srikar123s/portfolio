const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
process.env.PLAYWRIGHT_BROWSERS_PATH ||= path.resolve(".tmp-phase9/browsers")
const { chromium } = require(process.env.PLAYWRIGHT_PATH || path.resolve(".tmp-phase9/tools/node_modules/playwright"))
const output = process.env.EXHIBITION_EVIDENCE || ".tmp-exhibition/evidence"
const speed = process.argv[2]
const axeSource = path.resolve(".tmp-phase9/tools/node_modules/axe-core/axe.min.js")
const testLinks = process.argv.includes("links")
fs.mkdirSync(output, { recursive: true })

async function landmarks(page) {
  return page.evaluate(() => {
    const ids = ["intro","akshara","happy-valley","vit-vellore","skills","agronexus",
      "agro-horizon","terrain","terrain-end","caption-craft","workspace-return",
      "projects","milestones","gallery-door","next"]
    return Object.fromEntries(ids.map(id => {
      const el = document.getElementById(id)
      return [id, Math.max(0, Math.ceil(scrollY + el.getBoundingClientRect().top - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0)))]
    }))
  })
}

async function jump(page, y) {
  await page.evaluate(y => scrollTo({top: y, behavior: "instant"}), y)
}
async function screenshot(page, name, stage) {
  await page.screenshot({path: output + "/" + name + "-" + stage + ".jpg", type: "jpeg", quality: 91})
}

async function inspect(page, name, base) {
  const marks = await landmarks(page)
  const motion = page.locator(".engineering-exhibition")
  const placed = async (id, act) => {
    await jump(page, marks[id] + 4)
    await page.waitForFunction(act => document.querySelector(".engineering-exhibition").dataset.act === act, act)
  }
  await placed("projects", "projects")
  await page.locator(".exhibition-room > img").evaluate(img => img.decode())
  await page.locator(".exhibition-window > img").evaluate(img => img.decode())
  await screenshot(page, name, "projects")
  const category = page.getByLabel("Category", {exact: true})
  const project = page.getByLabel("Project", {exact: true})
  const projects = new Set()
  const exhibit = page.getByRole("dialog", {name: "Project exhibit"})
  for (const group of ["ai", "software", "emerging", "research"]) {
    await category.selectOption(group)
    for (const {value} of await project.locator("option").evaluateAll(options => options.map(({value}) => ({value})))) {
      await project.selectOption(value)
      const opener = page.getByRole("button", {name: "View exhibit"})
      await opener.focus()
      await page.keyboard.press("Enter")
      await exhibit.waitFor()
      assert.equal(await exhibit.getByRole("link", {name: "Full case study"}).getAttribute("href"), "/projects/" + value)
      assert.match(await exhibit.getByRole("link", {name: "Source code"}).getAttribute("href"), /^https:\/\/github\.com\/srikar123s\//i)
      assert.equal(await exhibit.locator(".exhibition-project-facts dt").count(), 4)
      if (value === "multi-hazard-prediction-system") await screenshot(page, name, "exhibit-details")
      await page.keyboard.press("Escape")
      await exhibit.waitFor({state: "hidden"})
      assert.equal(await opener.evaluate(el => el === document.activeElement), true)
      assert.equal(await motion.getAttribute("data-act"), "projects")
      projects.add(value)
    }
  }
  assert.equal(projects.size, 15)
  assert.equal([...projects].some(value => /saber/i.test(value)), false)
  await placed("milestones", "milestones")
  await screenshot(page, name, "milestones")
  await page.getByRole("button", {name: "Browse milestone records"}).click()
  const milestones = page.getByRole("dialog", {name: "Milestone records"})
  await milestones.waitFor()
  await milestones.getByRole("button", {name: "View publication record"}).click()
  await page.getByRole("link", {name: "Open public-safe excerpt"}).waitFor()
  await screenshot(page, name, "publication")
  await page.keyboard.press("Escape")
  await milestones.getByRole("button", {name: "Close", exact: true}).click()
  await placed("gallery-door", "door")
  await jump(page, marks["gallery-door"] + (marks.next - marks["gallery-door"]) * .32)
  await page.waitForFunction(() => document.querySelector(".exhibition-frame")?.dataset.shot === "threshold")
  await screenshot(page, name, "door")
  await placed("next", "closing")
  await page.waitForFunction(() => document.querySelector(".exhibition-frame")?.dataset.shot === "horizon")
  await page.locator(".exhibition-portrait img").evaluate(img => img.decode())
  await screenshot(page, name, "closing")
  assert.equal(await page.locator("#next-title").innerText(), "A story still in progress.")
  assert.match(await page.locator(".exhibit-closing a[href^='mailto:']").getAttribute("href"), /^mailto:/)
  assert.match(await page.locator(".exhibit-closing a[href*='linkedin']").getAttribute("href"), /linkedin\.com\/in/)
  assert.equal(await page.locator(".exhibit-closing a[href*='github']").getAttribute("href"), "https://github.com/srikar123s")
  assert.equal(await page.locator(".exhibit-closing a[href$='.pdf']").getAttribute("href"), "/Srikar-Yalamarthi.pdf")
  await contextClipboard(page, base)
  await placed("projects", "projects")
  await jump(page, marks["vit-vellore"] + 45)
  await page.waitForFunction(() => document.querySelector(".journey-book").dataset.scene === "vit-vellore")
  await page.goto(base + "/journey#next")
  await page.locator("#next-title").waitFor()
  return [...projects]
}

async function contextClipboard(page, base) {
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"], {origin:base})
  await page.getByRole("button", {name:"Copy email address", exact:true}).click()
  await page.locator(".exhibit-closing .copy-status").getByText("Copied to clipboard.").waitFor()
  const email = (await page.locator(".exhibit-closing a[href^='mailto:']").getAttribute("href")).slice(7)
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), email)
}

async function audit(page, base) {
  const findings = {}
  for (const id of ["projects", "milestones", "next"]) {
    await page.goto(base + "/journey#" + id)
    await page.waitForFunction(id => document.querySelector(".engineering-exhibition")?.dataset.act === (id === "next" ? "closing" : id), id)
    await page.addScriptTag({path: axeSource})
    const report = await page.evaluate(async () => {
      const results = await axe.run(".engineering-exhibition", { runOnly: {type:"tag",values:["wcag2a","wcag2aa","wcag21aa"]} })
      return results.violations.map(({id,impact,nodes}) => ({id,impact,nodes:nodes.map(node=>node.target)}))
    })
    findings[id] = report
  }
  return findings
}

async function record(page, context, name, base) {
  await page.goto(base + (speed === "exhibition" ? "/journey#projects" : "/journey#intro"))
  await page.locator("#next").waitFor({state: "attached"})
  await page.evaluate(() => document.fonts.ready)
  const map = await landmarks(page)
  const timings = await page.evaluate(async ({marks, speed}) => {
    const keys = ["intro","akshara","happy-valley","vit-vellore","skills","agronexus","agro-horizon",
      "terrain","terrain-end","caption-craft","workspace-return","projects","milestones","gallery-door","next"]
    const duration = [1100,1200,1200,1300,1850,5300,950,7000,1000,7600,900,2600,2200,4900]
    const pace = speed === "slow" ? 1.22 : speed === "rapid" ? .33 : 1
    const times = [], owners = new Set()
    const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
    function move(from, to, ms, measure) {
      return new Promise(resolve => {
        let start, previous
        function paint(t) {
          start ??= t
          if (measure && previous !== undefined) times.push(t - previous)
          previous = t
          const p = Math.min(1, (t - start) / ms)
          scrollTo({top: from + (to - from) * p, behavior:"instant"})
          const court = document.querySelector(".engineering-exhibition")
          if (court.hasAttribute("data-entered")) owners.add(court.dataset.act)
          if (p < 1) requestAnimationFrame(paint)
          else resolve()
        }
        requestAnimationFrame(paint)
      })
    }
    await wait(450)
    const first = speed === "exhibition" ? keys.indexOf("projects") : 0
    if(first) await move(marks.projects, marks.projects, 450, false)
    for(let i=first; i<keys.length-1;i++){
      await move(marks[keys[i]], marks[keys[i+1]], duration[i]*pace, i>=11)
    }
    await wait(speed === "exhibition" ? 1800 : 850)
    for(let i=keys.length-2;i>=first;i--){
      await move(marks[keys[i+1]], marks[keys[i]], duration[i]*pace*.7, false)
    }
    await wait(350)
    times.sort((a,b)=>a-b)
    return {owners:[...owners], count:times.length, p95:times[Math.floor(times.length*.95)], max:times.at(-1), over40:times.filter(x=>x>40).length}
  }, {marks:map,speed})
  assert.deepEqual(timings.owners, ["projects","milestones","door","closing"])
  const video = page.video()
  await context.close()
  await video.saveAs(output + "/" + name + "-" + speed + ".webm")
  await video.delete()
  return timings
}

async function interaction(page, context, name, base) {
  await page.goto(base + "/journey#projects")
  await page.getByLabel("Category", {exact:true}).selectOption("research")
  await page.getByLabel("Project", {exact:true}).selectOption("multi-hazard-prediction-system")
  const activate = locator => name === "mobile" ? locator.tap() : locator.click()
  await activate(page.getByRole("button", {name:"View exhibit"}))
  await page.waitForTimeout(1700)
  await activate(page.getByRole("dialog", {name:"Project exhibit"}).getByRole("button", {name:"Close"}))
  await activate(page.getByRole("link", {name:"Skip to closing"}))
  await page.locator("#next-title").waitFor()
  await page.waitForTimeout(1300)
  const video = page.video()
  await context.close()
  await video.saveAs(output + "/" + name + "-interaction.webm")
  await video.delete()
}

;(async () => {
  const { preview } = await import("vite")
  const server = await preview({build: {outDir: ".tmp-exhibition/build"}, preview: {host: "127.0.0.1", port: 0}})
  const base = "http://127.0.0.1:" + server.httpServer.address().port
  const browser = await chromium.launch({channel: "chrome",args:["--no-proxy-server"]})
  const report = { browser: browser.version() }
  try {
    const capture = ["slow","normal","rapid","interaction","exhibition"].includes(speed)
    for (const [name, viewport] of Object.entries({desktop:{width:1440,height:900},mobile:{width:390,height:844}})) {
      if (process.env.ONLY && name !== process.env.ONLY) continue
      const mobile = name === "mobile"
      const context = await browser.newContext({viewport, isMobile:mobile, hasTouch:mobile,
        ...(capture ? {recordVideo:{dir:output+"/raw",size:viewport}} : {})})
      const page = await context.newPage()
      const errors = []
      page.on("pageerror", error => errors.push(error.message))
      page.setDefaultTimeout(12000)
      if (speed === "interaction") await interaction(page, context, name, base)
      else if (speed === "axe") { report[name] = await audit(page, base); await context.close() }
      else if (capture) report[name] = await record(page, context, name, base)
      else {
        await page.goto(base + "/journey#projects")
        await page.locator(".engineering-exhibition").waitFor()
        if (!await page.getByLabel("Project", {exact:true}).isVisible()) {
          console.log(await page.locator(".engineering-exhibition").evaluate(el=>({act:el.dataset.act,y:scrollY,hash:location.hash,selectors:[...el.querySelectorAll("select")].map(select=>select.outerHTML)})))
          await screenshot(page, name, "debug")
        }
        await page.getByLabel("Project", {exact:true}).waitFor()
        report[name] = await inspect(page, name, base)
        await context.close()
      }
      assert.deepEqual(errors, [])
    }
    if (testLinks) {
      const page = await browser.newPage({reducedMotion:"reduce"})
      const requests = []
      page.on("request", request => requests.push(request.url()))
      await page.goto(base + "/journey#next")
      await page.locator("#next-title").waitFor()
      assert.equal(await page.locator(".exhibition-frame").count(), 0)
      assert.equal(requests.some(url => /exhibition\/room/.test(url)), false)
      await page.goto(base + "/")
      await page.locator("main").waitFor()
      await page.goto(base + "/work")
      await page.locator("main").waitFor()
      const resume = await page.locator("a[download]").first().getAttribute("href")
      assert.equal(resume, "/Srikar-Yalamarthi.pdf")
      const body = await (await page.request.get(base + resume)).body()
      assert.ok(body.equals(fs.readFileSync("public/Srikar-Yalamarthi.pdf")))
      await page.goto(base + "/projects")
      await page.locator("a[href^='/projects/']").first().waitFor()
      const paths = await page.locator("a[href^='/projects/']").evaluateAll(nodes => [...new Set(nodes.map(el => el.getAttribute("href")))])
      assert.equal(paths.length, 15)
      for (const route of paths) {
        const response = await page.goto(base + route)
        const title = await page.getByRole("heading", {level:1}).textContent()
        assert.ok(response.ok() && title && !/not found|saber.?ids/i.test(title), route)
      }
      report.links = paths
      await page.close()
    }
    fs.writeFileSync(output + "/" + (speed || "checks") + "-report.json", JSON.stringify(report, null, 2))
    console.log(JSON.stringify(report))
  } finally {
    await browser.close()
    server.httpServer.close()
  }
})().catch(error => { console.error(error); process.exitCode = 1 })
