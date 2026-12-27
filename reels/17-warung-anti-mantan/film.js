// REEL 17: "Bikin warung yang mantanmu nggak boleh masuk." Bangun benteng sampai kelewatan -> friction di warung sungguhan -> dibuang satu-satu.
import {S,THREE,X,W,H,PI,sin,cos,at,end,wd,clamp,lerp,prog,io,out,inn,ease,suasana,surya,sorot,isi,L1,L2,L3,tanah,putar,cue,kitar,EZ,tulis,kartu,muncul,INK,OR} from '/film/sinema.js';
import {MUL,DUDUK,langkah} from '/film/manusia.js';
import {T,HJ,MR,qr} from '/film/benda.js';
import {F,sh,K,lengkung,pop,jatuh,cap,jd,judul,taruh,gratis,penutup} from '/film/bantu.js';
import * as U from './dunia.js';
const {W0,WR,Z1,Z2,buka,lava,air,papanM,MENU,pagar,PX,ZP,meteran,laser,pintu,buaya,koper,geprek,gulung,standee,poster,palu,tali,uang,pena,bimo,samar,mantan,pacar,tamu,kacu,topiP,hitam,hpX,pad,tgT,tgB,jariT,jariM,asap,bara,percik,debu,tetes,cinta}=U,w=wd;
const min=Math.min,max=Math.max,abs=Math.abs,exp=Math.exp,floor=Math.floor,ZT=(Z1+Z2)/2,D_=75.63;
// ---------- layar
const kot=(x,a,b,c,d,r,f)=>{x.fillStyle=f;x.beginPath();x.roundRect(a,b,c,d,r);x.fill()},LY={};
LY.scan=x=>{x.fillStyle='#14161f';x.fillRect(0,0,780,1640);kot(x,130,430,520,520,24,'#fffdf8');qr(x,175,475,430,51);x.strokeStyle='#ffb03a';x.lineWidth=16;x.lineCap='round';for(const[a,b,c,d]of[[90,390,1,1],[690,390,-1,1],[90,990,1,-1],[690,990,-1,-1]]){x.beginPath();x.moveTo(a+90*c,b);x.lineTo(a,b);x.lineTo(a,b+90*d);x.stroke()}T(x,'Arahkan ke kode',390,1180,52,'#fff',{w:700})};
const menu=(p)=>x=>{x.fillStyle='#fff';x.fillRect(0,0,780,1640);T(x,'12.30',110,60,38,INK);x.fillStyle=OR;x.fillRect(0,100,780,250);T(x,'Warung Bimo',60,175,52,'#fff',{al:'left'});T(x,'Meja 4',60,270,92,'#fff',{al:'left'});MENU.forEach(([a,b],i)=>{const y=400+i*220,o=i===1&&p;kot(x,40,y,700,195,28,'#f5f3ee');x.fillStyle=['#e3a92c','#d8541c','#d8a860','#a8541a'][i];x.beginPath();x.arc(140,y+98,66,0,7);x.fill();T(x,a,235,y+66,52,INK,{al:'left'});T(x,b,235,y+134,46,'#6b7080',{al:'left',w:700});kot(x,610,y+52,100,90,24,o?HJ:OR);T(x,o?p+'':'+',660,y+100,64,'#fff')});kot(x,40,1420,700,150,36,p?OR:'#d9d6cf');T(x,p?`Pesan  Rp${p*15}.000`:'Pilih dulu ya',390,1497,56,'#fff')};
LY.menu=menu(0);LY.pilih=menu(1);LY.dua=menu(2);
const tabM=k=>{if(pad.k===k)return;pad.k=k;pad.t.redraw(x=>{x.fillStyle='#fff';x.fillRect(0,0,1400,980);x.fillStyle=INK;x.fillRect(0,0,1400,130);T(x,'Pesanan masuk',50,68,64,'#fff',{al:'left'});if(k){kot(x,50,180,1300,400,36,'#fdeee4');x.strokeStyle=OR;x.lineWidth=10;x.beginPath();x.roundRect(50,180,1300,400,36);x.stroke();T(x,'MEJA 4',100,285,130,OR,{al:'left'});T(x,k===2?'2 Ayam geprek':'1 Ayam geprek',100,455,100,INK,{al:'left'});T(x,k===2?'Rp30.000':'Rp15.000',1290,455,88,HJ,{al:'right'});T(x,'Baru',1290,285,64,HJ,{al:'right'})}})};
// ---------- panggung
const orang=[bimo,samar,mantan,pacar,...tamu],lepas=[...pagar,meteran,laser,pintu,...buaya,koper,geprek,gulung,standee,poster,palu,pena,hpX,pad,tgT,tgB,jariT,jariM,...uang];
const kabut=(c,d)=>{S.fog.color.set(c);S.fog.density=d};
const mulai=(r,mood)=>{for(const p of orang)p.root.visible=false;for(const g of lepas)g.visible=false;for(const m of tali)m.visible=m.l.visible=false;W0.visible=r===0;WR.visible=r===1;tanah.visible=false;for(const q of[bara,percik,debu,tetes,cinta])q.m.visible=false;asap.mati();lava.visible=air.visible=false;kacu.visible=topiP.visible=false;hitam.visible=true;papanM.visible=true;papanM.position.set(1.25,0,-.75);papanM.rotation.y=-.2;suasana(mood);surya.target.position.set(r*40,0,.5);sorot.intensity=L1.intensity=L2.intensity=L3.intensity=0;sorot.penumbra=.7;sorot.decay=1.5;L1.distance=9;L2.distance=12;L3.distance=9;L1.color.set('#ffd8b0');L2.color.set('#6f8cff');L3.color.set('#ff6a20');buka(0);laser.set(0);poster.a.forEach((m,i)=>m.visible=i===1);poster.rotation.set(0,0,0);poster.scale.setScalar(1);for(const g of[geprek,koper,standee,gulung])g.scale.setScalar(1)};
// benteng senja: biru kehijauan, lampu hangat
let gl_=0;const malam=(t,o={})=>{gl_=1;mulai(0,'subuh');kabut('#27454f',.028);surya.position.set(-6,7.5,7);surya.color.set('#9fc4e6');surya.intensity=o.bulan??1.5;isi.intensity=.62;isi.color.set('#88b6c4');S.environmentIntensity=.34;L1.position.set(0,2.1,-.6);L1.color.set('#ffc07a');L1.intensity=11;L2.position.set(4.5,3.5,6);L2.color.set('#4fb0c8');L2.intensity=9;L2.distance=16;debu.m.visible=true;for(let i=0;i<70;i++)debu.set(i,((i*.731+.01*t*(1+i%3))%1)*9-4.5,.4+((i*.417+t*.02*(1+i%4))%1)*2.8,((i*.293)%1)*8-2,.35+.9*max(0,sin(t*1.7+i*2)))};
const siang=(t,o={})=>{gl_=0;mulai(0,'pagi');kabut('#dfeccf',.012);surya.position.set(-6,8,6.5);surya.intensity=3;isi.intensity=.7;S.environmentIntensity=.5;L1.position.set(0,2.2,-1);L1.color.set('#ffd9a0');L1.intensity=5;debu.m.visible=true;for(let i=0;i<70;i++)debu.set(i,((i*.731+.012*t*(1+i%3))%1)*7-3.5,.5+((i*.417+t*.012*(1+i%4))%1)*2,((i*.293)%1)*6-2,.4+.5*sin(t+i)**2)};
const ruangR=t=>{mulai(1,'malam');kabut('#0d0f16',.08);surya.position.set(36,6,3);surya.intensity=.25;isi.intensity=.22;S.environmentIntensity=.22;sorot.position.set(40.4,1.25,-.3);sorot.target.position.set(40,0,.08);sorot.angle=.95;sorot.intensity=3.6;L1.position.set(40.37,.5,-.38);L1.intensity=1.6;L1.distance=3};
const pg=(i,y=0,r=0,z=ZP)=>{const g=pagar[i];g.visible=true;g.position.set(PX(i),y,z);g.rotation.set(r,0,0)},pagarPenuh=()=>pagar.forEach((_,i)=>pg(i));
const airNyala=(t,y=-.27)=>{air.visible=true;air.set(t,y)},lavaNyala=(t,k=1)=>{lava.visible=true;lava.material.uniforms.t.value=t;lava.material.uniforms.k.value=k*(gl_?.5:.85);L3.position.set(0,.5,ZT);L3.intensity=(gl_?9:12)*k;L3.distance=8;bara.m.visible=true;for(let i=0;i<90;i++){const u=(t*(.22+.2*((i*.37)%1))+i*.137)%1;bara.set(i,((i*.618)%1)*9-4.5+.25*sin(t*2+i),-.2+2.6*u,ZT+((i*.379)%1-.5)*1.7,(1-u)*(.5+.8*((i*.71)%1))*k+.001)}asap.kolom(t,[0,.0,ZT],{n:16,naik:1.6,lebar:3.2,s0:.5,s1:1.7,o:.10*k,laju:.3})};
const benteng=(t,o={})=>{malam(t,o);buka(1);pagarPenuh();if(o.lava!==0)lavaNyala(t);if(o.laser!==0)laser.set(1);if(o.pintu!==0)pintu.set({p:[0,.02,-.55],mata:.8,look:[sin(t),0]})};
const Bm=(t,o={})=>bimo.set({x:0,z:-2.15,y:.12,ry:0,mulut:MUL.senyum,aL:[-.55,.1,-.9],aR:[-.55,.1,-.9],...o},t);
const Mt=(t,o={})=>{mantan.set({mulut:MUL.senyum,...o},t)},pramuka=()=>{kacu.visible=topiP.visible=true};
const riak=(t,t0,p,n=45,o=0)=>{tetes.m.visible=true;for(let i=0;i<n;i++){const q=t-t0-.05*((i*.37)%1),a=i*2.4,v=.6+1.1*((i*.618)%1),y=(2.6+2*((i*.41)%1))*q-4.9*q*q;tetes.set(i+o,p[0]+cos(a)*v*q,p[1]+y,p[2]+sin(a)*v*q*.8,q>0&&y>-.15?1:.001)}};
const debuJ=(t,t0,p,n=12,o=0,c='#d8c4a0',l=.7)=>{const u=(t-t0)/l;if(u<=0||u>=1)return;for(let i=0;i<n;i++){const a=i*6.283/n;asap.set(o+i,p[0]+cos(a)*(.3+1.0*out(u)),p[1]+.12+.25*u,p[2]+sin(a)*(.2+.6*out(u)),.35+.7*u,.5*(1-u),i,c)}};
const megang=(g,p,ry,rx,rz,l,s=1)=>{hpX.visible=true;hpX.layar(l,LY[l]);hpX.position.set(...p);hpX.rotation.set(rx,ry,rz);hpX.scale.setScalar(s);if(g){g.visible=true;g.position.copy(hpX.position);g.quaternion.copy(hpX.quaternion);g.scale.setScalar(s)}};
// ---------- tulisan
const balon=(t,s,x,y,a,b,z=76,ekor=1)=>muncul(t,x,y,a,b,()=>{X.font=`900 ${z}px Jakarta`;const u=X.measureText(s).width+90;kartu(-u/2,-z*.85,u,z*1.7,z*.6);X.fillStyle='#fff';X.beginPath();X.moveTo(ekor*20-26,z*.8);X.lineTo(ekor*70,z*1.45);X.lineTo(ekor*20+30,z*.8);X.fill();tulis(s,0,4,z,INK,{al:'center'})});
// ================= FILM
let a,b;
// 1. Bimo bangga di warungnya
a=0;b=w('hook','terus')-.06;
sh(a,b,(t,a,b)=>{malam(t);const e=pop(t,-.12);W0.scale.y=1;Bm(t,{x:0,z:-.35,y:0,mulut:MUL.grin,alis:.5,aL:[-.5,.15,-1.75],aR:[-.5,.15,-1.75],bob:.03*abs(sin(t*6)),ke:[.3,1.5,4],kuatKe:.7});debuJ(t,-.1,[0,0,.1],14)},K([0,{p:[.55,.75,2.6],l:[.02,1.35,-.6],f:42,fok:[0,1.4,-.3],ap:.4,roll:.1}],[b,{p:[-.35,1.3,3.7],l:[0,1.75,-1],f:44,fok:[0,1.4,-.3],ap:.35,roll:-.02},'rem']));
jd('Warung anti mantan',.0,w('hook','terus')-.1,{z:92,w:MR});
// 2. papan larangan dipalu, cap merah
a=b;b=w('hook','ini')-.1;const st=w('hook','nggak')+.02;
sh(a,b,(t,a,b)=>{malam(t);poster.visible=true;const k=exp(-max(0,t-st)*9)*(t>st)*sin((t-st)*50);poster.position.set(0,1.45,1.0);poster.rotation.set(.03*k,.06*k,.05*k);poster.a[1].visible=t>st;poster.a[0].visible=t<=st;if(t>st){const u=prog(t,st,st+.35);percik.m.visible=true;for(let i=0;i<80;i++){const q=i*2.4;percik.set(i,cos(q)*(.2+.75*u),1.45+sin(q)*(.2+.75*u)-.3*u*u,1.06+.3*u*((i*.37)%1),(1-u)*1.1+.001)}}Mt(t,{x:1.15,z:-.2,ry:-.35,mulut:MUL.kaget,mata:1.3,alis:1,ke:[0,1.45,1]});},K([a,{p:[.55,1.25,2.85],l:[.12,1.32,1.0],f:40,fok:[0,1.45,1.02],ap:.5,roll:.12}],[st,{p:[.12,1.36,2.75],l:[.03,1.34,1.0],f:40,fok:[0,1.45,1.02],ap:.5,roll:.02},'dorong'],[b,{p:[-.1,1.40,2.9],l:[.03,1.34,1.0],f:40,fok:[0,1.45,1.02],ap:.5,roll:-.03},'lurus']),{pindah:'sapu',arah:1,lama:.3});
// 3. meja rencana rahasia
a=b;b=at('pagar')-.12;
sh(a,b,(t,a,b)=>{ruangR(t);const u=prog(t,a+.1,b),x=40+lerp(-.3,.12,io(u)),z=.22+.03*sin(t*9);taruh(jariM,[x,.07,z],[1,.42,.45],.35,'jepit',1.25);pena.visible=true;pena.position.set(x,.008,z);pena.rotation.set(-.32,0,-.3)},K([a,{p:[40.5,1.35,1.35],l:[39.97,.02,.08],f:40,fok:[40,.02,.1],ap:.3,roll:-.2}],[b,{p:[39.88,1.12,1.02],l:[40,.02,.14],f:40,fok:[40,.02,.2],ap:.3,roll:.06},'halus']),{pindah:'putar',lama:.42});
// 4. pagar jatuh satu-satu
a=b;const TP=i=>w('pagar','pasang')-.05+abs(i-4)*.115+(i>4?.05:0);b=w('pagar','tiga')-.1;
sh(a,b,(t,a,b)=>{malam(t);Bm(t,{x:.0,z:.4,y:0,mulut:MUL.grin,aR:[-2.7,.2,-.3],tanganR:'tunjuk',ke:[0,2.5,4]});pagar.forEach((_,i)=>{const q=t-TP(i);if(q>-.3){pg(i,q<0?6*(-q/.3)**1.6:.05*exp(-q*12)*abs(sin(q*40)));debuJ(t,TP(i),[PX(i),0,ZP],7,i*7)}})},(t,a,b)=>{let g=0;pagar.forEach((_,i)=>{const q=t-TP(i);if(q>0)g+=exp(-q*13)});const u=EZ.halus(prog(t,a,b));return{p:[lerp(2.6,1.5,u),lerp(1.0,1.35,u),lerp(8.0,8.8,u)],l:[lerp(.3,.1,u),lerp(1.5,1.6,u),ZP-1],f:46,fok:[0,1.4,ZP],ap:.25,roll:lerp(-.1,.03,u),gc:.03*min(1.6,g)}},{pindah:'kilat',lama:.3});
// 5. tiga meter
a=b;b=w('pagar','tapi')-.1;
sh(a,b,(t,a,b)=>{malam(t);pagarPenuh();meteran.visible=true;const u=out(prog(t,a+.05,a+.45));meteran.scale.set(1,max(.01,u),1);meteran.position.set(.6,1.5*u,ZP+.14);Bm(t,{x:-.1,z:ZP+.9,y:0,ry:2.9,mulut:MUL.grin,aL:[-.4,.2,-1.6],aR:[-.4,.2,-1.6],ke:[.4,3,ZP]})},K([a,{p:[.5,.45,ZP+2.7],l:[.3,1.5,ZP],f:46,fok:[.6,1.6,ZP],ap:.3,roll:.14}],[b,{p:[.9,.35,ZP+3.0],l:[.3,1.95,ZP],f:48,fok:[.6,2.2,ZP],ap:.3,roll:-.02},'halus']),{pindah:'potong'});
jd('Pagar 3 meter',w('pagar','pagar')-.05,b,{z:104,w:INK});
// 6. mantan datang, anak pramuka
a=b;b=w('pagar','pramuka')-.12;
sh(a,b,(t,a,b)=>{malam(t);pagarPenuh();const u=prog(t,a,b-.35);Mt(t,{x:.1,z:lerp(9.5,7.3,u),ry:PI*0,...langkah((t-a)*8,.6*(1-prog(t,b-.5,b-.3))),mulut:MUL.senyum,alis:.3,ry:0,ke:[.3,1.4,12]});pramuka()},K([a,{p:[1.0,.6,11.0],l:[.1,1.1,8.4],f:42,fok:[.1,1.3,8.8],ap:.4,roll:-.1}],[b,{p:[.55,1.25,9.15],l:[.08,1.33,7.3],f:40,fok:[.1,1.4,7.45],ap:.45,roll:.0},'halus']),{pindah:'sapu',arah:-1});
a=b;b=w('pagar','dia')-.1;
sh(a,b,(t,a,b)=>{malam(t);pagarPenuh();Mt(t,{x:.1,z:7.3,ry:0,mulut:MUL.grin,alis:.7,aR:[-2.35,.55,-2.1],tanganR:'buka',aL:[0,.05,-.05],ke:[.2,1.4,12]});pramuka()},K([a,{p:[-.45,1.2,8.6],l:[.08,1.36,7.3],f:38,fok:[.1,1.42,7.45],ap:.5,roll:.12}],[b,{p:[-.1,1.34,8.35],l:[.08,1.38,7.3],f:36,fok:[.1,1.42,7.45],ap:.5,roll:0},'dorong']),{pindah:'potong'});
jd('Anak pramuka!',w('pagar','pramuka')-.05,b,{z:110,w:OR});
// 8. manjat
a=b;b=at('buaya')-.1;
sh(a,b,(t,a,b)=>{malam(t);pagarPenuh();const u=prog(t,a,b-.18),y=2.55*io(u),f=(t-a)*17,L=max(0,sin(f)),R=max(0,-sin(f));Mt(t,{x:0,y,z:ZP+.33,ry:PI,lean:.12,aL:[-2.5-.5*L,.15,-.5+.4*R],aR:[-2.5-.5*R,.15,-.5+.4*L],tanganL:'genggam',tanganR:'genggam',lL:[-1.2*L-.15,1.7*L+.2,.12],lR:[-1.2*R-.15,1.7*R+.2,.12],mulut:MUL.grin,hx:-.25});pramuka();Bm(t,{x:.7,z:2.6,y:0,ry:.0,mulut:MUL.kaget,mata:1.4,alis:1.3,ke:[0,3,ZP],aL:[-2.4,.5,-2.0],aR:[-2.4,.5,-2.0],tanganL:'buka',tanganR:'buka'})},K([a,{p:[1.7,.7,ZP+2.7],l:[.1,1.1,ZP],f:46,fok:[0,1.2,ZP],ap:.3,roll:.1}],[b,{p:[1.35,2.6,ZP+3.1],l:[.1,2.7,ZP],f:46,fok:[0,3,ZP],ap:.3,roll:-.08},'halus']),{pindah:'potong'});
// 9. gali parit
a=b;b=w('buaya','isi')-.1;const gl=w('buaya','gali')-.05;
sh(a,b,(t,a,b)=>{malam(t);const u=EZ.io(prog(t,gl,gl+.45));buka(u);const v=prog(t,gl+.35,b);airNyala(t,lerp(-1.15,-.27,out(v)));asap.kolom(t,[0,.05,ZT],{n:14,naik:.9,lebar:3.0,s0:.4,s1:1.2,o:.35*(1-v),laju:1.2});Bm(t,{x:-1.1,z:1.15,y:0,ry:.4,lean:.35*abs(sin(t*9)),aL:[-1.2,.1,-.5],aR:[-1.2-.6*sin(t*9),.1,-.5],mulut:MUL.ngeyel,ke:[0,0,ZT]})},K([a,{p:[2.6,1.5,6.4],l:[0,.3,2.0],f:46,fok:[0,.2,ZT],ap:.25,roll:.12}],[b,{p:[1.5,1.9,6.0],l:[-.2,.25,1.9],f:46,fok:[0,.2,ZT],ap:.25,roll:-.04},'halus']),{pindah:'kilat',lama:.28});
// 10. buaya muncul
a=b;b=w('buaya','eh')-.1;const by=w('buaya','buaya')-.08;
sh(a,b,(t,a,b)=>{malam(t);buka(1);airNyala(t);buaya.forEach((g,i)=>{const q=t-by-i*.13,u=clamp(q/.3),y=-.95+.95*out(u)*1.0-.12;g.set({p:[(i-1)*.95,y+.02*sin(t*3+i),ZT-.35+.15*(i%2)],r:[-.4*sin(u*PI)-.06,(1-i)*.12,0],s:1.15,buka:q>0?.38+.3*sin(q*13+i):0,ekor:.5*sin(t*6+i),mata:1.15,look:[0,.2]});if(i===1)riak(t,by,[0,-.15,ZT],90)});sorot.position.set(1.2,2.6,7);sorot.target.position.set(0,.3,ZT);sorot.angle=.6;sorot.intensity=26},K([a,{p:[.6,.75,6.9],l:[0,.25,ZT],f:40,fok:[0,.3,ZT+.4],ap:.35,roll:-.08}],[b,{p:[-.35,.55,5.9],l:[0,.28,ZT],f:42,fok:[0,.3,ZT+.6],ap:.4,roll:.06},'dorong']),{pindah:'potong'});
jd('Isi buaya',by,b+.05,{z:120,w:HJ});
// 11. ayam geprek
a=b;b=w('buaya','buayanya')-.12;
sh(a,b,(t,a,b)=>{malam(t);buka(1);airNyala(t);Mt(t,{x:.0,z:4.45,ry:PI*0+.0,mulut:MUL.grin,alis:.7,aL:[-.95,-.12,-1.0],aR:[-.95,-.12,-1.0],tanganL:'pegang',tanganR:'pegang',ke:[.2,1.2,8]});pramuka();const u=out(prog(t,a,a+.35));geprek.visible=true;geprek.position.set(0,lerp(.7,1.07,u),4.85);geprek.rotation.set(.25,.4*sin(t*2),0);geprek.scale.setScalar(1.5);asap.kolom(t,[0,1.2,4.85],{n:9,naik:.4,s0:.06,s1:.22,o:.3,lebar:.07});for(let i=0;i<70;i++){const q=(t*.6+i*.137)%1;percik.m.visible=true;percik.set(i,(.35+.2*q)*cos(i*2.4+t),1.15+(.3+.2*q)*sin(i*2.4+t),4.75,i<24?.6*sin(q*PI):.001)}sorot.position.set(.6,3,6.6);sorot.target.position.set(0,1.1,4.8);sorot.angle=.5;sorot.intensity=9},K([a,{p:[.45,1.35,6.25],l:[0,1.18,4.7],f:38,fok:[0,1.1,4.9],ap:.5,roll:.1}],[b,{p:[-.12,1.42,5.95],l:[0,1.22,4.7],f:38,fok:[0,1.1,4.9],ap:.5,roll:-.03},'halus']),{pindah:'sapu',arah:1});
jd('Bawa ayam geprek',w('buaya','bawa')-.05,b,{z:96,w:OR});
// 12. buaya jinak
a=b;b=at('lava')-.1;
sh(a,b,(t,a,b)=>{malam(t);buka(1);airNyala(t);buaya.forEach((g,i)=>{const k=i===1;g.set({p:[(i-1)*1.0,-.1+.05*abs(sin(t*7+i)),ZT+(k?.1:-.25)],r:[-.22,(1-i)*.5,.12*sin(t*7+i)],s:1.15,buka:.12+.1*abs(sin(t*9+i)),ekor:.9*sin(t*13+i),mata:.12})});Mt(t,{x:.62,z:4.3,ry:PI+.5,lean:.55,bob:-.18,lL:[-.7,1.0,.05],lR:[-.3,.8,.05],mulut:MUL.tawa,mata:.6,aR:[-1.45+.12*sin(t*9),-.15,-.35],tanganR:'buka',aL:[-.4,.1,-.8],ke:[0,.3,ZT+.6]});pramuka();cinta.m.visible=true;for(let i=0;i<20;i++){const q=(t*.55+i*.137)%1;cinta.set(i,(i%3-1)*.95+.2*sin(i*3+t*2),.35+1.1*q,ZT+.5,(1-q)*1.1)}},K([a,{p:[-1.6,1.0,5.6],l:[.1,.4,3.1],f:44,fok:[0,.35,3.3],ap:.35,roll:-.1}],[b,{p:[-.9,.95,6.1],l:[.18,.5,3.1],f:44,fok:[0,.35,3.3],ap:.35,roll:.04},'halus']),{pindah:'potong'});
jd('Malah jinak',w('buaya','malah')-.05,b,{z:110,w:MR});
// 13. air jadi lava, buaya kabur bawa koper
a=b;b=w('lava','tambahin')-.12;const lv=w('lava','ganti')-.1;
sh(a,b,(t,a,b)=>{malam(t);buka(1);const u=EZ.io(prog(t,lv,lv+.55));if(u<1){airNyala(t,-.23-.35*u);}if(t>lv-.1)lavaNyala(t,max(.4,u));buaya.forEach((g,i)=>{const s=lv-.45+i*.12,v=prog(t,s,b),f=t*17+i;g.set({p:[(i-1)*1.0+(t>s?(1.2+i*.3)*v*3.2:0),t<s?-.12:.03+.14*abs(sin(f)),lerp(ZT,.75,out(prog(t,s,s+.35)))],r:[0,lerp((1-i)*.2,PI/2,out(prog(t,s,s+.3))),.09*sin(f)],s:1.05,buka:t>s?.7:.1,ekor:.5*sin(f),mata:1.4})});koper.visible=true;const g=buaya[1];koper.position.set(g.position.x-.1,g.position.y+.42,g.position.z);koper.rotation.set(0,.0,.15*sin(t*17))},K([a,{p:[-1.9,1.5,6.2],l:[-.1,.25,2.0],f:46,fok:[0,.1,ZT],ap:.25,roll:.12}],[b,{p:[1.1,1.25,6.0],l:[.6,.22,2.0],f:46,fok:[.4,.1,ZT],ap:.25,roll:-.08},'halus']),{pindah:'zoom',lama:.36});
jd('Ganti LAVA',w('lava','lava')-.08,b+.05,{z:130,w:MR});
// 14. laser
a=b;b=w('lava','sama')-.06;
sh(a,b,(t,a,b)=>{malam(t,{bulan:.8});buka(1);lavaNyala(t);laser.set(prog(t,a+.12,b-.12));asap.kolom(t,[0,.0,.7],{n:10,mulai:16,naik:1.4,lebar:1.4,s0:.6,s1:1.4,o:.1,laju:.4});Bm(t,{x:.1,z:-.75,y:0,mulut:MUL.grin,alis:-.6,aL:[-.7,.1,-1.7],aR:[-.7,.1,-1.7],ke:[0,1.4,5]})},K([a,{p:[.95,.8,3.3],l:[-.05,1.05,.2],f:46,fok:[0,1.1,.7],ap:.3,roll:-.16}],[b,{p:[.1,1.1,3.0],l:[.05,1.1,.0],f:46,fok:[0,1.1,.7],ap:.3,roll:.02},'dorong']),{pindah:'potong'});
jd('+ laser',w('lava','laser')-.06,b,{z:124,w:MR});
// 15. pintu yang nanya
a=b;b=at('aman')-.1;const om=w('lava','kamu');
sh(a,b,(t,a,b)=>{malam(t);const e=out(prog(t,a,a+.3));const q=t>om&&t<end('lava')?abs(sin((t-om)*11)):.05;pintu.set({p:[0,.02-2.4*(1-e),1.0],mata:1.1,look:[.25*sin(t*2.2),-.15],mulut:q,ry:.05*sin(t*5)*(q>.1)});debuJ(t,a+.05,[0,0,1.1],14);sorot.position.set(.8,3.4,4.2);sorot.target.position.set(0,1.5,1);sorot.angle=.6;sorot.intensity=11},K([a,{p:[1.2,1.0,4.6],l:[0,1.5,1],f:46,fok:[0,1.6,1.2],ap:.35,roll:.1}],[om-.1,{p:[.35,1.35,4.1],l:[0,1.75,1],f:44,fok:[0,1.7,1.2],ap:.4,roll:.0},'rem'],[b,{p:[.0,1.55,3.3],l:[0,1.78,1],f:44,fok:[0,1.7,1.2],ap:.4,roll:-.04},'dorong']),{pindah:'potong'});
// 16. selesai: benteng dari atas
a=b;b=w('aman','nggak')-.1;
sh(a,b,(t)=>{benteng(t);Bm(t,{x:0,y:3.02,z:-1.7,mulut:MUL.tawa,aL:[-.4,.25,-1.7],aR:[-.4,.25,-1.7],alis:-.5,ke:[0,3,9]})},(t,a,b)=>{const u=EZ.halus(prog(t,a,b));return{p:kitar([0,1.4,1.2],lerp(9.5,8.4,u),lerp(-.75,.35,u),lerp(.55,.36,u)),l:[0,1.5,.9],f:48,fok:[0,1.5,1],ap:.12,roll:lerp(.12,-.02,u)}},{pindah:'putar',lama:.46});
jd('Selesai!',at('aman')-.04,b,{z:120,w:HJ});
a=b;b=at('sepi')-.1;
sh(a,b,(t,a,b)=>{benteng(t,{pintu:0});Bm(t,{x:0,y:3.02,z:-1.35,mulut:MUL.ngeyel,mata:.75,alis:-.7,aL:[-.4,.25,-1.7],aR:[-.4,.25,-1.7],roll:.04*sin(t*3),ke:[.4,4,9]});},K([a,{p:[.8,3.6,1.7],l:[0,4.25,-1.4],f:42,fok:[0,4.4,-1.3],ap:.4,roll:-.1}],[b,{p:[.1,3.95,1.3],l:[0,4.3,-1.4],f:42,fok:[0,4.4,-1.3],ap:.4,roll:.02},'halus']),{pindah:'potong'});
jd('Nggak mungkin masuk',w('aman','nggak')-.06,b,{z:88,w:INK});
// 18. kok sepi
a=b;b=w('sepi','ternyata')-.12;
sh(a,b,(t,a,b)=>{malam(t);L1.intensity=8;papanM.visible=false;Bm(t,{x:.1,z:-2.0,y:.12,mulut:MUL.ragu,alis:.5,mata:.7,lean:.3,hz:.18*sin(t*1.3),hy:.5*sin(t*1.1),aL:[-1.0,.1,-1.6],aR:[-1.2,-.1,-2.1],tanganR:'genggam'});gulung.visible=true;const u=prog(t,a,b),x=lerp(2.6,-1.9,u);gulung.position.set(x,.27+.22*abs(sin(t*6)),.55);gulung.rotation.z=(2.6-x)/.24;gulung.scale.setScalar(1.35);sorot.position.set(-1,3.4,4);sorot.target.position.set(0,.2,.5);sorot.angle=.55;sorot.intensity=16;debuJ(t,a+.9,[x+.2,0,.6],6)},K([a,{p:[1.2,1.05,4.4],l:[.1,.95,-1.2],f:44,fok:[.1,1.4,-1.8],ap:.4,roll:.05}],[b,{p:[.25,1.1,3.6],l:[.08,1.0,-1.4],f:44,fok:[.1,1.4,-1.8],ap:.4,roll:-.02},'lurus']),{pindah:'kupas',lama:.6});
jd('Kok sepi?',w('sepi','kok')-.05,b,{z:116,w:INK});
// 19. pembeli lain ketahan di luar
a=b;b=at('rem')-.12;
sh(a,b,(t,a,b)=>{benteng(t);tamu.forEach((p,i)=>p.set({x:[-1.25,-.4,.5,1.35][i],z:6.0+.35*(i%2),ry:PI+[.25,.1,-.1,-.3][i],mulut:[MUL.sedih,MUL.kaget,MUL.ragu,MUL.sedih][i],alis:1,mata:1.2,aL:i%2?[-2.2,.3,-.8+.3*sin(t*8)]:[-.3,.1,-.5],aR:i%2?[-.3,.1,-.5]:[-1.9,.3,-1.9],tanganR:'buka',tanganL:'buka',ke:[0,1.5,0],hz:.12*sin(t*2+i)},t));},K([a,{p:[2.4,2.2,10.6],l:[.1,1.35,4],f:46,fok:[0,1.4,6],ap:.25,roll:-.08}],[b,{p:[-.7,2.7,10.9],l:[0,1.3,3.6],f:46,fok:[0,1.4,6],ap:.25,roll:.04},'halus']),{pindah:'potong'});
jd('Pembeli lain juga!',w('sepi','pembeli')-.05,b,{z:98,w:MR});
// 20. warung biasa, siang
const jalan=(p,t,x0,x1,z,a,b,o={})=>{const u=prog(t,a,b);p.set({x:lerp(x0,x1,u),z,ry:x1>x0?PI/2:-PI/2,...langkah((t-a)*8,.6),mulut:MUL.senyum,...o},t)};
a=b;b=w('rem','punya')-.1;
sh(a,b,(t,a,b)=>{siang(t);Bm(t,{mulut:MUL.senyum,aR:[-2.4,.3,-.7+.3*sin(t*7)],tanganR:'buka'});jalan(tamu[0],t,-2.6,-.2,1.2,a-.6,b);jalan(tamu[1],t,2.8,.7,.75,a-.6,b)},K([a,{p:[-2.2,1.5,6.6],l:[.0,1.6,-1.2],f:48,fok:[0,1.3,0],ap:.2,roll:-.07}],[b,{p:[.4,1.45,5.4],l:[0,1.55,-1.2],f:46,fok:[0,1.3,0],ap:.25,roll:.03},'halus']),{pindah:'kupas',arah:-1,lama:.6});
// 21. lava yang nggak kelihatan
a=b;b=at('satu')-.1;const nk=w('rem','nggak');
sh(a,b,(t,a,b)=>{siang(t);const u=ease(t,a,a+.35)-ease(t,nk-.1,nk+.3);if(u>.02){buka(min(1,u*1.05));lavaNyala(t,u)}Bm(t,{mulut:MUL.senyum});tamu[0].set({x:-.1,z:4.35,ry:PI,mulut:MUL.kaget,mata:1.3,ke:[0,0,2.5],aL:[-1.2*u,.5,-.8],aR:[-1.2*u,.5,-.8],tanganL:'buka',tanganR:'buka',lean:-.12*u},t)},K([a,{p:[2.2,1.6,7.0],l:[0,.75,1.6],f:46,fok:[0,.6,3.4],ap:.25,roll:.1}],[b,{p:[.9,1.9,6.9],l:[0,.8,1.4],f:46,fok:[0,.6,3.4],ap:.25,roll:-.03},'halus']),{pindah:'potong'});
jd('Lava yang nggak kelihatan',w('rem','lava')-.05,b,{z:72,w:MR});
// 22. menu tanpa harga
a=b;b=w('satu','itu')-.1;
sh(a,b,(t,a,b)=>{siang(t);papanM.isi(0);papanM.position.set(0,0,.2);papanM.rotation.y=.0;tamu[0].set({x:-.62,z:.95,ry:PI-.55,mulut:MUL.ragu,alis:.8,hz:.2,ke:[0,.8,.2],aR:[-1.3,-.2,-2.1],tanganR:'tunjuk'},t);Bm(t)},K([a,{p:[.65,1.2,2.95],l:[.02,.70,.2],f:40,fok:[0,.8,.25],ap:.4,roll:.1}],[b,{p:[.18,1.0,2.35],l:[.02,.66,.2],f:40,fok:[0,.8,.25],ap:.4,roll:-.02},'dorong']),{pindah:'sapu',arah:1});
jd('Harganya mana?',w('satu','nggak')-.05,b,{z:100,w:MR});
// 23. itu parit: tanah kebuka
a=b;b=w('satu','orang')-.08;const pr=w('satu','parit')-.1;
sh(a,b,(t,a,b)=>{siang(t);const u=EZ.io(prog(t,pr-.1,pr+.18));buka(u);if(u>.1)airNyala(t,-.4);papanM.isi(0);papanM.position.set(.2,0,1.0);papanM.rotation.y=0;buaya[1].set({p:[-.55,-.95+.75*out(prog(t,pr+.1,pr+.4)),ZT],r:[-.3,.5,0],s:1,buka:.6+.4*sin(t*14),ekor:.4*sin(t*8),mata:1.1});if(t<pr+.05)buaya[1].visible=false;tamu[0].set({x:.45,z:4.15,ry:PI,mulut:MUL.kaget,mata:1.4,alis:1.3,ke:[0,0,2.6],aL:[-1.5,.7,-.9],aR:[-1.5,.7,-.9],tanganL:'buka',tanganR:'buka',lean:-.18*u},t);debuJ(t,pr,[0,0,ZT],14)},K([a,{p:[-1.8,1.7,6.6],l:[.5,.65,2.3],f:44,fok:[.2,.6,3],ap:.25,roll:-.1}],[b,{p:[-1.3,1.55,6.4],l:[.42,.6,2.4],f:44,fok:[.2,.6,3],ap:.25,roll:.02},'halus']),{pindah:'potong'});
jd('= parit',pr,b,{z:130,w:INK});
// 24. malu nanya, pergi
a=b;b=at('dua')-.08;const pg_=w('satu','terus');
sh(a,b,(t,a,b)=>{siang(t);papanM.isi(0);Bm(t,{ke:[.3,1.3,2],mulut:MUL.ragu});const k=ease(t,pg_-.05,pg_+.25),u=prog(t,pg_,b+.3);tamu[0].set({x:.15+.7*u,z:.6+2.6*u,ry:lerp(PI,.25,k),...(k>.2?langkah((t-pg_)*9,.7):{}),mulut:k>.5?MUL.datar:MUL.ragu,miring:.6,hx:.22,mata:.7,aL:[-.3,.05,-.5],aR:k<.5?[-1.5,-.1,-2.2]:[.2,.05,-.3],ke:k<.5?[.6,.2,0]:[1,.6,6]},t)},K([a,{p:[-.75,1.35,3.6],l:[.15,1.2,.3],f:40,fok:[.15,1.3,.7],ap:.4,roll:.06}],[b,{p:[-.2,1.3,5.6],l:[.55,1.12,1.4],f:42,fok:[.6,1.3,2.6],ap:.4,roll:-.04},'halus']),{pindah:'potong'});
// 25. manggil tiga kali
a=b;b=w('dua','itu')-.08;const pk=[w('dua','harus'),w('dua','manggil')+.12,w('dua','tiga')];
sh(a,b,(t,a,b)=>{siang(t);papanM.visible=false;const n=pk.filter(q=>t>q).length,g=n?exp(-(t-pk[n-1])*5):0;tamu[1].set({x:-.05,z:.75,ry:PI-.75,mulut:n&&g>.25?MUL.kaget:MUL.datar,alis:-.3*n,aR:[-2.75,.15,-.25+.5*sin(t*13)*(n>0)],tanganR:'buka',aL:[-.3,.1,-.6],bob:.05*g*n,lean:.08*n,ke:[-.3,1.5,-2]},t);Bm(t,{x:-.75,z:-2.6,ry:PI-.3,mulut:MUL.datar,aL:[-1.1,.1,-1],aR:[-1.1+.2*sin(t*8),.1,-1]})},K([a,{p:[1.65,1.35,2.2],l:[-.42,1.58,-.5],f:44,fok:[0,1.45,.7],ap:.4,roll:-.08}],[b,{p:[1.25,1.45,2.75],l:[-.36,1.64,-.6],f:44,fok:[0,1.45,.7],ap:.4,roll:.05},'halus']),{pindah:'sapu',arah:-1});
// 26. itu laser
a=b;b=w('dua','mau',1)-.08;
sh(a,b,(t,a,b)=>{siang(t);S.environmentIntensity=.35;surya.intensity=1.6;papanM.visible=false;laser.set(prog(t,w('dua','laser')-.2,w('dua','laser')+.12));tamu[1].set({x:.0,z:.42,ry:.1,mulut:MUL.kaget,mata:1.45,alis:1.4,aL:[-.1,1.0,-.1],aR:[-.1,1.0,-.1],tanganL:'buka',tanganR:'buka',ke:[.3*sin(t*7),.8,2]},t);Bm(t,{x:-.75,z:-2.6,ry:PI})},K([a,{p:[.7,.9,3.6],l:[0,1.05,.5],f:44,fok:[0,1.2,.6],ap:.35,roll:.12}],[b,{p:[-.1,1.15,3.3],l:[0,1.08,.5],f:44,fok:[0,1.2,.6],ap:.35,roll:-.03},'dorong']),{pindah:'potong'});
jd('= laser',w('dua','laser')-.08,b,{z:130,w:MR});
// 27. antre lagi, kasirnya buaya
a=b;b=w('dua','itu',1)-.08;
sh(a,b,(t,a,b)=>{siang(t);papanM.visible=false;[1,0,3,2].forEach((n,i)=>tamu[n].set({x:-.1+i*.42,z:-.75+i*.78,ry:PI+.25,mulut:MUL.datar,mata:.6,alis:-.3,hz:.15*sin(t*1.6+i),bob:-.03*abs(sin(t*2+i)),aL:[-.5,.1,-1.6],aR:[-.5,.1,-1.6],ke:[0,1.3,-2]},t));Bm(t,{x:-.9,z:-2.5,ry:PI-.5})},K([a,{p:[-1.6,1.55,3.2],l:[.35,1.1,.3],f:46,fok:[.3,1.2,.6],ap:.25,roll:.06}],[b,{p:[-1.25,1.75,4.2],l:[.4,1.1,.4],f:46,fok:[.3,1.2,.6],ap:.25,roll:-.05},'halus']),{pindah:'sapu',arah:1});
jd('Antre lagi?',w('dua','antre')-.05,b,{z:110,w:INK});
a=b;b=at('istilah')-.02;const kb=w('dua','buaya')-.1;
sh(a,b,(t,a,b)=>{siang(t);papanM.visible=false;const u=out(prog(t,kb-.2,kb+.15));buaya[0].set({p:[0,.25+.62*u,-2.35],r:[-.06,0,.03*sin(t*9)],s:1.15,buka:.2+.42*abs(sin((t-kb)*9)),ekor:.5*sin(t*7),mata:1.15,look:[0,-.3]});tamu[1].set({x:.55,z:-.35,ry:PI+.3,mulut:MUL.kaget,mata:1.4,lean:-.15,aL:[-1.6,.5,-1.6],aR:[-1.6,.5,-1.6],tanganL:'buka',tanganR:'buka',ke:[0,1.3,-2]},t)},K([a,{p:[-.7,1.55,1.5],l:[.05,1.25,-1.8],f:42,fok:[0,1.25,-1.6],ap:.4,roll:-.1}],[b,{p:[-.2,1.45,.7],l:[.03,1.3,-1.8],f:42,fok:[0,1.25,-1.6],ap:.4,roll:.04},'dorong']),{pindah:'potong'});
jd('= buaya',kb,b,{z:130,w:HJ});
// 29. ditarik tali karet
a=b;b=w('istilah','friction')-.12;
sh(a,b,(t,a,b)=>{siang(t);papanM.visible=false;const s=.10*sin(t*5),z=1.45+s;tamu[3].set({x:0,z,ry:PI,lean:.5,...langkah(t*11,.75),mulut:MUL.ngeyel,alis:-.8,mata:.9,aL:[-1.7,.15,-.2],aR:[-1.7,.15,-.2],tanganL:'buka',tanganR:'buka',ke:[0,1.3,-2]},t);Bm(t,{mulut:MUL.ragu,aL:[-1.6,.2,-.2],aR:[-1.6,.2,-.2],tanganL:'buka',tanganR:'buka',ke:[0,1,1]});[[-1.15,.6,3.7],[.1,1.95,3.9],[1.15,1.35,3.6]].forEach((p,i)=>{const e=out(prog(t,a+.25+i*.42,a+.45+i*.42));if(e>0){tali[i].set([0,.92,z+.1],[lerp(0,p[0],e),lerp(.92,p[1],e),lerp(z+.1,p[2],e)],.022+.004*sin(t*30+i));tali[i].l.scale.setScalar(e*.95);tali[i].l.position.lerp(new THREE.Vector3(...p),.02);tali[i].l.position.y+=.13;tali[i].l.lookAt(-.4,1.6,8)}});debu.m.visible=true;asap.kolom(t,[0,.02,z+.35],{n:10,naik:.25,lebar:.3,s0:.12,s1:.4,o:.35,laju:2,angin:.2})},K([a,{p:[-1.7,1.35,6.7],l:[0,1.05,1.8],f:44,fok:[0,1.1,2.4],ap:.22,roll:-.08}],[b,{p:[-.7,1.7,7.3],l:[0,1.1,1.8],f:44,fok:[0,1.1,2.6],ap:.2,roll:.03},'halus']),{pindah:'kilat',lama:.3});
// 30. friction = gesekan
a=b;b=at('cek')-.1;
sh(a,b,(t,a,b)=>{siang(t);papanM.visible=false;const s=.07*sin(t*9);tamu[1].set({x:0,z:1.2+s,ry:PI/2,lean:.42,...langkah(t*13,.8),mulut:MUL.ngeyel,alis:-.8,aL:[-1.5,.1,-.4],aR:[-1.5,.1,-.4]},t);percik.m.visible=true;for(let i=0;i<80;i++){const q=(t*2.6+i*.137)%1;percik.set(i,-.12-1.1*q*((i*.618)%1),.03+.55*q*((i*.37)%1)*2-.9*q*q,1.2+.3*((i*.71)%1-.5),(1-q)*1.2)}asap.kolom(t,[-.25,.02,1.2],{n:16,naik:.4,lebar:.2,s0:.15,s1:.6,o:.45,laju:2,angin:-1.2})},K([a,{p:[.8,.45,3.2],l:[-.05,.34,1.2],f:40,fok:[0,.25,1.3],ap:.35,roll:.12}],[b,{p:[.1,.55,3.7],l:[-.03,.55,1.2],f:42,fok:[0,.4,1.3],ap:.35,roll:-.03},'halus']),{pindah:'potong'});
jd('FRICTION',w('istilah','friction')-.06,b+.04,{z:150,w:MR});
// 31. nyamar jadi pembeli
const Sm=(t,o={})=>samar.set({mulut:MUL.datar,...o},t);
a=b;b=w('cek','hitung')-.12;
sh(a,b,(t,a,b)=>{siang(t);papanM.isi(0);const u=prog(t,a,b-.4),j=1-prog(t,b-.6,b-.35);Sm(t,{x:lerp(-1.4,.0,u),z:lerp(3.4,.55,u),ry:lerp(PI-.45,.25,ease(t,b-.75,b-.35)),...langkah((t-a)*8,.6*j+.01),lean:.12,mulut:t>b-.7?MUL.grin:MUL.datar,mata:t>b-.6?.8+.5*sin(t*16):1,alis:t>b-.7?1:-.2,aR:t>b-.7?[-1.6,-.15,-2.3]:[-.3,.05,-.5],tanganR:'jepit',ke:t>b-.7?[.2,1.4,5]:[0,1.3,-2]})},K([a,{p:[.9,1.2,5.4],l:[-.7,1.15,2.4],f:42,fok:[-1,1.3,3],ap:.35,roll:.08}],[b-.5,{p:[.35,1.35,2.9],l:[.0,1.35,.6],f:42,fok:[0,1.4,.6],ap:.4,roll:-.03},'halus'],[b,{p:[.25,1.4,2.4],l:[.0,1.4,.6],f:40,fok:[0,1.4,.6],ap:.4,roll:-.01},'dorong']),{pindah:'sapu',arah:1});
jd('Nyamar jadi pembeli',w('cek','coba')-.02,b,{z:86,w:INK});
// 32. hitung nunggu
a=b;b=at('qr')-.12;
sh(a,b,(t,a,b)=>{siang(t);papanM.visible=false;Sm(t,{x:-.05,z:.55,ry:PI/2+.75,mulut:MUL.sedih,mata:.55,alis:-.3,hz:.2*sin(t*1.8),aL:[-.4,.1,-1.7],aR:[-1.2,-.2,-2.2],tanganR:'genggam',ke:[.3,1.1,3]});surya.position.set(lerp(-7,7,prog(t,a,b)),7,6);Bm(t,{x:-.7,z:-2.6,ry:PI})},K([a,{p:[1.6,1.5,3.1],l:[0,1.3,.4],f:44,fok:[0,1.4,.6],ap:.4,roll:-.05}],[b,{p:[.9,1.4,2.7],l:[0,1.32,.4],f:42,fok:[0,1.4,.6],ap:.4,roll:.04},'halus']),{pindah:'potong'});
// 33. buang satu-satu
a=b;b=w('qr','harga')-.12;const BG=[a+.12,a+.42,a+.72,a+1.0];
sh(a,b,(t,a,b)=>{siang(t);papanM.isi(0);buka(1-EZ.io(prog(t,BG[3]-.05,BG[3]+.3)));if(t<BG[3]+.25)lavaNyala(t,1-prog(t,BG[3]-.1,BG[3]+.25));laser.set(1-prog(t,BG[1],BG[1]+.2));const f=(i,t0)=>max(0,t-t0);pagar.forEach((_,i)=>{const q=f(i,BG[0]+abs(i-4)*.03);pg(i,14*q*q,1.6*q*((i%2)-.5))});{const q=f(0,BG[2]);pintu.set({p:[2.5*q,.02+16*q*q,-.45],mata:1.4,mulut:.9,ry:3*q})}Bm(t,{x:-1.0,z:1.0,y:0,ry:.6,mulut:MUL.tawa,alis:.5,aR:[-2.4,.5,-.6+.5*sin(t*12)],aL:[-2.4,.5,-.6-.5*sin(t*12)],tanganL:'buka',tanganR:'buka',ke:[0,3,5]});BG.forEach((g,i)=>debuJ(t,g,[0,0,[ZP,.7,-.4,ZT][i]],14,i*14))},K([a,{p:[2.6,1.9,8.6],l:[0,1.6,1.4],f:48,fok:[0,1.4,2],ap:.15,roll:-.1}],[b,{p:[.8,2.0,7.4],l:[0,1.45,.6],f:48,fok:[0,1.4,1],ap:.18,roll:.03},'halus']),{pindah:'kilat',lama:.3});
jd('Buang satu-satu',w('qr','buang')-.05,b,{z:100,w:HJ});
// 34. harga kelihatan
a=b;b=w('qr','tinggal')-.1;const hr=w('qr','harga');
sh(a,b,(t,a,b)=>{siang(t);const n=min(4,floor((t-hr-.02)/.13)+1);papanM.isi(max(0,n));papanM.position.set(0,0,.2);papanM.rotation.y=.03*sin(t*30)*exp(-max(0,t-hr-.5)*6);Bm(t,{x:-.75,z:.0,y:0,ry:.5,mulut:MUL.grin,aR:[-1.1,-.3,-.7],tanganR:'tunjuk',ke:[0,.9,.3]})},K([a,{p:[-.45,1.1,2.85],l:[-.04,.70,.2],f:40,fok:[0,.8,.25],ap:.4,roll:-.09}],[b,{p:[.1,1.0,2.4],l:[-.02,.66,.2],f:40,fok:[0,.8,.25],ap:.4,roll:.02},'dorong']),{pindah:'potong'});
jd('Harga kelihatan',hr-.02,b,{z:98,w:HJ});
// 35. tinggal scan, tinggal pilih
const MJ=[2.35,.76,.28];
a=b;b=w('qr','nggak')-.1;const pl=w('qr','pilih');
sh(a,b,(t,a,b)=>{siang(t);standee.visible=true;standee.position.set(...MJ);standee.rotation.y=0;standee.scale.setScalar(1.15);const s=w('qr','scan')+.12;megang(tgB,[2.51+.003*sin(t*3),.95,.55],.08,-.12,-.03,t<s?'scan':t<pl+.06?'menu':'pilih',1.0);const e=ease(t,pl-.28,pl+.02)-ease(t,pl+.12,pl+.4);if(t>pl-.3)taruh(jariT,[2.555+.09*(1-e),.985-.06*(1-e),.565+.08*(1-e)],[.5,-.75,.45],.2,'tunjuk')},K([a,{p:[2.2,1.16,1.66],l:[2.43,.91,.33],f:36,fok:[2.4,.93,.38],ap:.35,roll:.08}],[pl-.3,{p:[2.42,1.1,1.5],l:[2.45,.92,.4],f:36,fok:[2.5,.95,.55],ap:.35,roll:-.02},'halus'],[b,{p:[2.5,1.07,1.34],l:[2.48,.93,.45],f:36,fok:[2.5,.95,.55],ap:.35,roll:.01},'dorong']),{pindah:'sapu',arah:-1});
jd('Tinggal scan',w('qr','tinggal')-.05,w('qr','tinggal',1)-.1,{z:104,w:OR});jd('Tinggal pilih',w('qr','tinggal',1)-.05,b,{z:104,w:OR});
// 36. pesanan masuk sendiri
a=b;b=at('paket')-.1;
sh(a,b,(t,a,b)=>{siang(t);papanM.isi(4);tabM(1);pad.visible=true;pad.position.set(0,1.27,-1.5);pad.rotation.set(-.2,0,.03*sin((t-a)*30)*exp(-(t-a)*5));Bm(t,{z:-2.3,mulut:MUL.grin,alis:.7,aR:[-1.9,.25,-1.6],tanganR:'buka',aL:[-.7,.12,-.9]})},K([a,{p:[.8,1.75,.2],l:[.0,1.5,-1.8],f:42,fok:[0,1.3,-1.5],ap:.35,roll:.08}],[b,{p:[.1,1.65,.0],l:[.0,1.47,-1.8],f:42,fok:[0,1.3,-1.5],ap:.35,roll:-.02},'dorong']),{pindah:'potong'});
jd('Nggak perlu manggil',w('qr','nggak')-.05,b,{z:86,w:HJ});
// 37. warung baru, lalu kartu
a=b;b=w('paket','paket')-.14;
const rameS=(t,o={})=>{siang(t);papanM.isi(4);duduk(tamu[0],t,-2.6,-.42,.1);duduk(tamu[1],t,2.6,-.42,-.1);standee.visible=true;standee.position.set(...MJ);standee.scale.setScalar(1.1)},duduk=(p,t,x,z,ry,o={})=>p.set({x,z,ry,...DUDUK,bob:-.36,mulut:MUL.senyum,aL:[-.75,.12,-1.1],aR:[-.95+.2*sin(t*4),.05,-1.4],...o},t);
sh(a,b,(t,a,b)=>{rameS(t);Bm(t,{x:0,z:.1,y:0,mulut:MUL.grin,omong:.6,aL:[-.6,.7,-.6],aR:[-.6,.7,-.6],tanganL:'buka',tanganR:'buka',ke:[0,1.5,6]})},K([a,{p:[-1.6,1.3,5.2],l:[0,1.65,-1],f:46,fok:[0,1.4,.1],ap:.25,roll:-.08}],[b,{p:[-.2,1.35,4.3],l:[0,1.6,-1],f:46,fok:[0,1.4,.1],ap:.25,roll:.02},'halus']),{pindah:'sapu',arah:1});
jd('Genfity Order',w('paket','genfity')-.05,b,{z:104,w:OR});
a=b;b=w('paket','buaya')-.14;
sh(a,b,(t)=>rameS(t),K([a,{p:[1.4,1.9,5.6],l:[0,1.3,-.6],f:48,fok:1,ap:.9,roll:.05}],[b,{p:[-.9,2,5.8],l:[0,1.3,-.6],f:48,fok:1,ap:.9,roll:-.03},'halus']),{pindah:'putar',lama:.44});
// 39. buaya nggak termasuk
a=b;b=at('akhir')-.12;
sh(a,b,(t,a,b)=>{siang(t);buaya[0].set({p:[0,.02+.02*abs(sin(t*5)),1.1],r:[0,.12*sin(t*2),0],s:1.25,buka:.06,ekor:.25*sin(t*3),mata:.72,look:[0,.55]});koper.visible=true;koper.position.set(.72,0,1.65);koper.rotation.set(0,-.4,0);koper.scale.setScalar(1.15)},K([a,{p:[-.75,.95,4.4],l:[.12,.22,1.6],f:42,fok:[0,.4,2.1],ap:.4,roll:-.08}],[b,{p:[.0,.8,4.15],l:[.12,.2,1.6],f:42,fok:[0,.4,2.1],ap:.4,roll:.02},'dorong']),{pindah:'kupas',arah:-1,lama:.55});
jd('Buaya nggak termasuk',a+.2,b,{z:82,w:HJ});
// 40. rame
const rame=(t,o={})=>{rameS(t);tamu[2].set({x:-.75,z:-.55,ry:PI-.2,mulut:MUL.tawa,ke:[0,1.4,-2],aR:[-1.3,.1,-1.2]},t);tamu[3].set({x:.75,z:-.35,ry:PI+.2,mulut:MUL.senyum,ke:[0,1.4,-2],aL:[-1.2,.1,-1.3]},t);tamu[0].set({x:-1.0,z:1.5,ry:.7,mulut:MUL.tawa,ke:[1.3,1.3,1.5],aR:[-1.2+.3*sin(t*6),.1,-1.2],aL:[-.4,.1,-.6]},t);tamu[1].set({x:1.0,z:1.35,ry:-.7,mulut:MUL.senyum,omong:.6,ke:[-1.3,1.2,1.5],aL:[-1.3,.1,-1.4],aR:[-.3,.1,-.5]},t)};
a=b;b=w('akhir','mantanmu')-.12;
sh(a,b,(t)=>{rame(t);Bm(t,{mulut:MUL.tawa,aR:[-1.4+.5*sin(t*9),.1,-1],aL:[-1.1,.1,-1.1]});asap.kolom(t,[-1.5,1.25,-1.8],{n:12,naik:.8,o:.3,s0:.1,s1:.4,lebar:.12})},K([a,{p:[2.7,2.0,7.0],l:[0,1.4,-.4],f:48,fok:[0,1.3,-.4],ap:.2,roll:.09}],[b,{p:[-.6,1.75,6.5],l:[0,1.5,-.4],f:46,fok:[0,1.3,-.4],ap:.22,roll:-.03},'halus']),{pindah:'zoom',lama:.36});
jd('Rame!',w('akhir','rame')-.06,b,{z:130,w:HJ});
// 41. mantan datang, gerak lambat
const dt=(t,a)=>{siang(t);kabut('#ffd9b0',.02);surya.position.set(3.5,5.5,1.5);surya.color.set('#ffc890');cinta.m.visible=true;for(let i=0;i<20;i++){const q=(t*.22+i*.137)%1;cinta.set(i,((i*.618)%1-.5)*2.6+.2*sin(t+i),2.6-2.2*q,6.2+((i*.37)%1),.8*sin(q*PI)+.01)}};
a=b;b=w('akhir','bawa')-.1;
sh(a,b,(t,a,b)=>{dt(t,a);Mt(t,{x:0,z:lerp(5.0,5.6,prog(t,a,b)),ry:0,...langkah((t-a)*3.6,.42),mulut:MUL.senyum,mata:.95,hy:.35*sin((t-a)*2.2),hz:.12*sin((t-a)*2.2),aR:[-1.4,.35,-2.1],tanganR:'buka',ke:[.2,1.5,12]})},K([a,{p:[.65,1.05,8.6],l:[0,1.25,5.3],f:36,fok:[0,1.4,5.3],ap:.55,roll:.09}],[b,{p:[-.12,1.3,8.0],l:[0,1.3,5.5],f:36,fok:[0,1.4,5.6],ap:.55,roll:-.02},'halus']),{pindah:'kupas',lama:.6});
jd('Mantanmu datang',w('akhir','mantanmu')-.04,b,{z:96,w:INK});
// 42. bawa pacar baru
a=b;b=w('akhir','pesan')-.1;const pc=w('akhir','pacar')-.05;
sh(a,b,(t,a,b)=>{dt(t,a);Mt(t,{x:-.26,z:5.6,ry:.1,mulut:MUL.grin,alis:.5,roll:.05,aL:[-.2,.1,-.5],aR:[-.3,.4,-1.1],ke:[0,1.45,12]});const e=out(prog(t,pc-.1,pc+.18));pacar.set({x:lerp(-.1,.34,e),z:5.35,ry:-.05,mulut:MUL.grin,alis:.8,aR:[-1.3*e,-.2,-1.9*e],tanganR:'tunjuk',aL:[-.2,.1,-.4],bob:.04*exp(-max(0,t-pc)*5)*sin((t-pc)*25),ke:[0,1.55,12]},t);percik.m.visible=t>pc;for(let i=0;i<80;i++){const u=prog(t,pc,pc+.55),q=i*2.4;percik.set(i,.36+cos(q)*(.2+.6*u),1.6+sin(q)*(.2+.6*u),5.5,i<40?(1-u)*.8+.001:.001)}},K([a,{p:[-.5,1.2,7.9],l:[-.1,1.38,5.5],f:38,fok:[-.2,1.45,5.7],ap:.5,roll:-.08}],[b,{p:[.15,1.36,7.55],l:[.05,1.42,5.5],f:38,fok:[.1,1.5,5.6],ap:.5,roll:.03},'halus']),{pindah:'sapu',arah:1});
jd('+ pacar barunya',pc,b,{z:100,w:MR});
// 43. pesan dua
a=b;b=at('cta')-.06;
sh(a,b,(t,a,b)=>{rameS(t);tamu[1].root.visible=false;const d=w('akhir','dua')-.05;megang(tgT,[2.51,.97,.55],.06,-.14,-.03,t<d?'pilih':'dua',1.05);Mt(t,{x:2.2,z:-.55,ry:.1,...DUDUK,bob:-.36,mulut:MUL.grin,ke:[2.5,1,.5]});pacar.set({x:2.85,z:-.55,ry:-.2,...DUDUK,bob:-.36,mulut:MUL.grin,ke:[2.5,1,.5]},t);const e=ease(t,d-.25,d)-ease(t,d+.1,d+.35);taruh(jariT,[2.555+.08*(1-e),1.0-.05*(1-e),.565+.07*(1-e)],[.5,-.75,.45],.2,'tunjuk');jariT.visible=false},K([a,{p:[2.2,1.2,1.5],l:[2.47,1.0,.3],f:38,fok:[2.5,.98,.55],ap:.35,roll:.07}],[b,{p:[2.5,1.12,1.28],l:[2.49,.995,.4],f:36,fok:[2.5,.98,.55],ap:.35,roll:-.01},'dorong']),{pindah:'potong'});
jd('Pesan DUA',w('akhir','dua')-.08,b,{z:120,w:OR});
// 44. senyum aja, itu omzet
a=b;b=w('cta','tandai')-.1;const oz=w('cta','omzet');
sh(a,b,(t,a,b)=>{siang(t);L1.intensity=2.2;papanM.visible=false;const k=sin(t*38)*.5;Bm(t,{x:0,z:-2.0,mulut:MUL.grin,mata:.95+.12*k*(t<oz),alis:t<oz?-.5+.2*k:.9,hz:.02*k,aL:[-.8,.1,-1.3],aR:[-.8,.1,-1.3],tanganL:'genggam',tanganR:'genggam',ke:[.1,1.45,4]});uang.forEach((m,i)=>{const q=t-oz+.1-i*.035;if(q<0)return;m.visible=true;const x=((i*.618)%1-.5)*1.9,y=2.6-1.25*q-.1*sin(q*5+i);m.position.set(x+.12*sin(q*4+i),max(1.03,y),-1.15-.5*((i*.37)%1));m.rotation.set(1.2*sin(q*3+i)*(y>1.03),2*q+i,.8*cos(q*3+i)*(y>1.03));if(y<=1.03)m.rotation.set(-PI/2,0,i)})},K([a,{p:[.35,1.5,-.1],l:[.0,1.52,-2],f:38,fok:[0,1.52,-1.85],ap:.5,roll:.06}],[oz-.1,{p:[.05,1.5,-.45],l:[0,1.52,-2],f:38,fok:[0,1.52,-1.85],ap:.5,roll:.0},'dorong'],[b,{p:[-.1,1.55,.55],l:[0,1.5,-2],f:42,fok:[0,1.52,-1.85],ap:.4,roll:-.03},'rem']),{pindah:'potong'});
jd('Itu omzet!',oz-.06,b,{z:124,w:HJ});
// 45. penutup
a=b;b=D_;
sh(a,b,(t,a,b)=>{siang(t);papanM.visible=false;const e=i=>.05*abs(sin(t*8+i)),l=(x,z,ry,o={})=>({x,z,ry,bob:e(x*3),mulut:x>0?MUL.tawa:MUL.grin,alis:.5,ke:[0,1.4,7],aR:[-2.5,.35,-.5+.35*sin(t*9+x)],tanganR:'buka',...o});bimo.set(l(0,.55,0,{aL:[-2.5,.35,-.5-.35*sin(t*9)],tanganL:'buka'}),t);Mt(t,l(-.72,.3,.15,{aR:[-.3,.1,-.5],aL:[-2.5,.35,-.5+.35*sin(t*9)],tanganL:'buka'}));pacar.set(l(.72,.3,-.15),t);tamu[0].set(l(-1.3,-.25,.25),t);tamu[1].set(l(1.32,-.25,-.25),t);buaya[0].set({p:[0,.03+.05*abs(sin(t*7)),1.35],r:[0,.15*sin(t*3),.05*sin(t*7)],s:1.0,buka:.25+.25*sin(t*6),ekor:.7*sin(t*11),mata:1.1,look:[0,.4]});koper.visible=false},K([a,{p:[1.5,1.1,5.6],l:[0,1.2,.2],f:46,fok:[0,1.2,.8],ap:.25,roll:.08}],[a+1.1,{p:[.1,1.35,6.5],l:[0,1.62,.1],f:46,fok:[0,1.2,.8],ap:.25,roll:0},'halus'],[b,{p:[-.1,1.4,6.8],l:[0,1.64,.1],f:46,fok:[0,1.2,.8],ap:.25,roll:0},'lurus']),{pindah:'zoom',lama:.36});
const kunci=/^(mantanmu|manjat|buaya|jinak|lava|laser|sepi|parit|friction|gesekan|nunggu|kelihatan|gratis|rame|omzet|dua|order\.genfity\.com)$/i;
//BUNYI
{const C=(n,t,g=1,p=0)=>cue(n,t,g,p),TR=w('hook','terus')-.06,LV=[w('lava','tambahin')-.12,w('lava','sama')-.06];
 C('tempel',.02,.8);C('angin3',.02,.5,-.3);C('pegas',.3,.5);C('sapu3',TR-.2,.6,.4);C('ketukKeras',TR+.12,1,.2);C('ketukKeras',TR+.42,1,.2);C('hantam',st,.8);C('tolak',st+.02,.9);C('kagetan',st+.1,.6,.4);
 C('putar3',w('hook','ini')-.35,.7);C('gesekPena',w('hook','ini')+.1,1.1);C('kertasBanyak',w('hook','ini'),.4);
 C('angin3',TP(4)-.35,.7);for(let i=0;i<9;i++)C('pagarB',TP(i),1.05-.06*abs(i-4),(i-4)*.18);C('naik3',w('pagar','tiga')-.1,.6);C('rolling',w('pagar','tiga')-.05,.6,.3);C('besiP',w('pagar','meter'),.7,.4);
 C('sapu3',w('pagar','tapi')-.3,.6,-.4);C('langkah3',w('pagar','tapi')+.05,1);C('gong',w('pagar','anak')-.05,.55);C('denting8',w('pagar','pramuka')-.02,.8);for(let i=0;i<8;i++)C('besiP',w('pagar','dia')-.05+i*.19,.42,-.3+(i%2)*.6);C('kagetan',w('pagar','manjat')+.1,.7,.3);
 C('sapu3',at('buaya')-.28,.6);C('tanahB',gl,1.25);C('airIsi',gl+.4,1);C('byur',by,1.3);for(let i=0;i<3;i++){C('caplok',by+.2+i*.13,1.1,-.5+i*.5);C('caplok',by+.62+i*.1,.7,.4-i*.4)}
 C('sapu3',w('buaya','eh')-.3,.6,.4);C('tumis3',w('buaya','bawa'),.5);C('denting8',w('buaya','ayam')-.05,.9);C('lemas',w('buaya','buayanya')-.05,.7);for(let i=0;i<5;i++)C('telan',w('buaya','buayanya')+.2+i*.2,.4,-.5+i*.25);C('naik3',w('buaya','jinak')-.35,.5);
 C('lavaS',lv,1.4);C('hantam',lv+.25,.6);for(let i=0;i<7;i++)C('caplok',lv+.1+i*.13,.32,-.2+i*.12);C('langkah3',lv,.9,.4);C('laci3',lv+.3,.4,.6);
 for(let i=0;i<10;i++)C('laserN',LV[0]+.12+i*.075,.75,-.6+(i%4)*.4);C('dengungHP',LV[0]+.5,.8);C('hantam',LV[1]+.02,1);C('batuS',LV[1]-.05,1);for(let i=0;i<6;i++)C('derit',om-.1+i*.21,.25);C('tolak',w('lava','nggak')-.02,.6);
 C('putar3',at('aman')-.4,.9);C('bayar3',at('aman')+.05,.7);C('taiko3',at('aman'),.8);C('saklar3',w('aman','masuk')-.04,.7);
 C('kelupas3',at('sepi')-.35,.7);C('krik',at('sepi')+.25,1.1,.4);C('gulungS',at('sepi')+.2,1);C('krik',at('sepi')+1.35,1,-.4);C('kagetan',w('sepi','ternyata'),.6);for(let i=0;i<4;i++)C('besiP',w('sepi','pembeli')+i*.27,.4,-.5+i*.33);C('tolak',w('sepi','nggak')-.03,.8);
 C('kelupas3',at('rem')-.4,.8);C('lavaS',w('rem','punya')-.1,.7);C('sapu3',w('rem','nggak')-.1,.6);C('koinSatu',w('rem','kelihatan'),.6);
 C('sapu3',at('satu')-.28,.6,-.4);for(let i=0;i<4;i++)C('umbi',w('satu','harganya')-.4+i*.14,.6,-.3+i*.2);C('tolak',w('satu','nggak')-.02,.8);C('tanahB',pr-.05,1);C('byur',pr+.15,.8);C('caplok',pr+.32,1.1,-.3);C('langkah3',pg_,1.1,.4);C('lemas',pg_+.1,.6);
 pk.forEach((q,i)=>{C('pegas',q-.03,.6+.2*i);C('ketukKeras',q-.02,.4+.2*i)});for(let i=0;i<5;i++)C('laserN',w('dua','laser')-.2+i*.06,.8,-.5+i*.25);C('hantam',w('dua','laser'),.5);
 C('sapu3',w('dua','mau')-.3,.6,.4);C('lemas',w('dua','lagi')-.02,.8);C('ketukKeras',kb-.12,.8);for(let i=0;i<4;i++)C('caplok',kb+.02+i*.17,1.15);
 C('angin3',at('istilah')-.3,.6);for(let i=0;i<3;i++)C('karetT',at('istilah')+.25+i*.42,1.1,[-.5,0,.5][i]);C('gesekS',at('istilah')+.7,.7);C('hantam',w('istilah','friction')-.05,1);C('gesekS',w('istilah','friction')+.1,1.2);C('gesekS',w('istilah','gesekan'),1.1);
 C('sapu3',at('cek')-.28,.6,.4);C('langkah3',at('cek')+.1,1,-.3);C('denting8',w('cek','sendiri')-.1,.7);[w('cek','hitung'),w('cek','kali'),w('cek','harus')].forEach((q,i)=>C('papan',q-.05,.9+.2*i));C('krik',w('cek','berapa'),.4,.5);
 C('angin3',BG[0]-.25,.8);C('pagarB',BG[0],.8);C('naik3',BG[0],.7);C('laserN',BG[1],1);C('servoTurun',BG[1],.9);C('hisap',BG[2]-.15,1);C('batuS',BG[2],.7);C('tanahB',BG[3],1);C('hantam',BG[3]+.3,.7);
 for(let i=0;i<4;i++)C('bip',hr+.02+i*.13,.5+.12*i,-.3+i*.2);C('bayar3',hr+.55,.6);C('sapu3',w('qr','tinggal')-.3,.5,-.4);C('jepret3',w('qr','scan')+.06,1);C('bip',w('qr','scan')+.14,1);C('ketik3',pl+.02,1.2);C('getar',w('qr','nggak')-.08,.5);C('bayar3',w('qr','nggak'),1);
 C('sapu3',at('paket')-.3,.6,.4);C('putar3',w('paket','paket')-.42,.6);C('ketukKeras',w('paket','gratis')-.05,1.1);C('bayar3',w('paket','gratis')+.05,.8);C('kelupas3',w('paket','buaya')-.4,.7);C('laciTutup',w('paket','buaya')+.15,.7,.4);C('caplok',w('paket','termasuk'),.9);
 C('angin3',at('akhir')-.35,.6);C('sorak3',w('akhir','rame')-.1,.9);C('wajan3',at('akhir')+.2,.5,-.4);C('kelupas3',w('akhir','mantanmu')-.4,.7);C('denting8',w('akhir','mantanmu')+.05,.8);C('sapu3',w('akhir','bawa')-.28,.6,.4);C('kagetan',pc+.05,1,.3);C('hantam',pc+.02,.5);C('ketik3',w('akhir','dua')-.05,1.3);C('bip',w('akhir','dua')+.02,.8);
 C('derit',at('cta')+.05,.5);C('derit',at('cta')+.45,.4);C('bayar3',oz-.05,1.1);C('koinUp',oz+.05,.9);C('kertasBanyak',oz+.1,.9);
 C('sorak3',w('cta','tandai')-.1,.7);for(let i=0;i<5;i++)C('pegas',w('cta','tandai')+i*.39,.45,-.4+i*.2);for(let i=0;i<12;i++)C('ketik3',w('cta','order')-.12+i*.085,.55);C('bayar3',w('cta','order')+1.0,1);C('caplok',w('cta','order')+1.6,.8);C('sorak3',w('cta','order')+1.15,.6)}
