const fs = require('node:fs'),path = require('node:path')
const {chromium}=require(path.resolve('.tmp-phase9/tools/node_modules/playwright'))
const out='docs/phase-14/closure/'
const report={checks:[],errors:[],poses:[]}
function check(key,ok,details){
 report.checks.push({key,ok,details})
 if(!ok){console.log('FAIL',key,details);process.exitCode=1}
}
;(async()=>{
 const {preview}=await import('vite')
 const server=await preview({build:{outDir:'.tmp-phase14/candidate'},preview:{host:'127.0.0.1',port:0}})
 const url='http://127.0.0.1:'+server.httpServer.address().port+'/journey'
 const b=await chromium.launch({channel:'chrome',args:['--disable-webgl','--no-proxy-server']})
 report.browser=b.version()
 try{
 for(const [width,height,mode] of [[1440,900,'desktop'],[390,844,'phone'],[768,1024,'tablet'],[390,844,'noObservers'],[390,844,'reduced'],[1440,900,'low']]){
  const p=await b.newPage({viewport:{width,height},hasTouch:width<1000,isMobile:width<1000})
  p.on('pageerror',e=>report.errors.push(e.message))
  p.setDefaultTimeout(7000)
  if(mode==='noObservers')await p.addInitScript(()=>{delete window.ResizeObserver;delete window.IntersectionObserver})
  const still=mode==='noObservers'||mode==='reduced'
  if(mode==='reduced')await p.emulateMedia({reducedMotion:'reduce'})
  await p.goto(url+(still?'#agro-evidence':''))
  await p.locator('#next').waitFor({state:'attached'})
  const wait=()=>p.waitForTimeout(430)
  const go=async id=>{await p.evaluate(id=>document.getElementById(id).scrollIntoView({behavior:'instant'}),id);await wait()}
  const detail=()=>p.locator('.journey-book').getAttribute('data-detail')
  const choose=async q=>{await p.selectOption('.film-quality',q);await wait()}
  const shoot=tag=>p.screenshot({path:out+mode+'-'+tag+'.jpg',quality:91})
  await wait()
  if(still){
   check(mode+' reads static',await p.locator('.journey-book').getAttribute('data-mode')==='stills')
   const gap=(await p.locator('#agro-evidence').boundingBox()).y-(await p.locator('.journey-header').boundingBox()).height
   check(mode+' static anchor',Math.abs(gap)<4,gap)
  }else{
   if(mode==='desktop'){
    const initial=await detail()
    await p.setViewportSize({width:740,height:900});await wait()
    check('auto responds to resize',initial==='high'&&await detail()==='medium',[initial,await detail()])
    await choose('low')
    await p.setViewportSize({width,height});await wait()
    check('low survives resize',await detail()==='low')
    await choose('auto')
    check('auto restores desktop',await detail()==='high')
   }
   if(mode==='low')await choose('low')
   await go('agronexus');await wait()
   await shoot('field')
   if(mode==='low'){
    await go('terrain')
    await go('next');await wait()
    const unused=await p.evaluate(()=>performance.getEntriesByType('resource').map(e=>e.name).filter(n=>/maple|grass/.test(n)))
    check('low skips foreground downloads',!unused.length,unused)
   }else{
    const samples=[]
    for(const from of ['agronexus','agro-horizon','next']){
     await go(from)
     await go('agro-evidence')
     const state=await p.locator('.crop-plane').evaluate(el=>{
      const r=el.getBoundingClientRect(),bg=el.previousElementSibling.getBoundingClientRect()
      const matrix=new DOMMatrix(getComputedStyle(el).transform)
      return {matrix:matrix.toString(),photo:el.naturalWidth,near:r.width/bg.width,far:Math.round(100*(r.top-bg.top))/100,shot:el.closest('.creator-aperture').dataset.shot}
     })
     samples.push(state)
    }
    report.poses.push({mode,samples})
    check(mode+' ground perspective',samples[0].near>1.025&&samples[0].shot==='field'&&samples[0].photo===1200,samples[0])
    check(mode+' ground reverses',new Set(samples.map(o=>o.matrix)).size===1)
   }
  }
  await go('agro-evidence')
  check(mode+' lookup not obstructed',!await p.locator('.plot-link').isVisible())
  const steps=p.locator('.district-trace button')
  for(let i=0;i<3;i++){
   const el=steps.nth(i)
   if(width<1000) await el.tap()
   else {await el.focus();await p.keyboard.press('Enter')}
   check(mode+' step '+i,await el.getAttribute('aria-pressed')==='true'&&(await p.locator('#district-result').innerText()).includes(['Kakinada','kakinada','boundary_review'][i]))
  }
  await wait()
  await shoot('district')
  check(mode+' reflow',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await go('next')
  if(mode==='desktop'){
   await wait()
   check('meadow light wind',await p.locator('.meadow-grass').evaluate(e=>getComputedStyle(e).animationName==='meadow-wind'))
   await p.emulateMedia({reducedMotion:'reduce'});await wait()
   check('reduced drops camera',await p.locator('.screen-track').count()===0)
  }
  await p.close()
 }
 check('no page errors',!report.errors.length,report.errors)
 }finally{
  fs.writeFileSync(out+'checks.json',JSON.stringify(report,null,2));console.log(report.checks.length,report.errors)
  await b.close();server.httpServer.close()
 }
})().catch(e=>{console.error(e);process.exit(1)})
