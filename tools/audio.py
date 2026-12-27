"""Musik + SFX orisinal (disintesis) + mix dengan VO -> out/mix.wav
uv run -q --python 3.12 --with numpy --with scipy --with librosa --with soundfile python tools/audio.py"""
import glob,os,sys,json,subprocess
import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import dsp
DR='reels/'+os.environ['REEL'];SR=dsp.SR;D=json.load(open(DR+'/timing.json'))['duration'];N=int(D*SR);BPM=json.load(open(DR+'/cues.json')).get('bpm',108);B=D/round(D/(60/BPM))  # jumlah ketukan utuh: musik nyambung saat video mengulang
CU=json.load(open(DR+'/cues.json'));cut=CU['cut'];K=lambda n:D if n=='D' else 0 if n=='0' else cut[n];bt=lambda n:round(K(n)/B)
R=np.random.default_rng(7);tv=lambda s:np.arange(int(s*SR))/SR
f=lambda x,k,c,o=2:sosfilt(butter(o,c,k,fs=SR,output='sos'),x)
class Bus:
    def __init__(s):s.x=np.zeros((N+SR*4,2))
    def add(s,y,t,g=1,p=0):
        y=np.asarray(y);y=y if y.ndim==2 else np.stack([y*np.sqrt((1-p)/2)*1.41,y*np.sqrt((1+p)/2)*1.41],1)
        i=int(t*SR);j=0
        if i<0:j=-i;i=0
        n=min(len(y)-j,len(s.x)-i)
        if n>0:s.x[i:i+n]+=y[j:j+n]*g
mus,fx=Bus(),Bus()
# ---------------- musik: grid 112 BPM, nyambung mulus waktu video mengulang
hz=dsp.hz
def marimba(n,l=.5):
    t=tv(l);h=hz(n);return (np.sin(2*np.pi*h*t)*np.exp(-t*7)+.35*np.sin(2*np.pi*h*3.93*t)*np.exp(-t*22)+.12*np.sin(2*np.pi*h*9.2*t)*np.exp(-t*50))*.5
def whistle(n,l):
    t=tv(l);h=hz(n);v=1+.006*np.sin(2*np.pi*5.6*t)*np.clip(t*5,0,1);e=np.clip(t/.05,0,1)*np.clip((l-t)/.08,0,1);return np.sin(2*np.pi*np.cumsum(h*v)/SR)*e*.3
def glock(n,l=1.4):
    t=tv(l);h=hz(n);return (np.sin(2*np.pi*h*t)*np.exp(-t*3.5)+.3*np.sin(2*np.pi*h*2.76*t)*np.exp(-t*9))*.35
CH={'C':['C3','C4','E4','G4'],'G':['G2','B3','D4','G4'],'Am':['A2','C4','E4','A4'],'F':['F2','C4','F4','A4'],'Dm':['D3','D4','F4','A4'],'E':['E2','B3','E4','G#4'],'Em':['E3','B3','E4','G4']}
def strum(c,t,g,l=.55,up=False):
    ns=CH[c][1:];ns=ns[::-1] if up else ns
    for i,n in enumerate(ns):mus.add(dsp.ks_pluck(hz(n)*2,l,.55,.05),t+i*.012,g*(.8 if up else 1),(i-1)*.25)
