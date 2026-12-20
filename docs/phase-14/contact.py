"""Contact sheets from real browser screenshots, preserving original aspect ratios."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from zipfile import ZipFile

root=Path('.tmp-phase14')
out=Path('docs/phase-14/qa')
for old,new,w,h,k in [(1440,1366,580,363,''),(390,390,185,401,'-mobile')]:
    pairs=['intro','origins','education','skills','agronexus','terrain','caption-craft','milestones','next']
    cols=2 if old==1440 else 6
    img=Image.new('RGB',(cols*(w+8), (h+38)*(9//(cols//2))), '#191815')
    d=ImageDraw.Draw(img)
    for i,name in enumerate(pairs):
        first={'intro':'0','origins':'1'}.get(name,name)
        for n,file in enumerate([f'before-{old}-{first}',f'candidate-{new}-{name}']):
            tile=Image.open(root/(file+'.jpg'))
            tile.thumbnail((w,h),Image.Resampling.LANCZOS)
            x,y=(i*2+n)%cols*(w+8)+4,(i*2+n)//cols*(h+38)
            d.text((x,y+6),['Before','Phase 14'][n]+'   /   '+name,font=ImageFont.truetype('C:/Windows/Fonts/arial.ttf',15),fill='#eadcc1')
            img.paste(tile,(x,y+28))
    img.save(out/('before-after'+k+'.jpg'),quality=94)
    img.thumbnail((640,1120))
    img.save(root/('compare'+k+'.jpg'),quality=86)
with ZipFile(root/'frames.zip','w') as z:
    for pat in ['before-*.jpg','candidate-1366-*.jpg','candidate-390-*.jpg','pilot2-*.jpg']:
        for p in root.glob(pat):
            z.write(p,p.name)
with ZipFile(root/'frames.zip') as z:
    assert z.testzip() is None
    print('Validated frames',len(z.namelist()))
