
const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
process.env.PLAYWRIGHT_BROWSERS_PATH ||= path.resolve(".tmp-phase9/browsers")
const { chromium } = require(path.resolve(".tmp-phase9/tools/node_modules/playwright"))

const output = ".tmp-continuity/qa"
const stops = ["intro","workspace","akshara","happy-valley","vit-vellore","library","skills","skill-terrain","skill-web","skill-speech","monitor","agronexus"]
const campus = {akshara:"akshara","happy-valley":"happy-valley","vit-vellore":"vit-block"}
const sizes = {
  desktop: {viewport:{width:1440,height:900}},
  phone: {viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true},
}
const report = {checks:[],performance:[],loops:[],errors:[]}
const mode = process.argv[2] || "verify"
function check(name, condition) {
  report.checks.push({name, passed:Boolean(condition)})
  assert.ok(condition, name)
}
function watch(page) { page.on("pageerror",error=>report.errors.push(error.message)) }
async function open(page, url, id = "intro") {
  await page.goto(url + "/journey#" + id, {waitUntil:"domcontentloaded"})
  await page.locator("#agronexus").waitFor({state:"attached"})
  await page.evaluate(()=>document.fonts.ready)
}
async function marks(page) {
  return page.evaluate(ids=>Object.fromEntries(ids.map(id=>{
    const el=document.getElementById(id)
    return [id,Math.ceil(scrollY+el.getBoundingClientRect().top-(parseFloat(getComputedStyle(el).scrollMarginTop)||0))]
  })),stops)
}
async function jump(page, y) {
  await page.evaluate(y=>scrollTo({top:y,behavior:"instant"}),y)
  await page.waitForTimeout(260)
}
async function move(page, y, duration) {
  return page.evaluate(({y,duration})=>{
    const initial=scrollY, start=performance.now()
    const frames=[]
    return new Promise(resolve=>{
      function steer(now) {
        frames.push(now)
        const linear=Math.min(1,(now-start)/duration)
        const p=linear*linear*(3-2*linear)
        scrollTo({top:initial+(y-initial)*p,behavior:"instant"})
        if(linear<1) requestAnimationFrame(steer)
        else {
          const gaps=frames.slice(1).map((t,i)=>t-frames[i])
          gaps.sort((a,b)=>a-b)
          resolve({
            n:gaps.length,
            p95:gaps[Math.max(0, Math.ceil(.95*gaps.length)-1)],
            max:gaps.at(-1),
            over20:gaps.filter(gap=>gap>20).length,
            estimatedMissed60Hz:gaps.reduce((sum,gap)=>sum+Math.max(0,Math.round(gap/16.67)-1),0),
          })
        }
      }
      requestAnimationFrame(steer)
    })
  },{y,duration})
}
async function visualState(page) {
  return page.evaluate(()=>{
    const titles=[...document.querySelectorAll(".early-years .opening-copy,#skills .studio-reading")]
      .filter(e=>!e.inert&&getComputedStyle(e).visibility==="visible"&&+getComputedStyle(e).opacity>.05)
      .map(e=>({ id:e.closest("section, li").id, top:e.querySelector("h2,h3").getBoundingClientRect().top,
        bottom:e.querySelector("h2,h3").getBoundingClientRect().bottom }))
      .filter(e=>e.bottom>0&&e.top<innerHeight)
    return {
      mode:document.querySelector(".journey-book").dataset.mode,
      view:document.querySelector(".campus-film")?.dataset.shot,
      header:document.querySelector(".journey-header").offsetHeight,
      width:document.documentElement.scrollWidth,
      titles,
    }
  })
}

