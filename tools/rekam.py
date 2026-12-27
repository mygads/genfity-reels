# rekam lewat API: turbo / v4 (ElevenLabs), gemini, fish. Hasil disimpan, teks yang sama tidak bayar dua kali. Menulis alamat file ke argumen 1.
import base64,hashlib,json,os,shutil,sys,urllib.error,urllib.request
sys.path.insert(0,"tools"); import eleven as X, teks
DR="reels/"+os.environ["REEL"]; CF=json.load(open("suara.json",encoding="utf-8")); M=os.environ.get("MESIN") or CF["mesin"]; TAKE=int(os.environ.get("TAKE") or 1); C=CF[M]
E,G=teks.siap(DR); t=open(G if M=="gemini" else E,encoding="utf-8").read().strip()
def kirim(u,b,h,nm):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,data=json.dumps(b).encode(),headers={**h,"Content-Type":"application/json"}),timeout=180))
    except urllib.error.HTTPError as e: raise SystemExit(f"{nm} menolak ({e.code}): {e.read().decode(errors='ignore')[:300]}\n"+{401:"Kuncinya salah.",402:"Saldo tidak cukup.",403:"Kunci tidak boleh memakai model atau suara ini.",429:"Jatah gratis habis atau terlalu cepat. Tunggu sebentar, atau pakai mesin lain."}.get(e.code,""))
    except urllib.error.URLError as e: raise SystemExit(f"Tidak bisa menghubungi {nm}: {e.reason}")
if M in("turbo","v4"): f,_=X.rekam(t,dict(CF["eleven"],model=C["model"]),C["voice"],TAKE)
else:
    f=f"audio/vo/{M}_"+hashlib.md5(json.dumps([t,C,TAKE]).encode()).hexdigest()[:12]+(".wav" if M=="gemini" else ".mp3")
    if os.path.exists(f): print(M,"pakai rekaman tersimpan")
    else:
        if M=="gemini":
            d=kirim("https://generativelanguage.googleapis.com/v1beta/interactions",{"model":C["model"],"input":[{"type":"user_input","content":[{"type":"text","text":t,"annotations":[{"type":"speech_metadata","style":C["style"]}]}]}],"response_format":{"type":"audio"},"generation_config":{"speech_config":[{"voice":C["voice"]}]}},{"x-goog-api-key":X.kunci("GEMINI_API_KEY")},"Gemini")
            a=[c for s in d["steps"] if s["type"]=="model_output" for c in s["content"] if c["type"]=="audio"][-1]["data"]
        elif M.startswith("infron"):                                   # jawabannya langsung mp3, bukan JSON
            b={"model":C["model"],"voice":C["voice"],"input":t,"response_format":"mp3","language":"id","voice_settings":{"stability":C["stability"],"similarity_boost":C["similarity_boost"]},"seed":TAKE}
            try: r=urllib.request.urlopen(urllib.request.Request("https://llm.onerouter.pro/v1/audio/speech",data=json.dumps(b).encode(),headers={"Authorization":"Bearer "+(os.environ.get("INFRON_KEY") or X.kunci("INFRON_KEY")),"Content-Type":"application/json","User-Agent":"curl/8"}),timeout=280); d=r.read()
            except urllib.error.HTTPError as e: raise SystemExit(f"Infron menolak ({e.code}): {e.read().decode(errors='ignore')[:300]}")
            if "audio" not in r.headers.get("Content-Type",""): raise SystemExit("Infron tidak mengirim suara: "+d[:300].decode(errors="ignore"))
            a=base64.b64encode(d)
        else: a=kirim("https://openrouter.ai/api/v1/audio/speech",{"model":C["model"],"input":t,"voice":C["voice"],"response_format":"mp3","timestamp_granularities":["word"]},{"Authorization":"Bearer "+X.kunci("OPENROUTER_API_KEY")},"OpenRouter")["audio"]
        os.makedirs("audio/vo",exist_ok=True); open(f,"wb").write(base64.b64decode(a)); print(f"{M}: {len(t)} huruf, take {TAKE}")
if M=="fish" and C["model"].endswith(":free"): print("PERIKSA: Fish gratis hanya untuk tes, tidak boleh untuk konten jualan. Untuk diposting, ganti modelnya jadi fish-audio/s3-pro di suara.json (sekitar $0.02 per video)")
open(sys.argv[1],"w").write(f)
