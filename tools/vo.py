# reels/<nama>/naskah.json -> vo.wav + timing.json (waktu tiap kata). Dibaca PER PARAGRAF supaya nadanya nyambung.
# mesin suara dipilih di suara.json: "edge" (gratis) atau "eleven" (ElevenLabs). [tanda emosi] di naskah hanya dibaca ElevenLabs.
# dijalankan lewat: node tools/reel.mjs suara <nama> [--take 2]     env: REEL, TAKE, MESIN, VOICE, OUT, TIMING
import asyncio,json,subprocess,os,hashlib,re,sys,wave
import edge_tts, numpy as np
sys.path.insert(0,"tools"); import eleven as E
DR="reels/"+os.environ["REEL"]
CF=json.load(open("suara.json",encoding="utf-8")); M=os.environ.get("MESIN",CF["mesin"]); EL=CF["eleven"]
FILE=os.environ.get("FILE","")                       # rekaman dari web: node tools/reel.mjs pasang <nama> <file>
if FILE: M="file"
if M not in("edge","eleven","file"): raise SystemExit("mesin di suara.json harus edge atau eleven")
V=os.path.basename(FILE) if FILE else os.environ.get("VOICE") or (EL["voice_id"] if M=="eleven" else CF["edge"]["voice"])
if not V: raise SystemExit("voice_id ElevenLabs belum dipilih di suara.json. Jalankan: node tools/reel.mjs audisi")
OUT=os.environ.get("OUT",DR+"/vo.wav"); TM=os.environ.get("TIMING",DR+"/timing.json")
if M=="eleven" and os.path.exists(TM) and "TAKE" not in os.environ:   # ulang tanpa --take = rekaman yang terakhir dipilih
    q=json.load(open(TM,encoding="utf-8")); TAKE=q.get("take",1) if q.get("mesin")=="eleven" else 1
else: TAKE=int(os.environ.get("TAKE","1"))
SR=48000; SAY=EL["lafal"] if M!="edge" else {"Genfity":"Jenfiti","QR":"kyu er","HP":"ha pe","scan":"sken","ketulis":"ke tulis","kecatat":"ke catat"}
MAXGAP={".":.45,"?":.50,",":.28} if M!="edge" else {".":.30,"?":.32,",":.15}; LEAD=.10
blk=json.load(open(DR+"/naskah.json",encoding="utf-8")); XR=int(os.environ.get("XR","0"))
for b in blk:
    for l in b["lines"]: l["asli"]=l["text"]; l["text"]=E.bersih(l["text"])
    b["rate"]="%+d%%"%(int(b["rate"][:-1])+XR)
