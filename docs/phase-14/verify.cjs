const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const {chromium}=require(path.resolve('.tmp-phase9/tools/node_modules/playwright'))
const ids=Object.keys(require('../phase-13/after/revisions.json'))
const report={errors:[],checks:[],poses:{},routes:[]}
const out='docs/phase-14/qa'
fs.mkdirSync(out,{recursive:true})
const task=process.argv[2]||'scenes'
function check(label,value){
 report.checks.push([label,!!value])
 if(!value){console.log('FAIL',label);process.exitCode=1}
}
;(async()=>{
const {preview}=await import('vite')
const server=await preview({build:{outDir:'.tmp-phase14/candidate'},preview:{host:'127.0.0.1',port:0}})
const base='http://127.0.0.1:'+server.httpServer.address().port
const b=await chromium.launch({channel:'chrome',args:['--disable-webgl','--no-proxy-server']})
report.version=b.version()
try{
if(task==='routes'){
const p=await b.newPage()
p.setDefaultTimeout(8500)
p.on('pageerror',e=>report.errors.push(e.message))
assert.equal(ids.length,15)
for(const k of ['top','education','contact','skills','work','patent']){
 await p.goto(base+'/#'+k)
 await p.locator('#'+k).first().waitFor({state:'attached'})
 report.routes.push('/#'+k)
}
for (const id of ids){
 const titles=[]
 for(const route of ['/projects/'+id,'/#project/'+id]){
 await p.goto(base+route)
 const el=p.locator('.deep-dive-title').first()
 await el.waitFor()
 titles.push(await el.textContent())
 report.routes.push(route)
 }
 check(id,titles[0]&&titles[0]===titles[1])
}
for(const suffix of ['', '?review=14']){
for(const file of ['multi%20hazard.pdf','multi-hazard.pdf','Multi-Hazard-Patent-Report.pdf','Srikar-Yalamarthi.pdf']){
const res=await p.request.get(base+'/'+file+suffix)
const digest=require('node:crypto').createHash('sha256').update(await res.body()).digest('hex')
check(file+suffix,res.status()===200&&res.headers()['content-type'].startsWith('application/pdf')&&digest===(file.startsWith('S')?'eb12c38ba9b17b6ca89166f92f268a0479b903e2ba64fda21491c5b7731c60a1':'9eda2d6fe990d0aa6815242d779e929c2772b27571a410367097b224232e2435'))
}}
}else{
for(const [width,height] of [[1440,900],[390,844],[1024,768],[768,1024],[360,740],[1920,1080]]){
const p=await b.newPage({viewport:{width,height},hasTouch:width<1100,isMobile:width<900})
p.setDefaultTimeout(6000)
p.on('pageerror',e=>report.errors.push(e.message))
await p.goto(base+'/journey')
await p.locator('#next').waitFor({state:'attached'})
await p.evaluate(()=>document.fonts.ready)
const settle=()=>p.waitForTimeout(330)
const seek=async (a,b=a,f=0)=>{
 await p.evaluate(([a,b,f])=>{
 const pos=k=>{const e=document.getElementById(k);return scrollY+e.getBoundingClientRect().top-(parseFloat(getComputedStyle(e).scrollMarginTop)||0)}
 scrollTo(0,pos(a)+(pos(b)-pos(a))*f)
 },[a,b,f]);await settle()
}
await settle()
check(width+' no overflow',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
check(width+' poster',await p.locator('.near-room img').evaluate(el=>el.naturalWidth>0))
if(width===1440){
for(const q of ['low','medium','high','auto']){
 await p.selectOption('.film-quality',q)
 await settle()
 const state=await p.evaluate(()=>[document.querySelector('.journey-book').dataset.detail,document.querySelector('.near-room img').currentSrc])
 check('quality '+q,(state[0]===q||q==='auto')&&state[1].includes(state[0]==='high'?'desk-wide':'desk-small'))
}
for (const [a,z,t,selector] of [['intro','origins',.54,'.passage'],['happy-valley','vit-vellore',.61,'.academic-aperture'],['skill-speech','monitor',.72,'.creator-aperture'],['agro-horizon','terrain',.78,'.creator-aperture'],['caption-implementation','workspace-return',.76,'.caption-aperture'],['gallery-door','next',.2,'.closing-aperture']]){
 const states=report.poses[a]=[]
 for(const start of [a,z,'projects']){
 await seek(start)
 await seek(a,z,t)
 const el=p.locator(selector)
 await el.waitFor()
 await settle()
 states.push(await el.evaluate(el=>[scrollY,el.dataset.shot,...[el,...el.querySelectorAll('[style]')].filter(e=>el.classList.contains('academic-aperture')||!e.closest('.academic-frame')).map(e=>Array.from(e.style).sort().map(k=>[k,e.style.getPropertyValue(k)]))]))
 }
 check('reverse/jump '+a,new Set(states.map(s=>JSON.stringify(s))).size===1)
 await p.screenshot({path:out+'/cut-'+a+'.jpg',quality:87})
}
}
await seek('skills')
await p.locator('.creator-pin').first().waitFor()
for(const pin of await p.locator('.creator-pin').all()){
 const visible=await pin.evaluate(el=>{const r=el.getBoundingClientRect();return el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))})
 check(width+' '+await pin.getAttribute('aria-label'),visible)
 if(!visible)continue
 if(width<1100) await pin.tap();else await pin.click()
 check('dialog',await p.locator('dialog.creator-panel[open]').isVisible())
 await p.keyboard.press('Escape')
 await p.waitForTimeout(100)
 check('restore',await pin.evaluate(el=>el===document.activeElement))
}
if(width===1440||width===390){
await seek('terrain-layers')
for(const item of await p.locator('.terrain-layer-controls button').all()){
 await item.click()
 check('map '+await item.innerText(),await item.getAttribute('aria-pressed')==='true'&&await p.locator('#active-terrain-map img').evaluate(async el=>{await el.decode();return el.naturalWidth>0}))
}
await seek('caption-craft')
const listen=p.locator('.studio-link button')
check('clip inside '+width,await listen.evaluate(e=>e.getBoundingClientRect().left>=0&&e.getBoundingClientRect().right<=innerWidth))
await listen.click()
await p.waitForFunction(()=>document.querySelector('.studio-link audio')?.currentTime>.1)
check('clip plays',/Pause/.test(await listen.innerText()))
await listen.click()
await seek('caption-process')
for(const item of await p.locator('.caption-select button').all()){
 await item.click()
 check('demo '+await item.innerText(),await item.getAttribute('aria-pressed')==='true')
}
await seek('milestones')
await p.getByRole('button',{name:'View publication record'}).click()
check('viewer',await p.locator('.evidence-dialog[open]').isVisible())
await p.keyboard.press('Escape')
await seek('next')
check('contact',await p.locator('#next a[href^="mailto:"]').count()===1)
await seek('intro')
await p.emulateMedia({reducedMotion:'reduce'})
await settle()
check('reduced motion',!await p.locator('.film-stage,.screen-track').count())
}
await p.close()
}
}
check('errors',!report.errors.length)
}finally{
fs.writeFileSync(out+'/'+task+'.json',JSON.stringify(report,null,2))
console.log(task,report.checks.length,report.errors)
await b.close();server.httpServer.close()
}
})().catch(e=>{console.error(e);process.exit(1)})
