# tanpa argumen: daftar suara di akun. Dengan id (pisah koma, maks 6): contoh suara -> audio/audisi-eleven/<nama>.mp3
import json,os,re,shutil,sys
sys.path.insert(0,"tools"); import eleven as E
C=json.load(open("suara.json",encoding="utf-8"))["eleven"]
if C.get("lewat")=="openrouter":
    N="george sarah adam alice bella bill brian callum charlie chris daniel eric harry jessica laura liam lily matilda river roger will".split()
    if len(sys.argv)<2: print("Suara bawaan lewat OpenRouter (logat aslinya Inggris):\n"+", ".join(N)+"\nLanjut: node tools/reel.mjs audisi will,liam,charlie"); sys.exit()
    V={}
else: V={v["voice_id"]:v for v in E.api("/v2/voices?page_size=100")["voices"]}
if len(sys.argv)<2:
    for i,v in V.items():
        l=v.get("labels") or {}; b=sorted({x.get("language","") for x in (v.get("verified_languages") or [])}); print(f"{i}  {v['name'][:38]:38} {l.get('gender',''):7} {l.get('age',''):12} {l.get('accent',''):14} {'INDONESIA' if 'id' in b else ''}")
    print(len(V),"suara. Lanjut: node tools/reel.mjs audisi id1,id2,id3"); sys.exit()
T="[curious] Es teh ini udah habis diminum, tapi nggak ada yang bayar. [chuckles] Bukan maling. Orangnya duduk manis di Meja Tiga. [reassuring] Paket Starter-nya gratis. Nggak bayar sama sekali."
ids=sys.argv[1].split(",")
if len(ids)>6: raise SystemExit("Maksimal 6 suara sekali audisi, biar kreditnya hemat")
os.makedirs("audio/audisi-eleven",exist_ok=True)
for i in ids:
    n=re.sub(r"[^a-z0-9]+","-",V.get(i,{}).get("name",i).lower()).strip("-")[:30]; f,_=E.rekam(T,C,i); shutil.copy(f,f"audio/audisi-eleven/{n}-{i[:5]}.mp3"); print(" ",f"audio/audisi-eleven/{n}-{i[:5]}.mp3",i)
