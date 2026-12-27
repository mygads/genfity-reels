// REEL 17 versi baru. Satu pulau mainan, SATU ambilan panjang: benteng tumbuh di depan mata. Kamera cuma meluncur pelan, nggak pernah miring, nggak ada transisi heboh.
import {S,THREE,X,W,H,PI,sin,cos,at,end,wd,clamp,lerp,prog,io,out,inn,suasana,surya,sorot,isi,L1,L2,L3,tanah,putar,cue,EZ,rel,kitar,tulis,kartu,muncul,INK,OR} from '/film/sinema.js';
import {HJ,MR} from '/film/benda.js';
import {F,sh,pop,jd,judul} from '/film/bantu.js';
import * as U from './dunia.js';
const {R1,R2,RP,R3,TA,AZ,DX,DZ,awanG,mataharI,urug,gali,air,lava,gelemb,WR,tuas,NP,pagar,mistar,buaya,bimo,mantan,pacar,tamu,larang,paha,hati,koper,laser,pintu,gulung,asap,bint}=U,w=wd;
const abs=Math.abs,exp=Math.exp,max=Math.max,min=Math.min,floor=Math.floor,D_=28.3;
const J=(r,a=AZ)=>[sin(a)*r,cos(a)*r];                                  // titik di pulau: jarak, sudut
const puls=(t,a,l=.16)=>t<a?0:t<a+l?out((t-a)/l):exp(-(t-a-l)*5);
const memantul=(t,a,k=.3,d=7,f=17)=>t<a?0:k*exp(-(t-a)*d)*cos((t-a)*f);   // gepeng lalu kembali
// lompat-lompat dari A ke B dalam n lompatan: gepeng waktu mendarat, memanjang waktu melayang
const lompat=(t,a,b,A,B,n=1,h=.4)=>{const u=clamp((t-a)/(b-a)),q=u*n,f=q-floor(min(q,n-1e-6)),k=u<=0||u>=1?0:f,s=(floor(min(q,n-1e-6))+k*k*(3-2*k))/n,jl=t<=a?0:t>=b?1:s,y=4*h*k*(1-k),sq=t<a?.0:t>=b?memantul(t,b,.2):(k<.12?.2*(1-k/.12):k>.9?.16*(k-.9)/.1:-.1*sin(k*PI));return{x:lerp(A[0],B[0],jl),z:lerp(A[2],B[2],jl),y:lerp(A[1],B[1],jl)+y,sq}};
const mulai=()=>{tanah.visible=false;for(const p of[bimo,mantan,pacar,...tamu,larang,...paha,...hati,koper,laser,pintu,gulung,mistar,...pagar,...buaya,air,lava,...gelemb])p.visible=false;asap.mati();for(let i=0;i<90;i++)bint.set(i,0,-9,0,.001);suasana('pagi');S.fog.density=0;surya.target.position.set(0,0,0);surya.position.set(-6,10.5,7.5);surya.color.set('#fff0d6');surya.intensity=2.7;isi.intensity=.95;isi.color.set('#e6f4ff');isi.groundColor.set('#ffe2bd');S.environmentIntensity=.55;sorot.intensity=L1.intensity=L2.intensity=L3.intensity=0;L1.distance=6;L1.decay=1.6};
const debu=(t,a,x,y,z,n=10,r=.5,i0=0,c='#fff6e6')=>{const q=(t-a)/.6;if(q<0||q>1)return;for(let i=0;i<n;i++){const A=i/n*PI*2+a,k=out(q)*r*(.7+.5*((i*.618)%1));asap.set(i0+i,x+cos(A)*k,y+.05+.22*q*((i*.37)%1+.4),z+sin(A)*k*.7,.16+.3*q,.75*(1-q)**1.5,i,c)}};
// ---------- WAKTU
const tl=w('hook','nggak')-.05,tk=w('pagar','pasang')-.05,tm3=w('pagar','tiga')-.05,tp=w('pagar','pramuka')-.05,tj=w('pagar','manjat')-.02,tg=w('buaya','gali')-.05,tb=w('buaya','buaya')-.05,ta=w('buaya','ayam')-.05,tt=w('buaya','geprek')+.1,tjn=w('buaya','jinak')-.1,tv=w('lava','ganti')-.05,tlv=w('lava','lava')-.08,ts=w('lava','laser')-.06,td=w('lava','pintu')-.06,tq=w('lava','kamu')-.05,te=at('aman')-.05,tse=at('sepi')-.05,to=w('sepi','ternyata')-.1;
const tarik=[tk,tg-.1,tb-.2,tv,ts-.12,td-.12];
// ---------- KAMERA: satu rel halus, tanpa potongan
const v3=new THREE.Vector3(),FV=26,kk=(c,d,az,el)=>({p:kitar(c,d,az,el),l:c,f:FV,fok:[c[0],c[1],c[2]],ap:.05,gy:0,roll:0,bloom:.12});
const REL=[[0,kk([.5,1.0,.5],16.5,.10,.30)],[1.6,kk([.75,1.0,.6],16.5,.10,.30),'halus'],[3.6,kk([.75,1.0,.6],16.2,.10,.30),'halus'],[5.0,kk([.45,.75,.4],20.5,.08,.36),'halus'],[6.5,kk([.45,.75,.4],20.5,.10,.36),'halus'],[7.5,kk([1.75,.75,1.9],13.5,.16,.30),'halus'],[8.8,kk([1.75,.8,1.9],13.2,.16,.30),'halus'],[9.9,kk([.95,.75,1.2],17,.12,.38),'halus'],[11.2,kk([.65,.15,1.4],17.5,.10,.52),'halus'],[12.3,kk([.75,.15,1.5],16.5,.10,.52),'halus'],[13.2,kk([.95,.3,1.6],15.2,.12,.48),'halus'],[15.4,kk([.9,.25,1.6],14.6,.12,.48),'halus'],[16.7,kk([.4,.45,.8],20.5,.08,.48),'halus'],[18.0,kk([.4,.55,.8],20.5,.08,.46),'halus'],[19.4,kk([0,1.15,.9],11.5,.05,.26),'halus'],[20.9,kk([0,1.12,.9],10.8,.05,.25),'halus'],[22.2,kk([.2,1.35,.4],21.5,.07,.34),'halus'],[24.2,kk([.2,1.3,.4],21.5,.07,.34),'halus'],[25.8,kk([.35,1.3,.7],20.5,.08,.34),'halus'],[27.0,kk([1.15,1.35,1.5],18,.12,.34),'halus'],[28.4,kk([1.2,1.35,1.55],17.4,.12,.34),'halus']];
// ---------- ISI
const BM=[.15,.08,-1.2];
const isiF=t=>{mulai();awanG.forEach((g,i)=>{g.position.x=g.dasar[0]+.12*sin(t*.5+i*2);g.rotation.z=.03*sin(t*.8+i)});mataharI.rotation.z=.15*t;
 // tuas
 const tr=max(0,...tarik.map(a=>puls(t,a)));tuas.set(tr);
 // BIMO
 if(t<4.05){const q=lompat(t,3.3,4.0,[-.75,0,1.15],BM,1,1.05),a=t<tl;bimo.set({...(t<3.3?{x:-.75,z:1.15,y:.12*abs(sin(t*6))*(t<1.5),sq:.06*sin(t*12)*(t<1.5)}:q),ry:t<3.3?.25+(t>1.6?.75*io(prog(t,1.6,1.85)):0)-(t>2.75?.75*io(prog(t,2.75,3.0)):0):0,m:t<1.5?'tawa':t<tl?'kaget':'senyum',alis:t>tl?1:0,aR:t<1.4?[2.6,.5+.35*sin(t*13)]:t>tl-.25&&t<2.7?[1.5,.1]:t>3.3?[2.4,.4]:[.3,.3],aL:t>3.3?[2.4,.4]:[.3,.3]},t)}
 else if(t<te-.15){const n=tr>.02;bimo.set({x:lerp(BM[0],-.28,io(prog(t,tk-.45,tk-.1))),y:BM[1]+.02,z:-.72+.0*t-(t<4.4?(4.4-t)*1.2:0),ry:t>td&&t<te?0:.3,lean:.12*tr,hx:.08,aR:[1.45-.75*tr,.35],aL:t>tb&&t<tb+.9?[2.7,.3]:[.4,.25],m:t>12.5&&t<15.6?'kaget':t>7&&t<9.9?'datar':n?'tawa':'senyum',alis:t>12.5&&t<15.6?1:t>15.6&&t<17?-1:0,hy:t>6.8&&t<16?.55:0,sq:.12*tr},t)}
 else{const q=lompat(t,te-.15,te+.45,[-.28,.1,-.72],[0,2.66,-.2],1,1.2),s=t>tse+.35;bimo.set({...q,ry:s?.35*sin((t-tse)*2.2)*(t<to):.0,sq:q.sq+(t>te+.5&&t<tse?.07*sin(t*13):0),y:q.y+(t>te+.5&&t<tse?.14*abs(sin(t*6.5)):0),aL:s?[.5,.15]:[2.8,.45+.2*sin(t*13)],aR:s?[2.1,-.5]:[2.8,.45-.2*sin(t*13)],m:t>to+.5?'kaget':s?'datar':'tawa',alis:s?1:0,hy:t>to+.4?.5:0,hx:t>to+.4?.2:0},t)}
 // MANTAN
 const P=(r,y=0)=>{const[x,z]=J(r);return[x,y,z]},hadap=-1.0;
 {let q=null;const hat=t>tp-.0;mantan.tp.visible=t>tp-.22;mantan.tp.position.y=.41+(t<tp?1.5*(1-prog(t,tp-.22,tp))**1:0);
 if(t<tl+.12)q={...lompat(t,1.35,tl+.1,P(6.4),P(3.3),3,.36),m:'senyum',aR:[2.3,.5+.3*sin(t*14)]};
 else if(t<4.2)q={...lompat(t,tl+.12,tl+.5,P(3.3),P(4.1),1,.22),m:t<tl+.9?'kaget':'datar',alis:t<tl+.9?1:-1,aL:t<tl+.6?[1.6,.9]:[.2,.2],aR:t<tl+.6?[1.6,.9]:[.2,.2],hy:t>tl+.9?.5:0};
 else if(t<8.72){const k=puls(t,tm3+.3);q={x:P(4.1)[0],z:P(4.1)[1+1],y:0,m:t>tp?'tawa':t>6.9?'senyum':'datar',hx:t<6.5?-.35*io(prog(t,5.0,5.5)):0,hy:.35,ry:t>6.6?.35*io(prog(t,6.6,6.95)):0,aR:t>tp+.15?[2.55,.35]:[.15,.15],aL:t>tp+.15?[.1,.15]:[.15,.15],sq:memantul(t,tp,.24),alis:t>6.9?.6:0}}
 else if(t<tg+.42){const n1=8.72+.0,u=t<tj+.02?lompat(t,8.72,tj,P(4.1),P(3.5),2,.14):lompat(t,tj+.04,tj+.72,P(3.5),P(RP,1.22),1,1.15);q={...u,putar:t>tj+.12?PI*2*io(prog(t,tj+.12,tj+.64)):0,m:'tawa',aL:[2.6,.5],aR:[2.6,.5]};if(t>tj+.8){q.aL=[.2,.9+.3*sin(t*12)];q.aR=[.2,.9+.3*sin(t*12+1)]}if(t>tj+.8){q.miring=.12*sin(t*13);q.m='kaget'}}
 else if(t<tlv+.05){const u={...lompat(t,0,.01,P(RP,1.22),P(RP,1.22)),sq:0};q={...u,m:t<ta-.3?'kaget':'tawa',alis:t<ta-.3?1:0,ry:.45,miring:t<ta-.3?.12*sin(t*15):.03*sin(t*5),aL:t<ta-.3?[.4,1.5+.3*sin(t*17)]:[.5,.5],aR:t<ta-.3?[.4,1.5+.3*cos(t*17)]:t<tt-.1?[2.4,.3]:t<tt+.45?[2.6-2.0*abs(sin((t-tt+.1)*9)),.2]:[.5,.6],hx:t>tt+.2?.3:0}}
 else if(t<te+3){const u=lompat(t,tlv+.05,tlv+.6,P(RP,1.22),P(4.5),1,.9);q={...u,m:t<tq?'kaget':t<te?'datar':'sedih',alis:t<tq?1:0,hx:t>te?.25:0,ry:t>te+.4?-1.2*io(prog(t,te+.4,te+.8)):0};if(t>te+.8){const v=lompat(t,te+.8,te+2.4,P(4.5),P(8.4),4,.25);q={...q,...v,ry:.9}}}
 if(q&&t>1.3)mantan.set({ry:hadap,...q,ry:hadap+(q.ry||0)},t)}
 if(t>te+2.4)mantan.visible=false;
 // papan larangan jatuh
 if(t>tl-.25&&t<4.75){const u=clamp((t-tl+.25)/.25),n=inn(prog(t,4.3,4.72)),[x,z]=J(2.45);larang.visible=true;larang.position.set(x,2.9*0+4.2*(1-u*u)+5*n,z);larang.rotation.set(0,.12,.10*exp(-max(0,t-tl)*5)*sin((t-tl)*24));larang.scale.setScalar(1);debu(t,tl,x,0,z,12,.6)}
 // pagar
 if(t>tk){pagar.forEach((g,i)=>{const d=abs(((g.th-AZ+PI*3)%(PI*2))-PI)/PI,q=t-tk-.12-d*1.0;if(q<0)return;const u=clamp(q/.2);g.visible=true;g.position.y=2.6*(1-u)**2*(1)-.0+(u>=1?.10*exp(-(q-.2)*10)*abs(sin((q-.2)*26)):0);g.scale.y=1-.14*exp(-max(0,q-.2)*11)*(u>=1)})}
 if(t>tm3-.2&&t<tg+.1){const u=clamp((t-tm3+.2)/.2)-0*t,nk=inn(prog(t,tg-.35,tg+.05)),[x,z]=J(3.3,-.35);mistar.visible=true;mistar.position.set(x,2.6*(1-u*u)+6*nk,z);mistar.rotation.set(0,-.1,.07*exp(-max(0,t-tm3)*5)*sin((t-tm3)*22));debu(t,tm3,x,0,z,8,.35,14)}
 // parit, air, buaya, lava
 gali(t,tg,.75);if(t>tg)for(let i=0;i<3;i++){const s=tg+.12+i*.16;[-1,1].forEach((e,k)=>{const[x,z]=J(2.58,AZ+e*(.2+i*.75));if(z>-.5)debu(t,s,x,-.05,z,6,.35,24+i*12+k*6,'#e7c9a2')})}
 if(t>tg+.1){air.visible=t<tlv+.75;air.position.y=lerp(-.52,-.1,io(prog(t,tg+.45,tb-.05)));air.alir(t)}
 if(t>tb-.3&&t<tlv+2.2){const ar=[-1.12,-.42,.42];buaya.forEach((g,i)=>{const s0=tb+i*.1,u=out(prog(t,s0-.05,s0+.35)),mk=t>tt&&t<tt+.75,jn=t>tt+.55,ph=AZ+ar[i]+.05*sin(t*1.1+i*2)*(t>tb+.6),hd=i===2?-1:1,lp=tv+.12+i*.1,[x,z]=J(2.58,ph);let y=lerp(-.95,-.225,u)+.012*sin(t*2.6+i*2)+.18*sin(clamp((t-s0)/.5)*PI);
  if(t<lp)g.set({p:[x,y,z],r:[-.10*u-.30*(jn||mk?1:0)*io(prog(t,tt,tt+.2))-.35*sin(clamp((t-s0)/.5)*PI),ph+hd*PI/2+hd*-.35*io(prog(t,12.4,12.9)),jn?.09*sin(t*8+i):0],s:.78,buka:t<s0+.7?.55:t>tt+.05+i*.12&&t<tt+.5+i*.12?.9:jn&&t<tt+1.0+i*.12?.25*abs(sin(t*16)):.04,ekor:(jn?.55:.25)*sin(t*(jn?11:3.4)+i),mata:jn&&t>tjn?.2:1.05});
  else{const e=[-1,1,1][i],q=prog(t,lp,lp+.5),r=lerp(2.58,4.7,q),[a,b]=J(r,ph+e*.25*q),v=max(0,t-lp-.5);g.set({p:[a+e*5.2*v,lerp(y,TA,q)+2.35*4*q*(1-q)*.8+(v>0?.12*abs(sin(v*22)):0),b],r:[q<1?lerp(-.7,.5,q):0,q<1?ph+hd*PI/2*(1-q)+e*PI/2*q:e*PI/2,0],s:.78,buka:.8,ekor:.6*sin(t*20),mata:1.25});if(i===1){koper.visible=true;koper.position.set(g.position.x-.1,g.position.y+.30,g.position.z);koper.rotation.set(0,.4,.2*sin(t*20))}debu(t,lp+.5,...[J(4.7,ph+e*.25)].flatMap(([m,n])=>[m,TA,n]),8,.45,i*8)}
  if(t<s0+.7&&t>s0-.05){const q=t-s0;for(let k=0;k<9;k++){const A=k*.7;asap.set(i*9+k,x+cos(A)*.45*q*1.6,-.05+1.7*q-3.6*q*q,z+sin(A)*.4*q*1.6,.10+.06*sin(k),q<.5?.95:.95*(1-(q-.5)*5),k,'#ffffff')}}})}
 if(t>ta-.05&&t<tt+.6)paha.forEach((g,i)=>{const s=tt+i*.12,q=clamp((t-s)/.34);if(q>=1)return;g.visible=true;const[x,z]=J(2.75,AZ+[-.92,-.2,.2][i]);if(q<=0){const u=pop(t,ta+i*.07);g.scale.setScalar(max(.001,u));mantan.updateMatrixWorld(true);mantan.L[1].tgn.getWorldPosition(v3);g.position.set(v3.x+(i-1)*.10,v3.y+.22-.03*abs(i-1),v3.z+.05);g.rotation.set(0,0,-(i-1)*.45)}else{g.scale.setScalar(1);{const[mx,mz]=J(RP);g.position.set(lerp(mx-.3,x,q),lerp(2.35,.15,q)+.5*4*q*(1-q),lerp(mz+.2,z,q))};g.rotation.set(q*9,0,q*6)}});
 if(t>tjn-.1&&t<tv+.3)hati.forEach((g,i)=>{const q=((t-tjn)*.75+i*.19)%1.2;if(q<0||q>1||t<tjn-.1+i*.08)return;const[x,z]=J(2.58,AZ+[-1.0,-.35,.4][i%3]);g.visible=true;g.position.set(x+.16*sin(q*5+i),.3+1.05*q,z+.1);g.rotation.y=.5*sin(t*3+i);g.scale.setScalar(1.5*sin(min(1,q*4)*PI/2)*(1-q**4))});
 if(t>tlv-.05){const u=io(prog(t,tlv-.05,tlv+.75));lava.visible=true;lava.alir(t);lava.position.y=lerp(-.5,-.085,u);air.position.y=lerp(-.1,-.6,u);const[x,z]=J(2.6,.3);L1.position.set(x,.35,z);L1.color.set('#ff7a2a');L1.intensity=9*u*(1+.12*sin(t*9));gelemb.forEach((m,i)=>{const q=(t*.55+i*.37)%1;if(u<1)return;m.visible=q<.8;m.position.set(sin(m.a)*m.r,-.1-.03+.03*q,cos(m.a)*m.r);m.scale.setScalar(.25+1.0*q)});if(t<tlv+1.1)for(let i=0;i<20;i++){const A=i/20*PI*2,q=prog(t,tlv,tlv+1.1);asap.set(38+i,sin(A)*2.58,.05+1.0*q,cos(A)*2.58,.3+.5*q,.7*(1-q)*(q>0),i,'#ffffff')}}
 // laser, pintu
 if(t>ts-.1){const u=pop(t,ts-.1);laser.visible=true;laser.scale.set(1,min(1.08,max(.01,u)),1);laser.sinar.forEach((m,i)=>{m.visible=t>ts+.12+i*.06;m.scale.x=m.scale.z=1+.35*sin(t*24+i*2)})}
 {const u=t<td-.05?0:min(1,out(prog(t,td-.05,td+.28))+.05*exp(-max(0,t-td-.28)*8)*sin((t-td-.28)*24));const kt=[...['kamu','masih','sayang','nggak'].map(k=>w('lava',k))].some(q=>t>q-.03&&t<q+.2);pintu.set(u,t>tq-.05&&t<tq+1.0?.35+.65*abs(sin((t-tq)*12)):.0,t,t<tq?.6:.15);debu(t,td+.2,0,0,1.1,10,.7,14)}
 // sepi: semak kering lewat di jalan, lalu pembeli mentok pagar
 if(t>tse+.1&&t<to+.6){const u=(t-tse-.1)/2.6,x=lerp(5.4,-5.4,u);gulung.visible=true;gulung.position.set(x,TA+.27+.4*abs(sin(u*13)),4.7);gulung.rotation.z=-x/.27;gulung.scale.setScalar(1.05)}
 tamu.forEach((p,i)=>{if(t<to-.35)return;const s=to-.35+i*.18,r=[3.78,4.42,5.05][i],e=[-.3,.32,-.25][i],q=lompat(t,s,s+1.0,P(8.2),P(r),4,.32),b=t>s+1.05,jt=b?.16*abs(sin((t-s)*7+i)):0;p.set({...q,x:q.x+e*DZ,z:q.z-e*DX,y:q.y+jt,ry:hadap-.15+(t>w('sepi','nggak')&&i!==0?.75:0),m:b?(i===0?'kaget':'sedih'):'senyum',alis:b?1:0,aL:b?[1.7+.3*sin(t*14),.25]:[.3,.3],aR:b?[1.7+.3*cos(t*14),.25]:[.3,.3]},t)});
};
F.push({a:0,isi:isiF,kam:t=>{const q=rel(t,REL);return{...q,f:q.f*1.14}}});
// ---------- TULISAN: sedikit, lurus, satu per gagasan
const Jd=(s,a,b,c)=>jd(s,a,b,{r:0,w:c,z:s.length>20?74:88});
Jd('Warung anti mantan',.12,tl-.12,OR);Jd('Mantan dilarang masuk',tl,3.85,MR);Jd('Pagar 3 meter',tm3-.02,6.6,INK);Jd('Eh, anak pramuka',tp,tj-.1,OR);Jd('Parit + buaya',tb,12.4,HJ);Jd('Disogok ayam geprek',ta,tjn-.15,OR);Jd('Buayanya jinak',tjn,15.7,MR);Jd('Ganti lava',tlv,ts-.1,MR);Jd('+ laser',ts,td-.08,MR);Jd('Selesai!',te+.1,w('aman','mantanmu')+.9,HJ);Jd('Kok sepi?',w('sepi','kok')-.05,to-.1,INK);Jd('Pembeli juga mentok!',w('sepi','pembeli')-.05,28.25,MR);
const balon=(t,s,a,b,x,y)=>muncul(t,x,y,a,b,()=>{const l=s.length*32+90;kartu(-l/2,-60,l,120,56);tulis(s,0,3,58,INK,{al:'center'})});
const atasT=t=>{judul(t);balon(t,'Kamu masih sayang nggak?',tq,te-.1,W/2,420)};
{const C=cue,l=(n,t0,m,d,g)=>{for(let i=0;i<m;i++)C(n,t0+i*d,g)};
l('tok',.25,3,.52,.35);l('tok',1.55,3,.28,.6);C('papan',tl,.9);C('pegas',tl+.08,.6);C('lempar8',3.32,.0);C('sapu3',3.35,.4);C('tok',4.0,.7);
tarik.forEach(q=>C('tuasK',q,.8));C('sapu3',4.3,.3);for(let i=0;i<14;i++)C('tangT',tk+.3+i*.072,.55-.02*i);C('papan',tm3,.7);C('kagetan',tp-.02,.25);C('pegas',tp,.5);l('tok',8.9,2,.17,.6);C('pegas',tj+.04,.8);C('sapu3',tj+.1,.5);C('tok',tj+.72,.9);
for(let i=0;i<8;i++)C('blokB',tg+.05+i*.07,.6);C('airIsi',tg+.45,.7);C('pegas',tg+.42,.6);[0,1,2].forEach(i=>C('byur',tb+i*.1,.7-.15*i));C('denting8',ta,.4);[0,1,2].forEach(i=>{C('lempar8',tt+i*.12,.25);C('caplok',tt+.34+i*.12,.8)});l('kriuk',tt+.55,2,.3,.4);C('denting8',tjn,.5);
[0,1,2].forEach(i=>{C('pegas',tv+.12+i*.1,.5);C('tok',tv+.62+i*.1,.6)});C('lavaS',tlv-.05,.9);C('apiNyala',tlv+.1,.6);C('laserN',ts+.08,.7);C('laserN',ts+.24,.5);C('batuS',td-.05,.7);l('krik',tq+.02,1,1,.0);C('pegas',te-.12,.6);C('tok',te+.45,.8);C('denting8',te+.05,.7);C('sorak3',te+.2,.3);l('tok',te+.95,4,.4,.3);
C('angin3',tse+.1,.6);C('krik',tse+.6,.7);l('tok',to-.2,11,.115,.45);l('tangT',to+.75,6,.21,.3)}
putar({c:{pagar:at('pagar')-.1,buaya:at('buaya')-.1,lava:at('lava')-.1,aman:te-.05,sepi:tse-.05,ternyata:to-.05},film:F,atas:atasT,bpm:112,kunci:/^(mantanmu|pagar|pramuka|manjat|parit|buaya|geprek|jinak|lava|laser|sayang|sepi)$/i,mute:[[tl-.2,tl-.02],[tb-.3,tb-.04],[tse-.05,tse+.6]],suasanaBunyi:[['siang',0,28.3,.5]],
musik:[['mainan','0','sepi'],['lesu','ternyata','D']]});
