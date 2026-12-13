const fs=require('node:fs'),path=require('node:path')
const {chromium}=require(path.resolve('.tmp-phase9/tools/node_modules/playwright'))
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
const files=process.argv[2]==='cuts'?[['reversals','.tmp-phase14/reversals.webm']]:[['desktop','.tmp-phase14/desktop.webm'],['mobile','.tmp-phase14/mobile.webm'],['cuts','docs/phase-14/qa/motion.webm']]
const report={}
try{
for(const [name,file] of files){
const p=await b.newPage()
await p.route("http://localhost/sample.webm",r=>r.fulfill({path:path.resolve(file),contentType:"video/webm"}))
await p.goto("http://localhost/sample.webm")
await p.waitForFunction(()=>document.querySelector('video')?.readyState>=2,null,{timeout:10000})
const {duration,sheet,w,h,times}=await p.evaluate(async name=>{
const v=document.querySelector('video')
v.pause()
v.currentTime=0
v.muted=true
v.playbackRate=2.5
await v.play()
const start=performance.now()
const times=Array.from({length:name==='reversals'?36:name==='cuts'?24:12},(_,i)=>(i+.5)*v.duration/(name==='reversals'?36:name==='cuts'?24:12))
const c=document.createElement('canvas'),ctx=c.getContext('2d')
const cols=name==='mobile'?6:4
const w=name==='mobile'?160:285,h=Math.round(w*v.videoHeight/v.videoWidth)
c.width=w*cols;c.height=h*times.length/cols
for(const [i,t] of times.entries()){
 while(!v.ended&&v.currentTime<t){
  if(performance.now()-start>60000) throw Error('Video playback stalled at '+v.currentTime)
  await new Promise(r=>setTimeout(r,20))
 }
 times[i]=v.currentTime
 ctx.drawImage(v,i%cols*w,Math.floor(i/cols)*h,w,h)
}
return {w:v.videoWidth,h:v.videoHeight,sheet:c.toDataURL('image/jpeg',.9),duration:v.duration,times}
},name)
report[name]={duration,w,h,times}
fs.writeFileSync('docs/phase-14/qa/'+name+'-samples.jpg',Buffer.from(sheet.split(',')[1],'base64'))
await p.close()
}
}finally{fs.writeFileSync(process.argv[2]==='cuts'?'docs/phase-14/qa/reversal-check.json':'docs/phase-14/qa/video-check.json',JSON.stringify(report,null,2));console.log(report);await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
