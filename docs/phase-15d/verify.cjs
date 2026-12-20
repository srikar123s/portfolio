const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
process.env.PLAYWRIGHT_BROWSERS_PATH ||= path.resolve(".tmp-phase9/browsers")
const { chromium } = require(path.resolve(".tmp-phase9/tools/node_modules/playwright"))

const out = ".tmp-phase15d/qa"
const ids = ["intro", "workspace", "origins", "akshara", "happy-valley", "education", "vit-vellore", "library", "skills"]
const campus = {origins:"akshara",akshara:"akshara","happy-valley":"happy-valley",education:"vit-gate","vit-vellore":"vit-block",library:"library"}
const report = { checks: [], timings: [], browsers: {}, errors: [] }
const check = (name, value) => {
  report.checks.push({ name, passed: Boolean(value) })
  assert.ok(value, name)
}

async function goto(page, base, hash = "") {
  await page.goto(base + "/journey" + hash, { waitUntil: "domcontentloaded" })
  await page.locator("#skills").waitFor({state:"attached"})
  await page.evaluate(() => document.fonts.ready)
}

async function marks(page) {
  return page.evaluate(ids => ids.map(id => {
    const element = document.getElementById(id)
    return scrollY + element.getBoundingClientRect().top - (parseFloat(getComputedStyle(element).scrollMarginTop) || 0)
  }), ids)
}

async function go(page, y, ms = 0) {
  await page.evaluate(async ({ y, ms }) => {
    if (!ms) { scrollTo(0, y); return }
    const from = scrollY
    const t0 = performance.now()
    await new Promise(resolve => {
      function frame(t) {
        const step = Math.min(1, (t-t0)/ms)
        scrollTo(0, from + (y-from)*step*step*(3-2*step))
        if (step < 1) requestAnimationFrame(frame)
        else resolve()
      }
      requestAnimationFrame(frame)
    })
  }, {y,ms})
  await page.waitForTimeout(280)
}

async function state(page) {
  return page.evaluate(() => {
    const years = document.querySelector(".early-years")
    const film = document.querySelector(".campus-film")
    const visible = [...years.querySelectorAll(".opening-copy")].filter(e => Number(getComputedStyle(e).opacity) > .045 && !e.inert)
      .map(e => ({
        id: e.closest("section").id,
        title: e.querySelector("h2,h3").getBoundingClientRect().toJSON(),
        actions: e.querySelector(".journey-actions,.academic-jumps")?.getBoundingClientRect().toJSON(),
      }))
    return {visible, current: years.dataset.openingShot, image: film?.dataset.shot,
      turning: film?.dataset.turning, stage: years.querySelector(".film-stage")?.dataset.shot,
      header: document.querySelector(".journey-header").getBoundingClientRect().bottom,
      y: scrollY, width: document.documentElement.scrollWidth }
  })
}

const sizes = {
  desktop:{viewport:{width:1440,height:900}},
  mobile:{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2},
  tablet:{viewport:{width:820,height:1180},hasTouch:true},
}
const anchors = {0:"intro",1:"workspace",2:"origins",3:"akshara",4:"happy-valley",5:"education",6:"vit-vellore",7:"library"}