async function functionality(b,url) {
  for(const name of Object.keys(sizes)) {
    const page=await b.newPage(sizes[name]);watch(page)
    await open(page,url)
    const y=await marks(page)
    check(name+" has only the three institution landmarks",await page.locator("#campus-route .academic-record").count()===3)
    await jump(page,y.workspace+Math.round((y.akshara-y.workspace)*.5))
    const preloaded=page.locator(".campus-layer-akshara[data-layer=hidden] video[data-ready=true]")
    await preloaded.waitFor({state:"attached",timeout:12000})
    check(name+" predecodes Akshara before the cut without playing it",await preloaded.evaluate(video=>video.paused && video.readyState>=2))
    check(name+" legacy chapter aliases share the institution position", await page.evaluate(()=>
      document.getElementById("origins").getBoundingClientRect().top===document.getElementById("akshara").getBoundingClientRect().top &&
      document.getElementById("education").getBoundingClientRect().top===document.getElementById("vit-vellore").getBoundingClientRect().top))
    for(const [id,clip] of Object.entries(campus)){
      await jump(page,y[id])
      const current=page.locator(".campus-layer[data-layer=current]")
      await current.locator("video[data-ready=true]").waitFor({timeout:12000})
      const state=await visualState(page)
      check(name+" "+id+" has one stable heading and its own full plate",
        state.view===clip && state.titles.length===1 && state.titles[0].id===id &&
        state.titles[0].top>=state.header && state.titles[0].bottom<=sizes[name].viewport.height)
      check(name+" "+id+" plays only one campus clip",await page.locator(".campus-film video").evaluateAll(
        videos=>videos.filter(video=>!video.paused).length===1))
      const video=current.locator("video")
      await video.evaluate(e=>{e.__sameVisit=true})
      await jump(page,y[id]+55)
      check(name+" "+id+" keeps the same video on scroll",await video.evaluate(e=>e.__sameVisit&&!e.paused&&e.loop))
      await page.screenshot({path:output+"/"+name+"-"+id+".jpg",quality:91,scale:"css"})
    }
    for(const id of ["workspace","library","skills","monitor","agronexus"]){
      await jump(page,y[id])
      await page.screenshot({path:output+"/"+name+"-"+id+".jpg",quality:90,scale:"css"})
    }
    for(const id of ["akshara","happy-valley","vit-vellore"]){
      check(name+" "+id+" retains a decoded fallback through rapid jumps",await page.locator(".campus-layer-"+campus[id]+" img").evaluate(img=>img.complete&&img.naturalWidth>0))
      await jump(page,y[id]+120)
      const fromLate=await visualState(page)
      await jump(page,0)
      await jump(page,y[id]+120)
      assert.deepEqual(await visualState(page),fromLate,id+" deterministic at the same scroll coordinate")
    }
    check(name+" keeps viewport width", (await visualState(page)).width===sizes[name].viewport.width)
    await open(page,url,"origins")
    await page.waitForFunction(()=>document.querySelector(".early-years")?.dataset.openingShot==="akshara")
    check(name+" existing #origins lands on its school",true)
    await open(page,url,"education")
    await page.waitForFunction(()=>document.querySelector(".early-years")?.dataset.openingShot==="vit-vellore")
    check(name+" existing #education lands on VIT",true)
    await page.close()
  }
  const phone=await b.newPage(sizes.phone);watch(phone)
  await open(phone,url,"akshara")
  const video=phone.locator(".campus-layer[data-layer=current] video")
  const toggle=phone.getByRole("button",{name:"Pause scene"})
  await toggle.tap()
  check("touch can pause without forcing a photo stage",await video.evaluate(v=>v.paused && v.dataset.ready==="true"))
  await phone.getByRole("button",{name:"Resume scene"}).focus()
  await phone.keyboard.press("Enter")
  await toggle.waitFor()
  check("keyboard resumes without replacing the clip",await video.evaluate(v=>!v.paused))
  await phone.close()

  const reduce=await b.newPage({...sizes.phone,reducedMotion:"reduce"})
  const requests=[]
  reduce.on("request",r=>requests.push(r.url()))
  await open(reduce,url,"education")
  await reduce.locator("#vit-vellore .campus-photo").evaluate(photo=>photo.decode())
  check("reduced motion displays approved photos and makes no video request",
    !requests.some(url=>/\.(mp4|webm)$/.test(url)) && await reduce.locator(".campus-photo").count()===3)
  await reduce.close()

  const failure=await b.newPage(sizes.desktop)
  await failure.route("**/journey/**/*.{mp4,webm}",r=>r.abort())
  await open(failure,url,"happy-valley")
  await failure.locator(".campus-layer[data-layer=current] img").evaluate(photo=>photo.decode())
  await failure.getByRole("button",{name:"Scene unavailable"}).waitFor()
  check("failed footage stays on its matching original",await failure.locator(".campus-layer[data-layer=current] img").isVisible())
  await failure.close()
  const work=await b.newPage(sizes.desktop)
  const media=[]
  work.on("request",r=>media.push(r.url()))
  await work.goto(url+"/work")
  await work.locator("main").waitFor()
  check("recruiter loads no Journey media",!media.some(url=>url.includes("/journey/")))
  await work.close()
}

