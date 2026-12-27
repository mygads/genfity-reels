// REEL 09: "Kotak ini awalnya bukan buat pesan makan." Dokumenter: pabrik mobil Jepang -> papan Go -> kode QR -> meja warung soto.
// Sumber: qrcode.com/en/history (Denso Wave) dan spectrum.ieee.org (13 Nov 2020). Dibaca 26 Des 2026.
import {S,THREE,X,W,H,PI,sin,cos,at,end,wd,clamp,lerp,prog,io,out,inn,ease,deru,hal,suasana,surya,sorot,isi,L1,L2,L3,langit,tanah,putar,cue,kitar,EZ,tulis,kartu,muncul,INK,OR,tex} from '/film/sinema.js';
import {MUL,DUDUK,langkah} from '/film/manusia.js';
import {T,HJ,MR,qr,kePegang} from '/film/benda.js';
import {F,sh,K,lengkung,pop,jatuh,gelap,cap,jd,judul,taruh,gratis,penutup} from '/film/bantu.js';
import * as U from './dunia.js';
const {WP,WL,WQ,W1,kotakU,antre,label,titikLB,DUS,stikerQR,sabuk,lampuP,berkas,robot,mobil,alat,garisL,YM,PGo,papanGo,SEL,NG,POLA,batuH,batuP,selH,selP,selO,mangkuk,lembarK,lantaiK,lup,UQ,NQ,KQ,kotaH,kotaO,mataK,POJOK,balok,XB,palang,ubin,MEJA,mejaU,berdiri,soto,baki,kipas,pinN,catur,slamet,rini,adi,tamu,kerja,hara,hpS,hpX,pad,tgS,tgT,jariH,jariT,asap,debu,percik,kilau}=U,w=wd;
const min=Math.min,max=Math.max,abs=Math.abs,exp=Math.exp,floor=Math.floor;
// ---------- layar HP dan tablet
const LY={},lay=(k,f)=>LY[k]=f,L=(g,k)=>g.layar(k,LY[k]),kot=(x,a,b,c,d,r,f)=>{x.fillStyle=f;x.beginPath();x.roundRect(a,b,c,d,r);x.fill()},putih=x=>{x.fillStyle='#fff';x.fillRect(0,0,780,1640);T(x,'12.30',110,60,38,INK)};
lay('scan',x=>{x.fillStyle='#14161f';x.fillRect(0,0,780,1640);kot(x,130,430,520,520,24,'#fffdf8');qr(x,175,475,430,91);x.strokeStyle='#ffb03a';x.lineWidth=16;x.lineCap='round';for(const[a,b,c,d]of[[90,390,1,1],[690,390,-1,1],[90,990,1,-1],[690,990,-1,-1]]){x.beginPath();x.moveTo(a+90*c,b);x.lineTo(a,b);x.lineTo(a,b+90*d);x.stroke()}T(x,'Arahkan ke kode',390,1180,52,'#fff',{w:700})});
lay('goyang',x=>{LY.scan(x);kot(x,90,1090,600,180,40,MR);T(x,'Miring, puter lagi?',390,1182,54,'#fff')});
const kepala=(x,n)=>{x.fillStyle=OR;x.fillRect(0,100,780,250);T(x,'Soto Bu Rini',60,175,52,'#fff',{al:'left'});T(x,n,60,270,92,'#fff',{al:'left'})};
const MN=[['Soto ayam','Rp15.000','#e3a92c'],['Soto daging','Rp20.000','#a8622c'],['Es teh','Rp4.000','#a8541a'],['Kerupuk','Rp2.000','#f0d8a8']];
const menu=(p)=>x=>{putih(x);kepala(x,'Meja 7');MN.forEach(([a,b,c],i)=>{const y=400+i*220;kot(x,40,y,700,195,28,'#f5f3ee');x.fillStyle=c;x.beginPath();x.arc(140,y+98,66,0,7);x.fill();T(x,a,235,y+66,52,INK,{al:'left'});T(x,b,235,y+134,46,'#6b7080',{al:'left',w:700});const o=i===0&&p;kot(x,610,y+52,100,90,24,o?HJ:OR);T(x,o?'1':'+',660,y+100,64,'#fff')});kot(x,40,1420,700,150,36,p?OR:'#d9d6cf');T(x,p?'Pesan  Rp15.000':'Pilih dulu ya',390,1497,56,'#fff')};
lay('menu',menu(0));lay('pilih',menu(1));lay('kosongN',x=>{putih(x);kepala(x,'Meja ...')});
lay('terkirim',x=>{x.fillStyle=HJ;x.fillRect(0,0,780,1640);x.fillStyle='#fff';x.beginPath();x.arc(390,600,170,0,7);x.fill();x.strokeStyle=HJ;x.lineWidth=40;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(310,605);x.lineTo(370,665);x.lineTo(475,545);x.stroke();T(x,'Pesanan',390,900,110,'#fff');T(x,'masuk',390,1020,110,'#fff');T(x,'Meja 7',390,1190,74,'#fff',{w:700})});
lay('gagal',x=>{putih(x);x.fillStyle='#f3f0ea';x.beginPath();x.arc(390,560,190,0,7);x.fill();T(x,'?',390,580,260,MR);T(x,'Menunya',390,880,96,INK);T(x,'nggak ketemu',390,985,96,INK);T(x,'Ini papan catur, Pak.',390,1130,54,'#6b7080',{w:700})});
const tabM=(k)=>{if(pad.k===k)return;pad.k=k;pad.t.redraw(x=>{x.fillStyle='#fff';x.fillRect(0,0,1400,980);x.fillStyle=INK;x.fillRect(0,0,1400,130);T(x,'Pesanan masuk',50,68,64,'#fff',{al:'left'});kot(x,50,180,1300,360,36,k?'#fdeee4':'#f5f3ee');if(k){x.strokeStyle=OR;x.lineWidth=10;x.beginPath();x.roundRect(50,180,1300,360,36);x.stroke();T(x,'MEJA 7',100,280,130,OR,{al:'left'});T(x,'1 Soto ayam',100,430,84,INK,{al:'left'});T(x,'Baru',1290,280,64,HJ,{al:'right'})}[['Meja 3','2 Soto daging'],['Meja 12','1 Es teh, 1 Kerupuk']].forEach(([a,b],i)=>{const y=(k?590:200)+i*190;kot(x,50,y,1300,165,30,'#f5f3ee');T(x,a,100,y+84,64,INK,{al:'left'});T(x,b,430,y+84,56,'#6b7080',{al:'left',w:700})})})};
// ---------- panggung
const orang2=[slamet,rini,adi,tamu,...kerja,hara],lepas=[kotakU,...antre,...label,stikerQR,...robot,mobil,...mobil.bagian,alat.g,garisL,papanGo,...mangkuk,lantaiK,lup,...mataK,...balok,...ubin,mejaU,...berdiri,...soto,baki,...pinN,catur,hpX,pad,tgS,tgT,jariH,jariT];
const IN=[batuH,batuP,selH,selP,selO,...lembarK,kotaH,kotaO];
const X0={1:0,P:40,L:80,Q:120};
const mulai=(d,mood)=>{for(const p of orang2)p.root.visible=false;for(const g of lepas)g.visible=false;for(const i of IN)i.m.visible=false;W1.visible=d===1;WP.visible=d==='P';WL.visible=d==='L';WQ.visible=d==='Q';palang.visible=false;WQ.papan.visible=true;WQ.papan.rotation.y=0;WQ.lantai.material.color.set('#e9dfd0');tanah.visible=false;tanah.position.x=X0[d];hpS.visible=false;debu.m.visible=percik.m.visible=kilau.m.visible=false;asap.mati();surya.target.position.set(X0[d],0,0);suasana(mood);sorot.intensity=L1.intensity=L2.intensity=L3.intensity=0;sorot.penumbra=.7;sorot.decay=1.5;L1.distance=9;L2.distance=12;L3.distance=5;L3.color.set('#ff7a3c');L1.color.set('#ffd8b0');L2.color.set('#6f8cff');stikerQR.scale.setScalar(1);stikerQR.rotation.set(0,0,0);alat.set();alat.g.visible=false;mejaU.rotation.y=0};
const kabut=(c,d)=>{S.fog.color.set(c);S.fog.density=d};
const SX=.55;// laju sabuk m/dtk
const pabrik=(t,o={})=>{mulai('P','subuh');kabut('#8a7568',.035);surya.position.set(35,7,-9);surya.color.set('#ffc98a');surya.intensity=3.2;isi.intensity=.75;isi.color.set('#a9bccb');S.environmentIntensity=.55;const j=(o.diam??t)*SX;for(const k in sabuk)sabuk[k].offset.x=-j*.75;lampuP.forEach((g,i)=>g.rotation.z=.03*sin(t*1.3+i*2));berkas.forEach((b,i)=>b.material.uniforms.w.value=t*.7+i);sorot.position.set(40.3,3.3,1.6);sorot.target.position.set(40,.9,0);sorot.angle=.95;sorot.intensity=15;L2.position.set(43.5,2.6,2.5);L2.intensity=9;L2.color.set('#7fb4ff');L1.position.set(37,2.4,2.2);L1.intensity=6;debu.m.visible=true;for(let i=0;i<80;i++)debu.set(i,37+((i*.731+.02*t*(1+i%3))%1)*6,.6+((i*.417+t*.02*(1+i%4))%1)*3,-3+((i*.293)%1)*5,.5+.6*sin(t*1.6+i)**2);
 robot.forEach((g,i)=>{g.visible=true;g.position.set(i?42.5:37.6,0,-1.75);const q=t*1.5+i*2.2,a=.5+.5*sin(q);g.sendi((i?-.35:.35)+.5*sin(q*.5),(i?1:-1)*(.35+.3*a),(i?1:-1)*(1.2+.45*sin(q+1)),(i?1:-1)*(.9+.3*sin(q*1.3)))});percik.m.visible=true;for(let i=0;i<70;i++){const u=(t*1.7+i*.137)%1,k=floor(t*1.7+i*.137),on=sin(t*3.1)>.1,r=(i*.618+k*.37)%1;percik.set(i,42.9+(r-.5)*1.4*u,1.55+.9*u*(.4+r)-2.2*u*u,-3.0+.8*u*((i*.31)%1),on?(1-u)*1.1:.001)}
 kerja.forEach((p,i)=>p.set({x:i?41.5:38.3,z:-1.15+(i?-.1:0),ry:i?-.25:.3,aL:[-1.0+.25*sin(t*2.4+i),.1,-1.0],aR:[-1.1-.25*sin(t*2.4+i),.1,-.9],tanganL:'pegang',tanganR:'pegang',lean:.2,ke:[40,1.0,.1],mulut:MUL.datar},t));
 if(o.dus!==0)antre.forEach((g,i)=>{const x=((i*1.35+j)%9.45)-4.7;if(o.kosongTengah&&abs(x)<.95)return;g.visible=true;g.position.set(40+x,1.066,.02*sin(i));g.rotation.set(0,.06*sin(i*3),0)})};
