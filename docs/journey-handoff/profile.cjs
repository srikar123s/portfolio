const fs=require("node:fs"),{chromium}=require("../../.tmp-phase9/tools/node_modules/playwright")
const results=[]
;(async()=>{
 const {preview}=await import("vite")
 const server=await preview({build:{outDir:".tmp-phase20/handoff"},preview:{host:"127.0.0.1",port:0}})
 const url="http://127.0.0.1:"+server.httpServer.address().port+"/journey"
 const browser=await chromium.launch({channel:"chrome"})
 try{
 for(const mobile of [false,true])for(let trial=1;trial<=3;trial++){
  const context=await browser.newContext({isMobile:mobile,hasTouch:mobile, viewport:mobile?{width:390,height:844}:{width:1440,height:900}})
  const page=await context.newPage()
  page.setDefaultTimeout(16000)
  const cdp=await context.newCDPSession(page)
  await cdp.send("Network.enable")
  if(mobile){
    await cdp.send("Network.emulateNetworkConditions",{offline:false,latency:60,downloadThroughput:1250000,uploadThroughput:500000})
    await cdp.send("Emulation.setCPUThrottlingRate",{rate:4})
  }
  await page.addInitScript(()=>{
   window.stats={lcp:0,cls:0,tasks:[]}
   for(const type of ["largest-contentful-paint","layout-shift","longtask"]){
    new PerformanceObserver(list=>{
     for(const e of list.getEntries()){
      if(type==="largest-contentful-paint"){
       stats.lcp=e.startTime;stats.element=e.element?.className
      }
      if(type==="layout-shift"&&!e.hadRecentInput)stats.cls+=e.value
      if(type==="longtask")stats.tasks.push([e.startTime,e.duration])
     }
    }).observe({type,buffered:true})
   }
  })
  for(const cache of ["cold","warm"]){
   await page.goto(url,{waitUntil:"domcontentloaded"})
   await page.locator("#next").waitFor({state:"attached"})
   await page.waitForTimeout(2700)
   const item={mobile,trial,cache,...await page.evaluate(()=>({...stats,resources:performance.getEntriesByType("resource").map(e=>[e.name.split("/").pop(),e.transferSize])}))}
   item.bytes=item.resources.reduce((n,v)=>n+v[1],0)
   results.push(item)
   fs.writeFileSync(__dirname+'/profile.json',JSON.stringify(results,null,2))
   if(trial===1 && cache==="warm"){
    item.sweep=await page.evaluate(async()=>{
      const samples=[],stops=[]
      const max=document.documentElement.scrollHeight-innerHeight
      for(const reverse of [false,true]){
       let prev,begin
       await new Promise(resolve=>{
        const tick=t=>{
         begin??=t
         const f=Math.min(1,(t-begin)/11000)
         if(prev)samples.push(t-prev)
         prev=t
         const {mode,destination}=document.querySelector(".journey-book").dataset
         if(stops.at(-1)!==mode+':'+destination)stops.push(mode+':'+destination)
         scrollTo({top:max*(reverse?1-f:f),behavior:"instant"})
         if(f<1)requestAnimationFrame(tick);else resolve()
        }
        requestAnimationFrame(tick)
       })
       await new Promise(r=>setTimeout(r,350))
      }
      samples.sort((a,b)=>a-b)
      return {n:samples.length,stops,median:samples[Math.floor(samples.length*.5)],p95:samples[Math.floor(samples.length*.95)],max:samples.at(-1),over33:samples.filter(t=>t>33.5).length}
    })
   }
   fs.writeFileSync(__dirname+'/profile.json',JSON.stringify(results,null,2))
   console.log(mobile,trial,cache,item.lcp,item.cls,item.bytes,item.tasks.length,item.sweep?.p95)
  }
  await context.close()
 }
 }finally{await browser.close();server.httpServer.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
