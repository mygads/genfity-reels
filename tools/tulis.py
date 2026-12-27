# naskah massal: file teks -> reels/<nama>/naskah.json. Format: "## nama", baris "id | teks", baris kosong = jeda antar blok.
import json,os,re,sys
n=None; R={}; J={}
for l in open(sys.argv[1],encoding="utf-8"):
    l=l.strip()
    if l.startswith("## "): m=re.fullmatch(r"(\S+)(?: \[(\w+)\])?",l[3:].strip()); n=m[1]; J[n]=m[2] or "ilmu"; R[n]=[[]]
    elif not l:
        if n and R[n][-1]: R[n].append([])
    elif n and not l.startswith("#"):
        i,t=l.split("|",1); R[n][-1].append({"id":i.strip(),"text":t.strip()})
for n,B in R.items():
    assert re.fullmatch(r"\d\d-[a-z0-9-]+",n),n
    d="reels/"+n; os.makedirs(d+"/out",exist_ok=True); B=[b for b in B if b]; L=[x for b in B for x in b]; ids=[x["id"] for x in L]
    if os.path.exists(d+"/film.js"): print(n,"sudah punya film.js, dilewati"); continue
    assert len(ids)==len(set(ids)),(n,"id kembar")
    json.dump([{"rate":"+16%","gap":0.45,"lines":b} for b in B],open(d+"/naskah.json","w",encoding="utf-8",newline="\n"),ensure_ascii=False,indent=1)
    open(d+"/jenis.txt","w").write(J[n])
    s=" ".join(x["text"] for x in L); k=re.sub(r"\[[^\]]*\]","",s); W=[]
    for x in L:
        for q in re.split(r"[.?!]\s+",re.sub(r"\[[^\]]*\]\s*","",x["text"])):
            if len(q.split())>15: W.append(f"{x['id']}: {len(q.split())} kata")
    if len(re.sub(r"\[[^\]]*\]","",L[0]["text"]).split())>13: W.append("hook panjang")
    if J[n]=="hibur":
        if "enfity" in k: W.append("hiburan tidak boleh jualan")
    elif "Free" not in k or "order.genfity.com" not in k: W.append("paket Free/alamat kurang")
    if re.search(r"\d",k): W.append("ada angka digit")
    print(n,J[n],len(k.split()),"kata, sekitar",round(len(k.split())/2.42),"dtk,",len(re.findall(r"\[",s)),"emosi",W or "ok")
