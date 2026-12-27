# Ekspor semua musik dan bunyi buatan sendiri ke stok/ supaya bisa didengar dan dipakai di luar mesin ini.
# node tools/reel.mjs stok      (dibagi 4 proses, lalu daftar isinya ditulis)
import json,os,subprocess as sp,sys
os.makedirs("out/stok",exist_ok=True); os.makedirs("stok/musik",exist_ok=True); os.makedirs("stok/fx",exist_ok=True)
T=34.2857                                              # 16 birama di 112 BPM
json.dump({"duration":T},open("out/stok/timing.json","w")) if not os.path.exists("out/stok/timing.json") else 0; os.path.exists("out/stok/cues.json") or json.dump({"bpm":112,"mutu":2,"cut":{},"musik":[],"mute":[],"cues":[]},open("out/stok/cues.json","w"))
os.environ["REEL"]="../out/stok"; sys.argv=["tools/audio.py"]
G={"__file__":os.path.abspath("tools/audio.py"),"__name__":"stok"}; exec(open("tools/audio.py",encoding="utf-8").read().split("# ---------------- mix")[0],G)
import numpy as np
P=os.environ.get("BAGIAN","0/1").split("/"); I,J=int(P[0]),int(P[1])
SR=G["SR"]
def simpan(y,f,puncak):
    y=np.asarray(y,float); y=y if y.ndim==2 else np.stack([y,y],1); m=np.abs(y).max()
    if m<1e-6: return False
    sp.run(["ffmpeg","-y","-v","error","-f","f32le","-ac","2","-ar",str(SR),"-i","-","-c:a","libmp3lame","-b:a","192k","-metadata","artist=Genfity",f],input=(y/m*puncak).astype(np.float32).tobytes(),check=True); return True
isi={"musik":[],"fx":[]}; gagal=[]
CH=[["C","Am","F","G"]]
for n,fn in list(G["MUSIK"].items())[I::J]:
    G["mus"].x[:]=0; b=G["bt"]("D")
    for a in (((0,b,["C","Am","F","G"]),) if n in ("groove","tip","mesin") else ((0,b),)):
        try: fn(*a); ok=True; break
        except TypeError: G["mus"].x[:]=0; ok=False
    if ok and simpan(G["mus"].x[:int(T*SR)],f"stok/musik/{n}.mp3",.7): isi["musik"].append(n)
    else: gagal.append(n)
for n,fn in list(G["BANK"].items())[I::J]:
    try:
        if simpan(fn(),f"stok/fx/{n}.mp3",.8): isi["fx"].append(n)
        else: gagal.append(n)
    except Exception as e: gagal.append(f"{n} ({e})")
L=G["LV"]; ada=lambda d,k:[n for n in G[k] if os.path.exists(f"stok/{d}/{n}.mp3")]
open("stok/DAFTAR.md","w",encoding="utf-8").write("# Stok musik dan bunyi\n\nSemua buatan sendiri, disintesis oleh `tools/audio.py`, jadi bebas dipakai untuk Genfity. Dibuat ulang dengan `tools/stok.py`, jangan diedit tangan.\nNama file = nama yang dipakai di `film.js`. Untuk reel, sebut namanya saja: musik dan bunyi dibuat langsung sesuai durasi dan ketukan.\n\n## Musik (contoh 34 detik)\n\n"+"\n".join(f"- `{n}`" for n in ada("musik","MUSIK"))+"\n\n## Bunyi (nama, keras bawaan)\n\n"+"\n".join(f"- `{n}` {L.get(n,.55)}" for n in ada("fx","BANK"))+"\n")
print(len(isi["musik"]),"musik,",len(isi["fx"]),"bunyi. Gagal:",gagal or "-")