async function comparison(b, site, label, name) {
  const context=await b.newContext({...sizes[name],recordVideo:{dir:output+"/raw",size:sizes[name].viewport}})
  const page=await context.newPage();watch(page)
  const evidence=page.video()
  try{
    await open(page,site)
    await page.locator(".portrait-video[data-ready=true]").waitFor({timeout:12000})
    const y=await marks(page)
    await page.waitForTimeout(1300)
    for(const id of stops.slice(1)) {
      await move(page,y[id],id==="akshara"?1450:900)
      await page.waitForTimeout(["akshara","happy-valley","vit-vellore","skills"].includes(id)?1100:550)
    }
    for(const id of stops.slice(0,-1).reverse()) {
      await move(page,y[id],660)
      await page.waitForTimeout(150)
    }
    await page.waitForTimeout(600)
    await move(page,y.agronexus,1700)
    await page.waitForTimeout(450)
    await move(page,y.intro,1350)
    await page.waitForTimeout(550)
  } finally {
    await context.close()
    await evidence.saveAs(output+"/"+label+"-"+name+".webm")
    await evidence.delete()
  }
}

async function profile(b,url,label,name,quality="auto") {
  const page=await b.newPage(sizes[name]);watch(page)
  await page.addInitScript(()=>{
    window.startup={lcp:0,long:[],cls:0}
    for(const type of ["largest-contentful-paint","longtask","layout-shift"])
      new PerformanceObserver(list=>list.getEntries().forEach(e=>{
        if(type==="largest-contentful-paint")window.startup.lcp=e.startTime
        if(type==="longtask")window.startup.long.push(Math.round(e.duration))
        if(type==="layout-shift"&&!e.hadRecentInput)window.startup.cls+=e.value
      })).observe({type,buffered:true})
  })
  const cdp=await page.context().newCDPSession(page)
  await cdp.send("Performance.enable")
  await open(page,url)
  await page.waitForTimeout(2500)
  const boot=await page.evaluate(()=>({
    ...window.startup,
    bytes:performance.getEntriesByType("resource").reduce((sum,e)=>sum+e.transferSize,0),
    media:performance.getEntriesByType("resource").filter(e=>/\.(mp4|webm)$/.test(e.name)).map(e=>new URL(e.name).pathname),
  }))
  if(quality!=="auto")await page.getByRole("combobox",{name:"Graphics quality"}).selectOption(quality)
  const y=await marks(page)
  await jump(page,y.workspace)
  await page.waitForTimeout(650)
  const metrics=async()=>Object.fromEntries((await cdp.send("Performance.getMetrics")).metrics.map(e=>[e.name,e.value]))
  const start=await metrics()
  const slowForward=await move(page,y.agronexus,7600)
  await page.waitForTimeout(420)
  const slowReverse=await move(page,y.workspace,5400)
  await page.waitForTimeout(420)
  const rapid=await move(page,y.agronexus,1500)
  const end=await metrics()
  const state=await visualState(page)
  report.performance.push({name,label,quality,boot,slowForward,slowReverse,rapid,mode:state.mode,
    cdp:Object.fromEntries(["LayoutCount","LayoutDuration","RecalcStyleCount","RecalcStyleDuration","TaskDuration"].map(k=>[k,end[k]-start[k]]))})
  await page.close()
}

