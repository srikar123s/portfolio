
const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
process.env.PLAYWRIGHT_BROWSERS_PATH ||= path.resolve(".tmp-phase9/browsers")
const { chromium } = require(path.resolve(".tmp-phase9/tools/node_modules/playwright"))

const out = ".tmp-phase16/qa"
const stops = ["library", "skills", "skill-terrain", "skill-web", "skill-speech", "monitor", "agronexus", "agro-method"]
const sizes = {
  desktop: {viewport:{width:1440,height:900}},
  phone: {viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true},
  tablet: {viewport:{width:820,height:1180},hasTouch:true},
  smallPhone: {viewport:{width:360,height:740},deviceScaleFactor:2,isMobile:true,hasTouch:true},
}
const mode = process.argv[2] || "verify"
const report = {checks:[],errors:[],frames:[],performance:[]}
function check(name, outcome) {
  report.checks.push({name,passed:Boolean(outcome)})
  assert.ok(outcome,name)
}
function listen(page) {
  page.on("pageerror", error=>report.errors.push(error.message))
}

async function go(page, y, ms = 0) {
  await page.evaluate(async ({y,ms})=>{
    const from=scrollY
    if (!ms) {scrollTo(0,y);return}
    const start=performance.now()
    await new Promise(resolve=>{
      function frame(now) {
        const p=Math.min(1,(now-start)/ms)
        scrollTo(0,from+(y-from)*p*p*(3-2*p))
        if(p<1) requestAnimationFrame(frame)
        else resolve()
      }
      requestAnimationFrame(frame)
    })
  },{y,ms})
  await page.waitForTimeout(ms ? 120 : 280)
}

async function positions(page) {
  return page.evaluate(ids=>ids.map(id=>{
    const element=document.getElementById(id)
    return Math.ceil(scrollY+element.getBoundingClientRect().top-(parseFloat(getComputedStyle(element).scrollMarginTop)||0))
  }), stops)
}

async function open(page, site, hash="library") {
  await page.goto(site+"/journey#"+hash,{waitUntil:"domcontentloaded"})
  await page.locator("#agro-method").waitFor({state:"attached"})
  await page.evaluate(()=>document.fonts.ready)
  await page.waitForTimeout(280)
}

async function state(page) {
  return page.evaluate(()=>{
    const room=document.querySelector(".creator-visual")
    const aperture=room?.querySelector(".creator-aperture")
    const title=[...document.querySelectorAll("#skills .studio-reading")].filter(e=>!e.inert&&+getComputedStyle(e).opacity>.05)
      .map(e=>{
        const rect=e.querySelector("h2,h3").getBoundingClientRect()
        return {id:e.closest(".creator-skills li,#monitor,#skills").id,top:rect.top,bottom:rect.bottom}
      }).filter(rect=>rect.bottom>0 && rect.top<innerHeight)
    return {
      view:aperture?.dataset.studioView, shot:aperture?.dataset.shot,
      entering:room?.dataset.studioEntering, visible:room?.dataset.studioVisible,
      waiting:room?.dataset.studioWaiting,
      scale:aperture?.style.getPropertyValue("--creator-scale"),
      inset:aperture?.style.getPropertyValue("--farm-inset"),
      screenOpen:aperture?.style.getPropertyValue("--studio-screen-open"),
      y:scrollY,title,header:document.querySelector(".journey-header").offsetHeight,
      width:document.documentElement.scrollWidth,
    }
  })
}

