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
    if m<1e-6 or not np.isfinite(m): return False
    sp.run(["ffmpeg","-y","-v","error","-f","f32le","-ac","2","-ar",str(SR),"-i","-","-c:a","libmp3lame","-b:a","192k","-metadata","artist=Genfity",f],input=(y/m*puncak).astype(np.float32).tobytes(),check=True); return True
isi={"musik":[],"fx":[]}; gagal=[]
CH=[["C","Am","F","G"]]
BARU=os.environ.get("BARU"); sisa=lambda d,k:[(n,x) for n,x in list(G[k].items())[I::J] if not(BARU and os.path.exists(f"stok/{d}/{n}.mp3"))]
for n,fn in sisa("musik","MUSIK"):
    G["mus"].x[:]=0; b=G["bt"]("D")
    for a in (((0,b,["C","Am","F","G"]),) if n in ("groove","tip","mesin") else ((0,b),)):
        try: fn(*a); ok=True; break
        except TypeError: G["mus"].x[:]=0; ok=False
    if ok and simpan(G["mus"].x[:int(T*SR)],f"stok/musik/{n}.mp3",.7): isi["musik"].append(n)
    else: gagal.append(n)
for n,fn in sisa("fx","BANK"):
    try:
        if simpan(fn(),f"stok/fx/{n}.mp3",.8): isi["fx"].append(n)
        else: gagal.append(n)
    except Exception as e: gagal.append(f"{n} ({e})")
L=G["LV"]; ada=lambda d,k:[n for n in G[k] if os.path.exists(f"stok/{d}/{n}.mp3")]
M4,B4=G["MUSIK4"],G["B4"]
RASA={"mainan":"marimba kayu|lucu, anak-anak","gim":"konsol 8-bit|gim, tantangan","gimSepi":"konsol 8-bit, sepi|kalah, menunggu","gimBos":"konsol 8-bit, menekan|lawan terakhir","barak":"genderang mars|perang, strategi","radio":"radio tua|tempo dulu","senar":"senar dan terompet|langit kosong, haru","misi":"agen rahasia|menyelinap","rindu":"sinetron|sedih, mantan","koto":"kecapi Jepang|disiplin, dapur","pabrik":"irama mesin|produksi, cepat","seram":"horor lucu|misteri, malam","detektif":"jazz mengintip|mencari sebab","bursa":"berita ekonomi|harga, angka","pembuka":"penasaran|awal cerita","jalan":"angklung ceria|umum","tegang":"makin menekan|masalah","pesta":"ramai|keberhasilan","lesu":"piano malas|sepi, gagal","groove":"ukulele, tepuk|umum, ringan","tip":"jinjit|mengendap","theme":"siulan|penutup","malam":"kotak musik|tidur, tenang","mesin":"synth berdenyut|teknologi"}
baris=["# Stok musik dan bunyi","","Semua buatan sendiri lewat kode (`tools/audio.py`, `tools/bunyi.py`, `tools/musik.py`), jadi bebas dipakai untuk Genfity. Daftar ini dibuat otomatis oleh `node tools/reel.mjs stok`, jangan diedit tangan.","Nama file = nama yang dipakai di `film.js`. Tidak perlu menyalin file: sebut namanya, nanti dibuat pas dengan durasi dan ketukan.","",f"## Musik ({len(ada('musik','MUSIK'))})","","| Nama | Rasa | Cocok untuk |","|---|---|---|"]
for n in ada("musik","MUSIK"):
    a,b=(M4[n][1],M4[n][2]) if n in M4 else RASA.get(n,"-|-").split("|"); baris.append(f"| `{n}` | {a} | {b} |")
kel={}
for n in ada("fx","BANK"): kel.setdefault(B4[n][2] if n in B4 else "Seri awal (reel 01-17)",[]).append(n)
baris+=["",f"## Bunyi ({sum(map(len,kel.values()))})","","Angka = keras bawaan. `suasanaBunyi` menerima nama di kelompok Suasana tempat, plus `orang`, `siang`, `malam`, `pabrik`."]
for k in sorted(kel,key=lambda k:k.startswith("Seri")):
    baris+=["",f"### {k} ({len(kel[k])})",""]
    baris+=[", ".join(f"`{n}` {L.get(n,.55)}" for n in kel[k])] if k.startswith("Seri") else [f"- `{n}` {L.get(n,.55)}: {B4[n][3]}" for n in kel[k]]
open("stok/DAFTAR.md","w",encoding="utf-8").write("\n".join(baris)+"\n")
print(len(isi["musik"]),"musik,",len(isi["fx"]),"bunyi. Gagal:",gagal or "-")
