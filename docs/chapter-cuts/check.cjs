const {chromium} = require("../../.tmp-phase9/tools/node_modules/playwright")
const assert = require("node:assert/strict")
const fs = require("node:fs")
const out=__dirname+'/restored'
fs.mkdirSync(out,{recursive:true})
const base = process.argv[2] || "http://127.0.0.1:4230"
;(async()=>{
 const browser=await chromium.launch({channel:"chrome"})
 const errors=[], report=[]
 try {
 for(const mobile of [false,true]){
  const device=mobile?'mobile':'desktop'
  const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1440,height:900},isMobile:mobile,hasTouch:mobile})
  page.setDefaultTimeout(14000)
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(base+'/journey')
  await page.locator('#next').waitFor({state:'attached'})
  assert.equal(await page.locator('.film-quality').inputValue(),'4k')
  await page.waitForFunction(()=>document.querySelector('.portrait-video')?.videoWidth===3840)
  const jump=async(id,offset=0)=>{
    await page.evaluate(([id,offset])=>{
      const el=document.getElementById(id)
      const y=scrollY+el.getBoundingClientRect().top-parseFloat(getComputedStyle(el).scrollMarginTop)
      scrollTo({top:y+offset,behavior:'instant'})
    },[id,offset])
  }
  const take=async name=>page.screenshot({type:'jpeg',quality:92,path:out+'/'+device+'-'+name+'.jpg'})
  const clips=[]
  for(const [id,clip] of [['akshara','akshara'],['happy-valley','happy-valley'],['vit-vellore','vit-block']]){
    await jump(id)
    await page.waitForFunction(name=>[...document.querySelectorAll('video')].some(v=>v.videoWidth===3840&&v.currentSrc.endsWith(name+'-4k.mp4')&&!v.paused),clip)
    clips.push(clip)
  }
  await jump('projects',-62)
  await page.waitForTimeout(780)
  await take("studio")
  await jump('projects',2)
  await page.waitForTimeout(490)
  await take("projects")
  await jump("milestones",-60)
  await page.waitForTimeout(60)
  await jump("milestones",3)
  await page.waitForFunction(()=>document.querySelector(".journey-book")?.dataset.destination==="milestones")
  await page.waitForTimeout(440)
  assert.equal(await page.locator(".journey-cut").count(),0)
  const frame=page.locator('.evidence-wall-patent')
  if(!mobile)await frame.hover()
  if(!mobile)await frame.locator('img').evaluate(i=>i.decode())
  if(!mobile)await take("hover")
  if(mobile)await frame.tap()
  else await frame.click()
  const dialog=page.getByRole('dialog')
  await dialog.waitFor()
  const names=['Deepa','Vulavala Sagar Reddy','M Ashutosh Reddy','Yalamarthi Srikar','P Sravan']
  const info=await dialog.innerText()
  for(const name of names)assert.ok(info.includes(name))
  const img=dialog.locator('img')
  assert.equal(await img.evaluate(async i=>{await i.decode();return i.naturalWidth}),1190)
  await take("credit")
  await img.evaluate(i=>i.scrollIntoView({block:'center',behavior:'instant'}))
  await page.waitForTimeout(200)
  await take("page")
  await page.keyboard.press('Escape')
  await page.locator('.film-quality').selectOption('auto')
  await page.reload()
  assert.equal(await page.locator('.film-quality').inputValue(),'auto')
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.locator('.journey-book[data-mode="stills"]').waitFor()
  assert.equal(await page.locator('.journey-cut,video[src*="4k"]').count(),0)
  report.push({device,clips,names,autoRestored:true,stills:true})
  await page.close()
 }
 assert.deepEqual(errors,[])
 console.log(report)
 }finally{fs.writeFileSync(out+'/checks.json',JSON.stringify({report,errors},null,2));await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

