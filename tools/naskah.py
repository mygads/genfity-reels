# pemeriksa naskah: panjang, hook, kata yang jelek diucapkan, klaim gratis. Hanya memberi peringatan.
import json,os,re,sys
sys.path.insert(0,"tools"); from eleven import bersih
DR="reels/"+os.environ["REEL"]; JN=open(DR+"/jenis.txt").read().strip() if os.path.exists(DR+"/jenis.txt") else "ilmu"; blk=json.load(open(DR+"/naskah.json",encoding="utf-8")); T=json.load(open(DR+"/timing.json",encoding="utf-8"))
asli=" ".join(l["text"] for b in blk for l in b["lines"]); TG=re.findall(r"\[([^\]]*)\]",asli); EL=T.get("mesin")=="eleven"
for b in blk:
    for l in b["lines"]: l["text"]=bersih(l["text"])
L=T["lines"]; txt=" ".join(l["text"] for b in blk for l in b["lines"]); D=T["duration"]; W=[]
if not 12<=D<=172: W.append(f"durasi {D:.0f} dtk. Batas aman 170, di atas 3 menit Instagram tidak menyebarkannya ke orang baru")
jual=[w["s"] for l in L for w in l["words"] if re.match(r"(genfity|order\.genfity|starter|qr)\b",w["w"].lower())]
if JN!="promo" and jual and jual[0]/D<.25: W.append(f"produk sudah disebut di {jual[0]:.0f} dtk ({jual[0]/D:.0%}). Lebih baik setelah 30%, kecuali produknya memang jadi topik (pola C dan E)")
# hal baru = belokan, pertanyaan, istilah, atau urutan. 25 dtk = batas longgar dari 10 video referensi
baru=[0]
for l in L:
    for w in l["words"]:
        if re.match(r"(tapi|ternyata|padahal|malah|justru|terus|jadi|bukan|kok|kenapa|eh|namanya|ronde|pertama|kedua|ketiga)\b",w["w"].lower()) or re.search(r"\?$",w["w"]) or re.match(r"(satu|dua|tiga)\.$",w["w"].lower()): baru.append(w["s"])
sela,mulai=max((b-a,a) for a,b in zip(baru,baru[1:]+[D]))
if sela>25: W.append(f"detik {mulai:.0f}-{mulai+sela:.0f} tidak ada hal baru (belokan, pertanyaan, atau istilah)")
if L[0]["e"]>4.2: W.append(f"kalimat hook {L[0]['e']:.1f} dtk, sasaran di bawah 4")
ids=[l["id"] for l in L]
if len(ids)!=len(set(ids)): W.append("ada id baris yang kembar")
for b in blk:
    for l in b["lines"]:
        for s in re.split(r"[.?!]\s",l["text"]):
            if len(s.split())>15: W.append(f"{l['id']}: kalimat {len(s.split())} kata, maksimal 15")
if len(TG)>max(10,len(txt.split())//14): W.append(f"{len(TG)} tanda emosi, kebanyakan untuk panjang ini")
if re.search(r"[\[\]]",re.sub(r"\[[^\[\]]*\]","",asli)): W.append("kurung siku tanda emosi tidak lengkap")
if EL and not TG: W.append("belum ada tanda emosi, suara ElevenLabs bisa datar")
if EL and re.search(r"\d{4}|\d[.,]\d",txt): W.append("ada angka panjang, tulis misalnya 750 ribu")
for k in [] if EL else ["Namanya","Aplikasinya","Kenalin","Biarin"]:
    if re.search(r"\b"+k+r"\b",txt): W.append(f'"{k}" terdengar aneh di suara ini, ganti kalimatnya')
if re.search("gratis",txt,re.I) and "Free" not in txt: W.append('ada kata "gratis" tapi paket Free tidak disebut (Starter sekarang berbayar)')
if JN!="hibur" and "order.genfity.com" not in txt: W.append("alamat order.genfity.com belum diucapkan")
if re.search(r"dapur otomatis|layar dapur|kitchen|reservasi|nomor antrean|antrean digital|layar antrean",txt,re.I): W.append("fitur ini Pro (berbayar), jangan digabung dengan kata gratis")
print(f"naskah: {len(txt.split())} kata, {D:.1f} dtk, hook {L[0]['e']:.1f} dtk"); print("\n".join("PERIKSA: "+w for w in W) or "naskah lolos semua cek")
