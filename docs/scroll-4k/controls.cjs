const assert = require('node:assert/strict')
const fs = require('node:fs')
const {chromium} = require('../../.tmp-phase9/tools/node_modules/playwright')
;(async () => {
  const server = await (await import('vite')).preview({
    build:{outDir:'.tmp-phase20/final'},preview:{host:'127.0.0.1',port:0}
  })
  const b = await chromium.launch({channel:'chrome'})
  const result = {errors:[],shots:[]}
  try {
    const page = await b.newPage({viewport:{width:1440,height:900}})
    page.setDefaultTimeout(15000)
    page.on('pageerror',e=>result.errors.push(e.message))
    await page.goto('http://127.0.0.1:' + server.httpServer.address().port + '/journey')
    await page.locator('#next').waitFor({state:'attached'})
    await page.locator('.film-quality').selectOption('4k')
    const jump = async id => {
      await page.locator('#'+id).evaluate(el=>el.scrollIntoView({behavior:'instant'}))
      await page.waitForTimeout(350)
    }
    const active = async name => {
      await page.waitForFunction(name=>{
        const running = Array.from(document.querySelectorAll('video')).filter(v=>!v.paused)
        return running.length === 1 && running[0].currentSrc.endsWith(name+'-4k.mp4') &&
          running[0].videoWidth===3840 && running[0].currentTime>0.05 && running[0].loop
      },name)
      result.shots.push(await page.evaluate(()=>[location.hash,document.querySelector('.journey-book').dataset.scene,
        ...Array.from(document.querySelectorAll('video')).filter(v=>!v.paused).map(v=>v.currentSrc.split('/').pop())]))
    }
    await active('portrait')
    await jump('akshara')
    await active('akshara')
    const button=page.locator('#akshara .campus-controls button')
    await button.click()
    const time = () => page.locator('.campus-layer-akshara video').evaluate(v=>v.currentTime)
    result.before = await time()
    await jump('next')
    await page.waitForFunction(()=>!document.querySelector('video[src*="-4k"]'))
    await jump('akshara')
    await page.waitForFunction(()=>document.querySelector('#akshara button')?.textContent==='Resume scene')
    result.after=await time()
    assert.ok(Math.abs(result.after-result.before)<.12)
    await button.click()
    await active('akshara')
    for(const [id,src] of [['happy-valley','happy-valley'],['education','vit-block'],['happy-valley','happy-valley'],['intro','portrait']]){
      await jump(id)
      await active(src)
    }
    await page.locator('.journey-preference input').check()
    await page.waitForFunction(()=>!document.querySelector('video[src*="-4k"]'))
    assert.deepEqual(result.errors,[])
    console.log(result)
  } finally {
    fs.writeFileSync(__dirname+'/controls.json',JSON.stringify(result,null,2))
    await b.close()
    server.httpServer.close()
  }
})().catch(e=>{console.error(e);process.exitCode=1})
