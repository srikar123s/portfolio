const fs=require("node:fs"),{chromium}=require("../../.tmp-phase9/tools/node_modules/playwright")
const assert=require("node:assert/strict")
const report={links:[],errors:[]}
;(async()=>{
 const {preview}=await import('vite')
 const server=await preview({build:{outDir:'.tmp-phase20/handoff'},preview:{host:'127.0.0.1',port:0}})
 const base="http://127.0.0.1:"+server.httpServer.address().port
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({viewport:{width:1024,height:576}})
 p.setDefaultTimeout(5500)
 p.on('pageerror',e=>report.errors.push(e.message))
 const wait=t=>p.waitForTimeout(t)
 const click=async(selector)=>p.locator(selector).first().click()
 const shot=name=>p.screenshot({path:__dirname+'/'+name+'.jpg',type:'jpeg',quality:90})
 await p.goto(base+'/journey')
 await p.locator('#next').waitFor({state:"attached"})
 await wait(550)
 for(const [sel,id] of [['.portrait-opening a[href="#akshara"]','origins'],['#akshara a[href="#happy-valley"]','happy-valley'],['#happy-valley a[href="#education"]','education'],['#vit-vellore a[href="#skills"]','skills'],['.engineering-copy a[href="#agronexus"]','agronexus']]){
  await click(sel)
  await wait(770)
  report.links.push([id,new URL(p.url()).hash,await p.locator('.journey-book').getAttribute('data-destination')])
  assert.equal(report.links.at(-1)[2],id)
  if(id==='skills')await shot('desktop-skills')
 }
 const move=async id=>{await p.locator('#'+id).evaluate(el=>el.scrollIntoView({behavior:'instant'}));await wait(440)}
 for(const [id,sel] of [['agronexus','.agro-case-link'],['terrain','.valley-case'],['caption-craft','.caption-film-links a'],['projects','.ending-projects a']]){
  await move(id)
  if(id==='caption-craft'){
   await click('.caption-film-links button')
   const dialog=p.locator('.caption-film-dialog')
   report.sample=[await dialog.innerText()]
   for(const name of ['Meeting notes','Find context']){
    await dialog.getByRole('button',{name}).click()
    if(name==='Find context')await dialog.locator('input').fill('Thursday')
    report.sample.push(await dialog.innerText())
   }
   assert.match(report.sample.at(-1),/end the revised draft on Thursday/)
   await p.keyboard.press('Escape')
   await wait(160)
   report.escape=await p.evaluate(()=>[document.activeElement.tagName,document.activeElement.className,!!document.querySelector('dialog[open]'),document.querySelector('#caption-film-search')?.value])
   if(report.escape[2])await p.keyboard.press('Escape')
   await dialog.waitFor({state:"hidden"})
   assert(await p.locator('.caption-film-links button').evaluate(el=>el===document.activeElement))
  }
  const href=await p.locator(sel).getAttribute('href')
  await click(sel); await p.waitForURL(base+href)
  await p.locator('main').first().waitFor({state:'attached'})
  const hash=new URL(p.url()).hash
  if(hash)await p.locator(hash).waitFor({state:'attached'})
  if(id==='projects'){
   await p.locator('#project-search').fill('Crop Connect')
   await wait(400)
   report.crop=await p.locator("a[href^='/projects/']").allTextContents()
   await p.getByText("Reset filters").click()
   await wait(350)
   report.reset=await p.locator("a[href^='/projects/']").count()
   assert.equal(report.crop.length,2);assert.equal(report.reset,15)
  }
  await p.goBack()
  if(id==='projects' && new URL(p.url()).pathname==='/projects'){
   report.backToFilter=new URL(p.url()).search
   await p.goBack()
  }
  await p.locator('#next').waitFor({state:'attached'});await wait(590)
  report.links.push([id,href,new URL(p.url()).hash,await p.locator('.journey-book').getAttribute('data-destination')])
 }
 await move('milestones')
 await click('.ending-step')
 await wait(500)
 report.closing=await p.locator('.ending-links a').evaluateAll(links=>links.map(a=>[a.innerText,a.protocol==='mailto:'?'mailto':a.getAttribute("href")]))
 report.heading=await p.locator('summary').first().innerText()
 await p.locator('.journey-navlinks a[href="/work#contact"]').click()
 await p.locator('#contact').waitFor()
 report.contact=new URL(p.url()).hash
 await p.goto(base+'/')
 await p.locator('.project-visual').first().waitFor()
 await p.addScriptTag({path:'.tmp-phase9/tools/node_modules/axe-core/axe.min.js'})
 report.axeHome=await p.evaluate(async()=> (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)]))
 console.log(JSON.stringify({links:report.links,closing:report.closing,axe:report.axeHome,errors:report.errors}).slice(0,1100))
 }finally{fs.writeFileSync(__dirname+'/actions.json',JSON.stringify(report,null,2));await b.close();server.httpServer.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