async function walkthrough(browser, site, baseline, name) {
  const page=await browser.newPage(sizes[name]);listen(page)
  await open(page,site)
  const y=await positions(page)
  check(name+" keeps the end of Chapter 3 clear of studio copy",(await state(page)).title.length===0)
  await go(page, y[1]-Math.round(sizes[name].viewport.height*.43))
  const beforeStudio=await page.evaluate(()=>{
    const plate=document.querySelector(".early-years .film-stage").getBoundingClientRect()
    const pins=[...document.querySelectorAll(".creator-pin")]
    return {held:plate.bottom>=innerHeight-1, pins:pins.some(el=>getComputedStyle(el).visibility==="visible")}
  })
  check(name+" holds the study plate until the doorway arrives",beforeStudio.held && !beforeStudio.pins)
  const key = y[1]-Math.round(sizes[name].viewport.height*.11)
  await go(page,key)
  let frame=await state(page)
  report.frames.push({name,stop:"entry",...frame})
  check(name+" uses the doorway handoff before the studio title",frame.entering==="true" && frame.title.length===0)
  if(name!=="tablet")await page.screenshot({path:out+"/"+name+"-entry.jpg",quality:90,scale:"css"})
  for(let i=1;i<y.length;i++){
    await go(page,y[i])
    frame=await state(page)
    report.frames.push({name,stop:stops[i],...frame})
    if(i<6)check(name+" frames "+stops[i],
      frame.title.length===1 && frame.title[0].id===stops[i] &&
      frame.title[0].top>=frame.header && frame.title[0].bottom<=sizes[name].viewport.height)
    if(i<6)check(name+" pairs the copy with "+stops[i],frame.view===stops[i])
    if(i===1 && name.toLowerCase().includes("phone")) {
      const layout=await page.evaluate(()=>{
        const label=document.querySelector(".creator-heading .journey-chapter-label")
        const photo=document.querySelector(".creator-frame .creator-desk")
        const toggle=document.querySelector(".creator-heading .studio-motion-toggle")
        return {
          label:label.getBoundingClientRect().top,
          photo:photo.getBoundingClientRect().bottom,
          toggle:toggle.getBoundingClientRect().bottom,
        }
      })
      report.frames.push({name, stop:"mobile safe areas", ...layout})
      if(mode==="smallPhone") await page.screenshot({path:out+"/smallPhone-skills.jpg",quality:90,scale:"css"})
      check(name+" separates the hot spots from the copy and keeps the pause control visible",
        layout.label>=layout.photo-3 && layout.toggle<=sizes[name].viewport.height)
    }
    if(i>=6)check(name+" keeps the original field view at "+stops[i],
      frame.title.length===0 && frame.shot==="field")
    if(name!=="tablet")await page.screenshot({path:out+"/"+name+"-"+stops[i]+".jpg",quality:90,scale:"css"})
  }
  await go(page, y[5]+Math.round((y[6]-y[5])*.42))
  check(name+" clears the studio caption before the AgroNexus heading enters", (await state(page)).title.length===0)
  const samples=[key,y[2]+63,y[4]+Math.round((y[5]-y[4])*.84),y[5]+Math.round((y[6]-y[5])*.65)]
  for(const point of samples){
    await go(page,0)
    await go(page,point)
    const forward=await state(page)
    await go(page,y[7])
    await go(page,point)
    assert.deepEqual(await state(page),forward, name+" same state after reverse or jump "+point)
    check(name+" reversible "+point,true)
  }
  check(name+" has no horizontal overflow",(await state(page)).width===sizes[name].viewport.width)
  await page.close()
  if(name!=="tablet"){
    const older=await browser.newPage(sizes[name])
    await open(older,baseline,"skills")
    await older.screenshot({path:out+"/"+name+"-before.jpg",quality:90,scale:"css"})
    await older.close()
  }
}

