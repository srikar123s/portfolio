const fs=require('node:fs'),path=require('node:path'),z=require('node:zlib')
const {chromium}=require(path.resolve('.tmp-phase9/tools/node_modules/playwright'))
const root=path.resolve('.tmp-phase14/finish/lab'), out=path.resolve('docs/phase-14/closure')
;(async()=>{
 const {build,preview}=await import('vite')
 for(const f of ['index.html','study.jsx'])fs.copyFileSync(path.join(__dirname,f),path.join(root,f))
 fs.mkdirSync(root+'/public',{recursive:true})
 for(const f of ['field-preview.webp','leaf-light-small.webp'])fs.copyFileSync('public/journey/'+f,root+'/public/'+f)
 fs.copyFileSync(fs.existsSync('.tmp-phase14/finish/reversals.webm')?'.tmp-phase14/finish/reversals.webm':'.tmp-phase14/reversals.webm',root+'/public/cut.webm')
 await build({root,configFile:false,logLevel:'error'})
 const server=await preview({root,configFile:false,preview:{host:'127.0.0.1',port:0}})
 const b=await chromium.launch({channel:'chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-proxy-server']})
 const p=await b.newPage({viewport:{width:960,height:565}})
 const report={errors:[],version:b.version(),poses:[]}
 p.on('pageerror',e=>report.errors.push(e.message))
 p.on('console',msg=>{if(msg.type()==='error') console.log(msg.text().slice(0,280))})
 try{
 const scripts=fs.readdirSync(root+'/dist/assets').filter(s=>s.endsWith('.js'))
 report.gzip=scripts.reduce((n,s)=>n+z.gzipSync(fs.readFileSync(root+'/dist/assets/'+s)).length,0)
 await p.goto('http://127.0.0.1:'+server.httpServer.address().port)
 await p.waitForFunction(()=>window.study,null,{timeout:12000})
 for(const [key,x] of [['start',0],['travel',1],['hinge',1],['return',0]]){
  if(key==='hinge')await p.mouse.click(720,255)
  if(key==='return')await p.getByRole('button').click()
  await p.evaluate(x=>window.pose(x),x)
  await p.waitForTimeout(380)
  const data=await p.locator('canvas').screenshot({path:out+'/lab-'+key+'.jpg',quality:92})
  report.poses.push({...await p.evaluate(()=>window.study),digest:require('crypto').createHash('sha256').update(data).digest('hex')})
 }
 report.video=await p.evaluate(async()=>{
   const v=document.createElement('video')
   v.style.position='fixed';v.style.inset='0';v.muted=true;v.src='/cut.webm';v.preload='auto';document.body.append(v)
   await new Promise((res,rej)=>{v.onloadeddata=res;v.onerror=rej})
   const seeks=[]
   for(const t of [1.1,2,3.5,4.5,3.5,2,1.1,27,40,12]){
    const begin=performance.now()
    const frame=await new Promise((res,rej)=>{
     const timer=setTimeout(()=>rej(Error('seek timeout '+t)),4000)
     function presented(_,m){
      if(Math.abs(m.mediaTime-t)<.08){clearTimeout(timer);res(m.mediaTime)}
      else v.requestVideoFrameCallback(presented)
     }
     v.requestVideoFrameCallback(presented)
     v.currentTime=t
    })
    seeks.push({t,frame,ms:Math.round(performance.now()-begin)})
   }
   return {duration:v.duration,seeks}
 })
 } finally {
  console.log(report)
  fs.writeFileSync(out+'/lab.json',JSON.stringify(report,null,2))
  await b.close();server.httpServer.close()
 }
})().catch(e=>{console.error(e);process.exitCode=1})