const atasT=t=>{judul(t);balon(t,'Kamu masih',W/2-40,350,om-.05,at('aman')-.14,84,0);if(t>w('lava','sayang')-.05)balon(t,'sayang nggak?',W/2+30,500,w('lava','sayang')-.05,at('aman')-.14,84);pk.forEach((q,i)=>cap(t,'MAS'+'!'.repeat(i+1),[300,760,540][i],[380,500,650][i],q-.03,w('dua','itu')-.1,MR,[-.1,.08,-.04][i],[80,100,130][i]));
 {const s=w('cek','hitung')-.05,e=at('qr')-.16;muncul(t,W/2,400,s,e,()=>{kartu(-330,-110,660,220,40);tulis('Nunggu',-280,-4,64,INK,{al:'left'});const n=t<w('cek','kali')?1:t<w('cek','harus')?2:3,q=[s,w('cek','kali'),w('cek','harus')][n-1];X.save();X.translate(190,0);const k=1+.5*exp(-(t-q)*9);X.scale(k,k);tulis(n+'x',0,8,150,MR,{al:'center'});X.restore()})}
 gratis(t,w('paket','paket')-.1,w('paket','gratis')-.12,w('paket','starter')+.1,w('paket','buaya')-.18);penutup(t,w('cta','mulai')-.75,w('cta','order')-.05)};
