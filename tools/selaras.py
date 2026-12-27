# waktu tiap kata untuk rekaman dari web. Pakai: selaras.py <audio> <hasil.json> [mulai lama]  (dengan mulai/lama = pekerja whisper)
import json,re,subprocess as sp,sys,difflib
import numpy as np
F,O=sys.argv[1:3]
def baca(a=0,n=None):                                # dibaca utuh lalu dipotong di sini: -ss ffmpeg bisa meleset di WAV
    y=np.frombuffer(sp.run(["ffmpeg","-v","error","-i",F,"-ar","16000","-ac","1","-f","f32le","-"],capture_output=True).stdout,np.float32); return y[int(a*16000):int((a+n)*16000) if n else None]
if len(sys.argv)>3:
    from faster_whisper import WhisperModel
    a0,n=map(float,sys.argv[3:5]); s,_=WhisperModel("small",device="cpu",compute_type="int8",cpu_threads=3).transcribe(baca(a0,n),language="id",beam_size=1,condition_on_previous_text=False,word_timestamps=True)
    print(json.dumps([[w.word.strip(),round(a0+w.start,3),round(a0+w.end,3)] for x in s for w in x.words])); sys.exit()
a=baca(); D=len(a)/16000; h=160; r=np.sqrt((a[:len(a)//h*h].reshape(-1,h)**2).mean(1)); r=np.convolve(r,np.ones(25)/25,"same")
c=[0.0]
for k in (1,2): i=int((D*k/3-6)*100); c.append((i+int(np.argmin(r[i:i+1200])))/100)       # potong di titik paling sepi
c.append(D); P=[sp.Popen([sys.executable,__file__,F,O,str(x),str(y-x)],stdout=sp.PIPE,text=True,encoding="utf-8") for x,y in zip(c,c[1:])]
w=[x for p in P for x in json.loads(p.communicate(timeout=150)[0])]
S="nol satu dua tiga empat lima enam tujuh delapan sembilan sepuluh sebelas".split()
def eja(n):                                          # 112 -> seratus dua belas. Whisper menulis angka, naskah menulis kata
    if n<12: return S[n]
    if n<20: return S[n-10]+" belas"
    for b,k in ((10**9,"miliar"),(10**6,"juta"),(1000,"ribu"),(100,"ratus"),(10,"puluh")):
        if n>=b: q,r=divmod(n,b); return ("se"+k if q==1 and b in(100,1000) else eja(q)+" "+k)+(" "+eja(r) if r else "")
def pecah(x):
    m=re.fullmatch(r"(?:Rp\.?)?(\d{1,3}(?:[.,]\d{3})+|\d+)(%?)([^\w]*)",x[0])
    if not m: return [x]
    k=eja(int(re.sub(r"\D","",m[1]))).split()+(["persen"] if m[2] else []); d=(x[2]-x[1])/len(k)
    return [[y+(m[3] if i==len(k)-1 else ""),round(x[1]+i*d,3),round(x[1]+(i+1)*d,3)] for i,y in enumerate(k)]
w=[y for x in w for y in pecah(x)]
json.dump(w,open(O,"w",encoding="utf-8"),ensure_ascii=False); print(F,round(D,1),"dtk:"," ".join(x[0] for x in w))
