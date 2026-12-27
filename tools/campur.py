# fx.json -> cues.json, supaya audio bisa dicampur (tools/audio.py) sebelum film.js ada. Tempat bunyi: "id" (awal baris), "id>" (akhir baris), "id:kata" (awal kata)
import json,os,re
DR="reels/"+os.environ["REEL"]; T=json.load(open(DR+"/timing.json",encoding="utf-8")); F=json.load(open(DR+"/fx.json",encoding="utf-8")); L={l["id"]:l for l in T["lines"]}
assert not os.path.exists(DR+"/film.js"),"film.js sudah ada, bunyinya diatur dari sana"
def di(x):
    if x.endswith(">"): return L[x[:-1]]["e"]
    if ":" in x:
        i,k=x.split(":"); return next(w["s"] for w in L[i]["words"] if w["w"].lower().startswith(k))
    return L[x]["s"]
cue=sorted([[n,max(.02,round(di(x)+o,3)),g,p] for n,x,o,g,p in ((*c,*[0,.9,0][len(c)-2:]) for c in F["fx"])],key=lambda c:c[1])
json.dump(dict(bpm=F.get("bpm",108),mute=[[round(di(a)+o,3),round(di(a)+o+d,3)] for a,o,d in F.get("diam",[])],musik=F["musik"],ambien=[[n,0 if a=="0" else di(a),T["duration"] if b=="D" else di(b),g] for n,a,b,g in F.get("ambien",[])],cues=cue,cut={i:max(0,l["s"]-.12) for i,l in L.items()}),open(DR+"/cues.json","w"))
print(len(cue),"bunyi,",round(T["duration"]),"dtk")
