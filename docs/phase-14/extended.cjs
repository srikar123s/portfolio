const path=require('node:path'),fs=require('node:fs')
const {chromium}=require(path.resolve('.tmp-phase9/tools/node_modules/playwright'))
;(async()=>{
 const {preview}=await import('vite')
 const server=await preview({build:{outDir:'.tmp-phase14/candidate'},preview:{host:'127.0.0.1',port:0}})
 const b=await chromium.launch({channel:'chrome',args:['--disable-webgl']})
 const output=[]
 try{
 for(const mobile of [true,false]){
 const p=await b.newPage({viewport:mobile?{width:390,height:844}:{width:1440,height:900},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:mobile?2:1})
 const cdp=await p.context().newCDPSession(p)
 if(mobile)await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:120,downloadThroughput:187500,uploadThroughput:93750})
 await p.addInitScript(()=>{
 window.entry={tasks:[],cls:0}
 for(const type of ['longtask','layout-shift','largest-contentful-paint']) new PerformanceObserver(list=>{
 for(const e of list.getEntries()){
 if(type==='longtask')window.entry.tasks.push(e.duration)
 if(type==='layout-shift'&&!e.hadRecentInput)window.entry.cls+=e.value
 if(type==='largest-contentful-paint'){window.entry.lcp=e.startTime;window.entry.node=e.element?.tagName}
 }
 }).observe({type,buffered:true})
 })
 await p.goto('http://127.0.0.1:'+server.httpServer.address().port+'/journey')
 await p.locator('.near-room img').evaluate(e=>e.decode())
 await p.waitForTimeout(5500)
 output.push(await p.evaluate(()=>({...window.entry,width:innerWidth,fullBytes:[...performance.getEntriesByType('resource'),...performance.getEntriesByType('navigation')].reduce((s,r)=>s+r.transferSize,0),images:performance.getEntriesByType('resource').filter(r=>r.initiatorType==='img').map(r=>[new URL(r.name).pathname,r.transferSize,r.responseEnd])})))
 await p.close()
 }
 }finally{
 fs.writeFileSync('docs/phase-14/qa/extended.json',JSON.stringify(output,null,2))
 console.log(output);await b.close();server.httpServer.close()
 }
})().catch(e=>{console.error(e);process.exit(1)})