sem=asyncio.Semaphore(3)
def angka(n):
    d="nol satu dua tiga empat lima enam tujuh delapan sembilan sepuluh sebelas".split()
    if n<12: return d[n]
    if n<20: return d[n-10]+" belas"
    if n<100: return d[n//10]+" puluh"+(" "+d[n%10] if n%10 else "")
    return ("seratus" if n<200 else d[n//100]+" ratus")+(" "+angka(n%100) if n%100 else "")
def say(w):
    if M!="edge":
        m=re.match(r"^(\W*)(\d{1,3})(\W*)$",w)
        if m: return m[1]+angka(int(m[2]))+m[3]
    if w.rstrip(".,")=="order.genfity.com": return "order titik jenfiti titik kom"
    w=w.replace("Starter-nya","Starternya")
    m=re.match(r"^(\W*)([\w-]+)(\W*)$",w); return (m[1]+SAY.get(m[2],m[2])+m[3]) if m else w
async def one(b):
    words=[w for l in b["lines"] for w in l["text"].split()]; s=" ".join(map(say,words))
    k=hashlib.md5((V+s+b["rate"]).encode()).hexdigest()[:10]; base=f"audio/vo/p_{k}"; err=None
    if not os.path.exists(base+".json"):
        for _ in range(4):
            try:
                async with sem:
                    au=b"";w=[]
                    async for c in edge_tts.Communicate(s,V,rate=b["rate"],boundary="WordBoundary").stream():
                        if c["type"]=="audio": au+=c["data"]
                        elif c["type"]=="WordBoundary": w.append([c["text"],c["offset"]/1e7,(c["offset"]+c["duration"])/1e7])
                open(base+".mp3","wb").write(au); json.dump(w,open(base+".json","w")); break
            except Exception as e: err=e; await asyncio.sleep(1.5)
        else: raise err
    pcm=subprocess.run(["ffmpeg","-v","error","-i",base+".mp3","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout
    return words,np.frombuffer(pcm,np.float32).copy(),json.load(open(base+".json"))
def quiet(a,s,e):                                  # jeda hening terpanjang di sekitar batas kata
    i0,i1=max(0,int((s-.12)*SR)),min(len(a),int((e+.08)*SR)); h=int(.005*SR); n=(i1-i0)//h
    if n<4: return None
    r=np.sqrt((a[i0:i0+n*h].reshape(n,h)**2).mean(1)); q=r<.012; best=(0,0);j=0
    while j<n:
        if q[j]:
            k=j
            while k<n and q[k]: k+=1
            if k-j>best[1]-best[0]: best=(j,k)
            j=k
        else: j+=1
    return (i0+best[0]*h,i0+best[1]*h) if best[1]>best[0] else None
def dari_file(kata):                                # cocokkan kata naskah dengan kata yang terdengar, yang meleset dikira-kira dari tetangganya
    import difflib
    a=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",FILE,"-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).copy(); a*=.7/np.abs(a).max()
    n=lambda x:re.sub(r"[^a-z0-9]","",x.lower()); G={"5":"lima","3":"tiga","0":"nol","86":"eightysix","nggak":"gak","enggak":"gak","stock":"stok","stocknya":"stoknya","scan":"sken","qr":"kiuar","hp":"hape","genfity":"jenfiti","genvity":"jenfiti","com":"kom"}
    H=[]
    for w,s,e in json.load(open(os.environ["KATA"],encoding="utf-8")):
        x=G.get(n(w),n(w))
        if x: H.append([x,s,e])
    K=[G.get(n(x),n(x)) for x in kata]; P={x+y:(x,y) for x,y in zip(K,K[1:])}     # "bututi" -> "bu" + "tuti"
    H=[z for x,s,e in H for z in ([[P[x][0],s,s+(e-s)*len(P[x][0])/len(x)],[P[x][1],s+(e-s)*len(P[x][0])/len(x),e]] if x in P and x not in K else [[x,s,e]])]; m,q=len(K),len(H); sim=lambda x,y:1.0 if x==y else difflib.SequenceMatcher(None,x,y).ratio()
    S=np.zeros((m+1,q+1)); B=np.zeros((m+1,q+1),int)
    for i in range(1,m+1):
        for j in range(1,q+1):
            r=sim(K[i-1],H[j-1][0]); c=[S[i-1,j],S[i,j-1],S[i-1,j-1]+(r if r>=.6 else -1)]; B[i,j]=int(np.argmax(c)); S[i,j]=max(c)
    t=[None]*m; i,j=m,q
    while i and j:
        if B[i,j]==2: i-=1; j-=1; t[i]=[H[j][1],H[j][2]]
        elif B[i,j]==0: i-=1
        else: j-=1
    kos=[kata[i] for i in range(m) if t[i] is None]; print(f"kata cocok {m-len(kos)}/{m}, dikira-kira: {', '.join(kos) or '-'}")
    if len(kos)>m*.12: raise SystemExit("Terlalu banyak kata yang tidak cocok. Rekamannya beda dari naskah?")
    i=0
    while i<m:
        if t[i] is None:
            j=i
            while j<m and t[j] is None: j+=1
            s0=t[i-1][1] if i else 0; s1=t[j][0] if j<m else len(a)/SR; L=[len(K[x])+1 for x in range(i,j)]; p=s0
            for x,l in zip(range(i,j),L): d=(s1-s0)*l/sum(L); t[x]=[p,p+d]; p+=d
            i=j
        else: i+=1
    return a,[[w,s,max(e,s+.03)] for w,(s,e) in zip(kata,t)]
def eleven():                                      # satu rekaman utuh, lalu dipotong per blok di jeda napasnya
    bag=[];kata=[]
    for b in blk:
        for l in b["lines"]:
            bag.append(" ".join(x if x.startswith("[") else say(x) for x in re.findall(r"\[[^\]]*\]|[^\s\[]+",l["asli"])))
        bag[-1]+="\n"
        kata.append([x for l in b["lines"] for w in l["text"].split() for x in say(w).split()])
    if FILE: a,tok=dari_file([x for q in kata for x in q])
    else:
      f,al=E.rekam(" ".join(bag).replace("\n ","\n\n").strip(),EL,V,TAKE); k=float(EL.get("tempo",1)); a=np.frombuffer(E.pcm(f,SR,k),np.float32).copy()
      tok=[[w,s/k,e/k] for w,s,e in E.waktu(al,[x for q in kata for x in q])]
    if tok[-1][2]>len(a)/SR+.3: raise SystemExit("waktu ElevenLabs lebih panjang dari suaranya, coba --take lain")
    res=[];n=0;c0=0
    for i,(b,q) in enumerate(zip(blk,kata)):
        t=tok[n:n+len(q)]; n+=len(q); c1=len(a)
        if n<len(tok):
            z=quiet(a,t[-1][2],tok[n][1])
            if not z or (z[1]-z[0])/SR<.04: print(f"PERIKSA: hampir tidak ada jeda setelah '{b['lines'][-1]['id']}', dengarkan sambungannya")
            c1=(z[0]+z[1])//2 if z else int((t[-1][2]+tok[n][1])/2*SR)
        res.append(([w for l in b["lines"] for w in l["text"].split()],a[c0:c1].copy(),[[w,max(0,s-c0/SR),e-c0/SR] for w,s,e in t])); c0=c1
    return res
async def main():
    res=eleven() if M!="edge" else await asyncio.gather(*[one(b) for b in blk]); t=LEAD; out=[];marks=[]
    for b,(words,a,tok) in zip(blk,res):
        g=[];i=0
        for w in words:
            n=len(say(w).split()); q=tok[i:i+n]; i+=n
            if not q: raise SystemExit(f"token kurang: {w} {[x[0] for x in tok]}")
            g.append([w,q[0][1],q[-1][2]])
        if i!=len(tok): raise SystemExit(f"token beda {len(words)} vs {[x[0] for x in tok]}")
        cuts=[]                                    # rapikan jeda yang kepanjangan
        for x,y in zip(g,g[1:]):
            lim=MAXGAP.get(x[0][-1]); 
            if lim is None: continue
            z=quiet(a,x[2],y[1])
            if z and (z[1]-z[0])/SR>lim: ex=(z[1]-z[0])-int(lim*SR); m=(z[0]+z[1])//2; cuts.append((m-ex//2,m-ex//2+ex))
        th=np.where(np.abs(a)>.012)[0]; i0=max(0,th[0]-int(.02*SR)); i1=min(len(a),th[-1]+int(.06*SR))
        shift=lambda s:(s*SR-i0-sum(max(0,min(s*SR,c1)-c0) for c0,c1 in cuts if s*SR>c0))/SR
        keep=[];p=i0
        for c0,c1 in cuts: keep.append(a[p:c0]);p=c1
        keep.append(a[p:i1]); y=np.concatenate(keep); f=int(.004*SR); y[:f]*=np.linspace(0,1,f); y[-f*4:]*=np.linspace(1,0,f*4)
        k=0
        for l in b["lines"]:
            ws=g[k:k+len(l["text"].split())];k+=len(ws)
            W=[dict(w=w,s=round(t+shift(s),3),e=round(t+shift(e),3)) for w,s,e in ws]
            marks.append(dict(id=l["id"],s=W[0]["s"],e=W[-1]["e"],words=W))
        out.append((t,y)); t+=len(y)/SR+b["gap"]
    dur=round(t*30)/30; mix=np.zeros(int(dur*SR)+1,np.float32)
    for s,y in out: j=int(s*SR); y=y[:len(mix)-j]; mix[j:j+len(y)]+=y
    mix*=.89/np.abs(mix).max(); w=wave.open(OUT,"wb"); w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close()
    json.dump(dict(duration=round(dur,4),voice=V,**(dict(mesin=M,take=TAKE) if M=="eleven" else {}),lines=marks),open(TM,"w",encoding="utf-8"),ensure_ascii=False,indent=1)
    print(V,"durasi",round(dur,2),"kata/detik",round(sum(len(m["words"]) for m in marks)/dur,2))
    if TM.startswith("reels"): [print(f"{m['s']:6.2f}-{m['e']:6.2f} {m['id']}") for m in marks]
asyncio.run(main())
