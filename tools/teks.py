# naskah.json -> elevenlabs.txt (juga untuk Fish) dan gemini.txt: teks yang dibaca mesin, ejaannya dibuat supaya pengucapannya benar.
# File boleh diedit tangan (tanda emosi, jeda). Baru dibuat ulang kalau kata di naskah.json berubah, yang lama disimpan sebagai *.lama.txt
import hashlib,json,os,re,sys
sys.path.insert(0,"tools"); from eleven import bersih
SAY=json.load(open("suara.json",encoding="utf-8"))["eleven"]["lafal"]
def lafal(t):
    t=t.replace("order.genfity.com","order titik jenfiti titik kom")
    for a,b in SAY.items(): t=re.sub(rf"(?<![\w.]){re.escape(a)}(?![\w.]*\w)",b,t)
    return t
def siap(DR):
    blk=json.load(open(DR+"/naskah.json",encoding="utf-8")); kata=" ".join(bersih(l["text"]) for b in blk for l in b["lines"]); h=hashlib.md5(kata.encode()).hexdigest()
    J=DR+"/teks.json"; lama=json.load(open(J))["kata"] if os.path.exists(J) else ""; E,G=DR+"/elevenlabs.txt",DR+"/gemini.txt"
    if lama!=h or not(os.path.exists(E) and os.path.exists(G)):
        e=[" ".join(lafal(l["text"]) for l in b["lines"]) for b in blk]
        g=[re.sub(r"\s+"," ",re.sub(r"\[[^\]]*\]","",re.sub(r"\[sighs?\]","<sigh>",re.sub(r"\[(chuckles|laughs)\]","<chuckle>",x)))).strip() for x in e]
        for f,t in((E,e),(G,g)):
            if os.path.exists(f): os.replace(f,f[:-4]+".lama.txt")
            open(f,"w",encoding="utf-8").write("\n\n".join(t)+"\n")
        json.dump({"kata":h},open(J,"w"))
    return E,G
if __name__=="__main__":
    E,G=siap("reels/"+os.environ["REEL"]); C=json.load(open("suara.json",encoding="utf-8")); g=C["gemini"]
    print(f"""
=== A. WEB ELEVENLABS (elevenlabs.io, Text to Speech) ===
Model: Eleven v4   Suara: {C['v4']['nama']}   Stability: {C['eleven']['stability']*100:.0f}   Similarity: {C['eleven']['similarity_boost']*100:.0f}
Tempel isi: {E}  ({len(open(E,encoding='utf-8').read().strip())} huruf)

=== B. WEB GEMINI (aistudio.google.com/generate-speech) ===
Model: Gemini 3.8 Flash TTS   Suara: {g['nama']}   Style: {g['style']}
Tempel isi: {G}

=== SETELAH DOWNLOAD ===
node tools/reel.mjs pasang {os.environ['REEL']} "C:/path/rekaman.mp3"
""")
