"""Reproduce the historical Phase 12 résumé in a private output directory."""
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit
from pathlib import Path
from pypdf import PdfReader
import json, subprocess, re, hashlib
js="import * as data from './src/data/profile.ts'; console.log(JSON.stringify(data))"
data=json.loads(subprocess.check_output(['node','--input-type=module','-e',js]))
p=data['profile']
pub=data['publication']
file=Path('.tmp-phase12/recreated-private-resume.pdf')
file.parent.mkdir(exist_ok=True)
c=Canvas(str(file),pagesize=(595,842),invariant=True)
c.setTitle(p['name']+' | '+p['focus'])
c.setAuthor(p['name'])
ink='#202b25'
green='#325746'
y=787
def label(s,x=40,size=10.5,font='Helvetica',color=ink,right=False,url=None):
    c.setFillColor(HexColor(color))
    c.setFont(font,size)
    width=c.stringWidth(s,font,size)
    if right: x-=width
    assert x+width<556,s
    c.drawString(x,y,s)
    if url:
        c.linkURL(url,(x,y-3,x+width,y+size),relative=0)
        c.setLineWidth(.35); c.line(x,y-2,x+width,y-2)
def section(text):
    global y
    y-=10
    label(text.upper(),size=10,font='Helvetica-Bold',color=green)
    c.setStrokeColor(HexColor('#bcbeb2'));c.setLineWidth(.6);c.line(40,y-6,555,y-6)
    y-=22
def body(text):
    global y
    for s in simpleSplit(text,'Helvetica',10.5,514):
        label(s)
        y-=14
    y-=6
label(p['name'],size=30,font='Times-Bold')
label(p['focus'],555,11,'Helvetica-Bold',green,True)
y-=24
label(p['email'],url=data['mailto'],color=green)
label('GitHub / srikar123s',310,url=p['github'],color=green)
label('LinkedIn',555,right=True,url=p['linkedin'],color=green)
y-=19
section('Education')
for row in reversed(data['academicTimeline']):
    label(row['institution'],font='Helvetica-Bold')
    label(row['period'].replace('—','-'),555,right=True,color=green)
    y-=14
    label(row['role']+('   /   Self-reported aggregate '+row['aggregate'] if 'aggregate' in row else ''))
    y-=19
section('Selected engineering work')
for name,repo,copy in [
('AgroNexus AI','AgroNexus-AI','I worked on district crop screening, checks for missing data and harvest feedback records. The capstone uses Python, FastAPI and React. Market-price forecasting remains planned.'),
('Multi-Hazard Digital Twin','Multi-Hazard-Prediction-System','I contributed to terrain graphs, local grid refinement and experimental XGBoost integration. The prototype models flood and landslide indicators as relative indices. Operational warning accuracy remains unverified.'),
('Caption Craft','Caption-Craft','I built an English transcription workflow with a custom BiLSTM and local Whisper, added Groq analysis for structured notes and implemented transcript search and Q&A with LangChain and ChromaDB.'),
('Crop Connect','crop-connect-v1','I worked on the React storefront and Express backend with MongoDB. The application includes catalog and cart views, order routes and separate weather and crop advisory integrations.')]:
    label(name,size=12,font='Helvetica-Bold')
    label('Source code',555,9,color=green,right=True,url=p['github']+'/'+repo)
    y-=16
    body(copy)
section('Research')
label(pub['title'],font='Helvetica-Bold'); y-=15
body(f"Named co-inventor. {pub['status']} {pub['publicationNumber']}, {pub['published']}. Applicant is {pub['applicant']}. {pub['statusDetail']}")
section('Technical skills')
for d in data['skillDomains']:
    body('  /  '.join(d['skills']))
section('Credentials listed in my record')
for item in data['certifications']:
    label(item['name']+'  /  '+item['issuer'],size=9.7)
    label(item['date'],555,9.7,color=green,right=True)
    y-=15
print('bottom',y)
assert y>18
c.save()
results={}
for path in [file, *(Path('public') / name for name in (
    'multi-hazard.pdf', 'multi hazard.pdf', 'Multi-Hazard-Patent-Report.pdf',
))]:
    r=PdfReader(path)
    assert len(r.pages)==1 and not r.attachments
    page=r.pages[0]
    links=[a.get_object().get('/A',{}).get('/URI','') for a in page.get('/Annots',[])]
    txt=page.extract_text()
    assert not re.search(r'(?i)drive.google|tel:|8\.49|CGPA|real.time|probability|optimized|\+91[ -]?\d',txt+' '.join(links))
    if path==file:
        assert set([p['github'],p['linkedin'],data['mailto']])<=set(links)
        assert all(v in txt for v in [p['name'],p['degree'],pub['publicationNumber'],'Self-reported','expected','relative indices'])
    else: assert pub['publicationNumber'] in txt and 'grant status' in txt
    results[path.name]=dict(links=len(links),bytes=path.stat().st_size,sha256=hashlib.sha256(path.read_bytes()).hexdigest(),pages=len(r.pages),attachments=len(r.attachments))
assert len(results)==4 and len({i['sha256'] for i in results.values()})==2
(file.parent / 'recreated-private-documents.json').write_text(json.dumps(results,indent=2))
