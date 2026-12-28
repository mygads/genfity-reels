# MUSIK TAMBAHAN. Dijalankan di dalam tools/audio.py sebelum musik disusun. Semua ciptaan sendiri.
# Tiap lagu: def nama(b0,b1,g=1), dihitung per ketukan. Daftarkan di MUSIK4 dengan (fungsi, rasa, cocok untuk).
_NN=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']
def _nm(m):return _NN[m%12]+str(m//12-1)
_KW={'':(0,4,7,12),'m':(0,3,7,12),'7':(0,4,7,10),'m7':(0,3,7,10),'M7':(0,4,7,11),'m9':(3,7,10,14),'9':(4,7,10,14),'5':(0,7,12,19)}
def _ak(s,okt=3):                               # 'Am7' -> (nada bas, [nada akor])
    r=s[:2] if s[1:2]=='#' else s[:1];k=s[len(r):];b=_NN.index(r);m=12*(okt+1)+b
    return _nm(36+b if b<5 else 24+b),[_nm(m+i) for i in _KW[k]]
def _pw(n,l,tek=3.2):                           # gitar distorsi
    t=tv(l);h=hz(n);y=sum(np.sin(2*np.pi*h*q*j*t+j)/j for q in(1,1.498,2.003) for j in range(1,9) if h*q*j<9000);return f(f(np.tanh(tek*y),'low',3600),'high',90)*np.clip(t*200,0,1)*np.clip((l-t)*30,0,1)*.3
def _nil(n,l=1.1,g=1):return f(dsp.ks_pluck(hz(n),l,.38,.02),'low',4200)*g   # gitar nilon
def _suling(n,l):t=tv(l);h=hz(n)*(1+.009*np.sin(2*np.pi*5.4*t)*np.clip(t*3-.3,0,1))*(1-.05*np.exp(-t*30));e=np.clip(t/.05,0,1)*np.clip((l-t)/.07,0,1);return (np.sin(2*np.pi*np.cumsum(h)/SR)+.18*np.sin(4*np.pi*np.cumsum(h)/SR)+.10*f(R.normal(size=len(t)),'high',2500))*e*.34
def _logamG(n,l=1.8):t=tv(l);h=hz(n);return (np.sin(2*np.pi*h*t)*np.exp(-t*2.2)+.5*np.sin(2*np.pi*h*1.006*t)*np.exp(-t*2.4)+.35*np.sin(2*np.pi*h*2.76*t)*np.exp(-t*6)+.18*np.sin(2*np.pi*h*5.4*t)*np.exp(-t*14))*np.clip(t*400,0,1)*.36
def _organ(ns,l):t=tv(l);return sum(np.sin(2*np.pi*hz(n)*q*t)*a for n in ns for q,a in((1,1),(2,.5),(3,.25)))*np.clip(t*80,0,1)*np.clip((l-t)*40,0,1)*.10
def _sub8(n,l):t=tv(l);h=hz(n);return np.tanh(1.7*np.sin(2*np.pi*np.cumsum(h*(1+.8*np.exp(-t*40)))/SR))*np.exp(-t*1.7)*np.clip((l-t)*20,0,1)*.7
def _hat(g=1,l=.05):t=tv(l);return f(R.normal(size=len(t)),'high',7500)*np.exp(-t*(4.2/l))*.4*g
def _ride(g=1):t=tv(.7);return (f(R.normal(size=len(t)),'high',6000)*.25+sum(np.sin(2*np.pi*p*t) for p in(3170,4230,5610))*.06)*np.exp(-t*7)*g
def _rebana(p=190,g=1):t=tv(.3);return (np.sin(2*np.pi*np.cumsum(p*(1+.35*np.exp(-t*40)))/SR)*np.exp(-t*16)+f(R.normal(size=len(t)),'high',5200)*np.exp(-t*22)*.22)*g
def _lagu(b0,b1,ak,okt=3,per=4):                # tiap ketukan: (b, ketukan ke-, posisi di birama, bas, nada akor)
    for b in range(b0,b1):k=b-b0;yield (b,k,k%4,*_ak(ak[(k//per)%len(ak)],okt))
def _nyanyi(b0,b1,pola,alat,g,p=0,ulang=16,nanti=0):
    for r in range(b0+nanti,b1,ulang):
        for q,n,l in pola:
            if r+q<b1-.3:mus.add(alat(n,l*B),(r+q)*B,g,p)
def santai(b0,b1,g=1):
    for b,k,q,r,ns in _lagu(b0,b1,['FM7','Em7','Dm7','CM7'],3):
        if q==0:mus.add(rhodes(ns,B*2.6),b*B,.62*g);mus.add(bas(r,B*1.5),b*B,.6*g)
        if q==2:mus.add(rhodes(ns[1:],B*1.2),(b+.5)*B,.4*g);mus.add(bas(r,B*.5),(b+.75)*B,.4*g)
        if q in(0,2):mus.add(dentum(),(b+(.02 if q else 0))*B,.5*g)
        if q in(1,3):mus.add(snare(),(b+.03)*B,.24*g)
        for i in(0,.58):mus.add(_hat(.7),(b+i)*B,.26*g,.3)
    n=int((b1-b0)*B*SR);kr=np.zeros(n);kr[R.integers(0,n,int(n/SR*9))]=R.random(int(n/SR*9));mus.add(f(kr,'high',900)*.5+f(R.normal(size=n),'high',5000)*.006,b0*B,.5*g)
    _nyanyi(b0,b1,[(1,'E5',.5),(1.5,'G5',.5),(2,'A5',1.4),(5,'G5',.5),(5.5,'E5',.5),(6,'D5',1.4),(9,'C5',.5),(9.5,'D5',.5),(10,'F5',1.4),(13,'E5',.5),(13.5,'D5',.5),(14,'C5',1.6)],lambda n,l:rhodes([n],l),.62*g,-.2)
def dangdut(b0,b1,g=1):
    for b,k,q,r,ns in _lagu(b0,b1,['Am','Am','G','F','Am','G','E','Am'],3):
        for i,p,v in[(0,92,1),(.5,240,.45),(.75,270,.6)] if q%2==0 else [(0,210,.7),(.25,250,.45),(.5,92,.85),(.75,240,.55)]:mus.add(kendang(p,1,.3),(b+i)*B,.62*v*g,-.15)
        mus.add(bas(r,B*.42),b*B,.68*g);mus.add(bas(r,B*.3),(b+.5)*B,.36*g)
        for i in(.5,.75) if q%2 else(.5,):mus.add(petik(ns[1+(k%2)],.12),(b+i)*B,.3*g,.35)
        for i in(0,.25,.5,.75):mus.add(kocok(.6),(b+i)*B,.3*g,.4)
    _nyanyi(b0,b1,[(0,'A5',1),(1,'C6',.5),(1.5,'B5',.5),(2,'A5',1.5),(4,'G5',.5),(4.5,'A5',.5),(5,'G5',.5),(5.5,'E5',2),(8,'F5',1),(9,'A5',.5),(9.5,'G5',.5),(10,'F5',.75),(10.75,'E5',1.2),(12,'E5',.5),(12.5,'G#5',.5),(13,'B5',.5),(13.5,'A5',2.2)],_suling,.72*g,.05)
def keroncong(b0,b1,g=1):
    for b,k,q,r,ns in _lagu(b0,b1,['C','F','G7','C','Am','Dm7','G7','C'],4):
        mus.add(petik(ns[0],.12),b*B,.18*g,-.45)
        for i in(.25,.75):mus.add(petik(ns[(int(i*4)+k)%4],.14),(b+i)*B,.36*g,-.45)
        for i in(.5,):mus.add(petik(ns[(k+2)%4],.14),(b+i)*B,.40*g,.45)
        if q in(0,2):mus.add(_nil(r[:-1]+str(int(r[-1])+1),.5),b*B,.8*g)
        for i,v in[(0,.0),(.5,.4),(.75,.28)]:v and mus.add(_nil(_ak(['C','F','G7','C','Am','Dm7','G7','C'][(k//4)%8],2)[1][(k+int(i*4))%4],.3),(b+i)*B,v*g,.1)
    _nyanyi(b0,b1,[(0,'E5',1.5),(1.5,'G5',.5),(2,'C6',2),(4,'A5',1.5),(5.5,'G5',.5),(6,'F5',2),(8,'D5',1),(9,'G5',1),(10,'F5',2),(12,'E5',3.4)],_suling,.6*g,.1)
def gamelan(b0,b1,g=1):
    P=['D4','E4','G4','A4','C5','D5','E5','G5'];M=[5,4,3,4,2,3,1,2,5,6,5,4,3,2,3,4]
    for b in range(b0,b1):
        k=b-b0;i=M[k%16];mus.add(_logamG(P[i],2.2),b*B,.62*g,-.1)
        for j,d in((0,0),(.5,1)):mus.add(_logamG(P[min(7,i+d)].replace('5','6').replace('4','5'),.7),(b+j)*B,.24*g,.35)
        for j in(.25,.75):mus.add(_logamG(P[max(0,i-1)].replace('5','6').replace('4','5'),.5),(b+j)*B,.16*g,-.4)
        if k%16==0:t=tv(4.5);mus.add((np.sin(2*np.pi*73.4*t)+.6*np.sin(2*np.pi*74.3*t)+.3*np.sin(2*np.pi*147*t))*np.exp(-t*.9)*np.clip(t*60,0,1)*.4,b*B,.9*g)
        if k%8==4:mus.add(_logamG('D3',2.4),b*B,.6*g,.2)
        for j,p,v in[(0,115,.7),(.5,230,.4),(.75,180,.45)] if k%4 in(1,3) else [(.5,115,.5)]:mus.add(kendang(p,1,.3),(b+j)*B,.42*v*g,-.2)
def bossa(b0,b1,g=1):
    AKK=['CM7','A7','Dm7','G7']
    for b,k,q,r,ns in _lagu(b0,b1,AKK,3):
        mus.add(_nil(r[:-1]+str(int(r[-1])+1),.7),b*B if q in(0,2) else (b+.5)*B,.62*g)
        for i in((0,.75) if k%2==0 else (.5,)):
            for j,n in enumerate(ns[1:]):mus.add(_nil(n,.5),(b+i)*B+j*.006,.34*g,.2)
        for i in(0,.25,.5,.75):mus.add(kocok(.7 if i in(0,.5) else .45),(b+i)*B,.32*g,.4)
        for c in(0,1.5,3,5,6.5):
            if k%8==int(c):mus.add(rim(),(b+c%1)*B,.36*g,-.3)
        if q%2==0:mus.add(dentum(),b*B,.24*g)
    _nyanyi(b0,b1,[(.5,'G5',.5),(1,'E5',.5),(1.5,'G5',1.5),(4.5,'A5',.5),(5,'G5',.5),(5.5,'E5',1.5),(8.5,'F5',.5),(9,'D5',.5),(9.5,'F5',1.5),(12.5,'E5',.5),(13,'D5',.5),(13.5,'B4',1.8)],_suling,.5*g,-.1)
def reggae(b0,b1,g=1):
    for b,k,q,r,ns in _lagu(b0,b1,['Am','G','F','G'],3):
        for n in ns[1:]:mus.add(petik(n,.1),(b+.5)*B,.42*g,.3)
        mus.add(_organ(ns[1:],B*.2),(b+.5)*B,.8*g,-.25);mus.add(_organ(ns[1:],B*.14),(b+.75)*B,.4*g,-.25)
        for i in{0:(0,.75),1:(.5,),2:(0,.5),3:(.25,)}[q]:mus.add(bas(r,B*.42),(b+i)*B,.85*g)
        if q==2:mus.add(dentum(),b*B,.7*g);mus.add(rim(),b*B,.5*g)
        for i in(0,.5):mus.add(_hat(.8),(b+i)*B,.26*g,.3)
    _nyanyi(b0,b1,[(0,'E5',.75),(.75,'D5',.25),(1,'C5',1),(4,'D5',.75),(4.75,'E5',.25),(5,'G5',1),(8,'A5',.75),(8.75,'G5',.25),(9,'F5',1),(12,'E5',.5),(12.5,'D5',.5),(13,'B4',1.5)],lambda n,l:marimba(n,max(.4,l)),.6*g)
def funk(b0,b1,g=1):
    for b,k,q,r,ns in _lagu(b0,b1,['Em7','Em7','A7','A7'],3):
        for i,v,o in{0:[(0,1,0),(.75,.5,1)],1:[(.5,.7,0)],2:[(0,.6,1),(.25,.5,0),(.75,.7,0)],3:[(.25,.6,0),(.5,.8,1)]}[q]:mus.add(bas(r[:-1]+str(int(r[-1])+o),B*.24),(b+i)*B,.9*v*g)
        for i,v in((.25,.5),(.5,.9),(.75,.4)):
            for n in ns[1:]:mus.add(petik(n,.06),(b+i)*B,.3*v*g,.35)
        for i in(0,.25,.5,.75):mus.add(_hat(1 if i==.5 else .55),(b+i)*B,.28*g,-.3)
        if q==0 or k%8==6:mus.add(dentum(),b*B,.75*g)
        if q==2:mus.add(dentum(),(b+.5)*B,.6*g)
        if q in(1,3):mus.add(snare(),b*B,.5*g);mus.add(dsp.clap(True),b*B,.18*g)
    for r in range(b0+8,b1,16):
        for t_,n in((0,['E4','G4','B4','D5']),(.5,['E4','G4','B4','D5']),(3.5,['F#4','A4','C#5','E5'])):
            if r+t_<b1-.4:
                for m in n:mus.add(terompet(m,.12),(r+t_)*B,.3*g,.2)
def rok(b0,b1,g=1):
    for b,k,q,r,ns in _lagu(b0,b1,['E5','G5','A5','C5'],2):
        for i in(0,.5):mus.add(_pw(ns[0],B*.42 if not(q==3 and i) else B*.2),(b+i)*B,.62*g,-.3);mus.add(_pw(ns[0],B*.42,2.6),(b+i)*B+.011,.55*g,.35);mus.add(bas(r,B*.44),(b+i)*B,.6*g)
        for i in(0,.5):mus.add(_hat(1,.09),(b+i)*B,.4*g,.3)
        if q in(0,2):mus.add(dentum(),b*B,.9*g)
        if q==2:mus.add(dentum(),(b+.5)*B,.7*g)
        if q in(1,3):mus.add(snare(),b*B,.8*g)
        if k%16==0:mus.add(simbal(1.4),b*B,.5*g,.2)
    _nyanyi(b0,b1,[(0,'B4',.5),(.5,'D5',.5),(1,'E5',1.5),(4,'G5',.5),(4.5,'E5',.5),(5,'D5',1.5),(8,'E5',.5),(8.5,'G5',.5),(9,'A5',1.5),(12,'G5',.5),(12.5,'E5',.5),(13,'D5',.5),(13.5,'E5',2)],lambda n,l:_pw(n,l,1.8),.42*g,.05,16,8)
def epik(b0,b1,g=1):
    for b,k,q,r,ns in _lagu(b0,b1,['Am','F','C','G'],3):
        if q==0:mus.add(gesek(ns,B*4.1),b*B,1.0*g);mus.add(bas(r,B*3.6),b*B,.7*g)
        for i in(0,.25,.5,.75):mus.add(gesek([ns[(int(i*4)+k)%3]],B*.22),(b+i)*B,.55*g,.3*(-1)**int(i*4))
        t_=tv(.8);tk=lambda p:np.sin(2*np.pi*np.cumsum(p*(1+.7*np.exp(-t_*30)))/SR)*np.exp(-t_*6)+f(R.normal(size=len(t_)),'low',900)*np.exp(-t_*22)*.5
        for i,v in{0:[(0,1)],1:[(.5,.5),(.75,.5)],2:[(0,.8)],3:[(0,.5),(.25,.5),(.5,.7),(.75,.7)]}[q]:mus.add(tk(62 if v>.7 else 84),(b+i)*B,.6*v*g)
        if k and k%16==0:mus.add(simbal(2.),b*B,.55*g)
    _nyanyi(b0,b1,[(0,'A4',1.5),(1.5,'C5',.5),(2,'E5',2),(4,'F5',1.5),(5.5,'E5',.5),(6,'C5',2),(8,'E5',1.5),(9.5,'G5',.5),(10,'C6',2),(12,'B5',1.5),(13.5,'A5',.5),(14,'G5',2)],terompet,.5*g,.1)
def tenang(b0,b1,g=1):
    for b,k,q,r,ns in _lagu(b0,b1,['CM7','Am7','FM7','G'],3,8):
        if k%8==0:mus.add(dsp.pad_chord(ns,B*8.4,1100,1.1,1.4).T,b*B,.5*g);mus.add(bas(r,B*6),b*B,.35*g)
        if k%2==0:mus.add(glock(ns[(k//2*3)%4][:-1]+'5',2.2),b*B,.4*g,.35*(-1)**(k//2))
        if k%4==3:mus.add(glock(ns[2][:-1]+'6',1.8),(b+.5)*B,.18*g)
def akustik(b0,b1,g=1):
    for b,k,q,r,ns in _lagu(b0,b1,['C','G','Am','F'],3):
        for i,v,up in((0,1,0),(.5,.6,0),(.75,.7,1)) if q%2==0 else ((.25,.6,1),(.5,.9,0),(.75,.6,1)):
            for j,n in enumerate(ns[::-1] if up else ns):mus.add(dsp.ks_pluck(hz(n),.6,.6,.04),(b+i)*B+j*.010,.24*v*g,(j-1.5)*.2)
        if q%2==0:mus.add(bas(r,B*.9),b*B,.55*g);mus.add(dentum(),b*B,.55*g)
        if q in(1,3):mus.add(dsp.clap(True),b*B,.34*g);mus.add(jari(),b*B,.3*g,.3)
        for i in(0,.5):mus.add(kocok(.8),(b+i)*B,.34*g,-.35)
    _nyanyi(b0,b1,[(0,'G5',.5),(.5,'E5',.5),(1,'G5',1),(2,'A5',.5),(2.5,'G5',1.2),(4,'D5',.5),(4.5,'G5',.5),(5,'B5',2),(8,'C6',.5),(8.5,'B5',.5),(9,'A5',1),(10,'E5',1.5),(12,'F5',.5),(12.5,'A5',.5),(13,'G5',2.4)],whistle,.62*g,.1)
def jalanan(b0,b1,g=1):                         # ketukan jalanan: bas besar, simbal rapat
    for b,k,q,r,ns in _lagu(b0,b1,['Am','Am','F','G'],4,4):
        if k%4==0 or k%8==3:mus.add(_sub8(r,B*1.9),b*B,.9*g)
        if q==2:mus.add(dsp.clap(),b*B,.46*g);mus.add(snare(),b*B,.32*g)
        for i in([0,.25,.5,.75] if k%8!=7 else [0,.125,.25,.375,.5,.625,.75,.875]):mus.add(_hat(.9),(b+i)*B,.3*g,.25)
        if k%2==0:mus.add(glock(ns[(k//2)%4],.9),b*B,.5*g,-.2);mus.add(glock(ns[(k//2+2)%4],.7),(b+.75)*B,.32*g,.25)
def ayunan(b0,b1,g=1):                          # jazz lincah
    for b,k,q,r,ns in _lagu(b0,b1,['CM7','A7','Dm7','G7'],3):
        m=_NN.index(r[:-1])+12*(int(r[-1])+1);mus.add(_nil(_nm(m+12+[0,4,7,9][q]),.5),b*B,.85*g);mus.add(_ride(),b*B,.42*g,.35)
        if q in(1,3):mus.add(_ride(.8),(b+.66)*B,.36*g,.35);mus.add(_hat(1,.07),b*B,.3*g)
        if k%4==1:mus.add(rhodes(ns,B*.3),(b+.66)*B,.6*g,)
        if k%8==6:mus.add(snare(),(b+.66)*B,.2*g)
    _nyanyi(b0,b1,[(0,'E5',.6),(.66,'G5',.3),(1,'A5',.6),(1.66,'G5',1),(4,'E5',.6),(4.66,'C#5',.3),(5,'E5',1.4),(8,'F5',.6),(8.66,'A5',.3),(9,'C6',.6),(9.66,'A5',1),(12,'G5',.6),(12.66,'F5',.3),(13,'D5',1.6)],terompet,.46*g,-.15)
def sirkus(b0,b1,g=1):
    for b,k,q,r,ns in _lagu(b0,b1,['C','C','G7','C','F','C','G7','C'],4,4):
        if q%2==0:mus.add(terompet(r[:-1]+str(int(r[-1])+1) if k%4==0 else 'G2',.22),b*B,.75*g,-.2);mus.add(dentum(),b*B,.5*g)
        else:mus.add(_organ(ns[:3],B*.3),b*B,1.1*g,.2);mus.add(simbal(.25),b*B,.24*g)
        mus.add(snare(),(b+.5)*B,.14*g)
    _nyanyi(b0,b1,[(0,'G5',.5),(.5,'F#5',.5),(1,'G5',.5),(1.5,'E5',.5),(2,'C5',1),(3,'E5',.9),(4,'G5',.5),(4.5,'A5',.5),(5,'G5',.5),(5.5,'E5',.5),(6,'C6',1.8),(8,'B5',.5),(8.5,'A5',.5),(9,'G5',.5),(9.5,'F5',.5),(10,'D5',1),(11,'F5',.9),(12,'E5',.5),(12.5,'G5',.5),(13,'C6',2)],lambda n,l:_organ([n],l),2.6*g,.05)
def rebana(b0,b1,g=1):
    for b,k,q,r,ns in _lagu(b0,b1,['Dm','Dm','A','Dm','Gm','Dm','A','Dm'],3,4):
        for i,p,v in{0:[(0,110,1),(.5,240,.6)],1:[(0,240,.7),(.25,240,.45),(.75,110,.7)],2:[(.25,240,.5),(.5,110,.9)],3:[(0,240,.8),(.5,240,.5),(.75,240,.6)]}[q]:mus.add(_rebana(p),(b+i)*B,.62*v*g,.25*(1 if p>200 else -1))
        if q==0:mus.add(dsp.harmonium(ns[:3],B*3.9),b*B,.34*g);mus.add(bas(r,B*1.6),b*B,.5*g)
        if q in(1,3):mus.add(dsp.clap(True),b*B,.2*g)
    _nyanyi(b0,b1,[(0,'D5',1),(1,'F5',.5),(1.5,'E5',.5),(2,'D5',1.7),(4,'A5',1),(5,'A#5',.5),(5.5,'A5',.5),(6,'G5',.5),(6.5,'F5',1.3),(8,'E5',.5),(8.5,'G5',.5),(9,'A5',.5),(9.5,'G5',.5),(10,'F5',.5),(10.5,'E5',1.3),(12,'F5',.5),(12.5,'E5',.5),(13,'D5',2.6)],_suling,.62*g)
def kuis(b0,b1,g=1):                            # waktu berpikir: detik jam dan senar pendek
    for b,k,q,r,ns in _lagu(b0,b1,['Am','F','Dm','E'],3):
        mus.add(rim(),b*B,.42*g,.2);mus.add(rim(.6),(b+.5)*B,.26*g,-.2);mus.add(petik(r[:-1]+str(int(r[-1])+1),.2),b*B,.7*g)
        for i in(0,.5):mus.add(gesek([ns[(k*2+int(i*2))%3]],B*.18),(b+i)*B,.6*g,.2)
        if q==3:mus.add(marimba(ns[3],.4),(b+.5)*B,.5*g,.3)
        if k%8==0:mus.add(dentum(),b*B,.6*g)
def savana(b0,b1,g=1):                          # dokumenter satwa: kalimba berputar, gendang jauh, suling pendek memanggil
    ak=['Am','Am','F','G'];put=[0,2,1,3,2,1,3,2]
    for b,k,q,r,ns in _lagu(b0,b1,ak,4,4):
        for i in range(2):
            n=ns[put[(k*2+i)%8]];y=marimba(n,.7);mus.add(y+.35*dsp.ks_pluck(hz(n),.7,.5,.04)[:len(y)] if len(y)<=int(.7*SR) else y,(b+i*.5)*B,(.46 if i==0 else .34)*g,.35*(-1)**i)
        if q in(0,2):mus.add(taiko(),b*B,(.42 if q==0 else .22)*g)
        for i,p in((0,170),(.5,240),(.75,170)) if q in(1,3) else ((.5,240),):mus.add(kendang(p),(b+i)*B,.34*g,-.2)
        for i in(0,.25,.5,.75):mus.add(kocok(.5 if i else .8),(b+i)*B,.26*g,.3)
        if q==0:mus.add(bas(r,B*1.6),b*B,.42*g)
    for r in range(b0,b1,16):
        for q,n,l in [(4,'E5',.5),(4.5,'G5',.5),(5,'A5',1.6),(12,'C6',.5),(12.5,'A5',.5),(13,'G5',1.6)]:
            if r+q+l<b1:mus.add(_suling(n,l*B),(r+q)*B,.36*g,-.1)
MUSIK4={'savana':(savana,'kalimba, gendang jauh, suling','dokumenter satwa, alam, perjalanan'),'santai':(santai,'lofi pelan, hangat','ngobrol, tips, malam'),'dangdut':(dangdut,'kendang dan suling','warung, lucu, rakyat'),'keroncong':(keroncong,'petikan bersahutan dan suling','nostalgia, desa, tempo dulu'),'gamelan':(gamelan,'logam Jawa dan gong','tradisi, kerajaan, tenang'),'bossa':(bossa,'gitar nilon santai','kafe, kopi, pagi'),'reggae':(reggae,'pantai','liburan, santai, minuman'),'funk':(funk,'bas lincah','percaya diri, pamer hasil'),'rok':(rok,'gitar keras','semangat, adu, lomba'),'epik':(epik,'orkestra besar','perjuangan, film laga'),'tenang':(tenang,'mengambang, tanpa ketukan','haru, renungan, penjelasan'),'akustik':(akustik,'gitar, tepuk tangan, siulan','cerah, promosi ramah'),'jalanan':(jalanan,'bas besar, simbal rapat','anak muda, cepat'),'ayunan':(ayunan,'jazz lincah','kucing-kucingan, gaya lama'),'sirkus':(sirkus,'pawai badut','kacau, konyol'),'rebana':(rebana,'rebana dan suling','Ramadan, Lebaran, hajatan'),'kuis':(kuis,'detik jam berdetak','tebak-tebakan, hitung mundur')}
MUSIK.update({k:v[0] for k,v in MUSIK4.items()})
