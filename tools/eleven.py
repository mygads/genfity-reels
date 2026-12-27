# ElevenLabs: satu naskah = satu kali rekam, supaya emosinya nyambung dari awal sampai akhir. Hasil disimpan, jadi rekaman yang sama tidak bayar dua kali.
import base64,hashlib,json,os,re,subprocess,urllib.error,urllib.request
TAG=re.compile(r"\[[^\]]*\]\s*")
def bersih(t): return re.sub(r"\s+"," ",TAG.sub("",t)).strip()
def kunci(nm="ELEVENLABS_API_KEY"):
    k=os.environ.get(nm,"").strip()
    if not k and os.path.exists(".env"):
        for l in open(".env",encoding="utf-8-sig"):
            if l.strip().startswith(nm+"="): k=l.split("=",1)[1].strip().strip("\"'")
    if not k: raise SystemExit(f"Kunci {nm} belum diisi. Buka file .env di folder genfity-reels, tempel kuncinya di baris {nm}=, lalu simpan.")
    return k
def api(path,body=None):
    u=os.environ.get("ELEVEN_URL","https://api.elevenlabs.io")
    if u!="https://api.elevenlabs.io" and not u.startswith("http://127.0.0.1:"): raise SystemExit("ELEVEN_URL hanya boleh server uji lokal")
    r=urllib.request.Request(u+path,data=json.dumps(body).encode() if body is not None else None,headers={"xi-api-key":kunci(),"Content-Type":"application/json"})
    try: return json.load(urllib.request.urlopen(r,timeout=180))
    except urllib.error.HTTPError as e:
        try: d=json.loads(e.read()).get("detail"); m=d.get("message",d) if isinstance(d,dict) else d
        except Exception: m=""
        raise SystemExit(f"ElevenLabs menolak ({e.code}): {m}\n"+{401:"Kunci salah, atau izinnya kurang (perlu Text to Speech dan Voices: Read).",402:"Paket atau kredit tidak cukup. Suara dari Voice Library butuh paket berbayar.",403:"Kunci atau paket ini tidak boleh memakai fitur/suara itu.",429:"Terlalu banyak permintaan atau kredit habis. Coba lagi sebentar."}.get(e.code,""))
    except urllib.error.URLError as e: raise SystemExit(f"Tidak bisa menghubungi ElevenLabs: {e.reason}")
def openrouter(teks,C,voice,take):                       # model dan harga sama, dibayar dari saldo OpenRouter. Suara: nama bawaan (will, liam, ...) atau id
    u=os.environ.get("OPENROUTER_URL","https://openrouter.ai")
    if u!="https://openrouter.ai" and not u.startswith("http://127.0.0.1:"): raise SystemExit("OPENROUTER_URL hanya boleh server uji lokal")
    b={"model":"elevenlabs/"+C["model"].replace("_","-"),"input":teks,"voice":voice,"response_format":"mp3","timestamp_granularities":["character"],
       "provider":{"only":["elevenlabs"],"options":{"elevenlabs":{"language_code":"id","seed":1000+take,"voice_settings":{"stability":C["stability"],"similarity_boost":C["similarity_boost"]}}}}}
    r=urllib.request.Request(u+"/api/v1/audio/speech",data=json.dumps(b).encode(),headers={"Authorization":"Bearer "+kunci("OPENROUTER_API_KEY"),"Content-Type":"application/json"})
    try: d=json.load(urllib.request.urlopen(r,timeout=180))
    except urllib.error.HTTPError as e:
        try: m=json.loads(e.read())["error"]["message"]
        except Exception: m=""
        raise SystemExit(f"OpenRouter menolak ({e.code}): {m}\n"+{401:"Kunci OpenRouter salah.",402:"Saldo OpenRouter tidak cukup.",400:"Cek nama suaranya. Suara pribadi atau Voice Library mungkin hanya bisa lewat ElevenLabs langsung.",429:"Terlalu banyak permintaan, coba lagi sebentar."}.get(e.code,""))
    except urllib.error.URLError as e: raise SystemExit(f"Tidak bisa menghubungi OpenRouter: {e.reason}")
    c=d.get("characters") or []
    return {"audio_base64":d["audio"],"alignment":{"characters":[x["text"] for x in c],"character_start_times_seconds":[x["start"] for x in c],"character_end_times_seconds":[x["end"] for x in c]} if c else None}
def rekam(teks,C,voice,take=1):
    lewat=C.get("lewat","elevenlabs")
    if lewat not in("elevenlabs","openrouter"): raise SystemExit("lewat di suara.json harus elevenlabs atau openrouter")
    b={"text":teks,"model_id":C["model"],"seed":1000+take,"voice_settings":{"stability":C["stability"],"similarity_boost":C["similarity_boost"]}}
    if "multilingual_v2" not in C["model"]: b["language_code"]="id"
    f="audio/vo/el_"+hashlib.md5(((lewat if lewat=="openrouter" else "")+voice+json.dumps(b,sort_keys=True)).encode()).hexdigest()[:12]; baru=not os.path.exists(f+".json")
    if baru:
        r=openrouter(teks,C,voice,take) if lewat=="openrouter" else api(f"/v1/text-to-speech/{voice}/with-timestamps?output_format=mp3_44100_128",b); al=r.get("alignment") or r.get("normalized_alignment")
        os.makedirs("audio/vo",exist_ok=True); open(f+".mp3","wb").write(base64.b64decode(r["audio_base64"]))   # simpan dulu, kreditnya sudah terpakai
        if not al: raise SystemExit("ElevenLabs tidak mengirim waktu per huruf")
        json.dump(al,open(f+".json","w",encoding="utf-8"),ensure_ascii=False)
    print(f"ElevenLabs {C['model']} lewat {lewat}, take {take}: "+(f"{len(teks)} huruf, sekitar ${len(teks)/1000*(.04 if 'turbo' in C['model'] or 'flash' in C['model'] else .08):.2f}" if baru else "pakai rekaman tersimpan, tanpa kredit"))
    return f+".mp3",json.load(open(f+".json",encoding="utf-8"))
def waktu(al,kata):                                  # waktu per huruf -> [kata, mulai, selesai]
    s="";ix=[]
    for i,c in enumerate(al["characters"]): s+=c; ix+=[i]*len(c)
    s=re.sub(r"\[[^\]]*\]",lambda m:"\0"*len(m[0]),s); low=s.lower() if len(s.lower())==len(s) else s; p=0; out=[]
    for w in kata:
        q=w.strip(".,?!…\"'").lower(); j=low.find(q,p)
        if j<0 or len(re.findall(r"\w+",low[p:j]))>0: raise SystemExit(f'kata "{w}" tidak ketemu di waktu ElevenLabs. Tulis angka dan singkatan dengan huruf, lalu ulangi.')
        a=al["character_start_times_seconds"][ix[j]]; e=al["character_end_times_seconds"][ix[j+len(q)-1]]; p=j+len(q)
        if e<a or (out and a<out[-1][1]): raise SystemExit(f'waktu kata "{w}" kacau, coba --take lain')
        out.append([w,a,e])
    return out
def pcm(f,sr,tempo=1.0):
    return subprocess.run(["ffmpeg","-v","error","-i",f,*(["-af",f"atempo={tempo}"] if tempo!=1 else []),"-ac","1","-ar",str(sr),"-f","f32le","-"],capture_output=True,check=True).stdout
