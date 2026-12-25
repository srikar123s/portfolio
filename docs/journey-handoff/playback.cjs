// Local production preview only. Measure presented video separately from scroll / rAF.
const fs=require("node:fs"),{chromium}=require("../../.tmp-phase9/tools/node_modules/playwright")
const assert=require("node:assert/strict")
const report={}
;(async()=>{
 const {preview}=await import("vite")
 const server=await preview({build:{outDir:".tmp-phase20/handoff"},preview:{host:"127.0.0.1",port:0}})
 const url="http://127.0.0.1:"+server.httpServer.address().port+"/journey"
 const b=await chromium.launch({channel:"chrome"})
 try {
 const p=await b.newPage({viewport:{width:1024,height:576}})
 p.setDefaultTimeout(8000)
 const wait=t=>p.waitForTimeout(t)
 const move=async(id)=>{await p.locator('#'+id).evaluate(el=>el.scrollIntoView({behavior:'instant'}));await wait(350)}
 const shot=async id=>p.screenshot({path:__dirname+'/'+id+'.jpg',type:'jpeg',quality:86})
 await p.goto(url)
 await p.locator('#next').waitFor({state:'attached'})
 await p.locator('.film-quality').selectOption('4k')
 await wait(1500)
 report.run=await p.evaluate(async()=>{
  const seeks={}, starts=new WeakMap(), frames=new Map(), gaps=[], stops=[]
  let last=0, maxVideos=0
  const source=v=>v.currentSrc.split('/').pop()
  document.addEventListener('seeking',e=>starts.set(e.target, performance.now()),true)
  document.addEventListener('seeked',e=>{
   if(starts.has(e.target)) (seeks[source(e.target)]??=[]).push(performance.now()-starts.get(e.target))
  },true)
  const sample=(time)=>{
   const videos=document.querySelectorAll('video')
   maxVideos=Math.max(maxVideos,videos.length)
   if(last) gaps.push(time-last)
   last=time
   const el=document.querySelector('.journey-book')
   const id=el.dataset.destination
   if(stops.at(-1)?.[0]!==id)stops.push([id,location.hash,Math.round(scrollY),document.querySelector('summary').innerText])
   for(const v of videos) {
    const q=v.getVideoPlaybackQuality()
    if(source(v))frames.set(v,[source(v),q.totalVideoFrames,q.droppedVideoFrames])
   }
  }
  const end=scrollY+document.querySelector('#next').getBoundingClientRect().top-parseFloat(getComputedStyle(document.querySelector('#next')).scrollMarginTop)
  for(const reverse of [false,true]){
   last=0
   await new Promise(done=>{
    const start=performance.now()
    function tick(t){
     sample(t)
     const f=Math.min(1,Math.max(0,(t-start)/21000))
     window.scrollTo({top:end*(reverse?1-f:f),behavior:"instant"})
     if(f<1)requestAnimationFrame(tick);else done()
    }
    requestAnimationFrame(tick)
   })
   await new Promise(r=>setTimeout(r,500))
  }
  const stats=a=>{a.sort((x,y)=>x-y);return {n:a.length,median:a[Math.floor(a.length*.5)],p95:a[Math.floor(a.length*.95)],max:a.at(-1),over33:a.filter(x=>x>33.5).length}}
  return {stops,maxVideos,frames:[...frames.values()],raf:stats(gaps),seeks:Object.fromEntries(Object.entries(seeks).map(([k,a])=>[k,stats(a)]))}
 })
 await p.locator('.film-quality').selectOption('medium')
 await move('akshara')
 const play=p.locator('#akshara .campus-controls button')
 await p.waitForFunction(()=>document.querySelector('#akshara .campus-controls button')?.textContent.includes('Pause'))
 await wait(760)
 await play.click()
 const pos=()=>p.evaluate(()=>[...document.querySelectorAll("video")].find(v=>v.currentSrc.includes("akshara"))?.currentTime)
 report.before=await pos()
 await move('terrain'); await move('akshara');await wait(600)
 report.after=await pos()
 report.label=await play.innerText()
 assert(Math.abs(report.before-report.after)<0.12)
 await play.click()
 await p.route(/\.(webm|mp4)(\?.*)?$/i, route=>route.abort())
 await p.goto(url+'#origins')
 await p.reload()
 await p.locator('#next').waitFor({state:'attached'})
 await move('akshara')
 await p.getByRole("button",{name:"Retry scene"}).first().waitFor()
 report.retry=[await p.evaluate(()=>[location.hash,scrollY])]
 await shot('blocked-campus')
 await p.unrouteAll()
 await play.click()
 await p.waitForFunction(()=>document.querySelector("#akshara .campus-controls button")?.textContent.includes("Pause"))
 report.retry.push(await p.evaluate(()=>[location.hash,scrollY]))
 assert.deepEqual(report.retry[0],report.retry[1])
 await p.route(/\.(webm|mp4)(\?.*)?$/i,route=>route.abort())
 await move('agronexus')
 await p.evaluate(()=>window.scrollBy({top:620,behavior:'instant'}))
 await wait(900)
 await shot('blocked-crop')
 report.crop=await p.locator('.agro-golden-poster').evaluate(img=>[img.naturalWidth,getComputedStyle(img).visibility])
 assert.deepEqual(report.crop,[960,'visible'])
 await move('terrain');await shot('blocked-terrain')
 await move('caption-craft');await shot('blocked-caption')
 console.log(JSON.stringify({raf:report.run.raf,seek:report.run.seeks,retry:report.retry,position:[report.before,report.after]}))
 } finally {
 fs.writeFileSync(__dirname+'/playback.json',JSON.stringify(report,null,2))
 await b.close();server.httpServer.close()
 }
})().catch(e=>{console.error(e);process.exitCode=1})