async function poses(browser, base, baseline, name) {
  const same = name === "desktop" || name === "mobile"
  if (same) {
    const older = await browser.newPage(sizes[name])
    await goto(older, baseline, "#akshara")
    const y = await marks(older)
    await go(older, y[3]+(y[4]-y[3])*.83)
    await older.screenshot({path:out+"/"+name+"-before-turn.jpg",quality:90,scale:"css"})
    await older.close()
  }
  const p = await browser.newPage(sizes[name])
  p.on("pageerror", e=>report.errors.push(e.message))
  await goto(p, base)
  const y = await marks(p)
  check(name+" anchors in order", y.every((v,i)=>i===0||v>y[i-1]))
  for (let i=0;i<8;i++) {
    const direct = Math.ceil(y[i])
    await go(p,direct)
    const a = await state(p)
    check(name+" "+ids[i]+" owns its heading",
      a.visible.length===1 && a.visible[0].id===anchors[i]
      && a.visible[0].title.top>=a.header && a.visible[0].title.bottom<=sizes[name].viewport.height)
    if (i>=2) check(name+" "+ids[i]+" matches the visible media", a.image===campus[ids[i]])
    if (i>=2) {
      await go(p, y[i]+(y[i+1]-y[i])*.45)
      const mid=await state(p)
      check(name+" "+ids[i]+" has a stable reading position",
        mid.visible.length===1 && mid.visible[0].id===ids[i] && Math.abs(mid.visible[0].title.top-a.visible[0].title.top)<3)
    }
    if(same) {
      await go(p,direct)
      await p.screenshot({path:out+"/"+name+"-"+ids[i]+".jpg",quality:91,scale:"css"})
    }
    if (i>=3&&i<=6) {
      const edge=y[i]+(y[i+1]-y[i])*.83
      await go(p,edge)
      const middle=await state(p)
      check(name+" "+ids[i]+" transition leaves the title clear", middle.visible.length===0 && middle.turning==="true")
      await go(p,Math.ceil(y[i+1]))
      await go(p,edge)
      assert.deepEqual(await state(p),middle)
      if (same) await p.screenshot({path:out+"/"+name+"-turn-"+ids[i]+".jpg",quality:90,scale:"css"})
    }
  }
  check(name+" no horizontal overflow", (await state(p)).width===sizes[name].viewport.width)
  await p.close()
}

async function record(browser, base, name) {
  const context=await browser.newContext({...sizes[name],recordVideo:{dir:out+"/raw",size:sizes[name].viewport}})
  const p=await context.newPage()
  p.on("pageerror",e=>report.errors.push(e.message))
  const video=p.video()
  const events=[]
  try {
    await goto(p,base)
    await p.locator(".portrait-video[data-ready=true]").waitFor()
    const y=await marks(p)
    const start=Date.now()
    const waits=[2800,1200,1350,2300,1600,1200,2650,1200,650]
    const travel=[0,1420,2400,1050,1630,1470,1300,1300,1180]
    for(let i=0;i<ids.length;i++){
      if(i) await go(p,Math.ceil(y[i]),travel[i])
      await p.waitForTimeout(waits[i])
      const a=await state(p)
      events.push([ids[i], Date.now()-start, a.current, a.image, a.visible.map(v=>v.id)])
    }
    for (let i=7;i>=0;i--) {
      await go(p,Math.ceil(y[i]),i===1?1300:940)
      await p.waitForTimeout(i===0?900:430)
      events.push(["return "+ids[i], Date.now()-start, (await state(p)).visible.map(v=>v.id)])
    }
  } finally{
    await context.close()
    await video.saveAs(out+"/"+name+"-continuity.webm")
    await video.delete()
    fs.writeFileSync(out+"/"+name+"-film.json",JSON.stringify(events,null,2))
  }
}

async function fallbacks(browser,base) {
  const reduced=await browser.newPage({...sizes.mobile,reducedMotion:"reduce"})
  const resources=[]
  reduced.on("request",r=>resources.push(r.url()))
  await goto(reduced,base,"#happy-valley")
  await reduced.locator("#happy-valley .campus-photo").evaluate(img=>img.decode())
  check("reduced motion preserves all school dates and original photos",
    await reduced.locator("#happy-valley .academic-period").isVisible() &&
    await reduced.locator("#happy-valley .campus-photo").isVisible() &&
    await reduced.locator("#education .campus-photo").count()===1)
  check("reduced motion makes no video requests",!resources.some(url=>/\/journey\/.*\.(webm|mp4)$/.test(url)))
  await reduced.close()

  const camera=await browser.newPage(sizes.desktop)
  await camera.route("**/journey/education/*.{mp4,webm}",r=>r.abort())
  await goto(camera,base,"#vit-vellore")
  await camera.waitForFunction(()=>document.querySelector(".campus-layer-vit-block[data-layer=current] .campus-photo")?.naturalWidth>0)
  check("unavailable video keeps the M.G.R. photograph and degree", (await state(camera)).visible.some(v=>v.id==="vit-vellore") &&
    !await camera.locator(".campus-layer-vit-block video[data-ready=true]").count())
  await camera.getByRole("link",{name:"Continue to the study desk"}).focus()
  await camera.keyboard.press("Enter")
  await camera.waitForFunction(()=>document.querySelector(".early-years")?.dataset.openingShot==="library")
  check("linked reading stops work from the keyboard",await camera.locator("#library .opening-copy").evaluate(el=>!el.inert))
  const work=[]
  camera.on("request",r=>work.push(r.url()))
  await camera.goto(base+"/work")
  await camera.locator("main").waitFor()
  check("Work excludes Journey media",!work.some(url=>url.includes("/journey/")))
  await camera.close()
}