putar({c:Object.fromEntries(['pagar','buaya','lava','aman','sepi','rem','satu','dua','istilah','cek','qr','paket','akhir','cta'].map(k=>[k,at(k)-.12]).concat([['datang',w('akhir','mantanmu')-.12],['pesan',w('akhir','pesan')-.1]])),film:F,atas:atasT,bpm:104,kunci,mute:[[st-.3,st-.02],[by-.36,by-.02],[at('sepi')-.1,at('sepi')+.5],[w('istilah','friction')-.36,w('istilah','friction')-.06],[pc-.4,pc-.02],[at('cta')-.05,oz-.08]],
 suasanaBunyi:[['malam',0,at('sepi'),.7],['malam',at('sepi'),at('rem'),1.2],['orang',at('rem')-.1,at('istilah'),.8],['siang',at('istilah'),at('qr'),.7],['orang',at('qr'),at('akhir'),.6],['orang',at('akhir')-.1,w('akhir','mantanmu')-.1,1.3],['siang',w('akhir','mantanmu')-.1,w('akhir','pesan')-.1,.5],['orang',w('akhir','pesan')-.1,75.6,.9]],
 musik:[['misi','0','sepi'],['lesu','sepi','rem'],['jalan','rem','istilah'],['tegang','istilah','cek'],['detektif','cek','qr'],['pesta','qr','akhir'],['jalan','akhir','datang'],['rindu','datang','pesan'],['jalan','pesan','cta'],['pesta','cta','D']]});