MEL={'C':['E5','G5','C6','G5'],'G':['D5','G5','B5','D5'],'Am':['C5','E5','A5','E5'],'F':['C5','F5','A5','C6'],'Dm':['D5','F5','A5','F5'],'E':['B4','E5','G#5','E5'],'Em':['B4','E5','G5','E5']}
def groove(b0,b1,ch,drum=1,mel=1,strm=1):
    for b in range(b0,b1):
        k=b-b0;c=ch[(k//4)%len(ch)];q=k%4;t=b*B
        if q in(0,2):mus.add(dsp.bass_note(CH[c][0],B*.9,700),t,.42)
        if q==3:mus.add(dsp.bass_note(CH[c][0],B*.4,700),t+B/2,.3)
        if strm:
            strum(c,t,.2*strm);strum(c,t+B/2,.12*strm,.3,True)
        if drum:
            if q in(0,2):mus.add(dsp.kick(),t,.5*drum)
            if q in(1,3):mus.add(dsp.clap(True),t,.26*drum)
            for h in(0,.5):mus.add(dsp.hat(),t+h*B,.1*drum if h==0 else .17*drum,.3)
        if mel:
            for h,i in [(0,q),(.5,(q+2)%4)] if q!=3 else [(0,3)]:mus.add(marimba(MEL[c][i]),t+h*B,.3*mel,-.25)
def tip(b0,b1,ch,g=1):                     # jinjit: pizzicato minor
    for b in range(b0,b1):
        k=b-b0;c=ch[(k//4)%len(ch)];t=b*B;mus.add(dsp.ks_pluck(hz(CH[c][0])*2,.3,.4,0),t,.5*g);strum(c,t+B/2,.17*g,.16)
        if k%4==3:mus.add(marimba(MEL[c][2],.3),t+B*.5,.25*g,.3)
        mus.add(dsp.hat(),t+B/2,.09*g,.3)
# babak musik mengikuti cerita: jinjit (hari pertama) -> diam -> groove yang makin penuh (hari diulang) -> puncak saat Meja 3 makan
def theme(b0,b1,g=1):                        # siulan tema: hanya muncul di puncak & penutup, supaya terasa hadiah
    for k,n,l in[(0,'G5',1),(1,'E5',.5),(1.5,'G5',.5),(2,'C6',1.7),(4,'B5',1),(5,'G5',.5),(5.5,'A5',.5),(6,'G5',1.7)]:
        if k<b1-b0:mus.add(whistle(n,l*B),(b0+k)*B,.3*g,.1)
def malam(b0,b1):                             # lonceng nina bobo
    for i in range((b1-b0)*2):mus.add(glock(['E5','G5','C6','B5','G5','E5','D5','G5'][i%8]),(b0+i/2)*B,.28,.2*(-1)**i)
    mus.add(dsp.keys(['A3','C4','E4'],max(1,b1-b0)*B),b0*B,.22)
def mesin(b0,b1,ch,g=1,drum=1):               # pabrik mini: bas synth berdenyut, arpeggio, ketukan rapat
    def syn(n,l,cut,sq=0):
        t=tv(l);h=hz(n);y=sum(np.sin(2*np.pi*h*k*t)/k for k in range(1,12,2 if sq else 1) if h*k<9000);return f(y,'low',cut)*np.exp(-t*7)*np.clip(t*300,0,1)*.4
    for b in range(b0,b1):
        k=b-b0;c=ch[(k//4)%len(ch)];t=b*B
        for j in range(4):
            if j!=1:mus.add(syn(CH[c][0],B*.32,520,1),t+j*B/4,(.62 if j==0 else .42)*g)
            mus.add(syn(MEL[c][(j+k)%4],B*.45,2600),t+j*B/4,.13*g,.45*(-1)**j)
        if drum:
            mus.add(dsp.kick(),t,.5*drum);mus.add(dsp.hat(),t+B/2,.2*drum,.25);mus.add(dsp.hat(),t+B*.75,.09*drum,-.25)
            if k%2:mus.add(dsp.clap(True),t,.24*drum)
# ---------------- musik 2 (reel 04 ke atas): warung funk. Angklung = ciri khas Genfity, di atas bas, piano listrik, kendang
def st(y,p=0):return np.stack([y*np.sqrt((1-p)/2)*1.41,y*np.sqrt((1+p)/2)*1.41],1)
def angklung(n,l=.34,g=1):                    # tabung bambu digoyang: pukulan rapat ~15x per detik, nada pokok + oktaf
    t=tv(l+.25);h=hz(n);y=np.zeros(len(t));k=0;d=1/15.5
    while k*d<l:
        i=int(k*d*SR*(1+.03*np.sin(k*2.1)));q=t[:len(t)-i];a=(.55+.45*np.sin(np.pi*min(1,k*d/l+.12)))*(1 if k%2==0 else .78)
        y[i:]+=a*(np.sin(2*np.pi*h*q)*np.exp(-q*19)+.55*np.sin(2*np.pi*h*2.003*q)*np.exp(-q*24)+.13*np.sin(2*np.pi*h*5.1*q)*np.exp(-q*70));k+=1
    c=f(R.normal(size=len(t)),'high',2500)*np.exp(-t*60)*.05;return (y*.5+c)*g
def rhodes(ns,l,g=1):
    t=tv(l+.4);y=0
    for i,n in enumerate(ns):
        h=hz(n);m=1.6*np.exp(-t*5)*np.sin(2*np.pi*h*t)+.35*np.exp(-t*18)*np.sin(2*np.pi*h*14*t);y=y+np.sin(2*np.pi*h*t+m)*np.exp(-t*1.9)*(1+.0*i)
    y=y*np.clip(t*260,0,1)*np.clip((l+.35-t)*9,0,1)/len(ns)*.62*g;tr=.18*np.sin(2*np.pi*4.6*t);return np.stack([y*(1+tr),y*(1-tr)],1)
def bas(n,l,g=1):
    t=tv(l+.06);h=hz(n);y=np.sin(2*np.pi*h*t)+.42*np.sin(4*np.pi*h*t)*np.exp(-t*6)+.2*np.sin(6*np.pi*h*t)*np.exp(-t*11)+f(sum(np.sin(2*np.pi*h*k*t)/k for k in range(1,9)),'low',900)*.35*np.exp(-t*9)
    return np.tanh(y*1.15)*np.clip(t*220,0,1)*np.clip((l+.05-t)*28,0,1)*.6*g
def dentum(g=1):t=tv(.32);return (np.sin(2*np.pi*np.cumsum(48+115*np.exp(-t*42))/SR)*np.exp(-t*10)+f(R.normal(size=len(t)),'high',2500)*np.exp(-t*220)*.22)*g
def snare(g=1):t=tv(.22);return (np.sin(2*np.pi*np.cumsum(185+60*np.exp(-t*60))/SR)*np.exp(-t*26)*.55+f(f(R.normal(size=len(t)),'high',1300),'low',8200)*np.exp(-t*21)*.62)*g
def rim(g=1):t=tv(.07);return (np.sin(2*np.pi*1720*t)*np.exp(-t*90)+.6*np.sin(2*np.pi*820*t)*np.exp(-t*70))*.5*g
def kocok(g=1,l=.07):t=tv(l);return f(R.normal(size=len(t)),'high',5200)*np.sin(np.pi*np.clip(t/l,0,1))**1.5*.42*g
def kendang(p,g=1,l=.26):t=tv(l);return (np.sin(2*np.pi*np.cumsum(p*(1+.55*np.exp(-t*34)))/SR)*np.exp(-t*15)+f(R.normal(size=len(t)),'low',3200)*np.exp(-t*120)*.35)*.7*g
def petik(n,l=.22,g=1):return dsp.ks_pluck(hz(n),l,.6,.03)*g
def jari(g=1):t=tv(.12);return f(f(R.normal(size=len(t)),'high',1500),'low',5200)*np.exp(-t*65)*g*.9
def simbal(l=1.6,g=1):t=tv(l);return f(R.normal(size=len(t)),'high',4200)*np.exp(-t*2.9)*.4*g
def naikan(l,g=1):t=tv(l);return f(R.normal(size=len(t)),'high',3000)*(t/l)**2.6*.4*g
def gesek(ns,l,g=1):                          # senar gesek pendek
    t=tv(l+.12);y=sum(f(sum(np.sin(2*np.pi*hz(n)*(1+d)*k*t+k)/k for k in range(1,11)),'low',2600) for n in ns for d in(-.003,.003));return y*np.clip(t*60,0,1)*np.exp(-t*3.2)*np.clip((l+.1-t)*14,0,1)*.13*g
AK={'C':('C2',['E3','G3','B3','D4']),'Am':('A1',['G3','C4','E4','A4']),'Dm':('D2',['F3','A3','C4','E4']),'G':('G1',['F3','B3','D4','E4']),'F':('F1',['E3','A3','C4','G4']),'E':('E1',['D3','G#3','B3','E4']),'Em':('E1',['G3','B3','D4','F#4'])}
SW=.07                                        # ayunan: ketukan 1/16 genap sedikit telat
T16=lambda b,i:(b+i/4+(SW/1.6 if i%2 else 0))*B
def melodi(b0,b1,pola,g=1,p=-.12):
    for bar,notes in enumerate(pola):
        for i,n,l in notes:
            if b0+bar*4+i/4<b1-.2:mus.add(angklung(n,l*B/4*.92),T16(b0+bar*4,i),.5*g,p)
LAGU=[[(0,'E5',2),(3,'G5',1),(4,'A5',2),(6,'G5',1),(8,'E5',2),(11,'D5',1),(12,'E5',3)],[(0,'C5',2),(3,'E5',1),(4,'G5',2),(6,'E5',1),(8,'D5',2),(10,'C5',1),(12,'A4',3)],[(0,'D5',2),(3,'F5',1),(4,'A5',2),(6,'G5',1),(8,'F5',2),(11,'E5',1),(12,'D5',3)],[(0,'G5',3),(4,'D5',1),(6,'E5',1),(8,'G5',2),(10,'A5',1),(12,'B5',2),(14,'C6',2)]]
def drum(b0,b1,k=1,s_=1,full=True):
    for b in range(b0,b1):
        q=(b-b0)%4
        for i in range(4):mus.add(kocok(.55 if i%2 else .9),T16(b,i),.3*k,.35)
        if q in(0,2):mus.add(dentum(),T16(b,0),.72*k)
        if q==1 and full:mus.add(dentum(),T16(b,3),.42*k)
        if q in(1,3):mus.add(snare() if full else rim(1.2),T16(b,0),.4*s_)
        if q==2 and full:mus.add(kendang(205),T16(b,2),.3*k,-.4);mus.add(kendang(262),T16(b,3),.34*k,-.4)
        if q==3:mus.add(kendang(172),T16(b,2),.36*k,-.4);mus.add(kendang(236),T16(b,3),.24*k,-.3)
def dasar(b0,b1,ch,g=1,riff=(0,3,6,8,11,14)):
    for b in range(b0,b1,4):
        c=ch[((b-b0)//4)%len(ch)];r_,ns=AK[c];n=min(4,b1-b);o=r_[:-1]+str(int(r_[-1])+1)
        for i in riff:
            if i<n*4:mus.add(bas(o if i in(3,11) else r_,(.62 if i in(0,8) else .3)*B,.95),T16(b,i),.62*g)
        for i,l in[(0,1.4),(6,.5),(10,1.0)]:
            if i<n*4:mus.add(rhodes(ns,l*B),T16(b,i),.62*g)
def gitar(b0,b1,ch,g=1):
    for b in range(b0,b1):
        ns=AK[ch[((b-b0)//4)%len(ch)]][1]
        for i in(1,2,3):mus.add(petik(ns[(i+b)%4],.09)*1,T16(b,i),.24*g,.5)
def pembuka(b0,b1):                           # penasaran: bas mengendap, jentik jari, angklung bertanya
    for b in range(b0,b1):
        q=(b-b0)%4;mus.add(bas(['A1','A1','C2','E2'][q],.4*B),T16(b,0),.7);mus.add(bas(['A2','G2','E2','D2'][q],.18*B),T16(b,2),.4)
        for i in range(4):mus.add(kocok(.8),T16(b,i),.24,.3)
        if q%2:mus.add(jari(),T16(b,0),.6,.15)
        else:mus.add(dentum(),T16(b,0),.62)
    melodi(b0,b1,[[(2,'A4',1),(3,'C5',1),(4,'E5',2),(8,'D5',1),(10,'C5',1),(12,'E5',3)],[(2,'A4',1),(3,'C5',1),(4,'G5',2),(8,'E5',2)]],.85)
def jalan(b0,b1,g=1):
    drum(b0,b1,.85,.8,False);dasar(b0,b1,['Am','Dm','G','C'],.95);gitar(b0,b1,['Am','Dm','G','C'],.8);melodi(b0,b1,[[],[(8,'A4',1),(10,'C5',1),(12,'D5',3)],[],[(8,'E5',1),(10,'D5',1),(12,'C5',3)]],.6)
def tegang(b0,b1,g=1):
    ch=['Am','Am','F','E']
    for b in range(b0,b1):
        c=ch[((b-b0)//4)%4];r_,ns=AK[c]
        for i in(0,2):mus.add(gesek(ns[:3],.2*B),T16(b,i),(.72 if i==0 else .5)*g)
        mus.add(bas(r_,.3*B),T16(b,0),.72*g);mus.add(bas(r_,.16*B),T16(b,3),.4*g)
        for i in range(4):mus.add(kocok(.5,.035),T16(b,i),.4*g,.3)
        if (b-b0)%4==3:mus.add(angklung(ns[-1],.5*B),T16(b,2),.34*g,.25)
        if (b-b0)%2==0:mus.add(dentum(),T16(b,0),.5*g)
        else:mus.add(rim(),T16(b,0),.35*g)
def pesta(b0,b1,g=1):
    ch=['C','Am','Dm','G'];nl=min(2.0,1.6)*B;mus.add(naikan(nl),b0*B-nl,.55);mus.add(simbal(),b0*B,.5,.2);drum(b0,b1,1,1);dasar(b0,b1,ch,1);gitar(b0,b1,ch,1);melodi(b0,b1,LAGU,1)
    for b in range(b0,b1):
        if (b-b0)%2:mus.add(dsp.clap(True),T16(b,0),.26*g,-.2)
        if (b-b0)%8==7:[mus.add(kendang(150+i*36),T16(b,i),.4,-.3+.2*i) for i in range(4)]
def lesu(b0,b1,g=1):                          # siang kosong: piano listrik lambat + siulan malas
    ch=['Am','F','Dm','E']
    for b in range(b0,b1,2):
        r_,ns=AK[ch[((b-b0)//2)%4]];n=min(2,b1-b);mus.add(rhodes(ns,n*B*1.05),b*B,.95*g);mus.add(bas(r_,n*B*.8),b*B,.5*g)
    for b in range(b0,b1):mus.add(rim(.6),(b+.0)*B,.2*g,.3)
    for k,n,l in[(1,'E5',1),(2.5,'D5',.5),(3,'C5',1.6),(5,'A4',1),(6,'C5',.6),(6.6,'B4',1.4)]:
        if k<b1-b0-.5:mus.add(whistle(n,l*B),(b0+k)*B,.3*g,-.15)
def detektif(b0,b1,g=1):                      # jazz intip-intip: bas jalan, jentik jari di 2 dan 4, gendang berayun, marimba bertanya
    J=['A1','C2','D2','D#2','E2','D2','C2','G1'];K=['A1','C2','E2','G2','F2','E2','D2','E2'];M=[(0,'A4'),(.66,'C5'),(1,'D#5'),(1.66,'D5'),(3,'A4'),(8,'E5'),(8.66,'D#5'),(9,'D5'),(9.66,'C5'),(11,'G4'),(11.66,'A4')]
    for b in range(b0,b1):
        k=b-b0;mus.add(bas((K if (k//8)%2 else J)[k%8],.72*B),b*B,.72*g)
        if k%2:mus.add(jari(),b*B,.7*g,.15);mus.add(kocok(.6),(b+.66)*B,.24*g,.3)
        else:mus.add(dentum(),b*B,.4*g)
        mus.add(kocok(.5),b*B,.2*g,.3)
        if k%8==4:mus.add(rhodes(['A3','C4','F#4'],1.6*B),(b+.66)*B,.4*g)
    for r in range(b0,b1,16):
        for q,n in M:
            if r+q<b1-.3:mus.add(marimba(n,.5),(r+q)*B,.62*g,-.2)
def bursa(b0,b1,g=1):                         # siaran berita ekonomi: senar berdetak rapat, timpani, angklung memanggil
    ch=['Am','F','C','G'];P=[(0,'A4',1.5),(2,'C5',1),(3,'E5',1),(4,'A5',3),(8,'G5',1.5),(10,'E5',1),(11,'G5',1),(12,'E5',3)]
    for b in range(b0,b1):
        k=b-b0;c=ch[(k//4)%4];r_,ns=AK[c]
        for i in range(4):mus.add(gesek([ns[(i+k)%4]],.13*B),T16(b,i),(1.25 if i==0 else .8)*g,.3*(-1)**i);mus.add(kocok(.5,.03),T16(b,i),.3*g,.35)
        mus.add(bas(r_,.3*B),T16(b,0),.7*g);mus.add(bas(r_,.16*B),T16(b,2),.45*g)
        if k%2==0:mus.add(dentum(),T16(b,0),.6*g)
        else:mus.add(rim(),T16(b,0),.35*g)
        if k%4==3:mus.add(kendang(92,1,.4),T16(b,2),.6*g);mus.add(kendang(110,1,.4),T16(b,3),.6*g)
    for r in range(b0,b1,8):
        for i,n,l in P:
            if r+i/4<b1-.3:mus.add(angklung(n,l*B/4*.9),T16(r,i),.42*g,-.12)
def seram(b0,b1,g=1):                         # horor yang lucu: dengung rendah, kotak musik sumbang, suara "uuu" meluncur. Tanpa drum
    l=(b1-b0)*B;t=tv(l);e=np.clip(t*1.2,0,1)*np.clip((l-t)*2,0,1);d=sum(np.sin(2*np.pi*h*t+k)*(.6+.4*np.sin(2*np.pi*(.11+.05*k)*t+k))/(1+k*.6) for k,h in enumerate([55,55.6,82.4,110.7]));mus.add(d*e*.16,b0*B,.9*g)
    for b in range(b0,b1):
        k=b-b0;mus.add(glock(['A5','C6','E6','D#5','A5','F5','E5','D#5'][k%8]),b*B,.2*g,.35*(-1)**k)
        if k%4==0:mus.add(bas('A1' if k%8==0 else 'F1',1.2*B),b*B,.5*g)
        if k%8==3:mus.add(gesek(['A3','C4','D#4'],.35*B),b*B,.55*g)
    for r in range(b0,b1,8):
        q=min(3.6,b1-r-.3)*B
        if q>.6:
            u=tv(q);h=440*2**((3*np.sin(np.pi*u/q)+.35*np.sin(2*np.pi*5.2*u))/12);mus.add(np.sin(2*np.pi*np.cumsum(h)/SR)*np.sin(np.pi*u/q)**.8*.3,(r+.5)*B,.34*g,-.2)
def dawai(n,l=1.1,g=1):                       # kecapi Jepang: senar dipetik tajam, nada melengkung turun sedikit di awal
    t=tv(l);h=hz(n)*(1+.012*np.exp(-t*16));p=2*np.pi*np.cumsum(h)/SR;y=sum(np.sin(p*k*(1+.0004*k*k))*np.exp(-t*(2.6+1.5*k))/k**.85 for k in range(1,9));k_=min(len(t),int(.02*SR));y[:k_]+=f(R.normal(size=int(.02*SR)),'high',1800)[:k_]*np.linspace(1,0,k_)*.35;return y*np.clip((l-t)*12,0,1)*.42*g
def taiko(g=1,p=64):t=tv(.9);return (np.sin(2*np.pi*np.cumsum(p*(1+.7*np.exp(-t*30)))/SR)*np.exp(-t*5.5)+f(R.normal(size=len(t)),'low',900)*np.exp(-t*45)*.7)*.8*g
KT=[[(0,'D4'),(1.5,'D#4'),(2,'G4'),(3,'A4')],[(0,'A#4'),(1,'A4'),(1.5,'G4'),(2.5,'D#4')],[(0,'D5'),(.5,'A#4'),(1.5,'A4'),(2,'G4'),(3.25,'A4')],[(0,'G4'),(1,'D#4'),(2,'D4')]]
def koto(b0,b1,g=1,d=1):                      # d = kuat gendang
    for r in range(b0,b1,4):
        k=(r-b0)//4
        for q,n in KT[k%4]:
            if r+q<b1-.3:mus.add(dawai(n,1.5,1),(r+q)*B,.62*g,-.22);mus.add(dawai(n[:-1]+str(int(n[-1])+1),.9,.4),(r+q)*B+.012,.3*g,.25)
        for q,n in[(0,'D3'),(2,'G2' if k%2 else 'D#3')]:
            if r+q<b1-.3:mus.add(dawai(n,1.8,1),(r+q)*B,.5*g,.1)
        for q,h in[(0,1),(2.5,.55),(3,.7)]:
            if r+q<b1-.3:mus.add(taiko(h),(r+q)*B,.5*g*d,.05)
        for q in range(8):
            if r+q/2<b1-.2:mus.add(rim(.5 if q%2 else .8),(r+q/2)*B,.12*g*d,.4)
def pabrik(b0,b1,g=1):                        # irama mesin: dentum rata, besi beradu, kecapi mengulang pola pendek
    for b in range(b0,b1):
        k=b-b0;mus.add(dentum(),b*B,.62*g);t=tv(.2)
        mus.add(sum(np.sin(2*np.pi*p*t+i)*np.exp(-t*(22+9*i))/(i+1) for i,p in enumerate([1240,1990,3310,5170]))*.4,(b+(.5 if k%2 else .75))*B,.26*g,.4*(-1)**k)
        for i in range(4):mus.add(kocok(.8 if i%2==0 else .5),T16(b,i),.24*g,.35)
        if k%2:mus.add(snare(),b*B,.3*g)
        mus.add(bas(['D2','D2','D#2','G1'][(k//4)%4],.4*B),b*B,.62*g);mus.add(bas(['D2','D2','D#2','G1'][(k//4)%4],.2*B),T16(b,3),.4*g)
        for i,n in[(0,['D4','A4','G4','D#4'][k%4]),(2,['A4','D5','A#4','A4'][k%4])]:mus.add(dawai(n,.7),T16(b,i),.42*g,-.25+.25*i)
def misi(b0,b1,g=1):                          # agen rahasia: bas jalan minor kromatis, vibrafon, bongo, tiup pendek
    J=['A1','A1','C2','D2','A1','A1','G1','G#1'];V=[(0,'A4'),(.5,'C5'),(1,'E5'),(1.5,'D#5'),(3,'D5'),(4,'A4'),(4.5,'C5'),(5,'D#5'),(5.5,'E5'),(7,'G#4')]
    for b in range(b0,b1):
        k=b-b0;mus.add(bas(J[k%8],.42*B),b*B,.8*g);mus.add(bas(J[k%8],.2*B),T16(b,3),.42*g)
        for i,(p,q) in enumerate([(210,.5),(300,.22),(210,.3),(340,.4)]):mus.add(kendang(p,1,.22),T16(b,i),q*.55*g,.4*(-1)**i)
        for i in range(4):mus.add(kocok(.75 if i==2 else .45,.03),T16(b,i),.24*g,.3)
        if k%2:mus.add(jari(),b*B,.6*g,-.15)
        else:mus.add(dentum(),b*B,.55*g)
        if k%8==6:mus.add(gesek(['A3','C4','E4','G#4'],.16*B),T16(b,2),.95*g);mus.add(gesek(['A3','C4','E4','G#4'],.3*B),T16(b+1,0),1.05*g)
    for r in range(b0,b1,8):
        for q,n in V:
            if r+q<b1-.3:mus.add(marimba(n,.6),(r+q)*B,.55*g,-.22);mus.add(rhodes([n],.5*B),(r+q)*B,.24*g,.25)
def rindu(b0,b1,g=1):                         # sinetron: piano lebar, senar panjang, siulan
    ch=['F','G','Am','C']
    for b in range(b0,b1,2):
        r_,ns=AK[ch[((b-b0)//2)%4]];n=min(2,b1-b);mus.add(rhodes(ns,n*B*1.1),b*B,1.15*g);mus.add(gesek(ns[:3],n*B*.95),b*B,.6*g);mus.add(bas(r_,n*B*.9),b*B,.55*g)
        for i in range(4*n):mus.add(glock(ns[i%len(ns)]),(b+i/4)*B,.13*g,-.4+.8*((i*3)%8)/8)
    for k,n,l in[(0,'A5',1.4),(1.5,'G5',.5),(2,'E5',1.4),(3.5,'D5',.5),(4,'C5',1.8)]:
        if k<b1-b0-.5:mus.add(whistle(n,l*B),(b0+k)*B,.32*g,.1)
def barak(b0,b1,g=1):                         # hanggar perang: genderang mars pelan, senar rendah, terompet jauh
    ch=['Am','F','Dm','E']
    for b in range(b0,b1):
        k=b-b0;r_,ns=AK[ch[(k//4)%4]]
        for i,v in enumerate([.62,.2,.34,.26] if k%2==0 else [.5,.3,.3,.42]):mus.add(snare(),T16(b,i),v*.5*g,.12)
        if k%4==3:[mus.add(snare(),(b+.5+j/12)*B,(.12+.05*j)*g,.12) for j in range(6)]
        if k%2==0:mus.add(dentum(),b*B,.8*g);mus.add(gesek(ns[:3],1.7*B),b*B,.8*g);mus.add(bas(r_,1.6*B),b*B,.7*g)
    for q,n,l in [(0,'E4',.7),(.75,'E4',.22),(1,'A4',1.5),(3,'C5',.9),(4,'B4',.7),(4.75,'A4',.22),(5,'E4',2)]:
        for r in range(b0,b1,8):
            if r+q<b1-.4:mus.add(terompet(n,l*B),(r+q)*B,.42*g,-.2)
def terompet(n,l):t=tv(l+.08);h=hz(n)*(1+.004*np.sin(2*np.pi*5.2*t)*np.clip(t*3-.6,0,1));p=2*np.pi*np.cumsum(h)/SR;y=sum(np.sin(p*k)*np.exp(-.32*k)*(1-np.exp(-t*(60/k+4))) for k in range(1,12));return f(y,'low',2600)*np.clip(t*40,0,1)*np.clip((l+.07-t)*18,0,1)*.42
def radio(b0,b1,g=1):                         # radio tua: piano dan klarinet lewat corong sempit, kresek halus
    ch=['Am','Dm','G','C','F','Dm','E','Am'];tr=Bus()
    M=[(0,'E5',1),(1,'D5',.5),(1.5,'C5',.5),(2,'D5',1.4),(4,'B4',1),(5,'C5',.5),(5.5,'D5',.5),(6,'E5',1.6),(8,'C5',1),(9,'A4',.5),(9.5,'C5',.5),(10,'F4',1.5),(12,'G#4',1),(13,'B4',.8),(14,'A4',1.6)]
    for b in range(b0,b1):
        k=b-b0;r_,ns=AK[ch[(k//2)%8]]
        if k%2==0:tr.add(bas(r_,.8*B),b*B,.8)
        else:tr.add(rhodes(ns,.5*B),b*B,.9)
        tr.add(kocok(.6),T16(b,2),.3)
    for q,n,l in M:
        for r in range(b0,b1,16):
            if r+q<b1-.3:tr.add(whistle(n,l*B),(r+q)*B,.4);tr.add(terompet(n,l*B),(r+q)*B,.28)
    n0,n1=int(b0*B*SR),min(len(mus.x),int((b1+1)*B*SR));y=np.tanh(1.6*f(f(tr.x[n0:n1].mean(1),'high',330),'low',3000))*.85
    z=R.normal(size=n1-n0);y=y+f(f(z,'high',900),'low',4200)*.012+(np.abs(z)>4.1)*np.sign(z)*.16
    mus.x[n0:n1]+=(y*g*.95)[:,None]
def senar(b0,b1,g=1):                         # hanya senar dan satu terompet: langit kosong
    for b in range(b0,b1,2):
        r_,ns=AK[['F','Am'][((b-b0)//2)%2]];n=min(2,b1-b);mus.add(gesek(ns[:3],n*B*1.05),b*B,1.0*g);mus.add(rhodes(ns,n*B),b*B,.6*g);mus.add(bas(r_,n*B*.9),b*B,.4*g)
    for q,n,l in [(0,'A4',1),(1,'C5',.5),(1.5,'E5',1.8)]:
        if q<b1-b0-.4:mus.add(terompet(n,l*B),(b0+q)*B,.4*g,.15)
def mainan(b0,b1,g=1):                        # set mainan kayu: marimba memantul, petikan, glockenspiel, tepuk ringan
    ch=['C','C','F','G','Am','Am','F','G'];M=[(0,'E5',1),(.75,'G5',1),(1.5,'E5',1),(2,'C5',1),(3,'D5',1),(3.5,'E5',1),(4,'G5',1),(5,'A5',1),(5.75,'G5',1),(6.5,'E5',1),(8,'A5',1),(8.75,'C6',1),(9.5,'A5',1),(10,'F5',1),(11,'G5',1),(11.5,'A5',1),(12,'B5',1),(13,'G5',1),(13.75,'D5',1),(14.5,'G5',1)]
    for b in range(b0,b1):
        k=b-b0;r_,ns=AK[ch[(k//4)%8]]
        mus.add(bas(r_,B*.5),b*B,(.6 if k%2==0 else .32)*g)
        for i in (1,3):mus.add(petik(ns[(i+k)%len(ns)],.2),T16(b,i),.34*g,.3*(-1)**i)
        mus.add(marimba(ns[k%len(ns)],.35),T16(b,2),.3*g,-.25)
        if k%2:mus.add(jari(.6),b*B,.5*g,.15)
        for i in (0,2):mus.add(kocok(.5),T16(b,i),.4*g,-.3)
    for r in range(b0,b1,16):
        for q,n,_ in M:
            if r+q<b1-.3:mus.add(marimba(n,.55),(r+q)*B,.55*g,.05);(r-b0)//16%2 and mus.add(glock(n,.8),(r+q)*B,.14*g,.3)
def kotak8(n,l,d=.25,j=9,vib=0):               # gelombang kotak ala konsol lama, dibatasi supaya tidak menusuk
    t=tv(l);h=hz(n)*(1+vib*.006*np.sin(2*np.pi*6*t)*np.clip(t*5-.5,0,1));p=2*np.pi*np.cumsum(h)/SR
    y=sum(np.sin(np.pi*k*d)/k*np.cos(p*k) for k in range(1,j+1) if hz(n)*k<9000);return y*np.clip(t*400,0,1)*np.exp(-t*2.2/max(l,.15))*np.clip((l-t)*90,0,1)*.62
def segi8(n,l):t=tv(l);p=hz(n)*t%1;return np.round((4*abs(p-.5)-1)*7)/7*np.clip(t*300,0,1)*np.clip((l-t)*70,0,1)
def gim(b0,b1,g=1,sepi=0):                    # tema gim balok: melodi kotak ceria, bas segitiga, arpeggio, derum derau
    ch=['C','G','Am','F','C','G','F','G']
    M=[(0,'E5',.5),(.5,'G5',.5),(1,'C6',.75),(2,'B5',.5),(2.5,'A5',.5),(3,'G5',.9),(4,'D5',.5),(4.5,'G5',.5),(5,'B5',.75),(6,'A5',.5),(6.5,'G5',.5),(7,'D5',.9),(8,'C5',.5),(8.5,'E5',.5),(9,'A5',.75),(10,'G5',.5),(10.5,'E5',.5),(11,'C5',.9),(12,'A5',.5),(12.5,'C6',.5),(13,'A5',.5),(13.5,'F5',.5),(14,'G5',1.4),
       (16,'E5',.25),(16.25,'E5',.25),(16.75,'E5',.25),(17.25,'C5',.25),(17.5,'E5',.4),(18,'G5',.9),(20,'B5',.5),(20.5,'D6',.5),(21,'B5',.5),(21.5,'G5',.5),(22,'D5',.9),(24,'A5',.5),(24.5,'F5',.5),(25,'A5',.5),(25.5,'C6',.5),(26,'A5',.9),(28,'G5',.5),(28.5,'A5',.5),(29,'B5',.5),(29.5,'D6',.5),(30,'G5',1.2)]
    for b in range(b0,b1):
        k=b-b0;r_,ns=AK[ch[(k//4)%8]]
        for i in range(4):mus.add(kotak8(ns[[0,1,2,1][(i+k)%4]%len(ns)],B*.22,.125,7),T16(b,i),(.13 if sepi else .16)*g,.35*(-1)**i)
        for i in ([0,2] if not sepi else [0]):mus.add(segi8(r_,B*(.42 if not sepi else .8)),T16(b,i),.42*g)
        if not sepi:
            mus.add(dentum(),b*B,(.62 if k%2==0 else .3)*g)
            if k%2:mus.add(snare(),b*B,.34*g,.06)
            for i in (1,2,3):mus.add(bp(nz(.05),6000,14000)*np.exp(-tv(.05)*90),T16(b,i),.12*g,.2)
        elif k%4==0:mus.add(dentum(),b*B,.4*g)
    if not sepi:
        for r in range(b0,b1,32):
            for q,n,l in M:
                if r+q<b1-.2:mus.add(kotak8(n,l*B*.92,.5,9,1),(r+q)*B,.3*g,-.12)
def gimBos(b0,b1,g=1):                        # sarang bos: bas kotak ngotot, nada menekan naik
    ch=['Am','Am','F','E'];rf=[0,0,1,0,0,3,2,1]
    for b in range(b0,b1):
        k=b-b0;r_,ns=AK[ch[(k//4)%4]]
        for i in range(4):mus.add(kotak8(r_,B*.2,.25,11),T16(b,i),(.5 if i==0 else .32)*g)
        mus.add(dentum(),b*B,.8*g)
        if k%2:mus.add(snare(),b*B,.42*g,.05)
        if k%4==0:mus.add(taiko(),b*B,.4*g)
        for i in (0,2):mus.add(kotak8(ns[rf[(2*k+i//2)%8]%len(ns)],B*.4,.125,9,1),T16(b,i),.24*g,.3*(-1)**k)
MUSIK={'mainan':mainan,'gim':gim,'gimSepi':lambda a,b,g=1:gim(a,b,g,1),'gimBos':gimBos,'barak':barak,'radio':radio,'senar':senar,'misi':misi,'rindu':rindu,'koto':koto,'pabrik':pabrik,'seram':seram,'detektif':detektif,'bursa':bursa,'pembuka':pembuka,'jalan':jalan,'tegang':tegang,'pesta':pesta,'lesu':lesu,'groove':groove,'tip':tip,'theme':theme,'malam':malam,'mesin':mesin}
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'musik.py'),encoding='utf-8').read(),'musik.py','exec'))
for n,a,b,*x in CU['musik']:MUSIK[n](bt(a),bt(b),*x)   # urutan & suasana dari film.js tiap reel
for x0,x1 in CU['mute']:                     # musik berhenti sebentar: penonton menunggu
    n0,n1=max(0,int(x0*SR)),int(x1*SR);e=np.ones(len(mus.x));fo,fi=int(.09*SR),int(.03*SR);e[n0:n1]=0
    if n0>fo:e[n0-fo:n0]=np.linspace(1,0,fo)
    e[n1:n1+fi]=np.linspace(0,1,fi);mus.x*=e[:,None]
# ---------------- SFX
def pop(p=520,l=.13):
    t=tv(l);return np.sin(2*np.pi*np.cumsum(p*(1+1.3*np.exp(-t*38)))/SR)*np.exp(-t*30)*.8
def thud(p=70,l=.35,n=.5):
    t=tv(l);return np.sin(2*np.pi*np.cumsum(p*(1+2*np.exp(-t*30)))/SR)*np.exp(-t*11)+n*f(R.normal(size=len(t)),'low',900)*np.exp(-t*45)
def bell(p,l=1.3):
    t=tv(l);return sum(a*np.sin(2*np.pi*p*m*t)*np.exp(-t*d) for m,a,d in[(1,.6,3.5),(2,.3,5),(3.01,.2,8),(5.4,.08,14)])
def noise(l,lo,hi):return f(f(R.normal(size=int(l*SR)),'high',lo),'low',hi)
def flutter(l,g=1):
    t=tv(l);return noise(l,1500,7000)*(.5+.5*np.sin(2*np.pi*13*t+2*np.sin(9*t)))**3*np.clip(t*8,0,1)*np.clip((l-t)*8,0,1)*.5*g
def whoosh(l=.42,a=400,b=3200,p=.5):return dsp.whoosh(l,a,b,p)
def splash():
    t=tv(1.0);y=noise(1.0,500,6500)*np.exp(-t*7)*.8+thud(110,1.0,0)*.8
    for i in range(16):
        s=.08+R.random()*.7;q=tv(.07);h=500+R.random()*1300;i0=int(s*SR);w=np.sin(2*np.pi*np.cumsum(h*(1+q*9))/SR)*np.exp(-q*45)*.35;y[i0:i0+len(w)]+=w[:len(y)-i0]
    return y
def buzz():
    t=tv(.42);y=np.sign(np.sin(2*np.pi*np.where(t<.18,196,147)*t));return f(y,'low',1400)*np.clip((.42-t)*20,0,1)*.4
def boom():
    t=tv(1.1);return np.sin(2*np.pi*np.cumsum(46+90*np.exp(-t*16))/SR)*np.exp(-t*4)+f(R.normal(size=len(t)),'low',500)*np.exp(-t*7)*.9
def tick(p=2400):t=tv(.03);return np.sin(2*np.pi*p*t)*np.exp(-t*160)*.6+noise(.03,3000,9000)*np.exp(-t*200)*.3
def slide(a,b,l):t=tv(l);return np.sin(2*np.pi*np.cumsum(a*(b/a)**(t/l))/SR)*np.sin(np.pi*t/l)**.6*.4
A=lambda y,t,g=1,p=0:fx.add(y,t,g,p)
def seqs(*x):                                                                            # beberapa bunyi jadi satu
    n=max(int(t*SR)+len(y) for y,t,g in x);o=np.zeros(n)
    for y,t,g in x:o[int(t*SR):int(t*SR)+len(y)]+=y*g
    return o
bellz=lambda ps,d=.07,l=1.0,g=.5:seqs(*[(bell(p,l),k*d,g) for k,p in enumerate(ps)])
BANK={'flutter':lambda:flutter(1.2),'splash':splash,'step':lambda:thud(125,.12),'stool':lambda:thud(90,.25,.9),'paper':lambda:flutter(.24)*1.3,
 'tap':lambda:seqs((thud(110,.2),0,.8),(pop(720),0,.35)),'swish':lambda:whoosh(.5,300,2400),'scan':lambda:bellz([1760,2217],.07,.35),
 'click':lambda:seqs((tick(1700),0,.8),(pop(640,.09),.012,.5)),'slide':lambda:whoosh(.32,500,2400),'ok':lambda:bellz([1047,1319,1568]),
 'bell':lambda:bellz([1319,1047],.17,1.5,.75),'card':lambda:seqs((thud(100,.2),0,.5),(pop(520),0,.6)),'down':lambda:slide(520,230,.45),
 'tick':lambda:seqs((tick(1500),0,.8),(pop(760),.01,.6)),'no':lambda:seqs((thud(85,.3),0,.9),(pop(300),0,.6)),'soft':lambda:thud(75,.35,.8),
 'count':lambda:seqs(*[(tick(1500+k*22),k*.085,.4) for k in range(int((CU['full']+.8-CU['omzet'])/.085))]),'pop':lambda:pop(620),
 'rise':lambda:slide(180,420,.7),'stamp':lambda:seqs((thud(68,.45,.9),0,1.1),(tick(900),0,.5)),'reveal':lambda:seqs((boom(),0,.55),(bellz([1047,1319,1568,2093],.06,1.5),0,.8)),
 'key':lambda:seqs((tick(1900),0,.8),(pop(900,.05),0,.2)),'send':lambda:seqs((whoosh(.3,600,3400),0,.5),(bell(2093,.7),.1,.5)),'whip':lambda:whoosh(.42,400,3000)}
def rewind(l):                              # pita diputar mundur: cicit naik-turun + desis
    t=tv(l);h=700+1500*np.sin(np.pi*t/l)**1.5+160*np.sin(2*np.pi*11*t);y=np.sin(2*np.pi*np.cumsum(h)/SR)*(.5+.5*np.sign(np.sin(2*np.pi*17*t)))*.22+noise(l,900,5200)*(.55+.45*np.sin(2*np.pi*17*t))*.5
    y=f(y,'low',5200)*np.clip(t*18,0,1)*np.clip((l-t)*22,0,1);s=int((l-.07)*SR);q=tick(900);y[s:s+len(q)]+=(q*1.2)[:len(y)-s];return y
def drip():
    t=tv(.16);return np.sin(2*np.pi*np.cumsum(620*(1+t*7))/SR)*np.exp(-t*26)*.6
BANK.update({'flutterL':lambda:flutter(CU['flut'][0]),'drip':lambda:seqs((drip(),0,1),(drip(),.3,.6),(drip(),.72,.35)),
 'sad':lambda:seqs(*[(marimba(n,.5),k*.21,.9) for k,n in enumerate(['E4','D#4','D4'])]),'clock':lambda:seqs(*[(tick(1250 if k%2 else 1650),k*.2,.8) for k in range(4)]),
 'rewind':lambda:rewind(CU['rew']),'plate':lambda:seqs((thud(120,.25),0,.8),(bell(2350,.5),0,.22)),'joy':lambda:bellz([1047,1319,1568,2093],.065,1.4),
 'clink':lambda:bell(3100,.35)*.5,'switch':lambda:seqs((tick(700),0,1),(thud(90,.15),0,.4)),'papers':lambda:seqs(*[(flutter(.26),k*.07,.8) for k in range(11)])})
def slurp(l=.75):                              # sedotan di dasar gelas: desis bergelembung, makin putus-putus
    t=tv(l);a=np.sin(2*np.pi*np.cumsum(24+26*t/l)/SR);y=noise(l,700,3400)*(.35+.65*np.clip(a,0,1))+.25*np.sin(2*np.pi*np.cumsum(240+260*t/l+60*a)/SR)*np.clip(a,0,1)
    return y*np.clip(t*14,0,1)*np.clip((l-t)*16,0,1)
def tuang(l=1.0):                              # air dituang: nada naik saat gelas makin penuh
    t=tv(l);return (noise(l,500,3000)*.45+.3*np.sin(2*np.pi*np.cumsum(420+620*(t/l)**1.5+70*np.sin(2*np.pi*19*t))/SR))*np.clip(t*12,0,1)*np.clip((l-t)*10,0,1)
BANK.update({'slurp':slurp,'tuang':tuang,'koin':lambda:seqs(*[(bell(p,.5),k*.055,.4) for k,p in enumerate([2637,3136,3951])])})
def lift(l=.7):                                # motor lift turun: dengung melandai
    t=tv(l);h=260-120*t/l;return (np.sin(2*np.pi*np.cumsum(h)/SR)*.4+.2*np.sin(2*np.pi*np.cumsum(h*2.01)/SR)+noise(l,300,1400)*.12)*np.sin(np.pi*t/l)**.5
def desis(l=1.6):                              # tumisan
    t=tv(l);return noise(l,2500,9000)*(.6+.4*np.abs(np.sin(2*np.pi*2.2*t)))*np.clip(t*10,0,1)*np.clip((l-t)*3,0,1)*.6
BANK.update({'lift':lift,'ding':lambda:bell(1568,.9)*.8,'gunting':lambda:seqs((tick(3000),0,.9),(noise(.07,3500,9000)*.5,0,.7),(tick(2100),.05,.8)),'sizzle':desis,'api':lambda:seqs((tick(1200),0,1),(whoosh(.4,200,1800),.04,.9))})
for i,n in enumerate([0,2,4,7,9]):BANK[f'note{i}']=lambda n=n:pop(480*2**(n/12))
LV={'lift':.3,'ding':.4,'gunting':.6,'sizzle':.3,'api':.5,'slurp':.5,'tuang':.42,'koin':.4,'flutterL':.38,'drip':.45,'sad':.5,'clock':.55,'rewind':1.0,'plate':.7,'joy':.6,'clink':.3,'switch':.5,'papers':.4,'flutter':.4,'splash':.8,'step':.34,'stool':.4,'paper':.4,'tap':.6,'swish':.4,'scan':.5,'click':.65,'slide':.3,'ok':.5,'bell':.62,'card':.55,'down':.35,'tick':.6,'no':.75,'soft':.6,'count':.5,'pop':.5,'rise':.4,'stamp':.8,'reveal':.7,'key':.7,'send':.5,'whip':.36}
# ---------------- bunyi 2: dibuat menyerupai benda aslinya
nz=lambda l:R.normal(size=int(l*SR))
def bp(x,lo,hi,o=2):return f(f(x,'high',lo,o),'low',hi,o)
def tumpuk(l,*x):                             # x = (bunyi, mulai detik, keras)
    o=np.zeros(int(l*SR))
    for y,t,g in x:
        i=int(t*SR);n=min(len(y),len(o)-i)
        if n>0:o[i:i+n]+=y[:n]*g
    return o
def ketuk(p,l=.18,n=.5,q=900):t=tv(l);return np.sin(2*np.pi*np.cumsum(p*(1+1.4*np.exp(-t*48)))/SR)*np.exp(-t*24)+n*f(nz(l)[:len(t)],'low',q)*np.exp(-t*55)
def logam(ps,l=.5,d=9):t=tv(l);return sum(np.sin(2*np.pi*p*t+i)*np.exp(-t*d*(1+i*.35))/(i+1) for i,p in enumerate(ps))
def kaca(l=.6,p=1):return logam([2350*p,3870*p,5620*p,7480*p],l,10)
def langkah(n=5,d=.16):return tumpuk(n*d+.2,*[(ketuk(95+R.random()*30,.1,.6,700)+bp(nz(.1),900,4200)[:int(.1*SR)]*np.exp(-tv(.1)*40)*.35,k*d+R.random()*.02,.7+.3*R.random()) for k in range(n)])
def suara(l,f0,f1,fm,a=1):                    # suara mulut sederhana: gelombang gergaji lewat dua saringan
    t=tv(l);h=f0*(f1/f0)**(t/l)*(1+.012*np.sin(2*np.pi*5.5*t));y=sum(np.sin(2*np.pi*k*np.cumsum(h)/SR)/k for k in range(1,18));return (bp(y,fm[0]*.8,fm[0]*1.25)+.55*bp(y,fm[1]*.86,fm[1]*1.16))*np.clip(t*18,0,1)*np.clip((l-t)*9,0,1)*a
def gumam(l,n=16):                            # kerumunan ngobrol
    o=np.zeros((int(l*SR),2))
    for v in range(n):
        t=tv(l);h=(105 if v%2 else 195)*(1+.25*R.random())*(1+.05*np.sin(2*np.pi*(.25+.3*R.random())*t+v));y=sum(np.sin(2*np.pi*k*np.cumsum(h)/SR)/k for k in range(1,14));m=int(l*5.2)+2;e=np.interp(t*5.2,np.arange(m),np.clip(R.normal(.35,.5,m),0,1.1));w=np.interp(t*.7,np.arange(int(l*.7)+2),R.random(int(l*.7)+2)>.38);c=440+R.random()*380
        o+=st((bp(y,c*.8,c*1.3)+.5*bp(y,c*2.4,c*3.1))*e*f(w.astype(float),'low',3,1),R.random()*1.6-.8)
    return o/np.abs(o).max()
def sorak(l=1.3):
    y=np.zeros(int(l*SR))
    for v in range(16):y+=tumpuk(l,(suara(l*.75,190+R.random()*240,260+R.random()*260,(640+R.random()*260,1250+R.random()*500)),R.random()*.18,1))
    c=tumpuk(l,*[(bp(nz(.05),1100,5200)*np.exp(-tv(.05)*70),R.random()*(l-.1),.8) for _ in range(46)]);return y/np.abs(y).max()+c*.45
def desisApi(l=1.4):
    t=tv(l);y=bp(nz(l),2200,9500)[:len(t)]*(.5+.18*np.sin(2*np.pi*3*t));k=np.zeros(len(t));i=(R.random(int(l*95))*len(t)).astype(int);k[i]=R.normal(size=len(i))*7;return (y*.5+bp(k,1500,8000))*np.clip(t*9,0,1)*np.clip((l-t)*2.4,0,1)
def motor(l=1.75):                            # motor bebek datang lalu berhenti
    t=tv(l);v=np.clip(t/(l*.6),0,1);h=62+34*np.sin(np.pi*np.clip(t/(l*.9),0,1))-14*np.clip((t-l*.7)/(l*.3),0,1);ph=np.cumsum(h)/SR;y=np.exp(-((ph%1)*7))*2-.3+.35*np.sin(4*np.pi*ph);y=f(y+.25*nz(l)[:len(t)]*np.exp(-((ph%1)*5)),'low',900+900*0)
    r_=np.zeros(len(t));i0=int(l*.72*SR);r_[i0:]=bp(nz(l),1600,3400)[:len(t)-i0]*np.exp(-tv(l)[:len(t)-i0]*9);return y*(.12+.88*v**1.7)*np.clip((l-t)*5,0,1)+r_*.25
def jangkrik(l=1.3):t=tv(l);return np.sin(2*np.pi*4350*t)*np.clip(np.sin(2*np.pi*31*t),0,1)*(np.sin(2*np.pi*2.3*t)>.1)*np.clip((l-t)*5,0,1)*.7
def glug(n=5,d=.13):
    def g1(p):t=tv(.15);return np.sin(2*np.pi*np.cumsum(p*(1+t*6))/SR)*np.sin(np.pi*t/.15)**.8
    return tumpuk(n*d+.3,*[(g1(170+45*(k%3)+R.random()*50),k*d+R.random()*.03,1) for k in range(n)])
def karet(l=.5):t=tv(l);h=150*(3.2)**(t/l);y=sum(np.sin(2*np.pi*k*np.cumsum(h*(1+.02*np.sin(2*np.pi*31*t)))/SR)/k for k in range(1,9));return bp(y,300,2600)*np.sin(np.pi*t/l)**.6
def dua(y,d=.16,g=.8):return tumpuk(len(y)/SR+d,(y,0,1),(y,d,g))
def nada(p,l=.1,k=3):t=tv(l);return sum(np.sin(2*np.pi*p*j*t)/j**1.4 for j in range(1,k+1))*np.clip(t*300,0,1)*np.clip((l-t)*60,0,1)
def B2(n):
    t1=tv(1.0)
    return {'langkah':langkah,'wus':lambda:whoosh(.46,220,1900),'uap':lambda:suara(.95,210,120,(620,1050))+bp(nz(.95),500,2600)[:int(.95*SR)]*np.sin(np.pi*tv(.95)/.95)*.3,'jangkrik':jangkrik,
 'lompat':lambda:tumpuk(.3,(langkah(1),0,1),(slide(240,420,.16),0,.35)),'sapa':lambda:tumpuk(.6,(suara(.2,230,300,(560,1700)),0,1),(suara(.3,300,235,(480,900)),.2,.9)),'pop1':lambda:pop(560),'meja':lambda:dua(ketuk(150,.16,.8,1600),.13),
 'pena':lambda:bp(nz(.5),1800,6200)[:int(.5*SR)]*np.abs(np.sin(2*np.pi*6.5*tv(.5)+1.5*np.sin(2*np.pi*3*tv(.5))))**1.5*np.clip((.5-tv(.5))*12,0,1),'hitung':lambda:tumpuk(.62,*[(tick(1100+R.random()*300)+np.pad(nada(1960,.035),(0,0))[:int(.03*SR)]*.25,k*.085+R.random()*.02,1) for k in range(6)]),
 'laci':lambda:tumpuk(1.2,(bp(nz(.2),300,1800)*np.linspace(.2,1,int(.2*SR)),0,.7),(ketuk(120,.2,.9),.19,1),(logam([2093,3136,4186],.9,5),.22,.55),*[(kaca(.14,1.1+R.random()*.5),.34+k*.06+R.random()*.02,.3) for k in range(6)]),
 'kacaTaruh':lambda:tumpuk(.8,(ketuk(80,.3,.6),0,1),(kaca(.7,.55),0,.5)),'balikBotol':lambda:tumpuk(1.5,(whoosh(.75,180,1300),0,.8),(glug(8,.12),.35,.9),(kaca(.3,.6),.72,.25)),
 'gabus':lambda:tumpuk(.35,(slide(260,980,.075),0,1.3),(bp(nz(.05),700,5000)*np.exp(-tv(.05)*70),.05,.9),(logam([410,830],.25,16),.055,.6)),'mendarat':lambda:tumpuk(.3,(ketuk(78,.22,1,650),0,1),(bp(nz(.16),700,3200)*np.exp(-tv(.16)*24),.01,.35)),
 'ting':lambda:tumpuk(1.3,(angklung('E6',.16),0,.8),(angklung('G6',.3),.13,.8),(logam([2637,5274],.9,5),.13,.25)),'besi':lambda:tumpuk(.7,(ketuk(110,.25,1,1400),0,1),(logam([415,777,1240,1905,2790],.55,9),0,.4)),
 'salah':lambda:tumpuk(.55,(angklung('A3',.16),0,1),(angklung('G#3',.26),.17,1),(ketuk(90,.2),.17,.6)),'karet':karet,'ramai':sorak,'jepret':lambda:tumpuk(.14,(tick(1500),0,1),(ketuk(300,.09,.7,3500),.012,.7)),'kirim':lambda:tumpuk(.34,(whoosh(.28,700,3600),0,.8),(flutter(.2),.04,.5)),
 'kompor':lambda:tumpuk(1.0,(tick(3100),0,.8),(tick(3000),.07,.9),(f(nz(.42),'low',620)*np.exp(-((tv(.42)-.07)/.075)**2),.09,2.6),(bp(nz(.75),900,5200)*np.exp(-tv(.75)*4.2),.14,.35)),'tumis':lambda:desisApi(1.7),
 'angin':lambda:bp(nz(1.5),260,900,1)[:int(1.5*SR)]*np.sin(np.pi*tv(1.5)/1.5)**1.4*(1+.4*np.sin(2*np.pi*2.1*tv(1.5))),'argo':lambda:tumpuk(.12,(tick(1900),0,1),(ketuk(420,.06,.4,3000),.02,.7)),'tali':lambda:tumpuk(.5,*[(bp(nz(.05),700,2600)*np.exp(-tv(.05)*50),k*.045,.6+.05*k) for k in range(7)]),
 'flip':lambda:tumpuk(.5,*[(bp(nz(.03),900,5200)*np.exp(-tv(.03)*110)+ketuk(330,.03,.2)[:int(.03*SR)]*.5,k*.032+k*k*.0012,1-.04*k) for k in range(10)]),'jamPutar':lambda:tumpuk(1.0,*[(tick(1300+60*(k%2)),.9*(1-(1-k/18)**1.7),.8) for k in range(18)]),
 'saklar':lambda:tumpuk(.25,(tick(900),0,1),(ketuk(180,.12,.6),.02,.8)),'piring':lambda:tumpuk(.6,(kaca(.5,.62),0,.7),(ketuk(200,.12,.5,2000),0,.7),(kaca(.35,.8),.11,.4)),'pintu':lambda:tumpuk(.6,(f(nz(.12),'low',800)*np.exp(-tv(.12)*30),0,1.4),(bp(nz(.42),350,2200)*np.sin(np.pi*tv(.42)/.42),.05,.5),(ketuk(95,.2,.7),.4,.7)),
 'sedih':lambda:tumpuk(1.5,*[(angklung(n_,l_),k*.24,.9) for k,(n_,l_) in enumerate([('E4',.18),('D#4',.18),('D4',.18),('C#4',.55)])]),'lalat':lambda:bp(np.sign(np.sin(2*np.pi*np.cumsum(205+26*np.sin(2*np.pi*1.7*tv(1.2)))/SR)),250,2600)*np.sin(np.pi*tv(1.2)/1.2)*(.6+.4*np.sin(2*np.pi*2.6*tv(1.2))),
 'sendok':lambda:tumpuk(.5,*[(kaca(.14,.85),k*.13,.9) for k in range(3)]),'mundur':lambda:rewind(.55),'ambil':lambda:tumpuk(.22,(whoosh(.18,500,2600),0,.6),(pop(430+R.random()*160,.1),.05,.7)),'alarm':lambda:tumpuk(.6,*[(nada(p,.085),d,.8) for d,p in[(0,1319),(.1,1760),(.27,1319),(.37,1760)]]),
 'motor':motor,'klakson':lambda:dua(f(nada(415,.1,7)+nada(523,.1,7),'low',2600),.15),'isi':lambda:tumpuk(.8,*[(tumpuk(.16,(pop(330*2**(k/9),.12),0,.8),(ketuk(170,.1,.6),0,.5)),k*.045,1) for k in range(11)]),
 'gedung':lambda:tumpuk(1.3,(boom(),0,1.2),*[(ketuk(140+R.random()*160,.12,1,2200),.05+k*.055+R.random()*.02,.6-.06*k) for k in range(8)]),'konfeti':lambda:tumpuk(1.3,(bp(nz(.12),500,6000)*np.exp(-tv(.12)*35),0,1.2),(ketuk(130,.2),0,1),(flutter(1.1),.08,.55)),
 'tendang':lambda:tumpuk(.45,(ketuk(85,.35,1.4,1500),0,1.3),(bp(nz(.09),900,4500)*np.exp(-tv(.09)*55),0,1),(logam([310,640,1010],.35,12),.01,.4)),'mental':lambda:slide(420,1900,.85)*np.exp(-tv(.85)*1.6),
 'kertas':lambda:flutter(.3),'cap':lambda:tumpuk(.6,(ketuk(62,.45,1.2,1100),0,1.4),(logam([1047,1568,2093],.5,7),.03,.35)),'kaget':lambda:tumpuk(.9,(gesek(['A4','C5','D#5','A5'],.5)*3,0,1),(ketuk(70,.3),0,.9),(suara(.22,330,420,(700,1300)),.03,.5)),'ketik':lambda:tumpuk(.08,(tick(1700+R.random()*500),0,1),(ketuk(260,.05,.5,2500),.004,.5))}.get(n)
L2={'langkah':.34,'wus':.3,'uap':.36,'jangkrik':.13,'lompat':.32,'sapa':.42,'pop1':.4,'meja':.5,'pena':.3,'hitung':.42,'laci':.5,'kacaTaruh':.55,'balikBotol':.55,'gabus':.6,'mendarat':.5,'ting':.42,'besi':.5,'salah':.5,'karet':.42,'ramai':.42,'jepret':.4,'kirim':.3,'kompor':.6,'tumis':.24,'angin':.3,'argo':.45,'tali':.35,'flip':.6,'jamPutar':.32,'saklar':.5,'piring':.38,'pintu':.55,'sedih':.45,'lalat':.14,'sendok':.28,'mundur':.35,'ambil':.36,'alarm':.32,'motor':.5,'klakson':.32,'isi':.48,'gedung':.85,'konfeti':.5,'tendang':.85,'mental':.3,'kertas':.35,'cap':.75,'kaget':.5,'ketik':.32}
B2b=B2
def B2(n):                                     # bunyi reel 05
    b={'plung':lambda:tumpuk(1.0,(ketuk(120,.3,.8,900),0,.9),(glug(3,.11),.05,1),(bp(nz(.4),900,6000)*np.exp(-tv(.4)*9),.0,.5)),
 'gelembung':lambda:tumpuk(.9,*[(slide(260+R.random()*240,620+R.random()*320,.07),k*.12+R.random()*.05,.5+.5*R.random()) for k in range(6)]),
 'neon':lambda:tumpuk(1.1,(tick(2300),0,.8),(tick(2000),.09,.7),(tick(2400),.2,.9),(f(np.sign(np.sin(2*np.pi*120*tv(.9))),'low',1500)*np.clip((.9-tv(.9))*3,0,1),.2,.35),(logam([1870,3120],.5,8),.2,.3)),
 'dengkur':lambda:tumpuk(1.9,(suara(.7,88,72,(420,1100)),0,1),(bp(nz(.55),500,1900)*np.sin(np.pi*tv(.55)/.55),.95,.3)),
 'lakban':lambda:bp(nz(1.0),700,5200)[:SR]*(.35+.65*np.abs(np.sin(2*np.pi*(17+26*tv(1.0))*tv(1.0))))*np.clip(tv(1.0)*9,0,1)*np.clip((1.0-tv(1.0))*12,0,1),
 'detak':lambda:tumpuk(.6,(ketuk(58,.25,.3,400),0,1),(ketuk(52,.25,.3,400),.2,.75)),
 'uuu':lambda:suara(1.2,230,330,(380,800))*np.sin(np.pi*tv(1.2)/1.2)**.7,
 'belbursa':lambda:tumpuk(1.9,*[(logam([1180,2380,3560,4990],.9,4.5),k*.13,.8) for k in range(6)]),
 'kriuk':lambda:tumpuk(.6,*[(bp(nz(.05),1400,8000)*np.exp(-tv(.05)*75),k*.045+R.random()*.02,1-.06*k) for k in range(10)])}
    return b[n] if n in b else B2b(n)
L2.update({'lakban':.55,'detak':.6,'uuu':.4,'belbursa':.4,'plung':.8,'gelembung':.32,'neon':.45,'dengkur':.42,'kriuk':.5})
# ---------------- bunyi 3 (mutu 2): model benda. Badan yang beresonansi + gesekan + ruang, bukan nada mainan
def lok(l):return np.linspace(0,1,int(l*SR),endpoint=False)
def sapuan(l,fs,w=.55,rs=2):                   # desir angin yang warnanya bergeser: beberapa pita derau, titik tengahnya berjalan. Stereo
    t=lok(l);c=np.interp(t,np.linspace(0,1,len(fs)),np.log(fs));o=np.zeros((len(t),2))
    for b in np.geomspace(110,9500,15):
        g=np.exp(-((np.log(b)-c)**2)/(2*w*w))
        for k in(0,1):o[:,k]+=bp(R.normal(size=len(t)+400),b*.84,b*1.19)[400:]*g*(b/800)**-.18
    return o
def modal(ps,ds,gs,l,wob=0):t=tv(l);return sum(g*np.sin(2*np.pi*p*(1+R.normal(0,.0015))*t+R.random()*6)*np.exp(-t*d) for p,d,g in zip(ps,ds,gs))
def klik(l=.006,lo=1500,hi=12000):return bp(R.normal(size=int(.03*SR)),lo,hi)*np.exp(-tv(.03)/l)
def ruang(y,l=.35,w=.22,lp=5200):              # pantulan ruang kecil
    y=np.asarray(y,float);y=y if y.ndim==2 else np.stack([y,y],1);n=int(l*SR);r=np.stack([f(R.normal(size=n),'low',lp) for _ in(0,1)],1)*np.exp(-tv(l)*(6.5/l))[:,None];r/=np.sqrt((r**2).sum(0));z=np.zeros((len(y)+n,2));z[:len(y)]=y
    return z+w*np.stack([fftconvolve(y[:,c],r[:,c])[:len(z)] if len(y)+n-1>=len(z) else np.pad(fftconvolve(y[:,c],r[:,c]),(0,1))[:len(z)] for c in(0,1)],1)
def kayu(p=180,g=1,l=.3):return modal([p,p*2.31,p*3.9,p*6.2],[22,34,52,80],[1,.55,.3,.18],l)*g+np.pad(klik(.004,600,6000)*.5,(0,int(l*SR)-int(.03*SR)))
def koinS(p=None,l=.7):                        # koin logam: ragam getar tak harmonis, dua di antaranya berdekatan sehingga berdenging
    p=p or 3900*(.86+.3*R.random());return modal([p,p*1.006,p*1.72,p*2.41,p*2.98],[9,9.5,13,20,30],[.6,.5,.5,.35,.22],l)+np.pad(klik(.002,3000,16000)*.6,(0,int(l*SR)-int(.03*SR)))
def koinPantul(n=5,h=.16):
    x=[];t=0
    p=3900*(.86+.3*R.random())
    for k in range(n):x.append((koinS(p*(1+.004*k),.5),t,.75**k));t+=h*.68**k
    return tumpuk(t+.6,*x)
def gesekan(l,lo,hi,laju,a=.6):                # permukaan digesek: derau yang tersendat acak
    n=int(l*laju)+3;e=np.interp(lok(l)*l*laju,np.arange(n),R.random(n)**1.6);return bp(nz(l),lo,hi)*(1-a+a*e)
def lepasLem(l,f0,f1):                         # lem lepas: ribuan letupan kecil, makin rapat dan makin tinggi
    n=int(l*SR);o=np.zeros(n);t=0
    while t<l-.01:
        i=int(t*SR);m=int(.004*SR);q=R.normal(size=m)*np.exp(-np.arange(m)/(.0009*SR));o[i:i+m]+=q[:n-i]*(.35+.65*R.random());t+=1/np.interp(t/l,[0,1],[f0,f1])*(.5+R.random())
    e=np.clip(lok(l)*12,0,1)*np.clip((1-lok(l))*14,0,1);return (bp(o,900,9000)*2.2+gesekan(l,1200,5200,38,.8)*.35)*e
def getarHP(l=.42):                            # motor getar di atas meja kayu
    t=tv(l);h=172*(1-.25*np.exp(-t*30));s=np.sin(2*np.pi*np.cumsum(h)/SR);y=np.tanh(s*2.4)*.7+f(np.clip(s,.7,1)-.7,'high',300)*4+bp(nz(l),500,2800)*np.clip(s,0,1)*.4;return f(y,'low',3400)*np.clip(t*45,0,1)*np.clip((l-t)*28,0,1)
def lonceng(ps,d,l,dec=5):                     # bunyi aplikasi: lembut, bulat
    def n1(p):t=tv(l);return (np.sin(2*np.pi*p*t+.9*np.sin(2*np.pi*p*2*t)*np.exp(-t*14))+.18*np.sin(2*np.pi*p*3*t)*np.exp(-t*12))*np.exp(-t*dec)*np.clip(t*260,0,1)
    return tumpuk(l+d*len(ps),*[(n1(p),k*d,1-.08*k) for k,p in enumerate(ps)])
def sub(l=1.1,p=44):t=tv(l);return np.tanh(1.6*np.sin(2*np.pi*np.cumsum(p+70*np.exp(-t*26))/SR))*np.exp(-t*3.6)+f(R.normal(size=len(t)),'low',260)*np.exp(-t*9)*.8
def B3():
    E=lambda l,a,b:np.clip(lok(l)*l/a,0,1)*np.clip((1-lok(l))*l/b,0,1)
    def wus(l,fs,puncak=.5,w=.5):y=sapuan(l,fs,w);t=lok(l);e=np.where(t<puncak,(t/puncak)**2.2,((1-t)/(1-puncak))**1.6);return y*e[:,None]
    def rolling():
        l=.36;t=lok(l);r=np.zeros(int(l*SR));s=0
        while s<l-.03:i=int(s*SR);q=modal([420+R.random()*200,980+R.random()*300,1900+R.random()*700,3300],[60,70,80,90],[1,.8,.6,.3],.05);r[i:i+len(q)]+=q[:len(r)-i]*(.4+.6*s/l);s+=.017*(.8+.4*R.random())
        b=modal([88,143,267,415,733,1190,1830,2710],[7,8,9,11,13,16,20,26],[1,.9,.8,.6,.45,.35,.25,.15],1.3);return ruang(tumpuk(2.0,(r+bp(nz(l),600,4200)*.5*t,0,.8),(b,.33,1),(sub(1.0,40),.33,1.1),(kayu(120,1,.3),.42,.35),(b[:int(.5*SR)]*.3,.47,.5)),.9,.5)
    def meong():
        l=.62;t=tv(l);u=t/l;h=np.interp(u,[0,.25,.6,1],[430,640,600,380])*(1+.012*np.sin(2*np.pi*6*t));y=sum(np.sin(2*np.pi*k*np.cumsum(h)/SR)/k**.9 for k in range(1,16));m=np.interp(u,[0,.35,1],[0,1,0]);return (bp(y,500,900)*(1-m)+bp(y,900,1700)*m+.4*bp(y,2400,3600))*np.sin(np.pi*u)**.6
    def ayam():
        o=[]
        for t0,l,a,b in[(0,.16,560,760),(.2,.14,700,820),(.38,.2,760,900),(.62,.7,900,560)]:
            t=tv(l);h=a*(b/a)**(t/l)*(1+.02*np.sin(2*np.pi*22*t));y=sum(np.sin(2*np.pi*k*np.cumsum(h)/SR)/k for k in range(1,12));o.append((bp(y,800,3000)*np.sin(np.pi*t/l)**.5,t0,1))
        return ruang(tumpuk(1.4,*o),.8,.6,2600)
    def hisap():l=.55;t=lok(l);return sapuan(l,[300,900,5200],.6)*(t**2.6)[:,None]
    def tumpah():return ruang(tumpuk(1.7,*[(koinS(None,.4),.02+1.15*R.random()**.9,.25+.6*R.random()) for _ in range(34)]),.5,.35)
    def kertasB():return tumpuk(1.6,*[(gesekan(.22,1100,7500,46,.9)*E(.22,.03,.1),1.3*R.random(),.4+.6*R.random()) for _ in range(15)])
    b={'bayar3':lambda:ruang(lonceng([1046.5,1568,2093],.075,.75),.4,.16),'bip':lambda:lonceng([1318.5,1760],.08,.35,9),'bipRendah':lambda:lonceng([520],.05,.12,30),'tolak':lambda:ruang(tumpuk(.6,(f(lonceng([233],.05,.2,12),'low',1500),0,1),(f(lonceng([196],.05,.3,10),'low',1500),.15,1)),.3,.15),
     'koinUp':lambda:ruang(tumpuk(1.0,(koinS(3300,.9),0,1),(koinS(4150,.7),.05,.45)),.4,.2),'koinSatu':lambda:koinPantul(4,.13),'tumpah':tumpah,'telan':lambda:tumpuk(.6,(np.interp(tv(.16),[0,.16],[1,1])*np.sin(2*np.pi*np.cumsum(620*np.exp(-tv(.16)*11)+90)/SR)*np.exp(-tv(.16)*13),0,1.1),(sub(.45,60),.03,.6)),
     'hisap':hisap,'sapu3':lambda:wus(.5,[260,1500,420],.52),'putar3':lambda:wus(.95,[180,900,2100,500],.5,.45),'geser3':lambda:wus(.5,[350,900,300],.5,.4)*.7,'angin3':lambda:wus(2.4,[180,420,240,520,200],.4,.4),'tiup':lambda:wus(.75,[700,1500,900],.25,.35),
     'hantam':lambda:ruang(sub(1.2),.8,.25,1500),'jantung':lambda:tumpuk(.8,(f(sub(.3,48),'low',180),0,1),(f(sub(.3,44),'low',160),.26,.75)),'naik3':lambda:sapuan(.9,[200,500,2600],.5)*(lok(.9)**2)[:,None],
     'jepret3':lambda:tumpuk(.12,(klik(.0025,1400,9000),0,1),(kayu(520,1,.08),.004,.35)),'ketik3':lambda:tumpuk(.09,(klik(.003,900,6500),0,1),(kayu(300+R.random()*80,1,.07),.002,.5)),'saklar3':lambda:ruang(tumpuk(.2,(klik(.004,700,7000),0,1),(kayu(260,1,.12),.02,.9)),.3,.2),
     'ketukKeras':lambda:ruang(tumpuk(.5,(kayu(95,1.2,.4),0,1),(sub(.35,58),0,.7),(klik(.006,500,6000),0,.8)),.35,.22),'ketukKertas':lambda:tumpuk(.25,(kayu(210,.7,.2),0,1),(gesekan(.08,900,6000,90)*np.exp(-tv(.08)*45),0,.9)),'papan':lambda:ruang(tumpuk(.4,(kayu(165,1,.35),0,1),(kayu(238,.6,.3),.018,.6)),.3,.2),
     'tempel':lambda:ruang(tumpuk(.4,(bp(nz(.09),300,3800)*np.exp(-tv(.09)*50),0,1.3),(kayu(130,1,.3),.004,1)),.3,.2),'kelupas3':lambda:lepasLem(.72,130,620),'kelupasKecil':lambda:lepasLem(.24,60,190),'sobek':lambda:tumpuk(.75,(lepasLem(.38,500,1500),0,1.2),(wus(.4,[600,2600,800],.4)[:,0],.12,.6)),
     'kain':lambda:gesekan(.32,350,2600,24,.7)*E(.32,.08,.18),'raba3':lambda:np.concatenate([gesekan(.26,500,3200,60,.5)*np.sin(np.pi*lok(.26))**1.2,np.zeros(int(.05*SR)),gesekan(.24,600,3800,60,.5)*np.sin(np.pi*lok(.24))**1.2]),
     'laci3':lambda:ruang(tumpuk(.7,(gesekan(.26,180,1500,70,.75)*np.linspace(.4,1,int(.26*SR)),0,1.5),(kayu(140,1,.3),.25,.9),(koinS(3600,.3),.27,.2),(koinS(4200,.3),.31,.15)),.3,.2),'laciTutup':lambda:ruang(tumpuk(.7,(gesekan(.16,200,1700,80,.7)*np.linspace(.3,1,int(.16*SR)),0,1.2),(kayu(112,1.4,.4),.15,1.2),(sub(.3,62),.15,.5),(koinS(3500,.35),.17,.25),(koinS(4300,.3),.2,.2)),.3,.25),
     'umbi':lambda:tumpuk(.2,(kayu(230+R.random()*60,.6,.15),0,.9),(f(nz(.05),'low',900)*np.exp(-tv(.05)*70),0,1.1)),'bungkus3':lambda:tumpuk(.25,(kayu(115+R.random()*40,.8,.2),0,.8),(gesekan(.1,700,5000,80)*np.exp(-tv(.1)*32),0,.7)),
     'koranJatuh':lambda:ruang(tumpuk(1.0,*[(gesekan(.13,500,5200,50,.7)*np.sin(np.pi*lok(.13)),.02+k*.12,.6+.08*k) for k in range(5)],(bp(nz(.12),180,3000)*np.exp(-tv(.12)*32),.62,1.8),(kayu(95,1,.3),.62,.8)),.3,.2),'kertasBanyak':kertasB,
     'botol':lambda:ruang(tumpuk(.6,(modal([2130,3480,5210,7050],[11,14,20,28],[.8,.6,.35,.2],.5),0,.7),(kayu(190,.6,.2),0,.6),(modal([2480,3900,5600],[13,17,24],[.7,.5,.3],.4),.14,.4)),.3,.2),'getar':lambda:tumpuk(1.0,(getarHP(.36),0,1),(getarHP(.36),.47,1)),'dengungHP':lambda:lonceng([392],.05,.4,8),
     'langkah3':lambda:tumpuk(1.0,*[(f(kayu(105+8*(k%2),.8,.2),'low',900)+np.pad(gesekan(.07,900,4200,90)*np.exp(-tv(.07)*50)*.5,(0,int(.2*SR)-int(.07*SR))),k*.2,.7+.1*(k%2)) for k in range(4)]),'derit':lambda:(lambda t:bp(np.tanh(3*np.sin(2*np.pi*np.cumsum(190+70*np.sin(2*np.pi*.9*t)+25*np.sin(2*np.pi*7*t))/SR)),500,2600)*np.sin(np.pi*t/.8)**1.5*(.6+.4*np.sin(2*np.pi*23*t)))(tv(.8)),
     'kagetan':lambda:ruang(tumpuk(.9,(sub(.6,60),0,1),(gesek(['D4','G#4','C#5','G5'],.45)*2.4,0,1)),.7,.35),'meong':meong,'ayam':ayam,'roda':lambda:tumpuk(1.3,*[(klik(.003,1200,8000)+kayu(620,1,.06)[:int(.03*SR)]*.5,1.15*(k/26)**.8,.5+.5*(k%2)) for k in range(26)]),
     'denting8':lambda:ruang(modal([523,1046,1569,2350,3290],[2.2,3,4.5,7,10],[1,.6,.4,.25,.15],1.6),.7,.3),'rolling':rolling,'sorak3':lambda:ruang(sorak(1.2),.6,.35),'apiNyala':lambda:ruang(tumpuk(1.0,(klik(.004,1500,9000),0,.8),(wus(.8,[160,700,260],.18,.55)[:,0]*1.6,.05,1),(sub(.4,70),.06,.5)),.3,.15),'tumis3':lambda:desisApi(2.2),
     'wajan3':lambda:tumpuk(.4,(modal([610,1370,2240,3350,4720],[14,17,22,30,40],[.8,.7,.5,.35,.2],.35),0,.7),(gesekan(.1,900,5000,70)*np.sin(np.pi*lok(.1)),.02,.6))}
    lv={'bayar3':.42,'bip':.36,'bipRendah':.3,'tolak':.42,'koinUp':.3,'koinSatu':.26,'tumpah':.42,'telan':.6,'hisap':.4,'sapu3':.38,'putar3':.4,'geser3':.25,'angin3':.3,'tiup':.42,'hantam':.75,'jantung':.8,'naik3':.3,'jepret3':.4,'ketik3':.35,'saklar3':.5,'ketukKeras':.7,'ketukKertas':.5,'papan':.5,'tempel':.65,'kelupas3':.55,'kelupasKecil':.5,'sobek':.65,'kain':.28,'raba3':.42,'laci3':.55,'laciTutup':.7,'umbi':.5,'bungkus3':.45,'koranJatuh':.55,'kertasBanyak':.42,'botol':.3,'getar':.55,'dengungHP':.2,'langkah3':.45,'derit':.2,'kagetan':.6,'meong':.3,'ayam':.26,'roda':.42,'denting8':.32,'rolling':.85,'sorak3':.34,'apiNyala':.6,'tumis3':.3,'wajan3':.3}
    def servo(l=.42,a=240,z=620):t=tv(l);h=a*(z/a)**(t/l);return bp(np.tanh(2*np.sin(2*np.pi*np.cumsum(h)/SR))*(.7+.3*np.sin(2*np.pi*90*t)),300,4200)*np.clip(t*40,0,1)*np.clip((l-t)*24,0,1)+np.pad(klik(.004,900,7000)*.7,(0,int(l*SR)-int(.03*SR)))
    def batu(p=1):return modal([1480*p,2630*p,4120*p,6900*p],[55,70,95,130],[1,.7,.45,.25],.16)+kayu(310,.9,.16)
    def lemas():
        o=[]
        for k,(p,l) in enumerate([(880,.12),(740,.14),(560,.5)]):t=tv(l);h=p*(1-.32*(t/l)**2*(k==2));o.append((np.sin(2*np.pi*np.cumsum(h)/SR)*np.clip(t*200,0,1)*np.clip((l-t)*18,0,1)+.25*np.sin(6*np.pi*np.cumsum(h)/SR)*np.exp(-t*9),.17*k,1))
        return ruang(tumpuk(1.0,*o),.4,.15)
    def pegas():t=tv(.45);h=260+420*np.exp(-t*5)*(.5+.5*np.sin(2*np.pi*11*t));return (np.sin(2*np.pi*np.cumsum(h)/SR)+.3*np.sin(4*np.pi*np.cumsum(h)/SR))*np.exp(-t*7)
    def las():return tumpuk(.9,*[(klik(.002+.004*R.random(),2500,14000),.85*R.random()**1.5,.3+.7*R.random()) for _ in range(46)],(bp(nz(.85),3000,9000)*np.exp(-tv(.85)*5),0,.25))
    besiP=lambda p=1:ruang(modal([310*p,742*p,1190*p,1873*p,2790*p,4210*p],[7,9,12,16,22,30],[1,.9,.7,.5,.35,.2],.8),.8,.35)
    def kayuPutar():return tumpuk(2.2,*[(kayu(105+R.random()*50,.8,.2),2.0*(1-(1-k/21)**1.7) if k<21 else 2.0,.4+.5*k/21) for k in range(21)],(gesekan(2.0,160,1300,40,.7)*np.linspace(.2,1,int(2.0*SR)),0,.6))
    def _j(y,n):return y[:n] if len(y)>=n else np.pad(y,(0,n-len(y)))
    def pagarB():return ruang(tumpuk(1.0,(modal([176,412,733,1190,1870,2790],[6,8,10,13,18,24],[.9,1,.7,.55,.35,.2],.9),0,.8),(sub(.4,58),0,.7),(klik(.004,1200,9000),0,.7)),.5,.22)
    def caplok():return ruang(tumpuk(.35,(kayu(340,1,.12),0,1),(kayu(210,.9,.16),.012,.9),(klik(.003,1500,11000),0,.9)),.2,.15)
    def byur():l=1.1;t=tv(l);n=bp(nz(l+.05),350,5200)[:len(t)]*np.clip(t*60,0,1)*np.exp(-t*4.2);return ruang(tumpuk(1.4,(n,0,1),(sub(.5,70),0,.6),*[(glug(1),.15+.8*R.random(),.25+.3*R.random()) for _ in range(9)]),.5,.25)
    def airIsi():l=1.0;t=tv(l);return tumpuk(1.2,(bp(nz(l+.05),500,3800)[:len(t)]*np.sin(np.pi*t/l)**.6*.6,0,1),*[(glug(1),.9*R.random(),.4) for _ in range(12)])
    def tanahB():l=.8;t=tv(l);return tumpuk(1.0,(f(R.normal(size=len(t)),'low',380)*np.sin(np.pi*np.clip(t/l,0,1))**.7*1.3,0,1),*[(kayu(90+90*R.random(),.4,.12),.05+.7*R.random(),.3+.4*R.random()) for _ in range(16)])
    def lavaS():l=1.7;t=tv(l);n=bp(nz(l+.05),1800,9000)[:len(t)]*np.clip(t*30,0,1)*np.exp(-t*2.6)*.55;r=f(R.normal(size=len(t)),'low',190)*np.sin(np.pi*t/l)**.5*1.8;return tumpuk(l+.2,(n,0,1),(r,0,1),*[(glug(1),.3+1.2*R.random(),.5) for _ in range(8)])
    def laserN():l=.34;t=tv(l);h=300+1900*np.exp(-t*17);return np.tanh(1.5*np.sin(2*np.pi*np.cumsum(h)/SR))*np.exp(-t*9)*.7+np.sin(2*np.pi*118*t)*np.sign(np.sin(2*np.pi*59*t))*np.exp(-t*7)*.25
    def batuS():return ruang(tumpuk(1.1,(gesekan(.5,120,1500,34,.8),0,.8),(sub(.7,48),.32,1),(kayu(95,1,.3),.32,.8)),.5,.3)
    def karetT():l=.5;t=tv(l);h=120*(2.6)**(t/l);return tumpuk(.8,(bp(np.sin(2*np.pi*np.cumsum(h)/SR)+.5*np.sign(np.sin(2*np.pi*np.cumsum(h*2.01)/SR)),200,3200)*np.sin(np.pi*t/l)**.5*.7,0,1),(pegas(),.42,.8))
    def gesekS():return tumpuk(1.0,*[(gesekan(.19,500,5200,70,.8)*np.sin(np.linspace(0,np.pi,int(.19*SR)))**.6,k*.23,.8) for k in range(4)])
    def gulungS():return tumpuk(2.0,*[(gesekan(.13,1400,7600,60,.9)*np.sin(np.linspace(0,np.pi,int(.13*SR))),k*.26,.5+.3*(k%2)) for k in range(7)])
    def gesekPena():return tumpuk(1.0,*[(gesekan(.12,1700,7200,95,.6)*np.sin(np.linspace(0,np.pi,int(.12*SR))),k*.16,.7) for k in range(6)])
    b.update({'pagarB':pagarB,'caplok':caplok,'byur':byur,'airIsi':airIsi,'tanahB':tanahB,'lavaS':lavaS,'laserN':laserN,'batuS':batuS,'karetT':karetT,'gesekS':gesekS,'gulungS':gulungS,'gesekPena':gesekPena,'krik':lambda:jangkrik(1.0)})
    lv.update({'pagarB':.6,'caplok':.5,'byur':.6,'airIsi':.3,'tanahB':.55,'lavaS':.5,'laserN':.32,'batuS':.6,'karetT':.4,'gesekS':.4,'gulungS':.26,'gesekPena':.3,'krik':.2})
    def baling():l=1.9;t=tv(l);h=21+5*np.sin(np.pi*t/l);p=np.cumsum(h)/SR;y=(1-(p*3)%1)**2;y=f(y-y.mean(),'low',900)*1.1+f(R.normal(size=len(t)),'low',1400)*(.25+.5*(1-(p*3)%1)**3)*.8+.3*np.sin(2*np.pi*p*9);return y*np.sin(np.pi*np.clip(t/l,0,1))**.7*.7
    def kriuk():return tumpuk(.62,*[(klik(.002+.006*R.random(),1400+1800*R.random(),13000),.34*R.random()**1.3,.35+.65*R.random()) for _ in range(34)],(gesekan(.3,1800,8200,120,.9)*np.exp(-lok(.3)*3.5),0,.9),(kayu(420,.5,.08),0,.6))
    def piringB():return ruang(modal([2090,3420,4980,6900],[13,17,24,32],[1,.6,.4,.25],.3)*.8+kayu(520,.4,.3)*.5,.25,.18)
    def peluit():l=.8;t=tv(l);h=2100-1300*(t/l);return np.sin(2*np.pi*np.cumsum(h)/SR)*np.sin(np.pi*t/l)*.5
    b.update({'baling':baling,'kriuk':kriuk,'piringB':piringB,'peluit':peluit});lv.update({'baling':.4,'kriuk':.5,'piringB':.34,'peluit':.14})
    def k8(fs,l,d=.5,dec=5,j=9):                    # nada kotak berurutan dalam satu bunyi
        n=len(fs);return tumpuk(l+.05,*[((lambda t:sum(np.sin(np.pi*k*d)/k*np.cos(2*np.pi*q*k*t) for k in range(1,j+1) if q*k<9500)*np.clip(t*500,0,1)*np.exp(-t*(dec if i==n-1 else 2))*np.clip((t[-1]-t)*200,0,1))(tv(l-(n-1)*s if i==n-1 else s)),i*s,.6) for i,q in enumerate(fs) for s in [min(.075,l/(n+1))]])
    def sw8(a,z,l,d=.5):t=tv(l);h=a*(z/a)**(t/l);p=2*np.pi*np.cumsum(h)/SR;return sum(np.sin(np.pi*k*d)/k*np.cos(p*k) for k in range(1,8))*np.clip(t*500,0,1)*np.clip((l-t)*30,0,1)*.6
    def der8(l,s,lo,hi,dec):m=int(l*SR);return bp(np.repeat(R.normal(size=m//s+1),s)[:m],lo,hi)*np.exp(-tv(l)[:m]*dec)
    b.update({'tok':lambda:ruang(tumpuk(.2,(kayu(400+120*R.random(),1,.14),0,1),(kayu(820,.4,.08),.002,.6)),.15,.12),'tangT':lambda:ruang(modal([1240+260*R.random(),2710,4390],[14,20,30],[1,.45,.25],.3)*.7+kayu(300,.5,.3)*.7,.2,.15),'tuasK':lambda:tumpuk(.4,(klik(.004,700,7000),0,1),(kayu(210,1,.16),.01,.9),(pegas()[:int(.2*SR)],.06,.25),(kayu(280,.7,.12),.15,.7))});lv.update({'tok':.42,'tangT':.34,'tuasK':.5})
    b.update({'koin8':lambda:k8([988,1319],.42,.5,8),'pilih8':lambda:k8([660,880],.14,.25,18),'tik8':lambda:k8([1180],.05,.25,40),'lompat8':lambda:sw8(230,760,.2,.25),'lempar8':lambda:sw8(900,340,.13,.125),
     'naik8':lambda:k8([523,659,784,1047,1319],.62,.25,6),'jatuh8':lambda:sw8(620,120,.55,.25),'mati8':lambda:ruang(tumpuk(1.6,*[(k8([q],.24,.25,7),i*.21,1) for i,q in enumerate([523,415,349,262,196])],(sub(.6,50),.84,.6)),.3,.15),
     'kena8':lambda:tumpuk(.26,(der8(.2,9,200,6000,17),0,1),(sw8(420,90,.16,.5),0,.8)),'ledak8':lambda:ruang(tumpuk(1.9,(der8(1.6,16,60,4200,2.6),0,1.2),(sub(1.2,38),0,1.1),(der8(.5,5,900,9000,9),.02,.6)),.6,.3),
     'geram8':lambda:(lambda t:np.tanh(2.2*sum(np.sin(2*np.pi*np.cumsum(72+16*np.sin(2*np.pi*13*t)-30*t)/SR*k)/k for k in range(1,12)))*np.sin(np.pi*t/.6)**.6*.7)(tv(.6)),
     'langkahM':lambda:tumpuk(.3,(sub(.26,62),0,.9),(kayu(120,.8,.14),0,.7)),'tapak8':lambda:tumpuk(.1,(kayu(330+60*R.random(),.7,.06),0,.8),(der8(.05,6,600,5000,60),0,.4)),'blokB':lambda:kayu(230+190*R.random(),1,.14),
     'peti8':lambda:tumpuk(1.2,(gesekan(.45,300,2400,38,.8),0,.8),(k8([392,494,587,784],.7,.25,5),.32,.7)),'tombol8':lambda:tumpuk(.09,(klik(.003,1200,9000),0,1),(kayu(520+120*R.random(),.6,.06),.004,.8)),'uap8':lambda:bp(nz(.75),2500,11000)*np.exp(-tv(.75)*3.4)*np.clip(tv(.75)*30,0,1)})
    lv.update({'koin8':.3,'pilih8':.24,'tik8':.2,'lompat8':.24,'lempar8':.2,'naik8':.3,'jatuh8':.26,'mati8':.42,'kena8':.42,'ledak8':.75,'geram8':.36,'langkahM':.6,'tapak8':.3,'blokB':.42,'peti8':.4,'tombol8':.36,'uap8':.2})
    b.update({'batuGo':lambda:ruang(batu(.94+.12*R.random()),.25,.2),'servo':servo,'servoTurun':lambda:servo(.36,560,230),'lemas':lemas,'pegas':pegas,'las':las,'besiP':besiP,'taiko3':lambda:ruang(tumpuk(1.0,(taiko(),0,1),(kayu(150,.5,.2),0,.4)),.7,.3,1800),'gong':lambda:ruang(modal([98,147,233,311,466,622,880],[1.6,1.9,2.4,3,4,5.5,8],[1,.8,.7,.5,.4,.25,.15],2.6),.8,.3),'kayuPutar':kayuPutar,'blok':lambda:ruang(tumpuk(.8,(taiko(1,58),0,1),(kayu(84,1.2,.4),0,.8),(klik(.006,400,5000),0,.6)),.5,.25,3000)})
    lv.update({'batuGo':.5,'servo':.2,'servoTurun':.2,'lemas':.42,'pegas':.36,'las':.26,'besiP':.36,'taiko3':.7,'gong':.5,'kayuPutar':.5,'blok':.85})
    for n,g in b.items():BANK[n]=(lambda g=g:(lambda y:y/np.abs(y).max())(np.asarray(g(),float)));LV[n]=lv[n]
if CU.get('mutu')==2:B3()
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'bunyi.py'),encoding='utf-8').read(),'bunyi.py','exec'))
for n in L2:
    if n not in BANK:BANK[n]=lambda n=n:(lambda y:y/np.abs(y).max())(np.asarray(B2(n)(),float))
    LV.setdefault(n,L2[n])
AMB=Bus()                                     # suasana tempat, sangat pelan di belakang
def burung(l):
    o=np.zeros(int(l*SR))
    for k in range(int(l*.9)):
        q=tv(.13);h=2600+R.random()*1500;o[(i:=int(R.random()*(len(o)-3*len(q)))):i+len(q)]+=np.sin(2*np.pi*np.cumsum(h*(1+.18*np.sin(2*np.pi*17*q)))/SR)*np.sin(np.pi*q/.13)
    return o*.5+bp(nz(l),200,900,1)[:len(o)]*.12
if CU.get('ambien'):                          # rekaman kerumunan 9 detik, ujungnya disambung halus lalu diulang
    GM=gumam(9.5);x_=int(.5*SR);w_=np.linspace(0,1,x_)[:,None];GM[:x_]=GM[:x_]*w_+GM[-x_:]*(1-w_);GM=GM[:-x_]
def AMB4(q,l):                                # bunyi 'Suasana tempat' diulang dengan ujung saling menimpa, jadi tidak ada jeda
    y=np.asarray(B4[q][0](),float);y=y if y.ndim==2 else st(y);n=int(l*SR);d=max(1,len(y)-int(.8*SR));o=np.zeros((n+len(y),2))
    for i in range(0,n,d):o[i:i+len(y)]+=y
    return o[:n]*.033/np.sqrt((y**2).mean())
for n,a,b,g in CU.get('ambien',[]):
    l=max(.5,b-a);y=AMB4(n,l) if n in B4 else {'pabrik':lambda:(lambda t:st(sum(np.sin(2*np.pi*h*t+k)/(k+1) for k,h in enumerate([49.7,99.6,149,201]))*.022*(1+.2*np.sin(2*np.pi*.7*t))+bp(nz(l+.1),120,1100,1)[:len(t)]*.035)+tumpuk(l+.6,*[(modal([410,930,1510,2440],[9,12,17,24],[1,.7,.5,.3],.5),R.random()*max(.1,l-.5),.01+.02*R.random()) for _ in range(int(l*1.1)+1)])[:len(t),None]*np.array([[.8,1.1]]))(tv(l)),'orang':lambda:np.tile(GM,(int(l*SR/len(GM))+1,1))[:int(l*SR)]*.085,'siang':lambda:st(burung(l),.3)*.05,'malam':lambda:st(jangkrik(l)*.055+bp(nz(l),200,700,1)[:int(l*SR)]*.02,-.4)}[n]();e=np.clip(np.arange(len(y))/SR/.5,0,1)*np.clip((len(y)-np.arange(len(y)))/SR/.5,0,1);AMB.add(y*e[:,None],a,g)
for n,t,g,p in CU['cues']:fx.add(BANK[n](),t-(.2 if n=='whip' else 0),g*LV.get(n,.55),p)
# ---------------- mix
ir=np.stack([R.normal(size=int(.9*SR)),R.normal(size=int(.9*SR))],1)*np.exp(-tv(.9)*6.5)[:,None];ir/=np.sqrt((ir**2).sum(0))
rev=lambda x,w:x+w*np.stack([fftconvolve(x[:,c],ir[:,c])[:len(x)] for c in(0,1)],1)
wrap=lambda x:np.concatenate([x[:SR]+x[N:N+SR],x[SR:N]])                              # ekor musik nyambung ke awal (loop)
m,s=wrap(rev(mus.x,.16)),rev(fx.x,.1)[:N]
raw=subprocess.run(['ffmpeg','-v','error','-i',DR+'/vo.wav','-af','highpass=f=85,equalizer=f=220:t=q:w=1:g=-2,equalizer=f=3400:t=q:w=1:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=6:release=90:makeup=2','-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout
v=np.frombuffer(raw,np.float32).astype(float);v=np.pad(v,(0,max(0,N-len(v))))[:N]
rms=lambda x:np.sqrt((x[np.abs(x)>1e-3]**2).mean())
v*=.16/rms(v) if np.abs(v).max()>1e-3 else 0;env=np.sqrt(f(v**2,'low',5,1).clip(0));duck=1-.62*np.clip(env/.09,0,1)
m*=(.098 if 'ambien' in CU else .115)/rms(m)
if CU.get('mutu')==2:s=np.tanh(s*.95)*.8+AMB.x[:N]*.8
elif 'ambien' in CU:s=np.tanh(s*1.05)*.72+AMB.x[:N]*.7
else:s*=.55/np.abs(s).max()*1.5
mix=v[:,None]+m*duck[:,None]+s*(1-.3*np.clip(env/.09,0,1))[:,None]
np.abs(v).max()<=1e-3 and v.__setitem__(slice(0,9),2e-3);print('rms vo %.3f musik %.3f sfx %.3f'%(rms(v),rms(m*duck[:,None]),rms(s)))
os.makedirs(DR+'/out',exist_ok=True)
def ff(args,x):return subprocess.run(['ffmpeg','-y','-v','info','-f','f32le','-ac','2','-ar',str(SR),'-i','-',*args],input=x.astype(np.float32).tobytes(),capture_output=True).stderr.decode(errors='ignore')
def lufs(x):return float(ff(['-af','ebur128','-f','null','-'],x).rsplit('I:',1)[1].split('LUFS')[0])
for _ in range(4):
    mix*=10**((-14-lufs(mix))/20);mix=np.where(np.abs(mix)>.6,np.sign(mix)*(.6+.32*np.tanh((np.abs(mix)-.6)/.32)),mix)
mix=dsp.limit(mix,-1.3);mix*=10**((-14.1-lufs(mix))/20);mix[:720]*=np.linspace(0,1,720)[:,None]**2   # awal dihaluskan 15 ms: tepi mendadak di detik 0 jadi klik keras setelah dikompres AAC
ff(['-c:a','pcm_s16le',DR+'/out/mix.wav'],mix);ff(['-c:a','pcm_s16le',DR+'/out/music.wav'],m)
print(subprocess.run('ffmpeg -hide_banner -i '+DR+'/out/mix.wav -af ebur128=peak=true -f null - 2>&1',shell=True,capture_output=True,text=True).stdout[-420:])
