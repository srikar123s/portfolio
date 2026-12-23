// Run from the repository root with Playwright, Chrome and a production build.
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
process.env.PLAYWRIGHT_BROWSERS_PATH ||= path.resolve('.tmp-phase9/browsers')
const {chromium} = require(process.env.PLAYWRIGHT_PATH || path.resolve('.tmp-phase9/tools/node_modules/playwright'))
const [build = '.tmp-ch6/final', mode = 'test', name = 'current'] = process.argv.slice(2)
const out = '.tmp-ch6/'+name
fs.mkdirSync(out,{recursive:true})
const sizes = {desktop:{width:1536,height:782},mobile:{width:390,height:844}}
const ids = ['intro','akshara','happy-valley','vit-vellore','skills','agronexus','agro-horizon','terrain','terrain-end']
async function marks(page){
  return page.evaluate(ids=>ids.map(id=>{
    const el=document.getElementById(id)
    return Math.max(0,scrollY+el.getBoundingClientRect().top-parseFloat(getComputedStyle(el).scrollMarginTop))
  }),ids)
}
async function jump(page,y,delay=260){
  await page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y)
  await page.waitForTimeout(delay)
}
function sample(){
  const visible = el=>el.checkVisibility({visibilityProperty:true,opacityProperty:true}) &&
    el.getBoundingClientRect().top<innerHeight && el.getBoundingClientRect().bottom>0
  return {
    y:scrollY,chapter:document.querySelector('.chapter-menu summary').innerText,
    scene:document.querySelector('.journey-book').dataset.scene,
    shot:document.querySelector('.early-years').dataset.openingShot,
    stage:document.querySelector('.creator-visual')?.dataset.stage,
    video:[...document.querySelectorAll('video')].filter(visible).map(v=>v.currentSrc.split('/').pop()),
    playing:[...document.querySelectorAll('video')].filter(v=>!v.paused).map(v=>v.currentSrc.split('/').pop()),
    titles:[...document.querySelectorAll('h2')].filter(visible).map(el=>el.innerText)
  }
}
async function profile(page,cdp,m,device){
  const events=[]
  cdp.on('Tracing.dataCollected',packet=>events.push(...packet.value))
  await cdp.send('Tracing.start',{categories:'devtools.timeline,blink.user_timing,media,cc,benchmark,disabled-by-default-devtools.timeline.frame',transferMode:'ReportEvents'})
  const metrics = await page.evaluate(async m=>{
    const shifts=[],times=[],videos=[],seeks=[],valleyTimes=[]
    const obs=new PerformanceObserver(list=>list.getEntries().forEach(e=>shifts.push([e.value,e.hadRecentInput])))
    obs.observe({type:'layout-shift'})
    let began
    document.addEventListener('seeking',e=>{if(e.target.closest('.terrain-valley-layer'))began=performance.now()},true)
    document.addEventListener('seeked',e=>{if(began&&e.target.closest('.terrain-valley-layer'))seeks.push(performance.now()-began)},true)
    function run(from,to,ms){
      return new Promise(resolve=>{
        let first,last
        function step(t){
          if(last){times.push(t-last);if(from===m[7])valleyTimes.push(t-last)}
          first??=t
          last=t
          let p=Math.min(1,(t-first)/ms)
          scrollTo({top:from+(to-from)*p,behavior:'instant'})
          if(p===1)resolve()
          else requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      })
    }
    for(let i=0;i<m.length-1;i++){
      performance.mark('scene-'+i)
      await run(m[i],m[i+1],[900,950,950,1300,1900,4500,850,10000][i])
    }
    await run(m[8],m[0],3300)
    await new Promise(r=>setTimeout(r,120))
    obs.disconnect()
    for(const v of document.querySelectorAll('video')){
      const q=v.getVideoPlaybackQuality()
      videos.push([v.currentSrc.split('/').pop(),q.totalVideoFrames,q.droppedVideoFrames])
    }
    return {times,shifts,videos,seeks,valleyTimes}
  },m)
  const done=new Promise(r=>cdp.once('Tracing.tracingComplete',r))
  await cdp.send('Tracing.end')
  await done
  fs.writeFileSync(out+'/'+device+'.trace.json.gz',require('node:zlib').gzipSync(JSON.stringify({traceEvents:events})))
  const stats=a=>{
    a.sort((x,y)=>x-y)
    return {count:a.length,p95:a[Math.floor(.95*a.length)],max:a.at(-1),over40:a.filter(x=>x>40).length}
  }
  const main=events.find(e=>e.name==='thread_name'&&e.args.name==='CrRendererMain'&&events.some(a=>a.pid===e.pid&&a.name==='scene-0'))
  const list=events.filter(e=>e.pid===main?.pid&&e.tid===main?.tid&&e.dur)
  const at = events.find(e=>e.name==='scene-0').ts
  const drops=events.filter(e=>e.name==='DroppedFrame').map(e=>Math.round((e.ts-at)/1000))
  const images=events.filter(e=>e.name==='GpuImageDecodeCache::DecodeImage'&&e.dur).map(e=>({ms:Math.round((e.ts-at)/1000),duration:e.dur/1000}))
  const report={browser:page.context().browser().version(),drops,images,frames:stats(metrics.times),valley:stats(metrics.valleyTimes),shifts:metrics.shifts,videos:metrics.videos,seeks:stats(metrics.seeks),
    timings:Object.fromEntries(['Layout','Paint','UpdateLayoutTree','FireAnimationFrame'].map(k=>[k,stats(list.filter(e=>e.name===k).map(e=>e.dur/1000))]))}
  console.log(device, report.frames,report.valley,report.seeks,report.shifts,report.drops.length)
  fs.writeFileSync(out+'/'+device+'.json',JSON.stringify(report,null,2))
}
async function record(page,m,device){
  const factor={normal:1,slow:1.38,rapid:.28}[name]
  const {history:sequence,frames}=await page.evaluate(async ({m,factor})=>{
    const history=[]
    const root=document.querySelector('.journey-book')
    new MutationObserver(()=>{
      if(history.at(-1)?.owner!==root.dataset.scene)history.push({owner:root.dataset.scene,y:scrollY,time:performance.now()})
    }).observe(root,{attributes:true,attributeFilter:['data-scene']})
    const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
    function run(a,b,duration){
      return new Promise(resolve=>{
        let start
        function step(t){
          start??=t
          const p=Math.min(1,(t-start)/duration)
          scrollTo({top:a+(b-a)*p,behavior:'instant'})
          if(p<1)requestAnimationFrame(step)
          else resolve()
        }
        requestAnimationFrame(step)
      })
    }
    const ms=[1560,1950,1950,2250,2820,8550,1590,10000]
    const frames=[]
    const watch=new MutationObserver(()=>{
      const layer=root.querySelector('.terrain-valley-layer')
      if(layer && root.dataset.scene==='terrain') frames.push([+layer.dataset.frame,layer.dataset.medium,scrollY,performance.now()])
    })
    watch.observe(root,{subtree:true,attributes:true,attributeFilter:['data-frame','data-medium']})
    history.push({owner:root.dataset.scene,y:scrollY,time:performance.now()})
    for(let i=0;i<8;i++)await run(m[i],m[i+1],ms[i]*factor)
    await wait(780)
    for(let i=7;i>=0;i--)await run(m[i+1],m[i],ms[i]*factor*.75)
    await wait(570)
    return {history,frames}
  },{m,factor})
  fs.writeFileSync(out+'/'+device+'-frames.json',JSON.stringify(frames))
  fs.writeFileSync(out+'/'+device+'-order.json',JSON.stringify(sequence,null,2))
  console.log(name,device,sequence.map(s=>s.owner))
  const video=page.video()
  await page.context().close()
  await video.saveAs(out+'/'+device+'-'+name+'.webm')
  await video.delete()
  assert.deepEqual(sequence.map(s=>s.owner),['intro','akshara','happy-valley','vit-vellore','skills','agronexus','terrain','agronexus','skills','vit-vellore','happy-valley','akshara','intro'])
}

async function verify(page,cdp,m,device){
  const checks=[]
  const ok=(msg,passed,obj)=>{assert.ok(passed,msg+' '+JSON.stringify(obj));checks.push(msg)}
  const shot=async label=>page.screenshot({path:out+'/'+device+'-'+label+'.jpg',type:'jpeg',quality:94})
  const still=async (y,label,delay=200)=>{await jump(page,y,delay);if(label)await shot(label);return page.evaluate(sample)}
  const clipNames=['portrait','akshara','happy-valley','vit-block']
  ok('one engineering desk and no intermediate set',await page.locator('.engineering-desk').count()===1&&await page.locator('.near-room,.campus-library-photo,.academic-exit').count()===0)
  for(const direction of [1,-1]){
    for(const i of direction>0?[0,1,2,3]:[3,2,1,0]){
      const label=ids[i]+(direction<0?'-return':'')
      const state=await still(m[i]+50,label,450)
      ok(label+' only approved loop is playing and visible',state.scene===ids[i]&&state.video.length===1&&state.video[0].startsWith(clipNames[i])&&state.playing.length===1&&state.playing[0]===state.video[0],state)
      ok(label+' no other heading',state.titles.length===1,state)
      const t=await page.evaluate(()=>[...document.querySelectorAll('video')].find(v=>!v.paused)?.currentTime)
      await page.waitForTimeout(140)
      ok(label+' time advances',await page.evaluate(t=>[...document.querySelectorAll('video')].some(v=>!v.paused&&v.loop&&v.currentTime!==t),t))
      for(const f of [.38,.78,.98]){
        const r=await still(m[i]+(m[i+1]-m[i])*f,null,100)
        ok(label+' owns '+f,r.scene===ids[i]&&r.video.length===1&&r.video[0].startsWith(clipNames[i]),r)
      }
    }
    if(direction<0)break
    const desk=await still(m[4]+3,'engineering-desk')
    ok('desk with no external video',desk.scene==='skills'&&!desk.video.length&&desk.titles.length===1,desk)
    for(const f of [.3,.52,.77,.91]){
      await still(m[4]+(m[5]-m[4])*f,'camera-'+f)
    }
    for(const side of [-3,3])await still(m[5]+side,side<0?'bezel':'entry')
    for(const frame of [26,105,166,207,166,105,26]){
      const state=await still(m[5]+(m[6]-m[5])*(.05+.95*frame/219),'frame-'+frame)
      const displayed=await page.evaluate(()=>[+document.querySelector('.creator-aperture').dataset.mediaFrame,...[...document.querySelectorAll('.agro-film-cues li')].filter(el=>el.checkVisibility({visibilityProperty:true})).map(el=>+el.dataset.cue)])
      ok('crop and one caption '+frame,state.scene==='agronexus'&&state.titles.length===1&&state.video.length===1&&state.video[0].startsWith('rice-lifecycle')&&Math.abs(displayed[0]-frame)<=1&&displayed.length===2&&displayed[1]===(frame<53?0:frame<143?1:frame<184?2:3),{state,displayed})
    }
    await still(m[6]+30,'harvest')
    const valley=await still(m[7]+2,'valley',480)
    ok('cut to valley',valley.scene==='terrain'&&valley.video.every(v=>v.startsWith("valley")), valley)
    for(const frame of [0,24,72,120,168,216,239,216,168,120,72,24,0]){
      const state=await still(m[7]+(m[8]-m[7])*frame/240,'valley-'+frame,260)
      const shown=await page.locator('.terrain-valley-layer').evaluate(el=>{
        const film=el.querySelector('video')
        return {frame:+el.dataset.frame, medium:el.dataset.medium, paused:film.paused, loop:film.loop,
          time:film.currentTime, cues:[...document.querySelectorAll('.valley-cues li')].flatMap((li,i)=>li.hidden?[]:[i])}
      })
      ok('valley frame '+frame,state.scene==='terrain'&&state.titles.length===1&&state.playing.length===0&&
        shown.paused&&!shown.loop&&shown.frame===frame&&Math.abs(shown.time*24-frame)<1&&shown.medium===(frame?'video':'still')&&
        shown.cues.length===1&&shown.cues[0]===Math.floor(frame/48),{state,shown})
    }
    // Native input with a hold before touchend to avoid inertial scrolling.
    const gesture=async sign=>{
      if(device==='mobile'){
        await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:220,y:390}]})
        for(let i=1;i<=14;i++){
          await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:220,y:390-sign*i*14}]})
          await page.waitForTimeout(15)
        }
        await page.waitForTimeout(120)
        await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
      }else{
        await page.mouse.move(900,400)
        await page.mouse.wheel(0,sign*185)
      }
      await page.waitForTimeout(350)
      return Number(await page.locator('.terrain-valley-layer').getAttribute('data-frame'))
    }
    await jump(page,m[7]+10)
    const forward=await gesture(1)
    const back=await gesture(-1)
    ok('native input scrubs forward and back',forward>15&&back<forward-12,{forward,back})
    for(const idx of [3,5,2,4,1,7,0,3]){
      const state=await still(m[idx]+125,null,100)
      ok('jump '+idx,state.scene===ids[idx]&&(idx>=5||!state.video.some(v=>v.includes('rice')))&&state.titles.length===1,state)
    }
    const pause=page.locator('#vit-vellore button')
    await pause.focus();await page.keyboard.press('Enter')
    await page.waitForTimeout(160)
    ok('keyboard pause',(await page.evaluate(sample)).playing.length===0)
    await page.keyboard.press('Enter')
    await page.waitForTimeout(180)
    ok('keyboard resume',(await page.evaluate(sample)).playing.length===1)
  }
  const base=new URL(page.url()).origin
  for(const [id,owner] of [['workspace','akshara'],['library','skills'],['education','vit-vellore'],['agro-method','agronexus'],['agro-evidence','agronexus']]){
    await page.goto(base+'/journey#'+id)
    await page.waitForTimeout(450)
    const state=await page.evaluate(sample)
    ok('bookmark '+id,state.scene===owner,state)
  }
  await page.goto(base+'/journey#education')
  await page.reload()
  await page.waitForTimeout(650)
  ok('cold Education deep link',(await page.evaluate(sample)).scene==='vit-vellore')
  await page.locator('.journey-preference input').check()
  await page.waitForTimeout(240)
  ok('stills use the campus photographs and one desk', await page.locator('.campus-document img').count()===3&&await page.locator('.engineering-desk').count()===1&&await page.locator('.campus-motion-image').count()===0)
  await page.locator('.journey-preference input').uncheck()
  await page.waitForTimeout(400)
  ok('restore campus after static mode',(await page.evaluate(sample)).scene==='vit-vellore')
  await page.route('**/*vit-block*.mp4',r=>r.abort())
  await page.route('**/*vit-block*.webm',r=>r.abort())
  await page.reload()
  await page.waitForTimeout(900)
  const fallback=await page.evaluate(sample)
  ok('VIT media failure retains the VIT photo',fallback.scene==='vit-vellore'&&!fallback.video.length&&await page.locator('.campus-layer-vit-block .campus-photo').evaluate(img=>img.naturalWidth>0&&img.checkVisibility({visibilityProperty:true})),fallback)
  await verifyTerrain(page,m,ok,base)
  console.log(device,checks.length,'checks passed')
  fs.writeFileSync(out+'/'+device+'-checks.json',JSON.stringify(checks,null,2))
}
async function verifyTerrain(page,m,ok,base){
  for (const id of ['terrain-layers','terrain-publication','terrain']) {
    await page.goto(base+'/journey#'+id)
    await page.reload()
    await page.waitForTimeout(650)
    const box=await page.locator('#'+id).boundingBox()
    ok('deep link '+id, box&&box.y>=-2&&box.y<160,box)
  }
  await page.locator('.valley-case').focus()
  await page.keyboard.press('Enter')
  await page.locator('#terrain-evidence').waitFor()
  await page.waitForTimeout(400)
  const evidence=await page.locator('#terrain-evidence').boundingBox()
  ok('keyboard opens actual maps',evidence.y<200 && evidence.y>=-2,evidence)
  for(const choice of ['Elevation','Rainfall','Flow accumulation','Composite risk']) {
    const control=page.locator('#terrain-evidence .terrain-layer-controls button').filter({hasText:choice})
    await control.click()
    await page.locator('#terrain-evidence .terrain-map-picture img').evaluate(img=>img.decode())
    ok('real map '+choice,(await page.locator('#terrain-evidence .terrain-map-heading').innerText()).includes(choice))
  }
  await page.route('**/journey/digital-twin/*.mp4',r=>r.abort())
  await page.goto(base+'/journey#terrain')
  await page.locator('.terrain-valley-layer').waitFor()
  for (const n of [1,2,3,4,5,3,1,4]){
    await jump(page,m[7]+(m[8]-m[7])*(n-.5)/5)
    const image=await page.locator('.terrain-valley-layer img:not([hidden])').evaluate(el=>el.naturalWidth>0&&el.currentSrc)
    ok('failed video still '+n,image&&image.endsWith('stage-'+n+'.webp'),image)
  }
  await page.locator('.journey-preference input').check()
  await page.waitForTimeout(300)
  ok('all cues visible in stills mode',await page.locator('.valley-cues li:visible').count()===5 && await page.locator('.terrain-valley-layer').count()===0)
  await page.locator('.journey-preference input').uncheck()
  await page.waitForTimeout(400)
  ok('return to terrain', (await page.evaluate(sample)).scene==='terrain')
}