async function directEntry(browser, base) {
  const page = await browser.newPage(sizes.mobile)
  for (const id of ids.slice(1, -1)) {
    await page.goto(base + "/journey?entry=" + id + "#" + id, {waitUntil:"domcontentloaded"})
    await page.waitForFunction(({id, plate}) => {
      const years = document.querySelector(".early-years")
      const copy = document.querySelector("#" + id + " .opening-copy")
      return years?.dataset.openingShot === id && copy && !copy.inert &&
        (!plate || years.querySelector(".campus-film")?.dataset.shot === plate)
    }, {id, plate:campus[id]})
    const current = await state(page)
    check("phone direct entry " + id, current.visible[0]?.id === id &&
      (!campus[id] || current.image === campus[id]))
  }
  await goto(page, base, "#akshara")
  await page.getByRole("button", {name:"Pause scene", exact:true}).waitFor()
  await page.getByRole("button", {name:"Show photo", exact:true}).tap()
  const layer = page.locator(".campus-layer-akshara[data-layer=current]")
  check("touch Show photo restores the original photo", await layer.locator(".campus-photo-credit").isVisible())
  check("touch Show photo returns focus to playback", await page.getByRole("button", {name:"Play scene",exact:true})
    .evaluate(button => button === document.activeElement))
  await page.getByRole("button", {name:"Play scene", exact:true}).tap()
  await page.getByRole("button", {name:"Pause scene", exact:true}).waitFor()
  check("touch Play scene resumes the loop", await layer.locator("video").evaluate(video=>video.loop && !video.paused))
  const y = await marks(page)
  await go(page, y[1] + (y[2]-y[1]) * .42)
  check("the approved school photograph appears inside the physical frame during the approach",
    await page.locator(".window-mask").evaluate(windowMask =>
      getComputedStyle(windowMask).visibility==="visible" &&
      windowMask.querySelector(".campus-photo")?.naturalWidth>0))
  await page.screenshot({path:out+"/mobile-memory-frame.jpg",quality:91,scale:"css"})
  await page.close()
}

;(async()=>{
  const {preview}=await import("vite")
  const candidate=await preview({build:{outDir:".tmp-phase15d/candidate"},preview:{host:"127.0.0.1", port:0}})
  const baseline=await preview({build:{outDir:".tmp-phase15b/4k-build"},preview:{host:"127.0.0.1", port:0}})
  const url=s=>"http://127.0.0.1:"+s.httpServer.address().port
  const browser=await chromium.launch({channel:"chrome",args:["--disable-webgl","--no-proxy-server"]})
  report.browsers.chrome=browser.version()
  try {
    const mode=process.argv[2]
    if(mode==="record") for(const name of ["desktop","mobile"]) await record(browser,url(candidate),name)
    else if(mode==="direct") await directEntry(browser,url(candidate))
    else {
      for(const name of (mode ? [mode] : Object.keys(sizes)))await poses(browser,url(candidate),url(baseline),name)
      await fallbacks(browser,url(candidate))
      check("zero uncaught page exceptions", report.errors.length===0)
    }
  } finally {
    fs.writeFileSync(out+"/"+(process.argv[2]||"checks")+".json",JSON.stringify(report,null,2))
    console.log(report.checks.length,report.errors)
    await browser.close();candidate.httpServer.close();baseline.httpServer.close()
  }
})().catch(e=>{console.error(e);process.exitCode=1})

