const path=require('node:path')
const {chromium}=require(path.resolve('.tmp-phase9/tools/node_modules/playwright'))
;(async()=>{
const {preview}=await import('vite')
const server=await preview({build:{outDir:'.tmp-phase14/'+(process.argv[2]||'cut2')},preview:{host:'127.0.0.1',port:0}})
const b=await chromium.launch({channel:'chrome',args:['--disable-webgl']})
try{
for(const css of ["",".immersive .passage{display:none}",".immersive .passage:not([data-shot]) > *{visibility:hidden}",".immersive #intro {display:block!important}",".immersive .journey-narrative{contain:paint}"]){
 const p=await b.newPage({viewport:{width:1440,height:900}})
 await p.addInitScript(css=>{
  window.shifts=[]
  window.tasks=[]
  if(css)document.addEventListener('readystatechange',()=>{const s=document.createElement('style');s.textContent=css;document.head.append(s)})
  new PerformanceObserver(list=>list.getEntries().forEach(e=>window.shifts.push([e.value,...e.sources.map(s=>[s.node?.className,s.node?.id,s.previousRect.x,s.previousRect.y,s.previousRect.width,s.previousRect.height,s.currentRect.x,s.currentRect.y,s.currentRect.width,s.currentRect.height])]))).observe({type:'layout-shift',buffered:true})
  new PerformanceObserver(list=>list.getEntries().forEach(e=>window.tasks.push([e.startTime,e.duration]))).observe({type:'longtask',buffered:true})
 },css)
 await p.goto('http://127.0.0.1:'+server.httpServer.address().port+'/journey')
 await p.waitForTimeout(1700)
 console.log(css,JSON.stringify(await p.evaluate(()=>[window.shifts,window.tasks])))
 await p.close()
}
}finally{await b.close();server.httpServer.close()}
})()
