const fs=require('fs'),pw=require('../../.tmp-phase9/tools/node_modules/playwright')
const ids=['intro','origins','happy-valley','education','skills','agronexus','terrain','caption-craft','projects','milestones','next']
const results={errors:[],scenes:[],home:[],links:[]}
;(async()=>{
const {preview}=await import('vite')
const server=await preview({build:{outDir:'.tmp-phase20/handoff'},preview:{host:'127.0.0.1',port:0}})
const base='http://127.0.0.1:'+server.httpServer.address().port
const b=await pw.chromium.launch({channel:'chrome'})
try{
const p=await b.newPage({viewport:{width:1024,height:576}})
p.setDefaultTimeout(5000)
const sleep=t=>p.waitForTimeout(t)
const shot=name=>p.screenshot({path:__dirname+'/'+name+'.jpg',quality:86,type:'jpeg'})
const visit=async(path)=>{await p.goto(base+path);await p.locator(path.includes('journey')?'#next':'main').first().waitFor({state:'attached'});await p.evaluate(()=>document.fonts.ready);await sleep(300)}
const scroll=async(id,offset=0)=>{await p.evaluate(([id,offset])=>{document.getElementById(id).scrollIntoView({behavior:"instant"}); if(offset)scrollBy({top:offset,behavior:"instant"})},[id,offset]);await sleep(230)}
const state=()=>p.evaluate(()=>[location.hash,document.querySelector('.journey-book').dataset.destination,document.querySelector('.chapter-menu summary').innerText,scrollY,document.querySelector('.creator-layout')?.dataset.agroCue,[...document.querySelectorAll('video')].map(v=>[v.currentSrc.split('/').pop(),v.readyState,v.currentTime])])
p.on('pageerror',e=>results.errors.push(e.message))
await visit('/')
for(const width of [320,360,390,430,480,768,1024,1440]){
await p.setViewportSize({width,height:width>800?576:800});await sleep(150)
results.home.push(await p.evaluate(()=>[innerWidth,document.documentElement.scrollWidth,document.querySelector('.nav-links').getBoundingClientRect().height,document.querySelector('.btn-primary').getBoundingClientRect().bottom]))
if([430,1024,1440].includes(width))await shot('home-'+width)
if(width===430){await p.locator('.menu-button').click();await shot('menu');await p.keyboard.press('Escape');results.menu=await p.evaluate(()=>document.activeElement.className)}
}
for(const [i,el] of (await p.locator('.project-visual').all()).entries()){await el.evaluate(e=>e.scrollIntoView({block:"center"}));await sleep(620);await shot('feature-'+i)}
await p.setViewportSize({width:1024,height:576})
await visit('/journey')
await p.locator('.film-quality').selectOption('4k')
await sleep(500)
for(const id of [...ids,...ids.toReversed()]){
await scroll(id)
const now=await state();results.scenes.push([id,...now])
if(now[1]!==id)results.errors.push([id,...now])
if(results.scenes.length<=ids.length)await shot('desktop-'+id)
}
await visit('/journey#agronexus');await scroll('terrain',210)
results.departure=await state()
await p.locator('.valley-case').click()
await p.waitForURL('**/projects/multi-hazard-prediction-system#terrain-evidence')
await p.goBack();await p.locator('#next').waitFor({state:'attached'});await sleep(700);results.back=await state()
await p.reload();await p.locator('#next').waitFor({state:'attached'});await sleep(650);results.reload=await state()
await scroll("agronexus",620)
results.switch=[await state()]
for(const q of ['medium','4k','low','auto']){await p.locator('.film-quality').selectOption(q);await sleep(390);results.switch.push(await state())}
await p.locator('.journey-preference input').check();await sleep(350);results.switch.push(await state())
await p.locator('.journey-preference input').uncheck();await sleep(550);results.switch.push(await state())
for (const viewport of [{width:512,height:288},{width:1024,height:576}]){await p.setViewportSize(viewport);await sleep(550);results.switch.push(await state())}
await scroll('milestones')
await p.mouse.click(530,390);await p.keyboard.press("Tab");results.tab=await p.evaluate(()=>document.activeElement?.className)
for(const width of [430,390,360,320,768,1024]){
await p.setViewportSize({width,height:width===1024?576:844});await sleep(350)
results.links.push([width,await state()])
await scroll('milestones');await shot('wall-'+width)
if(width===430){for(const id of ['intro','origins','skills','agronexus','terrain','caption-craft','projects','next']){await scroll(id);await shot('mobile-'+id)} await scroll('milestones')}
}
for(const id of ids){await visit('/journey#'+id);const now=await state();if(now[1]!==id)results.errors.push(['direct',id,...now]);await p.reload();await p.locator('#next').waitFor({state:'attached'});await sleep(430);const re=await state();if(re[1]!==id)results.errors.push(['reload',id,...re]);results.links.push([id,now,re])}
console.log(JSON.stringify({errors:results.errors,home:results.home,tab:results.tab,back:results.back?.slice(0,4),reload:results.reload?.slice(0,4),switch:results.switch?.map(a=>a.slice(0,5))}))
}finally{fs.writeFileSync(__dirname+'/verification.json',JSON.stringify(results,null,2));await b.close();server.httpServer.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
