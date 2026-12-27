# bedah satu video inspirasi -> inspirasi/<nama>/ : lembar.jpg (seluruh video), hook.jpg (3 detik pertama), data.json (durasi, potongan, tempo, transkrip)
import hashlib,json,os,re,subprocess as sp,sys
import numpy as np
F=sys.argv[1]; N=sys.argv[2] if len(sys.argv)>2 else re.sub(r"[^a-z0-9]+","-",os.path.splitext(os.path.basename(F))[0].lower()).strip("-")[:50]; O="inspirasi/"+N; os.makedirs(O,exist_ok=True)
p=json.loads(sp.run(["ffprobe","-v","error","-show_format","-show_streams","-of","json",F],capture_output=True).stdout); D=float(p["format"]["duration"]); suara=any(s["codec_type"]=="audio" for s in p["streams"])
n=24; ff=["ffmpeg","-y","-v","error"]
a=sp.Popen(ff+["-i",F,"-vf",f"fps={n/D:.5f},scale=230:-2,tile=8x3:padding=4:color=white","-frames:v","1","-q:v","3",O+"/lembar.jpg"])
b=sp.Popen(ff+["-t","3","-i",F,"-vf","fps=2,scale=320:-2,tile=6x1:padding=4:color=white","-frames:v","1","-q:v","3",O+"/hook.jpg"])
c=sp.Popen(["ffmpeg","-hide_banner","-i",F,"-vf","scale=240:-2,select='gt(scene,0.25)',showinfo","-an","-f","null","-"],stdout=sp.DEVNULL,stderr=sp.PIPE)
cuts=[round(float(x),2) for x in re.findall(r"pts_time:([\d.]+)",c.communicate()[1].decode(errors="ignore"))]
d=dict(nama=N,sha=hashlib.sha256(open(F,"rb").read()).hexdigest(),sumber=os.path.basename(F),durasi=round(D,1),potongan=cuts,rata_shot=round(D/(len(cuts)+1),1),transkrip=[])
if suara:
    from faster_whisper import WhisperModel
    x=np.frombuffer(sp.run(["ffmpeg","-v","error","-t","180","-i",F,"-ar","16000","-ac","1","-f","f32le","-"],capture_output=True).stdout,np.float32)
    s,i=WhisperModel("small",device="cpu",compute_type="int8",cpu_threads=4).transcribe(x,beam_size=1,vad_filter=True); d["transkrip"]=[[round(q.start,1),q.text.strip()] for q in s]; d["bahasa"]=i.language
    d["kata_per_detik"]=round(sum(len(t.split()) for _,t in d["transkrip"])/min(D,180),2)
a.wait();b.wait(); json.dump(d,open(O+"/data.json","w",encoding="utf-8"),ensure_ascii=False,indent=1)
print(f"{O}: {d['durasi']} dtk, {len(cuts)} potongan, {d.get('kata_per_detik','-')} kata/dtk"+("" if D<=180 else ", transkrip hanya 3 menit pertama"))
