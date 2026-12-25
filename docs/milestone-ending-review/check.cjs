const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
process.env.PLAYWRIGHT_BROWSERS_PATH ||= path.resolve(".tmp-phase9/browsers")
const {chromium} = require(process.env.PLAYWRIGHT_PATH || path.resolve(".tmp-phase9/tools/node_modules/playwright"))
const baseOutput = process.env.ENDING_REVIEW || "docs/milestone-ending-review/gallery"
const mode = process.argv[2] || "check"
fs.mkdirSync(baseOutput, {recursive:true})

async function positions(page) {
  return page.evaluate(() => {
    const ids = ["vit-vellore","terrain","caption-craft","workspace-return","projects","milestones","gallery-door","next"]
    return Object.fromEntries(ids.map(id => {
      const el = document.getElementById(id)
      const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
      return [id, Math.ceil(scrollY + el.getBoundingClientRect().top - margin)]
    }))
  })
}
const seek = (page, y) => page.evaluate(y => scrollTo({top:y, behavior:"instant"}),y)
const waitAct = (page, act) => page.waitForFunction(act => document.querySelector(".milestone-ending").dataset.ending === act,act)
function take(page, device, name) {
  return page.screenshot({path: baseOutput+"/"+device+"-"+name+".jpg",type:"jpeg",quality:92})
}

