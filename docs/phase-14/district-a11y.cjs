const fs=require('node:fs'),path=require('node:path')
const {chromium}=require(path.resolve('.tmp-phase9/tools/node_modules/playwright'))
;(async()=>{
 const {preview}=await import('vite')
 const server=await preview({build:{outDir:'.tmp-phase14/candidate'},preview:{host:'127.0.0.1',port:0}})
 const b=await chromium.launch({channel:'chrome',args:['--disable-webgl']})
 const report=[]
 try{
 for(const [width,height,reducedMotion] of [[1440,900,'no-preference'],[390,844,'no-preference'],[390,844,'reduce']]){
  const p=await b.newPage({viewport:{width,height},reducedMotion,hasTouch:width===390,isMobile:width===390})
  p.setDefaultTimeout(9000)
  await p.goto('http://127.0.0.1:'+server.httpServer.address().port+'/journey#agro-evidence')
  await p.locator('.district-trace').waitFor()
  await p.addScriptTag({path:path.resolve('.tmp-phase9/tools/node_modules/axe-core/axe.min.js')})
  for(const choice of ['Input','Match','Decision']){
   const item=p.getByRole('button',{name:choice,exact:true})
   await item.focus()
   await p.keyboard.press('Space')
   const result=await p.evaluate(async()=>{
    const {violations,incomplete}=await axe.run('.district-trace')
    return {pressed:document.activeElement.getAttribute('aria-pressed'),violations:violations.map(x=>x.id),manual:incomplete.map(x=>x.id)}
   })
   if(result.pressed!=='true'||result.violations.length)process.exitCode=1
   report.push({width,reducedMotion,choice,...result})
  }
  await p.close()
 }
 }finally{
 fs.writeFileSync('docs/phase-14/closure/district-a11y.json',JSON.stringify(report,null,2))
 console.log(report.length,report.filter(v=>v.violations.length||v.pressed!=='true'))
 await b.close();server.httpServer.close()
 }
})().catch(e=>{console.error(e);process.exit(1)})