const utama=(p=[40,1.066,0],ry=0,rx=0)=>{kotakU.visible=true;kotakU.position.set(...p);kotakU.rotation.set(rx,ry,0)},tL=i=>{const[a,b,c]=titikLB(i);return[kotakU.position.x+a,kotakU.position.y+b,kotakU.position.z+c]},tempelLB=(i,s=1,z=0)=>{const m=label[i],p=tL(i);m.visible=s>0;m.position.set(p[0],p[1],p[2]+z);m.rotation.set(0,0,-U.LB[i][2]);m.scale.setScalar(s||.001);return m};
const lab=(t,o={})=>{mulai('L','subuh');kabut('#6b4a38',.03);surya.position.set(86.5,4.6,1.4);surya.color.set('#ffb066');surya.intensity=o.senja??3.6;surya.target.position.set(80,.7,.1);isi.intensity=.55;isi.color.set('#ffe2c0');S.environmentIntensity=.5;L1.position.set(80.57,YM+.42,-.18);L1.intensity=1.5;L1.distance=3;L2.position.set(78.9,1.9,1.4);L2.intensity=3.2;L3.position.set(79.45,YM+.35,.1);L3.color.set('#4dff9a');L3.intensity=.25;debu.m.visible=true;for(let i=0;i<80;i++)debu.set(i,79+((i*.731+.01*t*(1+i%3))%1)*2.6,.8+((i*.417+t*.012*(1+i%4))%1)*1.6,-1+((i*.293)%1)*2.4,.28+.4*sin(t*1.2+i)**2);papanGo.visible=true;mangkuk.forEach(m=>m.visible=true);asap.kolom(t,[80.42,YM+.1,-.36],{n:6,naik:.3,s0:.03,s1:.14,o:.14,lebar:.04,angin:.05})};
// titik batu ke-k di papan
const tG=k=>[PGo[0]+(k%NG-9)*SEL,PGo[1]+.0047,PGo[2]+(floor(k/NG)-9)*SEL];
const URUT=[...Array(361).keys()].sort((a,b)=>{const f=k=>Math.hypot(k%19-9,floor(k/19)-9)+((k*7919)%97)/97*2.2;return f(a)-f(b)});
// n batu pertama sudah ada; batu ke-i jatuh pada waktu J(i)
const batu=(t,J)=>{batuH.m.visible=batuP.m.visible=true;URUT.forEach((k,i)=>{const a=J(i),y=t<a?-1:jatuh(t-a,.09),p=tG(k);(POLA[k]?batuH:batuP).set(k,y<0?[0,-60,0]:[p[0]+.0012*sin(k*3),p[1]+y,p[2]+.0012*cos(k*5)],[y>0?y*5:0,k,0]);(POLA[k]?batuP:batuH).set(k,[0,-60,0])})};
// batu berubah jadi kotak; u per sel. warna(k) -> 'o' bila menyala
const jadiSel=(t,U0,oren=()=>0,naik=()=>0)=>{for(const i of[batuH,batuP,selH,selP,selO])i.m.visible=true;for(let k=0;k<361;k++){const u=clamp(U0(k)),p=tG(k),h=POLA[k],s=u<=0?0:Math.min(1.15,out(u)*(1+.2*sin(u*PI))),y=PGo[1]+.006+naik(k),o=oren(k)&&h;(h?batuH:batuP).set(k,p,[0,k,0],1-hal(.1,.7,u));(h?batuP:batuH).set(k,[0,-60,0]);const P=[p[0],y,p[2]],z=[0,-60,0];selH.set(k,h&&!o?P:z,[0,0,0],s);selO.set(k,h&&o?P:z,[0,0,0],s);selP.set(k,h?z:P,[0,0,0],s)}};
// kota QR
const kota=(t,o={})=>{mulai('Q','pagi');kabut('#f1e2cf',.022);surya.position.set(114.5,8,5.5);surya.intensity=3.1;S.environmentIntensity=.55;L2.position.set(123,3,3);L2.color.set('#ffb27a');L2.intensity=7;const ph=o.putar||0;WQ.papan.rotation.y=ph;kotaH.m.visible=kotaO.m.visible=true;const c=cos(ph),s=sin(ph);for(let k=0;k<441;k++){const i=k%NQ,j=floor(k/NQ),m=(i<7&&j<7)||(i>13&&j<7)||(i<7&&j>13),v=KQ[k]&&!(m&&o.tanpaMata!==0),x=(i-10)*UQ,z=(j-10)*UQ,h=v?(o.tinggi?o.tinggi(i,j,k):.22+.32*((k*.618)%1)):0,or=o.oren&&o.oren(i,j,k),P=[120+x*c+z*s,0,-x*s+z*c],n=[0,-60,0];kotaH.set(k,v&&!or&&h>.004?P:n,[0,ph,0],[1,max(h,.01),1]);kotaO.set(k,v&&or&&h>.004?P:n,[0,ph,0],[1,max(h,.01),1])}};
const mataP=(n,ph,y=0,s=1,o={})=>{const[a,b]=POJOK[n],x=(a+3-10)*UQ,z=(b+3-10)*UQ,g=mataK[n],c=cos(ph),d=sin(ph);g.visible=true;g.position.set(120+x*c+z*d,y,-x*d+z*c);g.rotation.set(0,ph,0);g.scale.set(s*(1+(o.peot||0)*.4),s*(1-(o.peot||0)),s*(1+(o.peot||0)*.4));g.e.forEach((e,i)=>{e.rotation.set(-(o.ly||0),(o.lx||0)-ph,0);e.position.z=.17;e.scale.setScalar(o.mata||1)})};
const koranB=(t)=>{mulai('Q','subuh');WQ.visible=false;kabut('#5b4a42',.05);surya.position.set(114,6,4);surya.target.position.set(120,0,0);surya.intensity=2.2;S.environmentIntensity=.4;isi.intensity=.5;sorot.position.set(120.6,3.4,1.6);sorot.target.position.set(120,0,.1);sorot.angle=.75;sorot.intensity=15;L2.position.set(117.5,1.6,-1.5);L2.intensity=7;gelap();lantaiK.visible=true;lantaiK.position.set(120,0,0);lantaiK.scale.setScalar(4)};
// warung
const warung=(t,o={})=>{mulai(1,'pagi');kabut('#f0dcbc',.02);surya.position.set(-7.5,5.2,3.5);surya.target.position.set(0,.6,0);surya.intensity=1.2;isi.intensity=.95;isi.color.set('#fff1dc');S.environmentIntensity=.6;sorot.position.set(-.9,3.1,2.6);sorot.target.position.set(.1,.7,-.1);sorot.color?.set('#ffe2b8');sorot.angle=1.0;sorot.intensity=18;L1.position.set(1.6,2.7,1.6);L1.intensity=8;L2.position.set(-2.6,2.3,-1);L2.color.set('#ffd9a0');L2.intensity=7;L3.position.set(.5,1.6,-1.9);L3.color.set('#ffb050');L3.intensity=3.5;kipas.rotation.y=t*5;asap.kolom(t,[.35,1.12,-2.45],{n:12,naik:1.0,o:.2,s0:.14,s1:.55});MEJA.forEach(([x,z],i)=>{berdiri[i].visible=true;berdiri[i].position.set(x+(i?.02:-.02),.77,z+(i?.0:-.02));berdiri[i].rotation.set(0,i?.2*sin(i*2):0,0);berdiri[i].scale.setScalar(i?1:1.15)});mejaU.visible=true;debu.m.visible=true;for(let i=0;i<80;i++)debu.set(i,((i*.731+.012*t*(1+i%3))%1)*5-2.5,.8+((i*.417+t*.012*(1+i%4))%1)*1.9,((i*.293)%1)*4-2,.4+.5*sin(t*1.2+i)**2)};
const uapS=(t,p,q=12)=>asap.kolom(t,[p[0],p[1]+.09,p[2]],{n:10,mulai:q,naik:.34,s0:.05,s1:.2,o:.2,lebar:.06,angin:.05});
const buRini=(t,o={})=>rini.set({x:-.25,z:-1.75,ry:.05,mulut:MUL.senyum,aL:[-.8+.1*sin(t*2),.1,-1],aR:[-.9-.1*sin(t*2),.1,-1],...o},t);
const duduk=(p,t,x,z,ry,o={})=>p.set({x,z,ry,...DUDUK,bob:-.36,aL:[-.75,.12,-1.1],aR:[-.75,.12,-1.1],...o},t);
const megang=(g,p,ry,rx,rz,layar,s=1)=>{hpX.visible=true;L(hpX,layar);hpX.position.set(...p);hpX.rotation.set(rx,ry,rz);hpX.scale.setScalar(s);if(g){g.visible=true;g.position.copy(hpX.position);g.quaternion.copy(hpX.quaternion);g.scale.setScalar(s)}};
// ---------- tulisan
const pil=(t,s,a,b,y=1330)=>muncul(t,W/2,y,a,b,()=>{X.font='700 34px Jakarta';const u=X.measureText(s).width+60;X.fillStyle='rgba(20,22,44,.8)';X.beginPath();X.roundRect(-u/2,-32,u,64,32);X.fill();tulis(s,0,2,34,'#fff',{al:'center',w:700})});
// ================= FILM
let a,b;
const SB=[-.02,.77,-.02],QC=[-.02,.915,-.02];
// 1. standee di meja soto, HP datang
a=0;b=w('hook','tapi')-.1;
sh(a,b,(t,a,b)=>{warung(t);soto[0].visible=true;soto[0].position.set(.24,.772,.16);uapS(t,[.24,.772,.16]);buRini(t,{aR:[-2.2,.3,-1+.25*sin(t*9)],tanganR:'buka',mulut:MUL.grin});const u=out(prog(t,.15,.7));megang(tgT,[.17+.35*(1-u)+.004*sin(t*3),.93+.003*sin(t*4),.30],.16,-.1,-.06+.3*(1-u),'scan',.9);garisL.visible=true;garisL.position.set(QC[0],QC[1]+.06*sin(t*5)-.005,.012);garisL.rotation.set(-.1,0,0);garisL.scale.set(.15,.004,1)},K([0,{p:[-.42,1.15,.95],l:[.02,.9,-.05],f:34,fok:[-.02,.91,0],ap:.6,roll:-.08}],[b,{p:[-.08,.97,.56],l:[.0,.91,-.02],f:34,fok:[-.02,.91,0],ap:.55,roll:.02},'dorong']));
jd('Bukan buat pesan makan?',.0,b+.05,{z:74,w:INK});
// 2. menyelam ke kotak pojok
a=b;b=w('hook','ngurus')-.05;
sh(a,b,(t,a,b)=>{warung(t);berdiri[0].rotation.y=0},K([a,{p:[.02,.98,.36],l:[-.05,.945,-.01],f:32,fok:[-.05,.94,0],ap:.4,roll:.1}],[b+.04,{p:[-.0645,.9395,.075],l:[-.0675,.936,-.01],f:30,fok:[-.06,.935,0],ap:.3,roll:-.5},'tarik']),{pindah:'potong'});
// 3. mobil dipreteli lalu menyatu
a=b;b=at('pabrik')-.16;const mb1=w('hook','mobil');
const preteli=(t,e,spin)=>{mobil.visible=true;mobil.position.set(40,.25+.0*e,.0);mobil.rotation.y=spin;mobil.badan.position.y=1.15*e;mobil.badan.rotation.z=.05*e*sin(t*3);mobil.roda.forEach((r,i)=>{r.position.set(r.pos[0]*(1+.25*e),r.pos[1]+.15*e*sin(t*3+i),r.pos[2]*(1+1.1*e));r.rotation.z=t*4});mobil.mesin.position.set(1.1+.55*e,.62+.55*e,0);mobil.mesin.rotation.y=e*t*2;mobil.bagian.forEach((g,i)=>{g.visible=e>.02;const q=i*2.4+t*1.3,r=(1.2+.55*((i*.37)%1))*e;g.position.set(40+r*cos(q)*1.15,.75+.35*e+.75*e*sin(i*1.7+t),r*sin(q));g.rotation.set(t*2+i,t*1.5+i*2,0);g.scale.setScalar(1.7*min(1,e*2))})};
sh(a,b,(t,a,b)=>{pabrik(t,{dus:0});const e=1-EZ.io(prog(t,mb1-.35,mb1+.12));preteli(t,e,-.75+.35*(t-a));const k=exp(-max(0,t-mb1-.1)*7)*(t>mb1+.1);mobil.scale.set(1+.03*k,1-.05*k,1+.03*k);for(let i=0;i<70;i++){const u=prog(t,mb1+.05,mb1+.7);if(i<50&&u>0)percik.set(i,40+2.0*cos(i*2.4)*(.6+u),.35+1.3*u*((i*.37)%1)-1.0*u*u,1.0*sin(i*2.4)*(.8+u),1.4*(1-u)+.001)}},K([a,{p:[42.4,1.15,4.6],l:[40.1,1.35,0],f:48,ap:.4,roll:.16}],[mb1,{p:[41.2,1.5,5.6],l:[40,1.12,0],f:46,ap:.4,roll:-.03},'rem'],[b,{p:[40.9,1.5,5.9],l:[40,1.05,0],f:46,ap:.4,roll:-.02},'lurus']),{pindah:'zoom',lama:.42});
jd('Onderdil mobil!',mb1-.1,b,{z:104,w:MR});
// 4. pabrik luas
a=b;b=w('pabrik','di')-.12;
sh(a,b,(t,a,b)=>pabrik(t),K([a,{p:[36.6,4.7,3.3],l:[41.5,2.6,-5],f:50,fok:7,ap:.35,roll:-.12}],[b,{p:[38.4,2.1,4.4],l:[40.5,1.35,-1.2],f:46,fok:[40,1.1,0],ap:.4,roll:.0},'halus']),{pindah:'kilat',lama:.3});
jd('Jepang, awal 1990-an',w('pabrik','awal')-.1,b+.8,{z:80,w:INK});
// 5. ikut kardus di sabuk
a=b;b=w('pabrik','ditempelin')-.12;
sh(a,b,(t,a,b)=>{pabrik(t,{kosongTengah:1});utama([39.5+SX*(t-a)*.9,1.066,0])},(t,a,b)=>{const x=39.5+SX*(t-a)*.9,u=prog(t,a,b);return{p:[x+lerp(1.5,.7,u),lerp(.98,1.12,u),lerp(1.05,1.75,u)],l:[x-.02,1.08,0],f:42,fok:[x,1.07,.2],ap:.55,roll:lerp(.12,-.02,u)}},{pindah:'potong'});
// 6. barcode menempel satu-satu
a=b;b=at('satu')-.12;const T6=i=>a6+.05+i*.135,a6=a;
sh(a,b,(t,a,b)=>{pabrik(t,{kosongTengah:1,diam:a});const n=label.filter((_,i)=>t>T6(i)+.09).length,g=exp(-max(0,t-T6(max(0,n-1))-.09)*16)*(n>0);utama([40,1.066,0],.03*sin(n*2)*g,-.05*g);for(let i=0;i<10;i++){const u=prog(t,T6(i),T6(i)+.1);if(u>0)tempelLB(i,1+(1-u)*1.6,(1-u)*.45)}},K([a,{p:[40.35,1.2,1.35],l:[40,1.07,.2],f:38,fok:[40,1.07,.25],ap:.5,roll:.07}],[b,{p:[39.93,1.1,1.12],l:[40,1.065,.2],f:38,fok:[40,1.07,.25],ap:.5,roll:-.03},'halus']),{pindah:'potong'});
// 7. alat scan mulai kerja
const penuhLB=(t,nyala)=>{utama();for(let i=0;i<10;i++)tempelLB(i).material.emissiveIntensity=i===nyala?.28+.12*sin(t*30):0};
const bidik=(t,i,o={})=>{const p=tL(i),v=i===2?-1:1,q=[p[0]+.13*v,p[1]+.17,p[2]+.42];alat.set({p:[q[0]+.004*sin(t*9),q[1]+.012*sin(t*6),q[2]],r:[.36,PI+.30*v,.0],s:1.25,laser:.44,lebar:.17,...o});garisL.visible=true;garisL.position.set(p[0],p[1]+.02*sin(t*14),p[2]+.004);garisL.rotation.set(0,0,0);garisL.scale.set(.15,.004,1)};
const s1=w('satu','sekali'),s2=w('satu','dua'),s3=w('satu','sepuluh');
a=b;b=s1-.12;
sh(a,b,(t,a,b)=>{pabrik(t,{kosongTengah:1,diam:4});penuhLB(t,-1);const e=pop(t,a+.05),y=1.33+.0*e;alat.set({p:[39.86,1.30+.10+.03*abs(sin(t*7)),.12],r:[.1,.25+.25*sin(t*3),.12*sin(t*7)],s:2.0*min(1.08,e),mata:1.25,look:[.4*sin(t*4),-.6]})},K([a,{p:[40.7,1.3,1.75],l:[39.95,1.27,.1],f:38,fok:[39.9,1.4,.25],ap:.5,roll:.1}],[b,{p:[39.75,1.42,1.45],l:[39.93,1.3,.1],f:38,fok:[39.9,1.4,.25],ap:.5,roll:-.02},'halus']),{pindah:'sapu',arah:1});
a=b;b=s2-.14;
sh(a,b,(t)=>{pabrik(t,{kosongTengah:1,diam:4});penuhLB(t,t>s1?0:-1);bidik(t,0,{laser:t>s1-.05?.44:0,look:[0,-.8],mata:1.1})},K([a,{p:[39.45,1.30,.95],l:[39.86,1.21,.3],f:38,fok:[39.85,1.22,.3],ap:.5,roll:-.12}],[b,{p:[39.55,1.26,.85],l:[39.86,1.21,.3],f:36,ap:.5,roll:-.05},'dorong']),{pindah:'potong'});
a=b;b=s3-.12;
sh(a,b,(t)=>{pabrik(t,{kosongTengah:1,diam:4});penuhLB(t,t>s2?2:-1);bidik(t,2,{laser:t>s2-.05?.44:0,look:[0,-.8],mata:.85})},K([a,{p:[40.75,1.36,1.0],l:[40.24,1.2,.35],f:38,fok:[40.2,1.2,.3],ap:.5,roll:.12}],[b,{p:[40.6,1.3,.9],l:[40.24,1.2,.33],f:36,ap:.5,roll:.05},'dorong']),{pindah:'sapu',arah:1,lama:.26});
// 9. sepuluh kali, antrean menumpuk, alat lemas
a=b;b=at('muat')-.14;const lama=w('satu','lama');
sh(a,b,(t,a,b)=>{pabrik(t,{dus:0});penuhLB(t,t<a+.75?floor((t-a)*13)%10:-1);const z=ease(t,a+.55,lama);if(t<a+.7)bidik(t,floor((t-a)*13)%10,{mata:.6,look:[0,-.7]});else alat.set({p:[40.03,1.42-.03*z,.12],r:[.15+.35*z,.1,.25*z+.03*sin(t*2)],s:1.9,mata:lerp(.55,.18,z),look:[0,-.8],peot:.10*z+.02*sin(t*4)});antre.forEach((g,i)=>{g.visible=true;const q=prog(t,a+i*.13,a+.35+i*.13);g.position.set(39.33-(i%3)*.05-floor(i/3)*.64-1.8*(1-out(q)),1.066+(i%3)*.485,-.02+.03*sin(i*3));g.rotation.set(0,.12*sin(i*4),0)})},K([a,{p:[40.7,1.35,1.9],l:[39.95,1.2,.1],f:40,fok:[40,1.2,.25],ap:.45,roll:.06}],[b,{p:[40.25,1.55,2.9],l:[39.62,1.42,0],f:42,fok:[40,1.35,.2],ap:.4,roll:-.04},'halus']),{pindah:'potong'});
const hit=(t)=>[[s1,s2-.14,'1x'],[s2,s3-.14,'2x'],[s3,lama+.3,'10x']].forEach(([p,q,s])=>cap(t,s,W/2,380,p-.04,q,MR,-.06,170));
// 10. barcode raksasa: huruf tumpah
a=b;b=w('muat','dia')-.12;
sh(a,b,(t,a,b)=>{kota(t);kotaH.m.visible=kotaO.m.visible=false;WQ.papan.visible=false;palang.visible=true;ubin.forEach((m,i)=>{m.visible=true;const muat=i<9,x=muat?-2.05+i*.51:-1.6+((i*.618)%1)*3.2,s=a+.05+i*.075,q=t-s;if(q<0){m.visible=false;return}if(muat){m.position.set(120+x,.745+jatuh(q,2.2),.0);m.rotation.set(0,.1*sin(i*3),0)}else{const h=2.2-4.9*q*q,k=Math.sqrt((2.2-.25)/4.9);if(q<k)m.position.set(120+x,.745+h,.05);else{const u=q-k;m.position.set(120+x+.5*sin(i*5)*u,max(.0,.98+1.0*u-4.9*u*u),.05+(1.3+.5*sin(i))*min(u,1.1))}m.rotation.set(q*4*(q>k?1:.2),i,q*3*(q>k?1:.2))}})},K([a,{p:[116.9,1.5,3.6],l:[119.6,.85,0],f:44,fok:[119.7,.8,0],ap:.35,roll:.09}],[b,{p:[120.3,1.9,5.2],l:[120,.75,.3],f:46,fok:[120,.75,.3],ap:.3,roll:-.02},'halus']),{pindah:'sapu',arah:-1,lama:.36});
jd('Muatnya dikit',w('muat','muatnya')-.05,w('muat','dia')-.1,{z:104,w:MR});
// 11. dibaca satu arah
a=b;b=at('hara')-.14;
sh(a,b,(t,a,b)=>{kota(t);kotaH.m.visible=kotaO.m.visible=false;WQ.papan.visible=false;palang.visible=true;const u=prog(t,w('muat','dibaca')-.25,b-.15),x=lerp(-2.3,2.2,io(u));alat.set({p:[120+x,1.32+.02*sin(t*8),.15],r:[1.35,0,0],s:2.6,laser:u>0?.9:0,lebar:.05,mata:1.1,look:[.7,0]});garisL.visible=u>0;garisL.position.set(120+x,.64,0);garisL.rotation.set(-PI/2,0,PI/2);garisL.scale.set(1.6,.02,1)},(t,a,b)=>{const u=prog(t,a,b),x=lerp(-2.1,2.0,io(prog(t,w('muat','dibaca')-.25,b-.15)));return{p:[120+x-.7,1.6+.2*u,3.3],l:[120+x+.1,.85,0],f:44,fok:[120+x,.8,.4],ap:.35,roll:lerp(-.08,.05,u)}},{pindah:'potong'});
jd('Cuma satu arah  →',w('muat','dibaca')-.05,b,{z:84,w:INK});
// 12. meja kerja penemu, dari belakang
a=b;b=w('hara','dia')-.12;
const Hr=(t,o={})=>hara.set({x:80.1,z:1.02,ry:PI,...DUDUK,bob:-.33,lean:.22,aL:[-.75,.1,-1.05],aR:[-.85+.05*sin(t*2),.1,-1.05],hx:.22,...o},t);
const isiAwal=t=>batu(t,i=>i<58?-9:1e9);
sh(a,b,(t,a,b)=>{lab(t);isiAwal(t);Hr(t)},K([a,{p:[78.7,2.05,2.6],l:[80.1,1.35,-.6],f:48,fok:[80.1,1.3,.6],ap:.35,roll:-.08}],[b,{p:[79.45,1.95,2.95],l:[79.88,1.17,-.2],f:46,fok:[80.1,1.25,.9],ap:.45,roll:.0},'halus']),{pindah:'kupas',lama:.6});
jd('Masahiro Hara',w('hara','masahiro')-.08,b+.1,{z:100,w:INK});
// 13. menyusuri papan Go
a=b;b=at('batu')-.14;
sh(a,b,(t,a,b)=>{lab(t);isiAwal(t)},K([a,{p:[79.78,.99,.50],l:[80.0,.84,.12],f:36,fok:[80.0,.835,.16],ap:.28,roll:.14}],[b,{p:[80.42,.97,.42],l:[80.17,.835,.08],f:36,fok:[80.15,.835,.12],ap:.28,roll:-.06},'halus']),{pindah:'potong'});
jd('Go',w('hara','go')-.05,b,{z:150,w:INK});
// 14. batu hitam, batu putih
a=b;b=w('batu','di')-.1;const bh=w('batu','hitam'),bp1=w('batu','putih');const kH=URUT.findIndex((k,i)=>i>=58&&POLA[k]),kP=URUT.findIndex((k,i)=>i>=58&&!POLA[k]);
sh(a,b,(t,a,b)=>{lab(t);batu(t,i=>i<58?-9:i===kH?bh+.02:i===kP?bp1+.02:1e9);const h=t<bp1-.3,m=h?bh:bp1,p=tG(URUT[h?kH:kP]),q=ease(t,m-.35,m)-ease(t,m+.1,m+.42),z=1-q;taruh(jariH,[p[0]+.10*z,p[1]+.012+.12*z+(t>m?.01:0),p[2]+.10*z],[.35,.9,.55],.3,'jepit');if(t<m+.02){(h?batuH:batuP).set(URUT[h?kH:kP],[p[0]+.10*z,p[1]+.006+.12*z,p[2]+.10*z],[0,0,0])}},K([a,{p:[80.33,.98,.42],l:[(tG(URUT[kH])[0]+tG(URUT[kP])[0])/2,.85,tG(URUT[kH])[2]],f:36,fok:tG(URUT[kH]),ap:.22,roll:.08}],[b,{p:[80.0,.96,.40],l:[(tG(URUT[kH])[0]+tG(URUT[kP])[0])/2,.845,tG(URUT[kP])[2]],f:36,fok:tG(URUT[kP]),ap:.22,roll:-.06},'halus']),{pindah:'potong'});
// 15. batu hujan memenuhi papan
a=b;b=w('batu','lah')-.12;const a15=a,J15=i=>i<58?-9:a15-.05+(i-58)/303*1.55;
sh(a,b,(t,a,b)=>{lab(t);batu(t,J15)},K([a,{p:[79.72,.97,.62],l:[80.1,.83,.1],f:38,fok:[80.1,.83,.14],ap:.25,roll:-.12}],[b,{p:[80.12,1.52,.42],l:[80.1,.83,.1],f:36,fok:[80.1,.83,.1],ap:.2,roll:.02},'halus']),{pindah:'potong'});
// 16. Lah! jadi kotak
a=b;b=at('arah')-.02;const lah=w('batu','lah'),bs=w('batu','bisa');
sh(a,b,(t,a,b)=>{lab(t,{senja:lerp(3.6,2.2,ease(t,lah,bs))});jadiSel(t,k=>(t-lah-.05-Math.hypot(k%19-9,floor(k/19)-9)*.042)/.32);kilau.m.visible=true;for(let i=0;i<60;i++){const u=prog(t,lah+.05,lah+1.2),r=.27*u*(1+.3*((i*.37)%1));kilau.set(i,PGo[0]+r*cos(i*2.4),PGo[1]+.02+.1*u*((i*.61)%1),PGo[2]+r*sin(i*2.4),u>0&&u<1?.45*(1-u):.001)}},(t,a,b)=>{const u=EZ.halus(prog(t,a,lah+.55)),f=lerp(20,50,u),d=.40/Math.tan(f*PI/360),v=prog(t,lah+.5,b);return{p:[80.1+.02*v,PGo[1]+d,.1+.10+.12*v],l:[80.1,PGo[1],.1],f,fok:[80.1,PGo[1],.1],ap:.12,roll:lerp(.0,.16,v),gc:.002}},{pindah:'potong'});
jd('Nyimpan data!',w('batu','nyimpan')-.06,b,{z:104,w:HJ});
// 17. ke samping, dan ke bawah
a=b;b=w('arah','jadi')-.1;const sp=w('arah','samping'),bw=w('arah','ke',1);
sh(a,b,(t,a,b)=>{lab(t,{senja:2.4});const u=prog(t,sp-.15,sp+.4)*21-1,v=prog(t,bw-.1,bw+.55)*21-1;jadiSel(t,()=>1,k=>t<bw-.12?abs(k%19-u)<2.2:abs(floor(k/19)-v)<2.2,k=>.02*exp(-(((t<bw-.12?k%19-u:floor(k/19)-v)/1.6)**2)))},K([a,{p:[80.42,1.12,.62],l:[80.1,.83,.11],f:36,fok:[80.1,.835,.12],ap:.2,roll:.12}],[b,{p:[79.88,1.18,.56],l:[80.1,.83,.1],f:36,fok:[80.1,.835,.1],ap:.2,roll:-.08},'halus']),{pindah:'potong'});
jd('ke samping  →',sp-.08,bw-.1,{z:92,w:OR});jd('dan ke bawah  ↓',bw-.05,b,{z:92,w:OR});
// 18. terbang di atas kota
a=b;b=at('masalah')-.14;
sh(a,b,(t,a,b)=>kota(t,{tanpaMata:0,tinggi:(i,j,k)=>(.22+.5*((k*.618)%1))*(.25+.75*min(1.1,pop(t,a-.1+(i+j)*.018))),oren:(i,j)=>abs(i+j-prog(t,a+.3,b)*46)<2}),K([a,{p:[117.9,.75,2.9],l:[119.4,.35,.4],f:46,fok:3,ap:.3,roll:.2}],[b,{p:[120.6,4.4,3.7],l:[120,.1,.1],f:46,fok:[120,.3,0],ap:.2,roll:-.05},'halus']),{pindah:'zoom',lama:.4});
const banding=t=>{const a=w('arah','muatnya')-.12,b=at('masalah')-.16;[['Barcode','sekitar 20 huruf',INK,a],['QR','sekitar 7.000 angka',OR,w('arah','jauh')-.08]].forEach(([l,v,c,s],i)=>muncul(t,W/2,366+i*158,s,b,()=>{kartu(-430,-66,860,132,26);tulis(l,-392,3,50,c);tulis(v,392,3,50,INK,{al:'right'})}));pil(t,'Sumber: qrcode.com',a+.2,b)};
// 19. alat di tengah koran raksasa
a=b;b=w('masalah','alatnya')-.12;
const alatK=(t,o={})=>{const h=.05*abs(sin(t*6));alat.set({p:[120,.62+h,.35],r:[0,.0,.0],s:3,mata:1.25,...o})};
const qrK=(x,z,s,r=0)=>{stikerQR.visible=true;stikerQR.position.set(x,.012,z);stikerQR.rotation.set(-PI/2,0,r);stikerQR.scale.setScalar(s)};
sh(a,b,(t,a,b)=>{koranB(t);qrK(120.85,-.35,1.7,.2);alatK(t,{r:[.1,.5*sin(t*3),.06*sin(t*5)],look:[.8*sin(t*3),-.5]})},K([a,{p:[120.3,5.6,2.2],l:[120.1,0,.1],f:44,fok:[120,.5,.3],ap:.2,roll:.35}],[b,{p:[120.6,1.9,3.6],l:[120.1,.55,.2],f:42,fok:[120,.7,.4],ap:.35,roll:.02},'rem']),{pindah:'kupas',arah:-1,lama:.6});
jd('Masalah baru',w('masalah','masalah')-.08,b,{z:110,w:MR});
// 20. bingung
a=b;b=at('koran')-.14;const mk=w('masalah','mana'),mt=w('masalah','mana',1);
sh(a,b,(t,a,b)=>{koranB(t);qrK(120.62,-.28,1.7,.25);const k=t>mt-.1?-1:t>mk-.1?1:0,g=k?k*.75:.7*sin((t-a)*8);alatK(t,{r:[.18,g,.14*sin(t*9)],look:[k*.7||sin((t-a)*8),-.7],laser:1.1,lebar:.7,mata:1.3})},K([a,{p:[120.1,1.25,2.6],l:[120.0,.78,.3],f:38,fok:[120,.85,.55],ap:.45,roll:-.08}],[mk-.1,{p:[120.15,1.3,2.35],l:[120.02,.78,.3],f:38,fok:[120,.85,.55],ap:.45,roll:.05},'halus'],[b,{p:[119.75,1.5,2.7],l:[120.05,.7,.2],f:40,fok:[120,.85,.55],ap:.4,roll:-.06},'halus']),{pindah:'potong'});
jd('Kode?',mk-.08,mt-.12,{x:330,z:110,w:INK,r:-.08});jd('Tulisan?',mt-.05,b,{x:730,y:400,z:110,w:MR,r:.06});
// 21. bongkar koran
a=b;b=w('koran','sekitar')-.14;const a21=a;
const hujanK=(t,s,n=78)=>lembarK.forEach((m,q)=>{m.m.visible=true;for(let i=0;i<26;i++){const j=i*3+q;if(j>=n){m.set(i,[0,-60,0]);continue}const st=s+j*.036,u=clamp((t-st)/.75),k=(j*.618)%1,l=(j*.379)%1,x=80.1+(k-.5)*1.7,z=.08+(l-.5)*.85,y=YM+.012+floor(j/7)*.011;if(t<st){m.set(i,[0,-60,0]);continue}const g=1-u;m.set(i,[x+g*1.2*sin(j*2.1),y+1.5*g*g+.35*g*sin(u*9+j),z+g*1.0*cos(j*1.7)],[-PI/2+g*2.6*sin(u*6+j),g*2*cos(u*5+j),j*1.9+g*4],.92)}});
sh(a,b,(t,a,b)=>{lab(t);papanGo.visible=false;mangkuk.forEach(m=>m.visible=false);L1.intensity=.35;hujanK(t,a-.5);Hr(t,{aL:[-1.7-.5*sin(t*9),.4,-.9],aR:[-1.7+.5*sin(t*9),.4,-.9],tanganL:'pegang',tanganR:'pegang',lean:.1,hx:.1})},(t,a,b)=>{const u=EZ.halus(prog(t,a,b)),q=kitar([80.1,1.15,.15],2.25,lerp(-.75,.55,u),lerp(.22,.42,u));return{p:q,l:[80.1,1.15,.15],f:46,fok:[80.1,1.1,.3],ap:.35,roll:lerp(-.12,.06,u)}},{pindah:'sapu',arah:-1});
// 22. kaca pembesar menyusuri cetakan, bulan berganti
a=b;b=at('ketemu')-.14;
sh(a,b,(t,a,b)=>{lab(t);papanGo.visible=false;mangkuk.forEach(m=>m.visible=false);L1.intensity=.5;hujanK(t,-9);const u=prog(t,a,b);lup.visible=true;lup.position.set(80.04+.15*sin(t*1.9),YM+.21+.01*sin(t*3),.12+.13*cos(t*1.5));lup.rotation.set(.12*sin(t*2),.3+.3*sin(t*1.3),.1);taruh(jariH,[lup.position.x+.2,YM+.23,lup.position.z-.02],[.85,.25,.5],.4,'jepit')},K([a,{p:[79.7,1.28,.72],l:[80.05,.93,.1],f:40,fok:[80.1,.98,.12],ap:.3,roll:-.1}],[b,{p:[80.45,1.42,.62],l:[80.12,.93,.1],f:40,fok:[80.1,.98,.12],ap:.3,roll:.08},'halus']),{pindah:'potong'});
const bulan=t=>{const a=w('koran','sekitar')-.05,b=at('ketemu')-.2,d=w('koran','bulan')+.1;muncul(t,W/2,470,a,b,()=>{const n=1+min(2,floor(prog(t,a,d)*3)),q=(prog(t,a,d)*3)%1,k=t<d?sin(min(1,q*2.2)*PI/2):1;kartu(-190,-180,380,360,34);X.fillStyle=MR;X.beginPath();X.roundRect(-190,-180,380,104,[34,34,0,0]);X.fill();tulis('BULAN KE',0,-126,50,'#fff',{al:'center'});X.save();X.translate(0,60);X.scale(1,k);tulis(''+n,0,4,230,INK,{al:'center'});X.restore()});pil(t,'Sumber: IEEE Spectrum',w('koran','nyari')-.1,b)};
// 23. ketemu: 1 1 3 1 1
const KT=[w('ketemu','hitam'),w('ketemu','putih'),w('ketemu','hitam',1),w('ketemu','putih',1),w('ketemu','hitam',2)];
const strip=(t)=>{mulai('Q','pagi');WQ.papan.visible=false;kabut('#f1c9a0',.03);WQ.lantai.material.color.set('#e8743a');surya.position.set(114.5,8,6);surya.intensity=3;S.environmentIntensity=.55;let g=0;balok.forEach((m,i)=>{const q=t-(KT[i]-.05);if(q<-.22)return;m.visible=true;const y=q<0?(-q/.22)**.8*2.6:0,k=q>0?exp(-q*10)*sin(q*34):0;m.position.set(120+XB[i],y,0);m.scale.set(1+.10*k,1-.16*k,1+.10*k);if(q>0)g+=exp(-q*9)});for(let i=0;i<26;i++){const n=KT.findLastIndex(k=>t>k-.05);if(n<0)break;const u=clamp((t-KT[n]+.05)/.6);if(u>=1)break;const s=i%2?1:-1;asap.set(i,120+XB[n]+s*(.25+.9*u)*(.6+(i%5)*.12),.06+.12*u,.5*sin(i*2.4)+.5,.16+.4*u,.42*(1-u),i,'#ffe6cc')}return g};
a=b;b=KT[2]-.42;
sh(a,b,(t)=>{strip(t)},(t,a,b)=>{const u=EZ.halus(prog(t,a,b));let g=0;KT.forEach(k=>{const q=t-k+.05;if(q>0)g+=exp(-q*11)});return{p:[lerp(118.0,118.5,u),lerp(.5,.62,u)-.02*g,lerp(3.1,2.7,u)],l:[lerp(119.3,119.5,u),.75,0],f:44,fok:[119.2,.5,.4],ap:.35,roll:lerp(.12,.04,u),gc:.022*g}},{pindah:'kilat',lama:.3});
a=b;b=at('pojok')-.12;
sh(a,b,(t)=>{strip(t)},(t,a,b)=>{const u=EZ.halus(prog(t,a,b));let g=0;KT.forEach(k=>{const q=t-k+.05;if(q>0)g+=exp(-q*11)});return{p:[lerp(121.9,120.2,u),lerp(.9,2.3,u)-.02*g,lerp(3.6,5.0,u)],l:[120,lerp(.75,.6,u),0],f:46,fok:[120,.6,.4],ap:.35,roll:lerp(-.1,.0,u),gc:.022*g}},{pindah:'potong'});
jd('KETEMU!',at('ketemu')-.06,KT[0]-.1,{z:150,w:HJ});
const rasio=t=>{const b=at('pojok')-.16;if(t<KT[0]-.1||t>b)return;const L=[1,1,3,1,1],u=104,x0=W/2-3.5*u;let x=x0;X.save();X.shadowColor='rgba(0,0,0,.3)';X.shadowBlur=30;X.fillStyle='#fff';X.beginPath();X.roundRect(x0-34,300,7*u+68,210,30);X.fill();X.shadowColor='transparent';L.forEach((n,i)=>{const p=prog(t,KT[i]-.06,KT[i]+.08);if(p>0){X.save();X.translate(x+n*u/2,370);X.scale(lerp(1.5,1,out(p)),lerp(1.5,1,out(p)));X.globalAlpha=p;X.fillStyle=i%2?'#fff':INK;X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.rect(-n*u/2+3,-42,n*u-6,84);X.fill();X.stroke();X.restore();tulis(''+n,x+n*u/2,464,56,i===2?OR:INK,{al:'center'})}x+=n*u});X.restore()};
// 28. tiga menara mata turun di pojok
a=b;b=w('pojok','itu')-.12;const JP=i=>w('pojok',['tiga','kotak','pojoknya'][i])-.05;
sh(a,b,(t,a,b)=>{kota(t,{tinggi:(i,j,k)=>.2+.3*((k*.618)%1)});for(let i=0;i<3;i++){const q=t-JP(i),y=q<-.25?-1:q<0?3.5*(-q/.25):0,k=q>0?exp(-q*8)*sin(q*28):0;if(y>=0)mataP(i,0,y,1,{peot:.2*k,mata:1.05,lx:.0,ly:.5});if(q>0&&q<.6)for(let m=0;m<8;m++){const[c,d]=POJOK[i],e=m*PI/4+.3;asap.set(i*8+m,120+(c-7)*UQ+cos(e)*(.75+.7*q),.12,(d-7)*UQ+sin(e)*(.75+.7*q),.3+.6*q,.4*(1-q/.6),m,'#fff')}}},(t,a,b)=>{const u=EZ.halus(prog(t,a,b));let g=0;for(let i=0;i<3;i++){const q=t-JP(i);if(q>0)g+=exp(-q*10)}return{p:[lerp(118.2,120.2,u),lerp(3.4,5.4,u),lerp(4.4,4.2,u)],l:[120,.1,.15],f:46,fok:[120,.3,0],ap:.18,roll:lerp(.14,-.02,u),gc:.03*g}},{pindah:'zoom',lama:.36});
jd('Tiga kotak pojok',JP(0),b+.1,{z:96,w:OR});
// 29. HEI! kodenya di sini
a=b;b=at('putar')-.12;const hei=w('pojok','hei');
sh(a,b,(t,a,b)=>{kota(t,{tinggi:(i,j,k)=>.14+.16*((k*.618)%1)});for(let i=0;i<3;i++){const q=t-hei-i*.16,l=q>0?abs(sin(q*7.5))*.42*exp(-q*.8):0;mataP(i,0,l,1,{peot:q>0?-.12*cos(q*15)*exp(-q*1.5):0,mata:q>0?1.25:1,ly:-.05,lx:.25*(1-i)})}alat.set({p:[120.5,.95+.05*sin(t*5),2.75],r:[.25,PI-.35,.08*sin(t*6)],s:2.3,mata:1.2,look:[-.4,-.2],laser:t>hei+.1?2.2:0,lebar:1.6})},K([a,{p:[120.6,1.4,5.0],l:[120.0,.75,.4],f:46,fok:[119.6,.6,1.6],ap:.3,roll:.05}],[b,{p:[119.6,1.75,5.4],l:[120.0,.72,.3],f:46,fok:[119.8,.6,1.2],ap:.25,roll:-.05},'halus']),{pindah:'potong'});
const heiT=t=>[[250,520,0],[800,440,1],[330,740,2]].forEach(([x,y,i])=>cap(t,'HEI!',x,y,hei+i*.16,at('putar')-.2,OR,[-.12,.1,-.05][i],84));
// 30-31. diputar tetap kebaca
const r1=w('putar','samping'),r2=w('putar','kebalik'),ok=w('putar','kebaca');
const Rt=t=>-PI/2*EZ.io(prog(t,r1-.35,r1+.1))-PI/2*EZ.io(prog(t,r2-.35,r2+.1));
const kotaR=t=>{const ph=Rt(t);kota(t,{putar:ph,tinggi:(i,j,k)=>.16+.2*((k*.618)%1),oren:(i,j)=>t>ok-.1&&abs(i+j-prog(t,ok-.1,ok+.5)*44)<3});for(let i=0;i<3;i++)mataP(i,ph,t>ok?.25*abs(sin((t-ok)*8+i)):0,1,{mata:1.1,ly:.4})};
a=b;b=w('putar','atau')-.12;
sh(a,b,(t)=>{kotaR(t);alat.set({p:[120.75,2.0,2.7],r:[.95,PI-.25,.0],s:2.8,laser:2.3,lebar:2.2,mata:1.1,look:[0,-.5]})},K([a,{p:[122.2,2.6,4.8],l:[120.1,.6,.3],f:46,fok:[120,.4,0],ap:.2,roll:.06}],[b,{p:[121.2,3.4,4.9],l:[120.1,.5,.4],f:46,fok:[120,.4,0],ap:.2,roll:-.06},'halus']),{pindah:'sapu',arah:1});
a=b;b=at('slamet')-.14;
sh(a,b,(t)=>kotaR(t),(t,a,b)=>{const u=EZ.halus(prog(t,a,b));return{p:[120.0,lerp(6.4,5.6,u),lerp(1.2,1.9,u)],l:[120,.1,.12],f:48,fok:[120,.3,0],ap:.12,roll:.5*EZ.io(prog(t,r2-.3,r2+.15))*(1-u)}},{pindah:'potong'});
jd('Dari samping',r1-.05,w('putar','atau')-.1,{z:100,w:INK});jd('Kebalik',r2-.05,ok-.1,{z:120,w:INK});jd('Tetap kebaca!',ok-.05,at('slamet')-.16,{z:108,w:HJ});
// 32. Pak Slamet bingung
const Sl=(t,o={})=>{duduk(slamet,t,-.05,-.78,.05,{aR:[-1.15,-.12,-1.25],tanganR:'pegang',mulut:MUL.ragu,...o});hpS.visible=true};
a=b;b=w('slamet','tiap')-.14;
sh(a,b,(t,a,b)=>{warung(t);berdiri[0].rotation.y=PI*.75;soto[0].visible=false;Sl(t,{hz:.45*sin(t*3.2),lean:.22,alis:.6,miring:.6,mata:1.2,ke:[.0,.9,.05],kuatKe:.7});L(hpS,'goyang');buRini(t,{x:.7,z:-1.9,ke:[0,1.1,-.6],mulut:MUL.datar})},K([a,{p:[.55,1.12,1.15],l:[.02,1.03,-.6],f:36,fok:[-.05,1.12,-.6],ap:.55,roll:.1}],[b,{p:[.18,1.16,.85],l:[-.02,1.06,-.6],f:36,fok:[-.05,1.12,-.6],ap:.5,roll:-.03},'halus']),{pindah:'kupas',lama:.6});
// 33-34. mejanya yang diputar
const mp=w('slamet','mejanya'),PT=t=>{const u=max(0,t-mp+.7);return 1.1*u+2.4*u*u*(u<1.9?1:1)};
const muter=(t)=>{warung(t);const q=PT(t);mejaU.rotation.y=q;const g=min(1,q*.12);const put=(o,r,f,y)=>{o.visible=true;o.position.set(r*sin(q+f),y,r*cos(q+f));o.rotation.y=q};put(berdiri[0],.03,0,.77);put(soto[0],.30,.9,.772+.02*g);put(soto[1],.32,3.3,.772+.02*g);soto[0].rotation.z=.25*g;soto[1].rotation.z=-.25*g;uapS(t,soto[0].position.toArray());kilau.m.visible=true;for(let i=0;i<60;i++){const u=(t*1.4+i*.137)%1,d=q+i*2.4,r=.35+.8*u;kilau.set(i,r*sin(d),.85+.35*u-.7*u*u,r*cos(d),g>.3?.55*(1-u)*g:.001)}
 slamet.set({x:.0,z:-.92,ry:0,lean:.42,bob:-.06,...{aL:[-1.35+.35*sin(q*2),.35,-.35],aR:[-1.35-.35*sin(q*2),.35,-.35]},tanganL:'buka',tanganR:'buka',mulut:MUL.ngeyel,alis:-.4,miring:-.8,mata:1.15,ke:[0,.9,.1]},t);rini.set({x:.95,z:-1.35,ry:-.5,mulut:MUL.kaget,mata:1.4,alis:1.4,aL:[-1.5,.5,-1.7],aR:[-1.5,.5,-1.7],tanganL:'buka',tanganR:'buka',ke:[0,.9,0]},t);duduk(tamu,t,-1.05,-.75,.7,{mulut:MUL.o,mata:1.35,alis:1.2,ke:[0,.9,0]})};
