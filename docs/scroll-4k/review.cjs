process.env.PLAYWRIGHT_BROWSERS_PATH ||= require('node:path').resolve('.tmp-phase9/browsers')
const {chromium}=require('../../.tmp-phase9/tools/node_modules/playwright')
const fs=require('node:fs'),zlib=require('node:zlib')
const [build='handoff',size='desktop',mode='run',seconds='16']=process.argv.slice(2)
const name=(process.argv[6] || build)+'-'+size+'-'+mode
const out=__dirname+'/'+name
const [width,height]=({desktop:[1440,900],compact:[1024,576],mobile:[390,844],uhd:[3840,2160]})[size]
;(async()=>{
 const {preview}=await import('vite')
 const live=build==='edge'
 const server=live ? null : await preview({build:{outDir:'.tmp-phase20/'+build},preview:{host:'127.0.0.1',port:0}})
 const b=await chromium.launch({channel:live?'msedge':'chrome'})
 const errors=[]
 try{
 const p=await b.newPage({viewport:{width,height},hasTouch:size==='mobile',isMobile:size==='mobile',...(mode==='film'?{recordVideo:{dir:'.tmp-phase20/raw',size:{width,height}}}:{})})
 p.on('pageerror',e=>errors.push(e.message))
 const cdp=await p.context().newCDPSession(p)
 await p.addInitScript(()=>sessionStorage.setItem('portfolio-video-quality','4k'))
 await p.goto('http://127.0.0.1:'+(live?4230:server.httpServer.address().port)+'/journey')
 await p.locator('#next').waitFor({state:'attached'})
 await p.waitForFunction(()=>document.querySelector('.film-quality')?.value==='4k' && document.querySelector('.portrait-video')?.videoWidth>0)
 await p.evaluate(()=>document.fonts.ready)
 await p.waitForTimeout(950)
 const trace=[]
 if(mode==='trace'){
 cdp.on('Tracing.dataCollected', e=>trace.push(...e.value))
 await cdp.send('Tracing.start',{categories:'devtools.timeline,blink.user_timing,media,v8.execute',transferMode:'ReportEvents'})
 }
 const report=await p.evaluate(async ({seconds,mode})=>{
 const root=document.querySelector('.journey-book'),last=document.querySelector('#next')
 const end=scrollY+last.getBoundingClientRect().top-parseFloat(getComputedStyle(last).scrollMarginTop)
 const gaps=[],frames=new Map(),stops=[],tasks=[],shifts=[],seeks=[],mounts=[],geometry=[],backsteps=[]
 const seekStart=new WeakMap()
 let previousScene='',prevY=0,previousPlate,previousScale
 const at=()=>[root.dataset.destination,Math.round(scrollY),Math.round(performance.now())]
 for(const type of ['longtask','layout-shift'])new PerformanceObserver(list=>{for(const e of list.getEntries()) if(type==='longtask')tasks.push([e.startTime,e.duration]);else shifts.push([e.startTime,e.value,e.hadRecentInput])}).observe({type})
 const src=v=>v.currentSrc.split('/').pop()
 for(const event of ['loadedmetadata','playing','waiting','seeking','seeked'])document.addEventListener(event,e=>{
 const v=e.target
 if(!(v instanceof HTMLVideoElement))return
 if(event==='seeking'){seekStart.set(v,performance.now());return}
 if(event==='seeked'){seeks.push([src(v),performance.now()-seekStart.get(v),...at()]);return}
 mounts.push([event,src(v),...at()])
 },true)
 for(const reverse of [false,true]){
 prevY=scrollY
 let prev
 await new Promise(resolve=>{
 let start
 function sample(t){
 start??=t
 const f=Math.min(1,(t-start)/(seconds*1000))
 const scene=root.dataset.destination
 if(scene!==previousScene){stops.push([...at(),location.hash]);previousScene=scene;performance.mark('scene-'+scene)}
 if(prev)gaps.push([+(t-prev).toFixed(2), ...at()])
 prev=t
 if((scrollY-prevY)*(reverse?-1:1)<-1)backsteps.push(at())
 prevY=scrollY
 for(const v of document.querySelectorAll('video')){
 const q=v.getVideoPlaybackQuality()
 if(src(v))frames.set(v,[src(v),q.totalVideoFrames,q.droppedVideoFrames,v.videoWidth])
 }
 const plate=document.querySelector('.engineering-plate')
 if(plate && scene==='skills'){
 const scale=Number(plate.style.transform.split('scale(')[1]?.split(')')[0])
 if(plate===previousPlate&&(scale-previousScale)*(reverse?-1:1)<-0.00001)geometry.push([previousScale,scale,...at()])
 previousScale=scale;previousPlate=plate
 }else previousPlate=null
 window.scrollTo({top:end*(reverse?1-f:f),behavior:'instant'})
 if(f<1)requestAnimationFrame(sample);else resolve()
 }
 requestAnimationFrame(sample)
 })
 await new Promise(r=>setTimeout(r,550))
 }
 const sorted=gaps.slice().sort((a,b)=>b[0]-a[0])
 const stats={n:gaps.length,p95:sorted[Math.floor(sorted.length*.05)][0],max:sorted[0][0],over33:gaps.filter(v=>v[0]>33.5).length,over50:gaps.filter(v=>v[0]>50).length,drops:[...frames.values()].filter(a=>a[0].includes('4k')).reduce((n,v)=>[n[0]+v[2],n[1]+v[1]],[0,0])}
 return {stats,frames:[...frames.values()],stops,tasks,shifts,seeks,mounts,backsteps,geometry,worst:sorted.slice(0,30),end,transfers:performance.getEntriesByType('resource').filter(r=>r.name.includes('.mp4')).map(r=>[r.name.split('/').pop(),r.transferSize])}
 },{seconds:Number(seconds),mode})
 console.log(name,JSON.stringify(report.stats),report.stops.map(t=>t[0]).join(' '),JSON.stringify(report.worst.slice(0,6)),report.tasks.length)
 fs.writeFileSync(out+'.json',JSON.stringify({...report,errors,width,height,seconds,version:b.version()},null,1))
 if(mode==='trace'){
 const done=new Promise(res=>cdp.once('Tracing.tracingComplete',res))
 await cdp.send('Tracing.end');await done
 fs.writeFileSync(out+'.trace.gz',zlib.gzipSync(JSON.stringify({traceEvents:trace})))
 }
 if(mode==='film'){const v=p.video();await p.close();await v.saveAs(out+'.webm');await v.delete()}
 }finally{await b.close();server?.httpServer.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
