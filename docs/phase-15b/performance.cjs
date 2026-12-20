const path = require("node:path")
const fs = require("node:fs")
const {chromium} = require(path.resolve(".tmp-phase9/tools/node_modules/playwright"))

async function enter(browser, base, mobile) {
  const options = mobile
    ? {viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2}
    : {viewport:{width:1440,height:900}}
  const page = await browser.newPage(options)
  try {
    if (mobile) {
      const cdp = await page.context().newCDPSession(page)
      await cdp.send("Network.emulateNetworkConditions", {
        offline: false, latency: 120, downloadThroughput: 187500, uploadThroughput: 93750,
      })
    }
    await page.addInitScript(() => {
      window.entry = { cls:0,lcp:[],tasks:[] }
      for (const type of ["largest-contentful-paint","layout-shift","longtask"])
        new PerformanceObserver(list => {
          for (const e of list.getEntries()) {
            if (type === "largest-contentful-paint") window.entry.lcp.push([Math.round(e.startTime), e.element?.tagName])
            if (type === "layout-shift" && !e.hadRecentInput) window.entry.cls += e.value
            if (type === "longtask") window.entry.tasks.push(e.duration)
          }
        }).observe({ type,buffered:true })
    })
    const entry = []
    for (const state of ["cold","warm"]) {
      await page.goto(base+"/journey",{waitUntil:"domcontentloaded"})
      await page.locator(".portrait-stage img").first().evaluate(img=>img.decode())
      await page.waitForTimeout(5600)
      entry.push(await page.evaluate(state => {
        const resources = [...performance.getEntriesByType("navigation"),...performance.getEntriesByType("resource")]
        return { state,...window.entry,bytes:resources.reduce((sum,r)=>sum+r.transferSize,0),
          campus:resources.filter(r=>r.name.includes("/journey/education/")).map(r=>[new URL(r.name).pathname,r.transferSize]) }
      },state))
    }
    return entry
  } finally { await page.close() }
}

async function cadence(browser,base) {
  const page=await browser.newPage({viewport:{width:1440,height:900}})
  try {
    await page.goto(base+"/journey#akshara")
    await page.waitForFunction(()=>
      document.querySelector(".campus-layer-akshara video")?.currentTime > 1,
    )
    return await page.evaluate(async ()=>{
      const pos=id=>{
        const el=document.getElementById(id)
        return scrollY+el.getBoundingClientRect().top-parseFloat(getComputedStyle(el).scrollMarginTop)
      }
      const a=pos("akshara"),b=pos("happy-valley")-48
      const samples=[]
      for(const reverse of [false,true]){
        const time=[]
        for(let i=0;i<=100;i++){
          const t=await new Promise(resolve=>requestAnimationFrame(resolve))
          scrollTo(0,(reverse?b:a)+(reverse?a-b:b-a)*i/100)
          time.push(t)
        }
        const gaps=time.slice(1).map((t,i)=>t-time[i]).sort((a,b)=>a-b)
        samples.push({reverse,n:gaps.length,p95:gaps[94],max:gaps.at(-1)})
      }
      return samples
    })
  } finally { await page.close() }
}

;(async()=>{
  const {preview}=await import("vite")
  const baseline=await preview({build:{outDir:".tmp-phase15a/candidate"},preview:{host:"127.0.0.1",port:0}})
  const candidate=await preview({build:{outDir:process.env.QA_BUILD || ".tmp-phase15b/loop-build"},preview:{host:"127.0.0.1",port:0}})
  const url=s=>"http://127.0.0.1:"+s.httpServer.address().port
  const b=await chromium.launch({channel:"chrome",args:["--disable-webgl","--no-proxy-server"]})
  const evidence={browser:b.version(),runs:[]}
  try{
    for(const mobile of [false,true])for(const [label,site] of [["15A",baseline],["15B",candidate]])
      evidence.runs.push({mobile,label,entries:await enter(b,url(site),mobile)})
    evidence.cadence=await cadence(b,url(candidate))
  } finally {
    fs.writeFileSync(".tmp-phase15b/qa/performance.json",JSON.stringify(evidence,null,2))
    console.log(JSON.stringify(evidence))
    await b.close();baseline.httpServer.close();candidate.httpServer.close()
  }
})().catch(e=>{console.error(e);process.exitCode=1})