async function check(page,cdp,m,device){
  for(const [label,y] of [['cut',m[7]-5],['valley',m[7]+4],['rain',m[7]*.66+m[8]*.34],['slide',m[7]*.31+m[8]*.69],['end',m[8]]]){
    await jump(page,y,550)
    const state=await page.evaluate(sample)
    console.log(label,JSON.stringify(state),await page.locator('.terrain-valley-layer').evaluate(el=>[el.dataset.frame,el.dataset.medium]))
    await page.screenshot({path:out+'/'+device+'-'+label+'.jpg',type:'jpeg',quality:88})
  }
}
;(async()=>{
  const {preview}=await import('vite')
  const server=await preview({build:{outDir:build},preview:{host:'127.0.0.1',port:0}})
  const base='http://127.0.0.1:'+server.httpServer.address().port
  const browser=await chromium.launch({channel:'chrome',args:['--disable-webgl','--no-proxy-server']})
  try{
    for(const [device,viewport] of Object.entries(sizes)){
      if(process.env.ONLY && device!==process.env.ONLY) continue
      const mobile=device==='mobile'
      const ctx=await browser.newContext({viewport,isMobile:mobile,hasTouch:mobile,
        ...(mode==='record'?{recordVideo:{dir:out+'/raw',size:viewport}}:{})})
      const page=await ctx.newPage()
      const cdp=await ctx.newCDPSession(page)
      page.on('pageerror',err=>console.error(err))
      await page.goto(base+'/journey')
      await page.locator('#terrain').waitFor({state:'attached'})
      await page.evaluate(()=>document.fonts.ready)
      await page.waitForTimeout(850)
      const m=await marks(page)
      console.log(device,m)
      if(mode==='links')await verifyTerrain(page,m,(name,val,details)=>{console.log(name,val,details);assert.ok(val)},base)
      else if(mode==='profile')await profile(page,cdp,m,device)
      else if(mode==='record') {await record(page,m,device);continue}
      else if(mode==='test')await verify(page,cdp,m,device)
      else await check(page,cdp,m,device)
      await ctx.close()
    }
  }finally{await browser.close();server.httpServer.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
