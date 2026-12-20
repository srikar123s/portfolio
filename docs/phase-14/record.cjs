const fs = require("node:fs"),path=require("node:path")
process.env.PLAYWRIGHT_BROWSERS_PATH=path.resolve(".tmp-phase9/browsers")
const {chromium}=require(path.resolve(".tmp-phase9/tools/node_modules/playwright"))
const out=".tmp-phase14"
const cuts=process.argv[2]==='cuts'
const stops=cuts?['intro','origins','intro','happy-valley','vit-vellore','happy-valley','skill-speech','agronexus','skill-speech','agro-horizon','terrain','agro-horizon','caption-implementation','workspace-return','caption-implementation','gallery-door','next','gallery-door']:["intro","origins","education","akshara","happy-valley","vit-vellore","library","skills","skill-terrain","skill-web","skill-speech","monitor","agronexus","agro-method","agro-evidence","agro-horizon","terrain","terrain-layers","terrain-publication","caption-craft","caption-process","caption-implementation","workspace-return","projects","milestones","gallery-door","next"]
;(async()=>{
 const {preview}=await import("vite")
 const server=await preview({build:{outDir:out+"/candidate"},preview:{host:"127.0.0.1",port:0}})
 const b=await chromium.launch({channel:"chrome",args:["--disable-webgl"]})
 try{
 const mobile=process.argv[2]==="mobile"
 const size=mobile?{width:390,height:844}:{width:1366,height:768}
 const context=await b.newContext({viewport:size,isMobile:mobile,hasTouch:mobile,recordVideo:{dir:out+"/motion",size}})
 const p=await context.newPage()
 const events=[]
 p.on("pageerror",e=>events.push({error:e.message}))
 p.setDefaultTimeout(5000)
 const start=Date.now()
 const name=cuts?'reversals':mobile?"mobile":"desktop"
 const shoot=async id=>p.screenshot({path:out+"/candidate-"+size.width+"-"+id+".jpg",quality:91})
 try{
 await p.goto("http://127.0.0.1:"+server.httpServer.address().port+"/journey")
 await p.locator("#next").waitFor()
 await p.evaluate(()=>document.fonts.ready)
 await p.waitForTimeout(800)
 for(const [index,id] of stops.entries()){
 await p.evaluate(async ({id,mobile,cuts,index})=>{
 const target=document.getElementById(id)
 const top=scrollY
 const goal=top+target.getBoundingClientRect().top-(parseFloat(getComputedStyle(target).scrollMarginTop)||0)
 const t0=performance.now(),duration=cuts?2400:Math.max(640,Math.min(3400,Math.abs(goal-top)*(mobile?1.12:1.37)))
 if(cuts&&index%3===0){scrollTo(0,goal);return}
 await new Promise(done=>{
 function frame(time){
 const t=Math.max(0,Math.min(1,(time-t0)/duration))
 scrollTo(0,top+(goal-top)*t*t*(3-2*t))
 if(t<1)requestAnimationFrame(frame);else done()
 }
 requestAnimationFrame(frame)
 })
 },{id,mobile,cuts,index})
 await p.waitForTimeout(cuts?650:470)
 events.push([id,Date.now()-start,await p.locator('.journey-book').getAttribute("data-mode")])
 if(!cuts)await shoot(id)
 if(id==="skills" && await p.locator(".creator-pin.skill-web").isVisible()){
 await p.locator(".creator-pin.skill-web").click()
 await p.waitForTimeout(620);await shoot("dialog");await p.keyboard.press("Escape")
 }
 if(id==="agro-evidence"){
 const choices=await p.locator(".district-trace button").all()
 for(const item of choices.slice(1)){await item.click();await p.waitForTimeout(550)}
 await shoot("district")
 }
 if(id==="terrain-layers"||id==="caption-process"){
 const controls=await p.locator(id==="terrain-layers"?".terrain-layer-controls button":".caption-select button").all()
 for(const item of controls.slice(1)){await item.click();await p.waitForTimeout(375)}
 }
 if(id==="milestones"){
 await p.getByRole("button",{name:"View publication record"}).click()
 await p.waitForTimeout(650);await shoot("viewer");await p.keyboard.press("Escape")
 }
 }
 await p.waitForTimeout(900)
 }finally{
 const video=p.video()
 await context.close()
 await video.saveAs(out+"/"+name+".webm")
 await video.delete()
 fs.writeFileSync("docs/phase-14/qa/"+name+"-film.json",JSON.stringify(events))
 console.log(name,events.length,events.at(-1))
 }
 }finally{await b.close();server.httpServer.close()}
})().catch(e=>{console.error(e);process.exit(1)})
