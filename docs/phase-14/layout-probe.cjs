// Isolate native layout work using temporary page styles in clean contexts.
const path=require('node:path'), fs=require('node:fs')
const {chromium}=require(path.resolve('.tmp-phase9/tools/node_modules/playwright'))
const variants={
 normal:'',
 system:'*{font-family:Arial!important}',
 fallback:'.journey-book{--v2-body:Manrope,Arial,sans-serif;--v2-caption:"DM Mono",monospace;--v2-display:"Newsreader Display",Georgia,serif}',
 symbols:'@font-face{font-family:Arrows;src:local("Segoe UI Symbol");unicode-range:U+2190-21FF} .journey-book *{font-family:Arrows,Manrope,Arial,sans-serif!important}',
 nativeOff:'.journey-book *{font-family:Manrope!important;letter-spacing:0!important;font-weight:400!important}',
 first:'.journey-book :is(#origins,.education-chapter,.creator-chapter,.terrain-atlas,.caption-world,.closing-layout,.journey-footer){display:none!important}'
}
;(async()=>{
const {preview}=await import('vite')
const s=await preview({build:{outDir:'.tmp-phase14/candidate'},preview:{host:'127.0.0.1',port:0}})
const b=await chromium.launch({channel:'chrome',args:['--disable-webgl','--no-proxy-server']})
const rows=[]
try{
for(const [index,name] of [...Object.keys(variants),...Object.keys(variants).reverse()].entries()){
 const p=await b.newPage({viewport:{width:1440,height:900}})
 const c=await p.context().newCDPSession(p)
 await c.send('Performance.enable')
 await p.addInitScript(css=>{
  window.longs=[]
  new PerformanceObserver(l=>window.longs.push(...l.getEntries().map(e=>e.duration))).observe({type:'longtask',buffered:true})
  const ob=new MutationObserver(()=>{if(document.head){
    ob.disconnect()
    const style=document.createElement('style')
    style.textContent=css
    document.head.append(style)
  }})
  ob.observe(document,{subtree:true,childList:true})
 },variants[name])
 await p.goto('http://127.0.0.1:'+s.httpServer.address().port+'/journey')
 await p.locator('#next').waitFor({state:'attached',timeout:5000})
 await p.evaluate(()=>document.fonts.ready)
 await p.waitForTimeout(320)
 const details=Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]))
 const row={index,name,layout:Math.round(details.LayoutDuration*1000),count:details.LayoutCount,tasks:await p.evaluate(()=>window.longs)}
 rows.push(row);console.log(row)
 await p.close()
}
}finally{fs.writeFileSync('docs/phase-14/closure/layout-probe.json',JSON.stringify(rows,null,2));await b.close();s.httpServer.close()}
})().catch(e=>{console.error(e);process.exit(1)})