async function interactions(browser,site) {
  const page=await browser.newPage(sizes.phone);listen(page)
  await open(page,site,"skills")
  const pins = page.locator("button.creator-pin")
  check("three anchored workspace controls",await pins.count()===3)
  check("each phone hotspot retains a 44 pixel touch target",
    await pins.evaluateAll(items=>items.every(item=>{
      const dims=item.getBoundingClientRect()
      return dims.width>=43.5 && dims.height>=43.5
    })))
  await pins.nth(1).tap()
  const dialog=page.getByRole("dialog")
  await dialog.waitFor()
  check("touch opens the laptop evidence", await dialog.getByText("GET /api/products",{exact:true}).isVisible())
  check("project details link to the existing dossier",
    await dialog.getByRole("link",{name:/case study/}).getAttribute("href")==="/projects/crop-connect-v1")
  check("focus enters the modal",await dialog.getByRole("button",{name:"Close"}).evaluate(e=>e===document.activeElement))
  await page.keyboard.press("Tab")
  check("keyboard focus stays inside the modal", await dialog.getByRole("link",{name:/case study/}).evaluate(e=>e===document.activeElement))
  await page.keyboard.press("Escape")
  check("Escape restores hotspot focus",await pins.nth(1).evaluate(e=>e===document.activeElement))
  await page.getByRole("link",{name:"Skills and projects"}).focus()
  await page.keyboard.press("Enter")
  await page.waitForFunction(()=>document.querySelector(".creator-aperture")?.dataset.studioView==="skill-terrain")
  check("keyboard skills link reaches the terrain preview",locationHash(await page.url())==="#skill-terrain")
  await open(page,site,"skill-speech")
  const wave=page.locator(".studio-display .studio-waveform")
  const pause=page.locator("#skill-speech .studio-motion-toggle")
  const motion=()=>wave.evaluate(e=>getComputedStyle(e,"::after").animationPlayState)
  check("the speech playhead animates in its station",await motion()==="running")
  await pause.tap()
  check("screen animation pauses on demand",await motion()==="paused")
  await pause.tap()
  await open(page,site,"agronexus")
  check("scrolling out of the studio suspends screen animation",await motion()==="paused")
  await page.close()

  const fallback=await browser.newPage(sizes.desktop);listen(fallback)
  await fallback.route("**/studio-workstation*.webp",r=>r.abort())
  await open(fallback,site,"skills")
  await fallback.locator(".creator-desk").evaluate(img=>img.decode())
  check("missing studio plate falls back to the earlier approved desk",
    (await fallback.locator(".creator-desk").evaluate(img=>img.currentSrc)).includes("creator-desk"))
  await fallback.close()

  const reduced=await browser.newPage({...sizes.phone,reducedMotion:"reduce"});listen(reduced)
  await open(reduced,site,"skill-terrain")
  check("reduced motion presents readable skills and case studies",
    await reduced.getByRole("heading",{name:"Geospatial modelling"}).isVisible() &&
    !await reduced.locator(".studio-display").count() &&
    await reduced.locator("#skill-speech a[href='/projects/caption-craft']").count()===1)
  await reduced.close()

  const work=await browser.newPage(sizes.desktop)
  const requests=[]
  work.on("request",r=>requests.push(r.url()))
  await work.goto(site+"/work")
  await work.locator("main").waitFor()
  check("the recruiter route requests no studio or Journey media",!requests.some(u=>u.includes("/journey/")))
  await work.close()
}
function locationHash(url) { return new URL(url).hash }

async function accessibility(browser,site) {
  for(const name of ["desktop","phone"]){
    const page=await browser.newPage(sizes[name]);listen(page)
    for(const stop of ["skills","skill-terrain","skill-speech","agronexus"]){
      await open(page,site,stop)
      await page.addScriptTag({path:path.resolve(".tmp-phase9/tools/node_modules/axe-core/axe.min.js")})
      const audit=()=>page.evaluate(async ()=>{
        const result=await window.axe.run(document,{runOnly:{
          type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa","best-practice"]
        }})
        return result.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}))
      })
      assert.deepEqual(await audit(),[],name+" Axe "+stop)
      check(name+" Axe "+stop,true)
      if(stop==="skills"){
        await page.locator(".creator-pin.skill-terrain").click()
        assert.deepEqual(await audit(),[],name+" Axe dialog")
        check(name+" Axe dialog",true)
      }
    }
    await page.close()
  }
}

