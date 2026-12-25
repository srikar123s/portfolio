const {chromium}=require('../../.tmp-phase9/tools/node_modules/playwright')
const fs=require('node:fs'), build=process.argv[2], uhd=process.argv[3]==='uhd'
;(async()=>{
 const server=await (await import('vite')).preview({build:{outDir:'.tmp-phase20/'+build},preview:{host:'127.0.0.1',port:0}})
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({viewport:uhd?{width:3840,height:2160}:{width:1440,height:900}})
 await p.addInitScript(()=>sessionStorage.setItem('portfolio-video-quality','4k'))
 await p.goto('http://127.0.0.1:'+server.httpServer.address().port+'/journey#skills')
 await p.locator('.engineering-plate').waitFor({state:'attached'})
 const results=[]
 for(const [id,select,n] of [['skills','.engineering-plate',uhd?24:10],['gallery-door','.ending-room',uhd?22:9]]){
 await p.locator('#'+id).evaluate(el=>el.scrollIntoView({behavior:'instant'}))
 await p.waitForTimeout(750)
 await p.evaluate(sel=>{
   window.moves=[]
   const plate=document.querySelector(sel)
   let t0=performance.now()
   function tick(t){
     const transform=plate.style.transform || getComputedStyle(plate).transform
     moves.push([t-t0,scrollY,new DOMMatrix(transform).a,document.querySelector('.journey-book').dataset.destination])
     window.tick=requestAnimationFrame(tick)
   }
   window.tick=requestAnimationFrame(tick)
 },select)
 for(const dir of [1,-1]){
  for(let i=0;i<n;i++){await p.mouse.wheel(0,96*dir);await p.waitForTimeout(105)}
  await p.waitForTimeout(480)
 }
 const rows=await p.evaluate(()=>{cancelAnimationFrame(window.tick);return moves})
 const delta=rows.slice(1).map(([t,y,k],i)=>[t-rows[i][0],y-rows[i][1],k-rows[i][2]])
 const stats={id,range:[Math.min(...rows.map(r=>r[2])),Math.max(...rows.map(r=>r[2]))],scrollFrames:delta.filter(x=>x[1]).length,changed:delta.filter(x=>x[2]).length,peak:Math.max(...delta.map(x=>Math.abs(x[2]))),longest:Math.max(...delta.map(x=>x[0]))}
 results.push({stats,rows})
 console.log(stats)
 }
 fs.writeFileSync(__dirname+'/'+build+(uhd?'-uhd':'')+'-wheel.json',JSON.stringify(results))
 }finally{await b.close();server.httpServer.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
