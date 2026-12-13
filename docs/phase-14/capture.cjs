const path=require('node:path')
const root='.tmp-phase14'
process.env.PLAYWRIGHT_BROWSERS_PATH=path.resolve('.tmp-phase9/browsers')
const {chromium}=require(path.resolve('.tmp-phase9/tools/node_modules/playwright'))
;(async()=>{
const name=process.argv[2]||'pilot'
const {preview}=await import('vite')
const server=await preview({build:{outDir:root+'/'+name},preview:{host:'127.0.0.1',port:0}})
const b=await chromium.launch({channel:'chrome',args:['--disable-webgl','--no-proxy-server']})
try{
for(const [width,height] of [[1440,900],[390,844]]){
const p=await b.newPage({viewport:{width,height},hasTouch:width<500,isMobile:width<500})
p.on('pageerror',e=>console.log(e))
await p.goto('http://127.0.0.1:'+server.httpServer.address().port+'/journey')
await p.locator('#next').waitFor({timeout:7000})
await p.evaluate(()=>document.fonts.ready)
const end=await p.evaluate(()=>document.querySelector('#origins').getBoundingClientRect().top-(parseFloat(getComputedStyle(document.querySelector('#origins')).scrollMarginTop)||0))
for (const k of (process.argv.slice(3).length?process.argv.slice(3):[0,.32,.55,.69,.79,1,.69,0])){
await p.evaluate(([k,end])=>{if(isNaN(Number(k))) document.getElementById(k).scrollIntoView();else scrollTo(0,end*Number(k))},[k,end])
await p.waitForTimeout(340)
console.log(width,k,await p.evaluate(()=>[scrollY,document.documentElement.scrollWidth,document.querySelector('.journey-book').dataset.mode]))
await p.screenshot({path:root+'/'+name+'-'+width+'-'+k+'.jpg',quality:89})
}
await p.close()
}
}finally{await b.close();server.httpServer.close()}
})().catch(e=>{console.error(e);process.exit(1)})