async function record(browser,site,name) {
  const sizesForName=sizes[name]
  const b=await browser.newContext({...sizesForName,recordVideo:{dir:out+"/raw",size:sizesForName.viewport}})
  const p=await b.newPage();listen(p)
  const video=p.video()
  try{
    await open(p,site)
    const y=await positions(p)
    await p.waitForTimeout(850)
    for(let i=1;i<y.length;i++) {
      await go(p,y[i],i===1?1650:1250)
      await p.waitForTimeout([0,2700,1500,1650,1750,1250,1650,950][i])
      if(i===1){
        const pin=p.locator(".creator-pin.skill-web")
        await pin.click()
        await p.waitForTimeout(1650)
        await p.keyboard.press("Escape")
        await p.waitForTimeout(700)
      }
    }
    for(let i=y.length-2;i>=0;i--){
      await go(p,y[i],1000)
      await p.waitForTimeout(i===0?900:350)
    }
  }finally{
    await b.close()
    await video.saveAs(out+"/"+name+"-studio.webm")
    await video.delete()
  }
}

async function perf(browser,site,label,name) {
  const p=await browser.newPage(sizes[name]);listen(p)
  await p.addInitScript(()=>{
    window.metric={lcp:0,tasks:[],cls:0}
    for(const type of ["largest-contentful-paint","longtask","layout-shift"])
      new PerformanceObserver(list=>list.getEntries().forEach(e=>{
        if(type==="largest-contentful-paint")window.metric.lcp=e.startTime
        if(type==="longtask")window.metric.tasks.push(e.duration)
        if(type==="layout-shift"&&!e.hadRecentInput)window.metric.cls+=e.value
      })).observe({type,buffered:true})
  })
  await open(p,site,"intro")
  await p.waitForTimeout(2500)
  const cold=await p.evaluate(()=>({
    ...window.metric,
    studioMedia:performance.getEntriesByType("resource")
      .filter(e=>/studio-workstation|creator-desk|terrain-elevation/.test(e.name)).map(e=>new URL(e.name).pathname),
  }))
  const y=await positions(p); await go(p,y[0])
  await p.waitForTimeout(500)
  const through=await p.evaluate(async ({start,end})=>{
    const intervals=[]
    for(const reverse of [false,true]){
      const time=[]
      for(let i=0;i<=110;i++){
        time.push(await new Promise(resolve=>requestAnimationFrame(resolve)))
        scrollTo(0,reverse?end-(end-start)*i/110:start+(end-start)*i/110)
      }
      const gaps=time.slice(1).map((t,i)=>t-time[i]).sort((a,b)=>a-b)
      intervals.push({reverse,p95:gaps[104],max:gaps.at(-1)})
    }
    return {intervals,media:performance.getEntriesByType("resource")
      .filter(e=>/studio-workstation|creator-desk|terrain-elevation/.test(e.name))
      .map(e=>({name:new URL(e.name).pathname,bytes:e.transferSize}))}
  },{start:y[0],end:y[6]})
  report.performance.push({label,name,cold,through})
  await p.close()
}

;(async()=>{
  fs.mkdirSync(out,{recursive:true})
  const {preview}=await import("vite")
  const build=outDir=>preview({build:{outDir},preview:{host:"127.0.0.1",port:0}})
  const candidate=await build(process.env.STUDIO_BUILD || ".tmp-phase16/candidate")
  const baseline=await build(".tmp-phase15d/candidate")
  const url=server=>"http://127.0.0.1:"+server.httpServer.address().port
  const browser=await chromium.launch({channel:"chrome",args:["--disable-webgl","--no-proxy-server"]})
  report.browser=browser.version()
  try{
    if(mode==="record")for(const name of ["desktop","phone"])await record(browser,url(candidate),name)
    else if(mode==="performance")for(const name of ["desktop","phone"]){
      await perf(browser,url(baseline),"15D",name)
      await perf(browser,url(candidate),"current",name)
    }
    else if(mode==="interactions")await interactions(browser,url(candidate))
    else if(mode==="a11y")await accessibility(browser,url(candidate))
    else for(const name of (mode==="verify"?Object.keys(sizes):[mode]))
      await walkthrough(browser,url(candidate),url(baseline),name)
    check("no uncaught browser errors",report.errors.length===0)
  }finally{
    fs.writeFileSync(out+"/"+mode+".json",JSON.stringify(report,null,2))
    console.log(report.checks.length,report.errors)
    await browser.close(); candidate.httpServer.close(); baseline.httpServer.close()
  }
})().catch(error=>{console.error(error);process.exitCode=1})

