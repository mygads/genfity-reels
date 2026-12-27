# Menjalankan semua bunyi dan musik di bunyi.py dan musik.py, melaporkan yang rusak, bisu, atau berdenging. BAGIAN=i/n untuk membagi kerja.
import os,sys,json,traceback
os.makedirs("out/stok",exist_ok=True);os.path.exists("out/stok/timing.json") or json.dump({"duration":34.2857},open("out/stok/timing.json","w"));os.path.exists("out/stok/cues.json") or json.dump({"bpm":112,"mutu":2,"cut":{},"musik":[],"mute":[],"cues":[]},open("out/stok/cues.json","w"))
os.environ["REEL"]="../out/stok";sys.argv=["tools/audio.py"];G={"__file__":os.path.abspath("tools/audio.py"),"__name__":"uji"};exec(open("tools/audio.py",encoding="utf-8").read().split("# ---------------- mix")[0],G)
import numpy as np
SR=G["SR"];I,J=map(int,os.environ.get("BAGIAN","0/1").split("/"));bad=0
def nilai(n,y,l0):
    global bad;y=np.asarray(y,float);m=y if y.ndim==1 else y.mean(1);p=np.abs(y).max();S=np.abs(np.fft.rfft(m))**2;fq=np.fft.rfftfreq(len(m),1/SR);c=(S*fq).sum()/S.sum() if S.sum() else 0;q=[]
    if not np.isfinite(y).all():q.append("ANGKA RUSAK")
    if p<1e-3:q.append("BISU")
    if abs(m.mean())>.05*p:q.append("miring (DC)")
    h=int(.001*SR)
    if l0 and np.abs(m[-h:]).max()>.25*p:q.append("terpotong di ujung")
    if q:bad+=1
    print(f"{'PERIKSA' if q else 'ok     '} {n:16s} {len(m)/SR:5.2f} dtk  warna {c:6.0f} Hz  {' '.join(q)}")
for n in list(G["B4"])[I::J]:
    try:nilai(n,G["BANK"][n](),1)
    except Exception as e:bad+=1;print("RUSAK  ",n,repr(e)[:110],traceback.extract_tb(e.__traceback__)[-1][:3])
for n in list(G["MUSIK4"])[I::J]:
    G["mus"].x[:]=0
    try:G["MUSIK"][n](0,64);nilai("musik "+n,G["mus"].x[:int(34*SR)],0)
    except Exception as e:bad+=1;print("RUSAK   musik",n,repr(e)[:110],[t[1:3] for t in traceback.extract_tb(e.__traceback__)[-2:]])
print("bermasalah:",bad)