a=b;b=mp+.18;
sh(a,b,(t)=>muter(t),K([a,{p:[-1.1,1.35,2.5],l:[0,1.0,-.3],f:42,fok:[0,1.0,-.2],ap:.35,roll:-.08}],[b,{p:[.7,1.3,2.35],l:[.05,1.02,-.3],f:42,fok:[0,1.0,-.2],ap:.35,roll:.06},'halus']),{pindah:'potong'});
a=b;b=at('meja')-.14;
sh(a,b,(t)=>muter(t),K([a,{p:[.25,2.62,.95],l:[0,.8,-.12],f:46,fok:[0,.8,0],ap:.25,roll:.0}],[b,{p:[-.2,2.5,.8],l:[0,.8,-.12],f:46,fok:[0,.8,0],ap:.25,roll:.75},'tarik']),{pindah:'potong'});
jd('Mejanya diputar',mp-.06,b,{z:100,w:MR});
// 35. 1994: stiker QR ditempel ke kardus
a=b;b=w('meja','tiga')-.12;const cap94=w('meja','ini');
sh(a,b,(t,a,b)=>{pabrik(t,{kosongTengah:1,diam:3});utama();const u=EZ.tarik(prog(t,cap94-.35,cap94)),k=exp(-max(0,t-cap94)*9)*(t>cap94);kotakU.rotation.x=-.05*k;stikerQR.visible=true;stikerQR.position.set(40+.25*(1-u),1.07+.25*(1-u),.256+.55*(1-u));stikerQR.rotation.set(0,-.6*(1-u),.3*(1-u));const z=ease(t,cap94+.25,cap94+.6);alat.set({p:[lerp(40.5,40.17,z),1.33+.02*abs(sin(t*8)),.46],r:[.5,PI+.35,0],s:.8,laser:t>cap94+.5?.55:0,lebar:.34,mata:1.25,look:[0,-.4]});if(t>cap94+.55){garisL.visible=true;garisL.position.set(40,1.07+.11*sin((t-cap94)*11),.262);garisL.rotation.set(0,0,0);garisL.scale.set(.3,.005,1)}},K([a,{p:[39.3,1.25,1.7],l:[40.02,1.13,.2],f:40,fok:[40,1.08,.27],ap:.4,roll:-.1}],[b,{p:[39.82,1.2,1.3],l:[40.05,1.12,.2],f:40,fok:[40,1.08,.27],ap:.4,roll:.03},'halus']),{pindah:'putar',lama:.5});
jd('1994',w('meja','sembilan')-.05,b,{z:170,w:INK});
// 36. menembus tahun
a=b;b=w('meja','nyampe')-.12;
sh(a,b,(t,a,b)=>{const u=prog(t,a,b);mulai('Q','subuh');WQ.visible=false;kabut('#e58a55',.03);S.environmentIntensity=.8;langit.material.uniforms.w.value=t*4;const z=-t*0;stikerQR.visible=true;stikerQR.position.set(120,1.5,0);stikerQR.scale.setScalar(2.4);stikerQR.rotation.set(.25*sin(t*4),.5*sin(t*3.1),(t-a)*1.4);kotaO.m.visible=kotaH.m.visible=true;for(let k=0;k<441;k++){const n=[0,-60,0];if(k>=170){kotaH.set(k,n);kotaO.set(k,n);continue}const d=((k*.618+(t-a)*1.6)%1)*22-17,an=k*2.4,r=1.35+1.6*((k*.379)%1),P=[120+r*cos(an),1.5+r*sin(an),d];kotaH.set(k,k%3?P:n,[t*2+k,k,t+k],[.8,.16+.1*(k%4),.8]);kotaO.set(k,k%3?n:P,[t*2+k,k,t+k],[.8,.16+.1*(k%4),.8])}},K([a,{p:[120.4,1.3,2.6],l:[120,1.5,0],f:46,fok:[120,1.5,0],ap:.5,roll:.3}],[b,{p:[119.8,1.65,2.0],l:[120,1.5,0],f:52,fok:[120,1.5,0],ap:.5,roll:-.35},'halus']),{pindah:'zoom',lama:.4});
const tahun=t=>{const a=w('meja','tiga')-.1,b=w('meja','nyampe')-.1;if(t<a||t>b)return;const y=Math.round(lerp(1994,2026,EZ.halus(prog(t,a+.05,b-.35))));X.save();X.globalAlpha=prog(t,a,a+.1)*(1-prog(t,b-.1,b));X.shadowColor='rgba(0,0,0,.4)';X.shadowBlur=24;tulis(''+y,W/2,420,230,'#fff',{al:'center',st:INK,sw:20});X.restore()};
// 37. mendarat di meja warung
a=b;b=at('nomor')-.12;
sh(a,b,(t,a,b)=>{warung(t);soto[0].visible=true;soto[0].position.set(.24,.772,.16);uapS(t,[.24,.772,.16]);const u=out(prog(t,a,a+.42));berdiri[0].position.y=.77+1.3*(1-u);berdiri[0].rotation.y=7*(1-u);Sl(t,{mulut:MUL.senyum,ke:[0,.95,0],aR:[-.6,.1,-1.2]});hpS.visible=false;buRini(t,{x:.75})},K([a,{p:[.7,1.6,1.5],l:[.02,1.15,-.1],f:42,fok:[0,.95,0],ap:.4,roll:.14}],[b,{p:[.1,1.08,1.12],l:[.03,.98,-.1],f:40,fok:[-.02,.91,0],ap:.45,roll:0},'rem']),{pindah:'zoom',lama:.36});
// 38. tiap meja beda
a=b;b=w('nomor','jadi')-.12;
sh(a,b,(t,a,b)=>{warung(t);duduk(slamet,t,-.05,-.78,0,{mulut:MUL.senyum,ke:[0,.9,0]});duduk(tamu,t,1.7,.72,.1,{});duduk(kerja[1],t,-1.85,.8,.1,{});kerja[1].root.visible=false;pinN.forEach((m,i)=>{const e=pop(t,a+.15+i*.17);m.visible=e>0;m.position.set(MEJA[i][0],1.42+.03*sin(t*4+i),MEJA[i][1]);m.scale.set(.42*e+.001,.49*e+.001,1)})},K([a,{p:[2.2,2.95,4.4],l:[.1,.7,-.2],f:52,fok:[0,.8,0],ap:.15,roll:.1}],[b,{p:[-.9,3.1,4.5],l:[0,.7,-.15],f:52,fok:[0,.8,0],ap:.15,roll:-.05},'halus']),{pindah:'sapu',arah:-1});
jd('Tiap meja beda',w('nomor','kodenya')-.05,b,{z:104,w:OR});
// 39. scan, nomor ikut
a=b;b=at('antar')-.1;const nm=w('nomor','nomor'),sc=w('nomor','discan');
sh(a,b,(t,a,b)=>{warung(t);soto[0].visible=false;const m=t<nm+.55?(t<sc+.15?'scan':'kosongN'):'menu';megang(tgT,[.13+.003*sin(t*3),.955,.26],.10,-.12,-.04,m,1.0);if(t<sc+.2){garisL.visible=true;garisL.position.set(QC[0],QC[1]+.07*sin(t*9),.012);garisL.rotation.set(-.1,0,0);garisL.scale.set(.17,.004,1)}const u=prog(t,nm-.05,nm+.55);if(t>nm-.3&&u<1){const p=pinN[0],q=lengkung([-.07,.99,.03],[.125,1.02,.29],.09,io(u));p.visible=true;p.position.set(...q);const s=.085*(1+.35*sin(u*PI))*min(1,prog(t,nm-.3,nm-.1));p.scale.set(s,s*1.17,1)}},K([a,{p:[-.12,1.1,1.12],l:[.06,.94,.05],f:36,fok:[.05,.94,.1],ap:.35,roll:-.06}],[b,{p:[.1,1.04,.92],l:[.075,.95,.12],f:36,fok:[.12,.95,.26],ap:.35,roll:.03},'halus']),{pindah:'potong'});
jd('Meja 7 ikut!',nm+.35,b,{z:104,w:HJ});
// 40. pilih menu sendiri
a=b;b=w('antar','pesanannya')-.08;
sh(a,b,(t,a,b)=>{warung(t);const p=w('antar','sendiri');megang(tgT,[.10,1.0,.3],.02,-.18,.02,t<p?'menu':'pilih',1.1);const e=ease(t,a+.05,p-.03)-ease(t,p+.1,p+.35);taruh(jariT,[.137+.08*(1-e),1.029-.05*(1-e),.318+.07*(1-e)],[.5,-.75,.45],.2,'tunjuk',1.0)},K([a,{p:[.0,1.12,.88],l:[.11,.985,.3],f:32,fok:[.1,1.01,.31],ap:.35,roll:-.07}],[b,{p:[.09,1.08,.78],l:[.11,.985,.3],f:32,fok:[.1,1.01,.31],ap:.35,roll:.02},'dorong']),{pindah:'potong'});
// 41. masuk ke tablet Bu Rini
a=b;b=w('antar','kamu')-.1;const ms=w('antar','masuk');
sh(a,b,(t,a,b)=>{warung(t);tabM(t>ms-.05?1:0);pad.visible=true;pad.position.set(-.05,1.08,-2.13);pad.rotation.set(-.22,0,.02*sin((t-ms)*30)*exp(-max(0,t-ms)*6)*(t>ms));pad.scale.setScalar(1.0);rini.set({x:-.02,z:-2.95,ry:0,mulut:t>ms?MUL.grin:MUL.senyum,alis:t>ms?.8:.1,aR:[-.7,.12,-.9],aL:[-.7,.12,-.9],tanganR:'pegang',ke:[0,1.1,-2.1]},t)},K([a,{p:[.75,1.5,-.75],l:[.0,1.28,-2.3],f:40,fok:[0,1.1,-2.1],ap:.35,roll:.09}],[b,{p:[.1,1.4,-1.0],l:[-.03,1.17,-2.3],f:42,fok:[0,1.1,-2.1],ap:.35,roll:-.02},'dorong']),{pindah:'sapu',arah:1});
// 42. Adi langsung ke meja 7
a=b;b=at('paket')-.14;
sh(a,b,(t,a,b)=>{warung(t);const u=prog(t,a,b-.55),z=lerp(-1.6,-.02,io(u)),x=lerp(1.0,.86,u),f=(t-a)*9,j=1-prog(t,b-.75,b-.45);Sl(t,{mulut:MUL.grin,alis:.7,ke:[.8,1.3,z],aR:[-.7,.1,-1.2]});hpS.visible=false;adi.set({x,z,ry:lerp(-.05,-1.25,ease(t,b-1.0,b-.5)),...langkah(f,.65*j+.02),aR:[-1.15,.1,-1.0],aL:[-1.15,.1,-1.0],tanganR:'pegang',tanganL:'pegang',ty:0,mulut:MUL.grin,ke:[0,1.2,.0],kuatKe:.6},t);const q=ease(t,b-.85,b-.35),A=[x-.12,1.12,z+.36],B=[.22,.79,.12];baki.visible=true;baki.position.set(...A.map((v,i)=>lerp(v,B[i],q)));soto[0].visible=true;soto[0].position.set(baki.position.x-.04,baki.position.y+.008,baki.position.z-.03);uapS(t,soto[0].position.toArray());pinN[0].visible=true;pinN[0].position.set(-.0,1.72,-.0);pinN[0].scale.set(.0001,.0001,1)},K([a,{p:[-.5,1.4,3.5],l:[.42,1.12,-.6],f:46,fok:[.9,1.2,-1],ap:.3,roll:-.06}],[b,{p:[-.3,1.45,2.75],l:[.34,1.08,-.2],f:45,fok:[.2,1.0,0],ap:.3,roll:.03},'halus']),{pindah:'potong'});
const coret=t=>{const a=w('antar','ini')-.05,b=at('paket')-.16;muncul(t,W/2,380,a,b,()=>{kartu(-400,-80,800,160,40);tulis('"Ini soto siapa?"',0,4,76,INK,{al:'center'});const p=out(prog(t,a+.55,a+.8));X.strokeStyle=MR;X.lineWidth=16;X.lineCap='round';X.beginPath();X.moveTo(-370,34);X.lineTo(-370+740*p,34-68*p);X.stroke()})};
// 43. kode meja dibuat, lalu kartu gratis
a=b;b=w('paket','paket')-.16;
sh(a,b,(t,a,b)=>{warung(t);rini.set({x:.0,z:-.85,ry:0,mulut:MUL.grin,alis:.5,omong:.6,aL:[-1.0,.1,-1.1],aR:[-1.0,.1,-1.1],ke:[0,1.35,2]},t);berdiri.forEach((g,i)=>{const s=a+.05+i*.24,y=jatuh(t-s,.5);g.visible=t>s;g.position.set([-.26,.0,.26,-.14,.16][i],.77+y,[.02,-.1,.02,.24,.24][i]);g.rotation.set(0,(y*6)+[.25,0,-.25,.1,-.1][i],0);g.scale.setScalar(1.1)})},K([a,{p:[.7,1.45,1.9],l:[.0,1.13,-.2],f:44,fok:[0,.92,.2],ap:.35,roll:.08}],[b,{p:[-.12,1.38,2.05],l:[.0,1.13,-.2],f:44,fok:[0,.92,.2],ap:.35,roll:-.03},'halus']),{pindah:'sapu',arah:-1});
jd('Kode per meja',w('paket','kode')-.06,b,{z:104,w:OR});
a=b;b=at('akhir')-.16;
sh(a,b,(t,a,b)=>{warung(t);duduk(slamet,t,-.05,-.78,0,{});duduk(tamu,t,1.7,.72,.1,{})},K([a,{p:[1.4,1.9,3.9],l:[0,1.1,-.6],f:48,fok:1.0,ap:.9,roll:.05}],[b,{p:[-.8,2.0,4.0],l:[0,1.1,-.6],f:48,fok:1.0,ap:.9,roll:-.03},'halus']),{pindah:'putar',lama:.46});
// 45. Pak Slamet anteng
a=b;b=w('akhir','sekarang')-.14;
sh(a,b,(t,a,b)=>{warung(t);soto[0].visible=true;soto[0].position.set(.02,.772,-.18);uapS(t,[.02,.772,-.18]);berdiri[0].position.set(.24,.77,.06);duduk(slamet,t,-.05,-.78,.05,{mulut:MUL.grin,mata:.55,alis:.4,lean:.18,aR:[-1.2+.25*sin(t*5),-.15,-1.45],tanganR:'jepit',aL:[-.8,.1,-1.0]})},K([a,{p:[.65,1.2,1.25],l:[.02,1.02,-.5],f:38,fok:[-.05,1.12,-.6],ap:.45,roll:.06}],[b,{p:[.1,1.22,1.12],l:[-.0,1.02,-.5],f:38,fok:[-.05,1.12,-.6],ap:.45,roll:0},'halus']),{pindah:'kupas',arah:-1,lama:.6});
// 46. malah scan papan catur
a=b;b=w('akhir','katanya')-.14;
const mainC=t=>{warung(t);berdiri[0].visible=false;catur.visible=true;catur.position.set(.0,.77,.02);catur.rotation.y=.12};
sh(a,b,(t,a,b)=>{mainC(t);const u=out(prog(t,a,a+.4));megang(tgS,[.13+.05*sin(t*2.2)+.3*(1-u),.98+.01*sin(t*4),.2],.12,-.75,-.05,'scan',.9);garisL.visible=true;garisL.position.set(0,.80,.02+.14*sin(t*6));garisL.rotation.set(-PI/2,0,0);garisL.scale.set(.36,.006,1);duduk(adi,t,.1,-.82,0,{mulut:MUL.o,alis:1.2,mata:1.3,ke:[.1,.95,.2]})},K([a,{p:[-.38,1.12,.72],l:[.03,.86,.0],f:40,fok:[.0,.83,.05],ap:.3,roll:-.12}],[b,{p:[.2,1.34,1.25],l:[.04,.98,.0],f:42,fok:[.05,.86,.1],ap:.3,roll:.05},'halus']),{pindah:'potong'});
jd('Itu catur, Pak',w('akhir','papan')-.05,b,{z:104,w:MR});
// 47. menunya nggak keluar
a=b;b=at('cta')-.14;const nk=w('akhir','nggak',1);
sh(a,b,(t,a,b)=>{mainC(t);Sl(t,{mulut:t>nk?MUL.sedih:MUL.ragu,alis:1,miring:.8,mata:1.2,hz:.18,lean:.15,ke:[0,1.2,2],aR:[-1.5,.0,-1.35],aL:[-2.2,-.35,-2.0+.1*sin(t*14)],tanganL:'tunjuk'});hpS.visible=false;const u=out(prog(t,a,a+.35));megang(tgS,[.17,1.03-.3*(1-u),.28],.0,-.05,.04,'gagal',1.0);duduk(adi,t,.8,-1.0,-.5,{mulut:MUL.tawa,mata:.5,ke:[0,1.1,-.7]})},K([a,{p:[.1,1.2,1.15],l:[.05,1.06,-.1],f:40,fok:[.17,1.03,.28],ap:.45,roll:.06}],[nk-.1,{p:[.08,1.2,1.12],l:[.05,1.07,-.1],f:40,fok:[.17,1.03,.28],ap:.45,roll:.02},'halus'],[b,{p:[.02,1.22,1.1],l:[.0,1.09,-.2],f:40,fok:[-.05,1.15,-.6],ap:.45,roll:-.03},'halus']),{pindah:'potong'});
// 48. tiga kotak lagi
a=b;b=w('cta','bikin')-.14;
sh(a,b,(t,a,b)=>{kota(t,{tinggi:(i,j,k)=>.12+.14*((k*.618)%1)});for(let i=0;i<3;i++)mataP(i,0,.22*abs(sin(t*8+i*.9)),1,{mata:1.15,ly:.1,lx:.3*sin(t*3)})},K([a,{p:[118.3,1.1,3.9],l:[119.4,.6,.8],f:44,fok:[118.8,.6,1.5],ap:.35,roll:.12}],[b,{p:[120.1,2.4,5.2],l:[120,.6,.3],f:46,fok:[120,.5,0],ap:.2,roll:-.02},'halus']),{pindah:'zoom',lama:.36});
// 49. semua melambai
a=b;b=99.67;
sh(a,b,(t,a,b)=>{warung(t);const e=i=>.05*abs(sin(t*8+i)),l=(i,x,z,ry,o={})=>({x,z,ry,bob:e(i),mulut:i%2?MUL.tawa:MUL.grin,alis:.5,aR:[-2.5,.35,-.5+.35*sin(t*9+i)],tanganR:'buka',ke:[0,1.4,6],...o});slamet.set(l(0,-.32,.72,.1),t);rini.set(l(1,.36,.68,-.1,{aR:[-.6,.1,-.9],aL:[-2.5,.35,-.5+.35*sin(t*9)],tanganL:'buka'}),t);adi.set(l(2,.98,.15,-.25),t);tamu.set(l(3,-.98,.15,.25,{aR:[-.4,.1,-.4],aL:[-2.5,.35,-.5+.35*sin(t*9+2)],tanganL:'buka'}),t);berdiri[0].visible=true;berdiri[0].position.set(.02,1.02,1.12);berdiri[0].visible=false;alat.set({p:[0,.85+.05*abs(sin(t*7)),1.25],r:[-.1,.2*sin(t*3),.1*sin(t*5)],s:1.6,mata:1.2})},K([a,{p:[.9,1.2,3.6],l:[.0,1.25,.2],f:46,fok:[0,1.3,.7],ap:.3,roll:.08}],[a+1.1,{p:[.1,1.35,5.1],l:[0,1.5,.1],f:46,fok:[0,1.3,.7],ap:.3,roll:0},'halus'],[b,{p:[-.1,1.4,5.35],l:[0,1.52,.1],f:46,fok:[0,1.3,.7],ap:.3,roll:0},'lurus']),{pindah:'potong'});
const kunci=/^(onderdil|barcode|lama|dikit|data|banyak|bingung|ketemu|pojoknya|kebaca|slamet|warung|beda|mejanya|gratis|nol|catur|QR|Go|order\.genfity\.com)$/i;
//BUNYI
{const C=(n,t,g=1,p=0)=>cue(n,t,g,p);
 C('getar',.02,.5,.3);C('tempel',.02,.5);C('sapu3',.18,.6,.4);C('dengungHP',.7,1);C('jepret3',w('hook','pesan')-.05,.8);C('naik3',w('hook','tapi')-.45,.9);C('putar3',w('hook','ngurus')-.5,1);
 C('besiP',w('hook','ngurus')+.05,.7,-.3);C('servo',w('hook','ngurus')+.2,.8,.4);C('roda',mb1-.75,.6);for(let i=0;i<6;i++)C('besiP',mb1-.32+i*.07,.35+.05*i,-.5+i*.2);C('hantam',mb1+.1,1);C('las',mb1+.12,1);
 C('sapu3',at('pabrik')-.3,.8);C('las',at('pabrik')+.15,.9,.5);C('servo',at('pabrik')+.6,.9,.4);C('servoTurun',at('pabrik')+1.3,.9,-.4);C('besiP',at('pabrik')+1.75,.5,.4);C('ketukKeras',w('pabrik','satu')-.1,.6);C('roda',w('pabrik','satu'),.35);for(let i=0;i<10;i++){C('tempel',T6(i)+.09,.75+.03*i,-.4+(i%4)*.25);C('ketukKertas',T6(i)+.09,.4)}
 C('sapu3',s1-1.1,.6,.4);C('pegas',at('satu')+.02,1);C('bip',at('satu')+.45,.5);C('jepret3',s1-.05,.7);C('bip',s1,1.2);C('sapu3',s2-.28,.5,.4);C('bip',s2,1.2);for(let i=0;i<10;i++)C('bip',s3-.1+i*.077,.55,-.4+(i%5)*.2);for(let i=0;i<7;i++)C('ketukKertas',s3+i*.13+.22,.55,-.5);C('lemas',w('satu','lama')-.12,1.3);
 C('sapu3',at('muat')-.3,.7,-.4);for(let i=0;i<19;i++)C('umbi',at('muat')+.5+i*.075,.7,-.6+(i%7)*.2);C('tolak',w('muat','dikit')-.04,1);C('servo',w('muat','dibaca')-.2,1.1,-.3);C('naik3',w('muat','dibaca')-.1,.5);C('bip',w('muat','arah')+.1,1);
 C('kelupas3',at('hara')-.35,.7);C('gong',w('hara','masahiro')-.08,.9);C('ketik3',at('hara')+.7,.7,-.4);C('ketik3',at('hara')+.86,.7,-.4);C('ketik3',at('hara')+1.1,.7,-.4);C('taiko3',w('hara','go')-.05,1);
 C('batuGo',bh+.02,1.5);C('batuGo',bp1+.02,1.5);for(let i=0;i<40;i++)C('batuGo',a15+i*.039,.32+.25*((i*.618)%1),-.6+1.2*((i*.379)%1));C('hisap',lah-.5,.9);C('taiko3',lah,1.1);for(let i=0;i<14;i++)C('jepret3',lah+.06+i*.045,.55,-.5+(i%6)*.2);C('denting8',w('batu','nyimpan')-.05,.9);
 C('geser3',sp-.2,1.6,-.4);C('geser3',bw-.12,1.6,.4);for(let i=0;i<8;i++){C('umbi',sp-.12+i*.07,.45,-.6+i*.17);C('umbi',bw-.08+i*.08,.45)}C('putar3',w('arah','jadi')-.4,.8);for(let i=0;i<12;i++)C('papan',w('arah','jadi')-.1+i*.06,.35,-.6+i*.1);C('bayar3',w('arah','jauh')-.05,.7);
 C('kelupas3',at('masalah')-.35,.8);C('angin3',at('masalah'),.8);C('kagetan',w('masalah','masalah')-.08,.7);C('servo',w('masalah','bingung')-.1,.9,-.3);C('servoTurun',w('masalah','bingung')+.25,.9,.3);C('tolak',mk,.8,-.3);C('tolak',mt,.8,.3);C('lemas',mt+.35,.7);
 C('sapu3',at('koran')-.28,.7,-.4);C('kertasBanyak',at('koran')-.05,1.2,-.3);C('kertasBanyak',at('koran')+.9,1.1,.3);C('koranJatuh',at('koran')+1.6,.8);C('sobek',at('koran')+.5,.45);for(let i=0;i<3;i++)C('ketukKertas',w('koran','sekitar')+.05+i*.3,1);C('kertasBanyak',w('koran','sekitar')+1.2,.5);
 C('bayar3',at('ketemu')-.05,.9);C('naik3',at('ketemu')-.15,.7);KT.forEach((k,i)=>C('blok',k-.05,i===2?1.35:.95,-.4+i*.2));
 for(let i=0;i<3;i++){C('blok',JP(i),.9,[-.4,.4,-.2][i]);C('pegas',hei+i*.16,1,[-.4,.4,0][i]);C('pegas',hei+.45+i*.16,.6,[-.4,.4,0][i])}C('bip',w('pojok','sini')-.05,1);
 C('putar3',r1-.45,1);C('blok',r1+.08,.7);C('putar3',r2-.45,1);C('blok',r2+.08,.7);C('bip',ok-.05,1);C('bayar3',ok+.02,.9);
 C('kelupas3',at('slamet')-.35,.7);C('derit',at('slamet')+.3,.9);C('dengungHP',at('slamet')+.6,1);C('tolak',at('slamet')+.9,.8);C('kayuPutar',mp-.45,1.2);C('botol',mp+.5,1,.3);C('kagetan',mp+.2,.7);C('derit',mp+.65,1);
 C('putar3',at('meja')-.4,.9);C('gong',w('meja','sembilan')-.05,.6);C('tempel',cap94,1.2);C('bip',cap94+.62,1.1);C('naik3',w('meja','tiga')-.3,1);C('roda',w('meja','tiga'),1);C('angin3',w('meja','tiga'),1.2);C('hantam',w('meja','nyampe')+.24,.7);C('ketukKeras',w('meja','nyampe')+.24,.8);
 C('sapu3',at('nomor')-.25,.6,-.4);for(let i=0;i<5;i++)C('telan',at('nomor')+.05+i*.17,.8,-.4+i*.2);C('jepret3',sc-.04,1);C('bip',sc+.04,1);C('sapu3',nm-.1,.8);C('bayar3',nm+.5,1);
 C('jepret3',w('antar','sendiri')-.03,1.2);C('bipRendah',w('antar','sendiri')+.02,1);C('sapu3',w('antar','pesanannya')-.25,.6,.4);C('getar',ms-.05,.5);C('bayar3',ms,1.1);C('langkah3',w('antar','kamu'),1.2,.3);C('sobek',w('antar','ini')+.5,.7);C('ketukKeras',at('paket')-.62,.6);
 C('sapu3',at('paket')-.3,.6,-.4);for(let i=0;i<5;i++)C('papan',at('paket')+.18+i*.24,1,-.4+i*.2);C('putar3',w('paket','paket')-.4,.6);C('ketukKeras',w('paket','gratis')-.05,1.1);C('bayar3',w('paket','gratis')+.05,.8);
 C('kelupas3',at('akhir')-.35,.7);C('telan',w('akhir','muter')+.2,.8);C('botol',at('akhir')+.5,.6);C('dengungHP',w('akhir','sekarang')+.1,1);C('papan',w('akhir','papan')-.05,.8);C('tolak',nk,1.2);C('lemas',nk+.35,.7);
 C('putar3',at('cta')-.35,.7);for(let i=0;i<4;i++)C('pegas',at('cta')+.1+i*.39,.6,-.4+i*.25);C('sorak3',w('cta','bikin')-.1,.8);for(let i=0;i<12;i++)C('ketik3',w('cta','order')-.12+i*.085,.55);C('bayar3',w('cta','order')+1.0,1);C('sorak3',w('cta','order')+1.15,.6)}
