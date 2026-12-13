"""Local, synthetic speech only. Run from repository root with the adjacent model checkout."""
import ctypes as c, json, wave, hashlib
from pathlib import Path
from espeakng_loader import load_library,get_data_path
import numpy as np
from scipy.signal import resample_poly
lib=load_library()
rate=lib.espeak_Initialize(2,0,str(Path(get_data_path()).parent).encode(),0)
assert rate>0
pieces=[]
@c.CFUNCTYPE(c.c_int,c.c_void_p,c.c_int,c.c_void_p)
def receive(buf,n,events):
    if buf and n: pieces.append(c.string_at(buf,2*n))
    return 0
lib.espeak_SetSynthCallback(receive)
assert lib.espeak_SetVoiceByName(b'en-us')==0
assert lib.espeak_SetParameter(1,148,0)==0
text=b"Let's review the draft on Friday. I will send the revised draft on Thursday."
assert lib.espeak_Synth(text,len(text)+1,0,1,0,1,0,0)==0
lib.espeak_Terminate()
samples=np.frombuffer(b''.join(pieces),dtype='<i2').astype(float)
mono=np.clip(resample_poly(samples,16000,rate),-32767,32767).round().astype('<i2')
wav=Path('.tmp-phase12/speech.wav')
with wave.open(str(wav),'wb') as w:
    w.setparams((1,2,16000,0,'NONE','NONE'))
    w.writeframes(mono.tobytes())
rms=np.array([np.mean(t*t)**.5 for t in np.array_split(mono.astype(float),60)])
from faster_whisper import WhisperModel
model=WhisperModel('../soft/whisper-tiny.en',device='cpu',compute_type='int8',local_files_only=True)
segments,_=model.transcribe(str(wav),language='en',beam_size=5,vad_filter=True)
log=dict(script=text.decode(),transcript=' '.join(s.text.strip() for s in segments),seconds=len(mono)/16000,waveform=np.rint(100*(rms/max(rms))**.6).astype(int).tolist(),sha256=hashlib.sha256(wav.read_bytes()).hexdigest())
print(log)
Path('docs/phase-12/after/speech.json').write_text(json.dumps(log,indent=2))
