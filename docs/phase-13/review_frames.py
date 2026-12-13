"""Review copies of screenshots only. No modifications to website media."""
from PIL import Image,ImageDraw,ImageChops
import json
from pathlib import Path
root=Path('docs/phase-13')
d=root/'after'
def sheet(name,paths,cols,w,h):
    out=Image.new('RGB',(cols*w,((len(paths)+cols-1)//cols)*(h+18)),(31,32,31))
    draw=ImageDraw.Draw(out)
    for i,p in enumerate(paths):
        im=Image.open(p).convert('RGB') if isinstance(p,Path) else p
        im.thumbnail((w-1,h-1))
        x=i%cols*w;y=i//cols*(h+18)
        out.paste(im,(x+(w-im.width)//2,y))
        draw.text((x+5,y+h),p.stem if isinstance(p,Path) else str(i),'white')
    out.save(d/(name+'.jpg'),quality=91)
beats='intro origins education skills agronexus terrain caption-craft milestones next work'.split()
for group,widths in enumerate([[1920,1440,1366],[768,430,390,360,320]]):
    for i in range(2):
        sheet(f'review-{group}-{i}',[d/'responsive'/f'{w}-{beat}.jpg' for beat in beats[5*i:5*i+5] for w in widths],len(widths),440 if not group else 259,254 if not group else 316)
sheet('poses', sorted((d/'beats').glob('*.jpg')),4,360,227)
f=d/'frames'
labels=['paper','column','monitor','ridge','return','door']
sheet('comparison',[p/('cut-'+label+'.png') for label in labels for p in (root/'before',f)],2,470,294)
result={}
for file in f.glob('*-forward.png'):
    a=Image.open(file).convert('RGB')
    for suffix in ['reverse','jump']:
        b=Image.open(str(file).replace('-forward','-'+suffix)).convert('RGB')
        assert a.size==b.size
        delta=ImageChops.difference(a,b)
        high=max(top for low,top in delta.getextrema())
        result[file.stem.split('-')[0]+'-'+suffix]=dict(size=a.size,peak=high,pixels=sum(1 for x in (delta.get_flattened_data() if hasattr(delta,"get_flattened_data") else delta.getdata()) if any(x)) if high else 0)
print({k:v for k,v in result.items() if v['peak']})
(d/'pixel-deltas.json').write_text(json.dumps(result,indent=2))
if (d/'motion.webm').is_file():
    import cv2
    for v in ('before','after','paper'):
        video=cv2.VideoCapture(str(d/'paper.webm' if v=='paper' else root/v/'motion.webm'))
        count=int(video.get(cv2.CAP_PROP_FRAME_COUNT))
        print(v,count,video.get(cv2.CAP_PROP_FPS))
        frames=[]
        while True:
            ok,bgr=video.read()
            if not ok: break
            if int(video.get(cv2.CAP_PROP_POS_FRAMES)) % max(1,round(count/42))==1:
                frames.append(Image.fromarray(bgr[:,:,::-1]))
        video.release()
        sheet(v+'-motion',frames,6,237,149)