async function check(page, device, origin) {
  await page.goto(origin+"/journey#milestones")
  await page.locator(".evidence-wall-frames").waitFor()
  await page.locator(".ending-room-image").evaluate(img=>img.decode())
  await page.locator(".ending-outside img").evaluate(img=>img.decode())
  await page.evaluate(()=>document.fonts.ready)
  const marks = await positions(page)
  await seek(page,marks.milestones+10)
  await waitAct(page,"wall")
  await page.getByRole("link",{name:"Step outside"}).waitFor()
  await take(page,device,"wall")
  const frames = page.locator(".evidence-wall-frames button")
  assert.equal(await frames.count(),5)
  const bounds = await frames.evaluateAll(items=>items.map(el=>{
    const box=el.getBoundingClientRect()
    return [box.left,box.right,box.height,innerWidth]
  }))
  assert.ok(bounds.every(([left,right,height,screen])=>left>=-3&&right<=screen+3&&height>=42),JSON.stringify(bounds))
  if(device==="desktop"){
    const sources=new Set()
    for(const control of await frames.all()){
      await control.hover()
      const preview=control.locator(".credential-preview")
      await preview.waitFor()
      assert.equal(await page.locator(".credential-preview:visible").count(),1)
      const image=preview.locator("img")
      await image.evaluate(img=>img.decode())
      sources.add(await image.getAttribute("src"))
      const bounds=await image.boundingBox()
      assert.ok(bounds.y>=0 && bounds.y+bounds.height<=page.viewportSize().height)
      if(sources.size===1) await take(page,device,"patent-hover")
      assert.equal(await page.getByRole("dialog").count(),0)
    }
    assert.equal(sources.size,5)
    await take(page,device,"hover")
    await page.mouse.move(2,200)
    assert.equal(await page.locator(".credential-preview:visible").count(),0)
  }
  for(const frame of await frames.all()){
    assert.equal(await page.getByRole("dialog").count(),0)
    const before = await page.evaluate(()=>scrollY)
    await frame.focus()
    if(device==="mobile") await frame.tap()
    else await page.keyboard.press("Enter")
    const dialog=page.getByRole("dialog")
    await dialog.waitFor()
    await dialog.locator("img").evaluate(img=>img.decode())
    if(await frame.evaluate(el=>el.classList.contains("evidence-wall-patent"))){
      await dialog.getByRole("link",{name:"Open public-safe excerpt"}).waitFor()
      assert.match(await dialog.innerText(),/Published Indian patent application/)
      await take(page,device,"publication")
    }else{
      await dialog.getByRole("link",{name:"Issuer program information"}).waitFor()
    }
    await page.keyboard.press("Escape")
    await dialog.waitFor({state:"hidden"})
    assert.ok(await frame.evaluate(el=>el===document.activeElement))
    assert.ok(Math.abs((await page.evaluate(()=>scrollY))-before)<=1)
  }
  await seek(page,marks.projects+15)
  await waitAct(page,"projects")
  const link=page.getByRole("link",{name:"Explore All Projects"})
  assert.equal(await link.getAttribute("href"),"/projects")
  await take(page,device,"projects")
  await seek(page,marks["gallery-door"]+(marks.next-marks["gallery-door"])*.45)
  await waitAct(page,"door")
  await page.getByRole("link",{name:"Step outside"}).waitFor()
  await take(page,device,"door")
  const roomScale=()=>page.locator(".milestone-ending").evaluate(el=>Number(el.style.getPropertyValue("--ending-approach").split("scale(").at(-1).split(")")[0]))
  const midScale=await roomScale()
  assert.ok(midScale>1 && midScale<3.16, "room scale "+midScale)
  await seek(page,marks.next+4)
  await waitAct(page,"closing")
  await page.getByRole("heading",{name:"A story still in progress."}).waitFor()
  await take(page,device,"closing")
  assert.equal(await roomScale(),3.16)
  const nav=page.getByRole("navigation",{name:"Résumé and contact"})
  assert.equal(await nav.getByRole("link",{name:"Résumé"}).getAttribute("href"),"/Srikar-Yalamarthi.pdf")
  assert.match(await nav.getByRole("link",{name:"Contact"}).getAttribute("href"),/^mailto:/)
  assert.match(await nav.getByRole("link",{name:"GitHub"}).getAttribute("href"),/^https:\/\/github\.com\//)
  assert.match(await nav.getByRole("link",{name:"LinkedIn"}).getAttribute("href"),/^https:\/\/www\.linkedin\.com\//)
  await seek(page,marks["gallery-door"]+(marks.next-marks["gallery-door"])*.45)
  await waitAct(page,"door")
  assert.ok(Math.abs((await roomScale())-midScale)<.1)
  await seek(page,marks.milestones+10)
  await waitAct(page,"wall")
  await seek(page,marks["vit-vellore"]+45)
  await page.waitForFunction(()=>document.querySelector(".journey-book").dataset.scene==="vit-vellore")
  const activeCampus=await page.locator(".campus-motion-image").evaluateAll(images=>
    images.filter(el=>el.checkVisibility({visibilityProperty:true,opacityProperty:true})).map(el=>el.currentSrc))
  assert.equal(activeCampus.some(asset=>/rice|valley/.test(asset)),false)
  await page.locator(".journey-preference input").check()
  await page.locator(".milestone-ending-motion").waitFor({state:"detached"})
  assert.ok(await page.locator(".evidence-wall-frames").evaluate(el=>!el.inert))
  assert.ok(await page.locator(".ending-links").evaluate(el=>!el.inert))
  await page.getByRole("button",{name:/Published Indian patent application/i}).click()
  await page.getByRole("dialog").waitFor()
  await page.keyboard.press("Escape")
  return {marks,frames:bounds.length,midScale}
}

async function record(page, context, device, origin){
  await page.goto(origin+"/journey#caption-craft")
  await page.locator(".ending-room-image").waitFor({state:"attached"})
  await page.evaluate(()=>document.fonts.ready)
  const marks=await positions(page)
  const results=await page.evaluate(async ({marks,mode})=>{
    const root=document.querySelector(".milestone-ending")
    const speed=mode==="slow"?1.35:mode==="rapid"?.36:1
    const path=[marks["caption-craft"]+(marks["workspace-return"]-marks["caption-craft"])*.57, marks.projects,marks.milestones, marks["gallery-door"],marks.next+4]
    const spans=[2600,1650,2600,3800]
    const modes=[]
    const intervals=[]
    function watch(){
      const state=scrollY<marks.projects-2?"caption-craft":root.dataset.ending
      if(modes.at(-1)!==state)modes.push(state)
    }
    const move=(start,end,ms,measure)=>new Promise(resolve=>{
      let first,previous
      function step(time){
        first??=time
        if(measure && previous!==undefined)intervals.push(time-previous)
        previous=time
        const p=Math.min(1,(time-first)/ms)
        scrollTo({top:start+(end-start)*p,behavior:"instant"})
        watch()
        if(p<1)requestAnimationFrame(step)
        else resolve()
      }
      requestAnimationFrame(step)
    })
    const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
    scrollTo({top:path[0],behavior:"instant"})
    await wait(500)
    for(let i=0;i<spans.length;i++)await move(path[i],path[i+1],spans[i]*speed,i>0)
    await wait(1400)
    watch()
    for(let i=spans.length-1;i>=0;i--)await move(path[i+1],path[i],spans[i]*speed*.72,false)
    await wait(400)
    intervals.sort((a,b)=>a-b)
    return {modes, samples:intervals.length, p95:intervals[Math.floor(intervals.length*.95)], max:intervals.at(-1)}
  },{marks,mode})
  for(const stage of ["projects","wall","door","closing"])assert.ok(results.modes.includes(stage),JSON.stringify(results))
  assert.equal(results.modes[0],"caption-craft")
  assert.equal(results.modes.at(-1),"caption-craft")
  if(mode==="profile") return results
  const video=page.video()
  await context.close()
  await video.saveAs(baseOutput+"/"+device+"-"+mode+".webm")
  await video.delete()
  return results
}

;(async ()=>{
  const {preview}=await import("vite")
  const server=await preview({build:{outDir:process.env.ENDING_BUILD || ".tmp-ending/gallery"},preview:{host:"127.0.0.1",port:0}})
  const origin="http://127.0.0.1:"+server.httpServer.address().port
  const browser=await chromium.launch({channel:"chrome",args:["--no-proxy-server"]})
  const recordRun=["normal","slow","rapid"].includes(mode)
  const motionRun=recordRun || mode==="profile"
  const report={browser:browser.version()}
  try{
    for(const [device,viewport] of Object.entries({desktop:{width:1440,height:900},mobile:{width:390,height:844}})){
      const mobile=device==="mobile"
      const options={viewport,isMobile:mobile,hasTouch:mobile,...(recordRun?{recordVideo:{dir:baseOutput+"/raw",size:viewport}}:{})}
      const context=await browser.newContext(options)
      const page=await context.newPage()
      const errors=[]
      page.on("pageerror", err=>errors.push(err.message))
      page.setDefaultTimeout(10000)
      report[device]=motionRun?await record(page,context,device,origin):await check(page,device,origin)
      assert.deepEqual(errors,[])
      if(!recordRun)await context.close()
    }
    if(!recordRun){
      const page=await browser.newPage({reducedMotion:"reduce",viewport:{width:390,height:844}})
      await page.goto(origin+"/journey#milestones")
      await page.getByRole("button",{name:/Published Indian patent application/i}).waitFor()
      assert.equal(await page.locator(".milestone-ending-motion").count(),0)
      assert.equal(await page.locator(".evidence-wall-frames button").count(),5)
      assert.equal(await page.locator(".ending-projects a").getAttribute("href"),"/projects")
      const pdf=await page.request.get(origin+"/Srikar-Yalamarthi.pdf")
      assert.ok((await pdf.body()).equals(fs.readFileSync("public/Srikar-Yalamarthi.pdf")))
      await page.goto(origin+"/projects")
      await page.locator("a[href^='/projects/']").first().waitFor()
      assert.equal(await page.locator("a[href^='/projects/']").count(),15)
    }
    fs.writeFileSync(baseOutput+"/"+mode+".json",JSON.stringify(report,null,2))
    console.log(JSON.stringify(report))
  }finally{
    await browser.close()
    server.httpServer.close()
  }
})().catch(error=>{console.error(error);process.exitCode=1})
