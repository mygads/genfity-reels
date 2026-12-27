# pemeriksaan akhir satu reel. Whisper dibagi dua proses supaya cepat.
import json,os,re,subprocess as sp,sys,difflib
N=os.environ["REEL"]; DR="reels/"+N; F=f"{DR}/out/{N}.mp4"
if len(sys.argv)>1:
    import numpy as np; from faster_whisper import WhisperModel
    a=np.frombuffer(sp.run(["ffmpeg","-v","error","-ss",sys.argv[1],"-t",sys.argv[2],"-i",F,"-ar","16000","-ac","1","-f","f32le","-"],capture_output=True).stdout,np.float32)
    s,_=WhisperModel("small",device="cpu",compute_type="int8",cpu_threads=4).transcribe(a,language="id",beam_size=1); print(" ".join(x.text.strip() for x in s)); sys.exit()
T=json.load(open(DR+"/timing.json",encoding="utf-8")); D=T["duration"]; ok=True
def cek(n,b,x=""):
    global ok; ok&=bool(b); print(("OK    " if b else "GAGAL ")+n,x,flush=True)
L=T["lines"]; mid=min(((a["e"]+b["s"])/2 for a,b in zip(L,L[1:])),key=lambda x:abs(x-D/2))      # potong di jeda antar kalimat
W=[sp.Popen([sys.executable,__file__,str(a),str(n)],stdout=sp.PIPE,stderr=sp.DEVNULL) for a,n in((0,mid),(mid,D-mid))]
p=json.loads(sp.run(["ffprobe","-v","error","-show_streams","-show_format","-of","json",F],capture_output=True).stdout); v=next(s for s in p["streams"] if s["codec_type"]=="video")
cek("format",(v["codec_name"],v["width"],v["height"],v["pix_fmt"],v["r_frame_rate"])==("h264",1080,1920,"yuv420p","30/1") and len(p["streams"])==2,f'{v["width"]}x{v["height"]} {float(p["format"]["duration"]):.1f} dtk')
e=sp.run(["ffmpeg","-hide_banner","-i",F,"-vf","scale=270:-1,blackdetect=d=0.1,freezedetect=n=-60dB:d=1","-af","ebur128=peak=true","-f","null","-"],capture_output=True).stderr.decode(errors="ignore")
cek("tidak ada layar hitam / macet","black_start" not in e and "freeze_start" not in e)
s=e.rsplit("Summary:",1)[1]; lu=float(re.search(r"I:\s+(-?[\d.]+)",s)[1]); pk=float(re.search(r"Peak:\s+(-?[\d.]+)",s)[1]); cek("keras suara",abs(lu+14)<1 and pk<-1,f"{lu} LUFS, puncak {pk} dBFS")
h=" ".join(w.communicate()[0].decode("utf-8","ignore") for w in W); n=lambda x:re.sub(r"[^a-z0-9]","",x.lower().replace("nggak","gak").replace("enggak","gak"))
H=[n(x) for x in h.split()]; kata=[w["w"] for l in L for w in l["words"]]; hil=[k for k in kata if n(k) and not difflib.get_close_matches(n(k),H,1,.6)]
cek("kata terdengar",len(hil)/len(kata)<.12,f"{100-100*len(hil)//len(kata)}%, tidak dikenali: {', '.join(hil) or '-'}"); print("TERDENGAR:",h); print("LOLOS" if ok else "ADA YANG GAGAL")