const atasT=t=>{judul(t);hit(t);banding(t);bulan(t);rasio(t);heiT(t);tahun(t);coret(t);gratis(t,w('paket','paket')-.12,w('paket','gratis')-.12,w('paket','starter')+.1,at('akhir')-.2);penutup(t,w('cta','bikin')-.12,w('cta','order')-.05)};
putar({c:Object.fromEntries(['muat','hara','batu','arah','masalah','koran','ketemu','pojok','slamet','meja','nomor','paket','akhir','cta'].map(k=>[k,at(k)-.12])),film:F,atas:atasT,bpm:96,mute:[[mb1-.42,mb1+.08],[w('batu','lah')-.42,w('batu','lah')-.02],[at('ketemu')-.5,KT[0]-.06],[mp-.42,mp-.1],[nk-.08,at('cta')-.1]],suasanaBunyi:[['orang',0,w('hook','ngurus'),.6],['pabrik',w('hook','ngurus')-.1,at('muat'),1.3],['siang',at('hara')-.1,at('arah')+2,.7],['malam',at('masalah'),at('ketemu')-.2,.7],['orang',at('slamet')-.1,at('meja')-.1,1],['pabrik',at('meja')-.1,w('meja','tiga'),1.2],['orang',w('meja','nyampe'),at('cta'),.9],['orang',w('cta','bikin'),99.6,.8]],
 musik:[['pabrik','0','hara'],['koto','hara','masalah'],['detektif','masalah','ketemu'],['koto','ketemu','slamet',1.15,1.4],['jalan','slamet','meja'],['pabrik','meja','nomor',.9],['jalan','nomor','paket'],['pesta','paket','akhir'],['lesu','akhir','cta'],['pesta','cta','D']],kunci});
