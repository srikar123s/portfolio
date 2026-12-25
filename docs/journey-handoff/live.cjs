const fs=require('fs'),pw=require('../../.tmp-phase9/tools/node_modules/playwright')
;(async()=>{
 const browser=await pw.chromium.launch({channel:'chrome'})
 const p=await browser.newPage({viewport:{width:1024,height:576}})
 let out={assets:[],errors:[]}
 p.on('response',r=>{if(['image','media','document'].includes(r.request().resourceType()))out.assets.push([r.status(),r.url()])})
 p.on('pageerror',e=>out.errors.push(e.message))
 try{
 for(const route of ['/','/journey']){
 const res=await p.goto("https://portfolio-2ba9.onrender.com"+route,{waitUntil:'domcontentloaded',timeout:50000})
 console.log(res.status())
 await p.waitForTimeout(4800)
 out[route]=await p.evaluate(()=>[document.title,document.body.innerText.slice(0,450),[...document.querySelectorAll('.chapter-menu a')].map(e=>e.textContent)])
 console.log(out[route])
 if(route==='/'){
 for(const width of [430,1024]){
 await p.setViewportSize({width,height:700})
 await p.waitForTimeout(300)
 await p.screenshot({path:__dirname+'/live-'+width+'.jpg'})
 }
 for(const name of ['AgroNexus','Caption Craft']){
 const h=p.locator('h2,h3,h4').filter({hasText:name}).first()
 if(await h.count()){await h.evaluate(e=>e.scrollIntoView({block:'center'})); await p.waitForTimeout(850);await p.screenshot({path:__dirname+'/live-'+name+'.jpg'})}
 }
 await p.setViewportSize({width:1024,height:576})
 }else if(await p.locator('.film-quality').count()){
 await p.locator('.film-quality').selectOption('4k')
 for(const id of ['agronexus','terrain','caption-craft','projects','milestones','next']){
 await p.evaluate(id=>document.getElementById(id)?.scrollIntoView({behavior:'instant'}),id);await p.waitForTimeout(650)
 out[id]=await p.evaluate(()=>[location.hash,document.querySelector('.chapter-menu summary')?.textContent]);console.log(id,out[id])
 }
 }
 }
 }finally{fs.writeFileSync(__dirname+'/live.json',JSON.stringify(out,null,2));await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