async function inspectClips(b,url,save,quality) {
  const context=await b.newContext({...sizes.desktop,...(save?{recordVideo:{dir:output+"/raw",size:sizes.desktop.viewport}}:{})})
  const page=await context.newPage();watch(page)
  const recording=page.video()
  try {
    await open(page,url)
    if(quality!=="auto")await page.getByRole("combobox",{name:"Graphics quality"}).selectOption(quality)
    const y=await marks(page)
    for(const id of ["intro",...Object.keys(campus)]){
      await jump(page,y[id])
      const selector=id==="intro"?".portrait-video[data-ready=true]":".campus-layer[data-layer=current] video[data-ready=true]"
      const video=page.locator(selector)
      await video.waitFor({timeout:14000})
      const data=await video.evaluate(async video=>{
        const before=video.getVideoPlaybackQuality()
        const decodes=[], wraps=[]
        let prev=video.currentTime, handle, alive=true
        const note=(_,frame)=>{
          if(typeof frame.processingDuration==="number")decodes.push(frame.processingDuration*1000)
          if(alive)handle=video.requestVideoFrameCallback(note)
        }
        if(video.requestVideoFrameCallback)handle=video.requestVideoFrameCallback(note)
        const deadline=performance.now()+video.duration*1000+2500
        while(performance.now()<deadline && !wraps.length){
          await new Promise(r=>setTimeout(r,30))
          if(prev>video.duration*.78 && video.currentTime<prev-.5 && !video.paused)wraps.push([prev,video.currentTime])
          prev=video.currentTime
        }
        alive=false
        if(handle!==undefined)video.cancelVideoFrameCallback(handle)
        decodes.sort((a,b)=>a-b)
        const quality=video.getVideoPlaybackQuality()
        return {url:new URL(video.currentSrc).pathname,size:[video.videoWidth,video.videoHeight],
          wraps,frames:quality.totalVideoFrames-before.totalVideoFrames,
          dropped:quality.droppedVideoFrames-before.droppedVideoFrames,
          decodeP95:decodes.length?decodes[Math.ceil(decodes.length*.95)-1]:null, decodeSamples:decodes.length}
      })
      check(quality+" "+id+" reaches a real loop boundary",data.wraps.length===1)
      report.loops.push({quality,id,...data})
      if(save)await page.waitForTimeout(750)
    }
  }finally{
    await context.close()
    if(recording){await recording.saveAs(output+"/individual-loops.webm");await recording.delete()}
  }
}

;(async()=>{
  fs.mkdirSync(output,{recursive:true})
  const {preview}=await import("vite")
  const serve=outDir=>preview({build:{outDir},preview:{host:"127.0.0.1",port:0}})
  const after=await serve(".tmp-continuity/candidate")
  const before=await serve(".tmp-phase16/candidate")
  const origin=s=>"http://127.0.0.1:"+s.httpServer.address().port
  const b=await chromium.launch({channel:"chrome",args:["--disable-webgl","--no-proxy-server"]})
  report.browser=b.version()
  try{
    if(mode==="record" || mode==="candidate-record")for(const name of Object.keys(sizes))for(const [label,server] of
      (mode==="record"?[["before",before],["after",after]]:[["after",after]]))
      await comparison(b,origin(server),label,name)
    else if(mode==="profile")for(const name of Object.keys(sizes))for(const [label,server] of [["before",before],["after",after]])
      await profile(b,origin(server),label,name)
    else if(mode==="loops")for(const quality of ["low","high","4k"])await inspectClips(b,origin(after),quality==="high",quality)
    else await functionality(b,origin(after))
    check("no uncaught page errors",report.errors.length===0)
  }finally{
    fs.writeFileSync(output+"/"+mode+".json",JSON.stringify(report,null,2))
    console.log(mode,report.checks.length,report.errors)
    await b.close(); before.httpServer.close(); after.httpServer.close()
  }
})().catch(e=>{console.error(e);process.exitCode=1})

