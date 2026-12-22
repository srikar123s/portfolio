// Scan actual browser recordings for abrupt changes or featureless frames.
// FFMPEG must point to the local FFmpeg executable.
const fs=require('node:fs')
const {execFileSync}=require('node:child_process')
const root='.tmp-continuity-fix/accepted-run'
for(const speed of ['rapid','normal','slow']){
  for(const device of ['desktop','mobile']){
    const id=device+'-'+speed
    const src=root+'/'+speed+'/'+id+'.webm'
    if(!fs.existsSync(src))continue
    const width=device==='mobile'?54:128,height=device==='mobile'?108:64
    const data=execFileSync(process.env.FFMPEG||'ffmpeg',['-loglevel','error','-i',src,'-vf','scale='+width+':'+height+',format=gray','-f','rawvideo','-'],{maxBuffer:64*1024*1024})
    const n=width*height,count=data.length/n,stats=[]
    for(let i=1;i<count;i++){
      const a=i*n
      let change=0,sum=0,sq=0
      for(let j=0;j<n;j++){
        const v=data[a+j]
        change+=Math.abs(v-data[a-n+j])
        sum+=v
        sq+=v*v
      }
      stats.push({frame:i,diff:change/n,std:Math.sqrt(sq/n-(sum/n)**2)})
    }
    // Ignore the initial page load, keep all subsequent states in the scan.
    const active=stats.filter(s=>s.frame>25)
    const report={
      count,lowContrast:active.filter(s=>s.std<8).map(s=>s.frame),
      cuts:active.filter(s=>s.diff>20).map(s=>s.frame),
      consecutive:active.filter((s,i)=>s.diff>15&&active[i-1]?.diff>15).map(s=>s.frame),
    }
    console.log(id,report)
    fs.writeFileSync(root+'/'+speed+'/'+device+'-pixels.json',JSON.stringify(report,null,2))
  }
}
