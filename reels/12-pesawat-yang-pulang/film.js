// REEL 12: "Sayapnya penuh lubang. Tapi yang harus ditebalin, malah mesinnya." Hanggar perang -> survivorship bias -> warung Pak Kumis -> lubang di mesinnya.
import {S,THREE,X,W,H,PI,sin,cos,at,end,wd,clamp,lerp,prog,io,out,inn,ease,suasana,surya,sorot,isi,L1,L2,L3,tanah,putar,cue,kitar,EZ,tulis,kartu,muncul,INK,OR} from '/film/sinema.js';
import {MUL,DUDUK,langkah} from '/film/manusia.js';
import {T,HJ,MR} from '/film/benda.js';
import {F,sh,K,lengkung,pop,jatuh,cap,jd,judul,taruh,gratis,penutup} from '/film/bantu.js';
import * as U from './dunia.js';
const {P1,P2,P3,LUB,YP,lubWarna,putarBal,lempeng,H0,kabutPintu,sinar,papanT,kapur,awan,asap,bara,debu,kertasP,BX,wK,wT,kotaL,meja,bangku,kaleng,kaleng2,krup,piring,nasi,ring,mi,catat,soal,bayang,wald,montir,perwira,kumis,tini,tamu,kms,pilot,kaca,hpX,pad,tgT,jariT,jariW,koin}=U,w=wd;
const min=Math.min,max=Math.max,abs=Math.abs,exp=Math.exp,floor=Math.floor;const D_=90.3;
// ---------- layar
const kot=(x,a,b,c,d,r,f)=>{x.fillStyle=f;x.beginPath();x.roundRect(a,b,c,d,r);x.fill()},bintang=(x,a,b,r,f)=>{x.fillStyle=f;x.beginPath();for(let i=0;i<10;i++){const q=i%2?r*.45:r,k=-PI/2+i*PI/5;x.lineTo(a+q*cos(k),b+q*sin(k))}x.fill()};
const KOM='Enak, tapi kerupuknya mana?',nilai=(n,h,ok)=>x=>{x.fillStyle='#fff';x.fillRect(0,0,780,1640);x.fillStyle='#e9f7ee';x.fillRect(0,0,780,430);T(x,'19.42',110,60,38,INK);x.fillStyle=HJ;x.beginPath();x.arc(390,205,78,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=18;x.lineCap='round';x.beginPath();x.moveTo(352,208);x.lineTo(380,236);x.lineTo(432,178);x.stroke();T(x,'Pesanan Selesai!',390,350,66,INK);T(x,'Bagaimana pengalaman Anda?',390,520,46,'#5a6070',{w:700});for(let i=0;i<5;i++)bintang(x,130+i*130,650,58,i<n?'#ffb21f':'#dcdfe6');T(x,'Komentar (opsional)',60,800,42,'#7a8090',{al:'left',w:700});kot(x,50,845,680,330,28,'#f3f4f7');const s=KOM.slice(0,h),c=s.length>14?[s.slice(0,11),s.slice(11)]:[s];c.forEach((q,i)=>T(x,q.trim(),90,930+i*84,60,INK,{al:'left'}));kot(x,50,1250,680,150,36,ok?HJ:n?OR:'#d5d8df');T(x,ok?'Terima kasih!':'Kirim',390,1328,64,'#fff')};
const padL=k=>{if(pad.k===k)return;pad.k=k;pad.t.redraw(x=>{x.fillStyle='#f4f5f8';x.fillRect(0,0,1400,980);x.fillStyle=INK;x.fillRect(0,0,1400,130);T(x,'Ulasan pelanggan',50,68,64,'#fff',{al:'left'});const b=(y,n,s,m,hl)=>{kot(x,50,y,1300,hl?330:210,36,'#fff');if(hl){x.strokeStyle=OR;x.lineWidth=10;x.beginPath();x.roundRect(50,y,1300,330,36);x.stroke()}for(let i=0;i<5;i++)bintang(x,120+i*92,y+(hl?95:72),hl?44:34,i<n?'#ffb21f':'#dcdfe6');T(x,m,1300,y+(hl?95:72),50,'#8a90a0',{al:'right',w:700});T(x,s,95,y+(hl?225:152),hl?92:58,INK,{al:'left'})};if(k){b(180,3,'Kerupuknya mana?','Meja 2',1);b(550,4,'Nasinya mantap','Meja 5');b(790,4,'Kerupuk habis terus','Meja 1')}})};
// ---------- panggung
const orang=[wald,montir,perwira,kumis,tini,...tamu],lepas=[P1,P2,P3,...lempeng,papanT,kertasP,meja,...bangku,kaleng,kaleng2,...krup,...piring,...nasi,...ring,mi,catat,...soal,...bayang,kaca,hpX,pad,tgT,jariT,jariW,koin,kapur];
const botolV=v=>meja.traverse(o=>{if(o.userData.botol)o.visible=v});
const mulai=(r,mood)=>{botolV(true);for(const p of orang)p.root.visible=false;for(const g of lepas)g.visible=false;H0.visible=kabutPintu.visible=r===0;sinar.forEach(m=>m.visible=r===0);wK.visible=wT.visible=r===1;kotaL.forEach(m=>m.visible=r===1);tanah.visible=r!==2;tanah.position.x=r===1?BX:0;asap.mati();awan.mati();bara.m.visible=debu.m.visible=false;pilot.visible=false;kms.visible=true;kms.rotation.z=0;kms.scale.setScalar(1);suasana(mood);surya.target.position.set(r===2?80:r*40,0,.5);sorot.intensity=L1.intensity=L2.intensity=L3.intensity=0;sorot.penumbra=.7;sorot.decay=1.4;L1.distance=9;L2.distance=14;L3.distance=9;L1.color.set('#ffd8b0');L2.color.set('#6f8cff');L3.color.set('#ffc080');for(const p of[P1,P2,P3]){p.position.set(0,YP,0);p.rotation.set(0,0,0);p.scale.setScalar(1);p.kap.forEach((c,i)=>{c.position.set(i?1.75:-1.75,-.02,2.0);c.rotation.set(0,0,0);c.visible=true})}P1.titik(()=>0);for(const l of lempeng){l.scale.setScalar(1);l.rotation.set(0,0,0)}for(const q of[...soal,...krup,...piring,...nasi,kaleng,kaleng2,catat,papanT,mi])q.scale.setScalar(1),q.rotation.set(0,0,0);soal[0].coret(0);kaleng.tutup.visible=true;kaleng.tutup.position.x=0;kaleng.tutup.rotation.set(0,0,0);kaleng2.children[1].rotation.set(0,0,0);lubWarna('#050505')};
const debuS=(t,c,a=5)=>{debu.m.visible=true;for(let i=0;i<90;i++)debu.set(i,c[0]+((i*.731+.01*t*(1+i%3))%1-.5)*a,c[1]+((i*.417+t*.014*(1+i%4))%1)*3.2,c[2]+((i*.293)%1-.5)*a,.4+.9*max(0,sin(t*1.6+i*2)))};
// hanggar: cahaya hangat dari pintu belakang, isi biru-hijau
const hanggar=(t,o={})=>{mulai(0,'subuh');S.fog.color.set('#6e8a8a');S.fog.density=.028;surya.position.set(3,7,-9);surya.color.set('#ffd2a0');surya.intensity=o.s??2.2;isi.intensity=.5;isi.color.set('#8fb0b4');S.environmentIntensity=.32;L1.position.set(-1.9,3.3,1.5);L1.color.set('#ffcf90');L1.intensity=16;L2.position.set(4,2.4,5.5);L2.color.set('#6fa8b8');L2.intensity=14;L3.position.set(1.9,3.3,3.5);L3.intensity=11;P1.visible=true;debuS(t,[0,.5,2],7)};
const angkasa=(t,o={})=>{mulai(2,'pagi');S.fog.color.set('#e9c9a8');S.fog.density=.006;surya.position.set(86,7,-7);surya.color.set('#ffc890');surya.intensity=3.4;isi.intensity=.75;S.environmentIntensity=.5;const v=o.v??5;for(let i=0;i<46;i++){const q=((i*.618+t*.02*v)%1),z=lerp(16,-34,1-q)*-1+0,s=3+5*((i*.37)%1),sd=i%2?1:-1;awan.set(i,80+sd*(4+15*((i*.271)%1)),-4.5-2*((i*.53)%1)+(i%5===0?5:0),z,s,.75*sin(q*PI)**.5,i,i%3?'#fff1e2':'#f3cfb8')}};
const malam=(t,o={})=>{mulai(1,'malam');S.fog.color.set('#1b2046');S.fog.density=.03;L1.position.set(BX-.2,2.0,.3);L1.color.set('#ffc583');L1.intensity=o.l??11;L2.position.set(BX-3.5,2.6,3.5);L2.color.set('#5f86ff');L2.intensity=10;L3.position.set(BX+5.6,1.9,1.4);L3.color.set('#ffd28a');L3.intensity=7;sorot.position.set(BX+1.5,3.6,5);sorot.target.position.set(BX,.9,.8);sorot.angle=.7;sorot.intensity=o.so??20;debuS(t,[BX,.6,1.5],5);if(o.api!==0){asap.kolom(t,[BX+1.1,.95,-.85],{n:14,naik:1.1,lebar:.16,s0:.1,s1:.5,o:.3,laju:.5,angin:.25});bara.m.visible=true;for(let i=0;i<90;i++){const u=(t*(1.1+.5*((i*.37)%1))+i*.137)%1,a=i*2.4;bara.set(i,BX+1.1+.16*(1-u)*cos(a)+.03*sin(t*9+i),.74+.42*u,-.85+.16*(1-u)*sin(a),(1-u)*(i<60?2.4:.7))}}};
const KU=(t,o={})=>kumis.set({x:BX+.25,z:-1.45,y:0,mulut:MUL.senyum,aL:[-.7,.12,-1.0],aR:[-.7,.12,-1.0],...o},t);
const duduk=(p,t,x,o={})=>p.set({x:BX+x,z:2.75,ry:PI,...DUDUK,bob:-.36,mulut:MUL.senyum,aL:[-.85,.1,-1.0],aR:[-.95,.1,-1.15],...o},t);
const mejaS=(isiP='nasi',n=4)=>{meja.visible=true;for(let i=0;i<n;i++){bangku[i].visible=true;bangku[i].position.set(BX-.96+i*.64,0,2.78)}const a=isiP==='nasi'?nasi:piring;for(let i=0;i<min(n,a.length);i++){a[i].visible=true;a[i].position.set(BX-.96+i*.64,.757,2.18);a[i].rotation.y=PI+i}kaleng.visible=true;kaleng.position.set(BX+.36,.757,1.88);kaleng.rotation.y=0};
const kr=(i,x,y,z,r=[0,0,0],s=2.1)=>{const k=krup[i];k.visible=true;k.position.set(x,y,z);k.rotation.set(...r);k.scale.setScalar(s)};
const jadiT=(t,n,sp,o={})=>P1.titik(i=>{const q=i<n?t-sp(i):-1;return q<0?0:1+.8*exp(-q*9)*cos(q*22)});
// ---------- tulisan
const balon=(t,s,x,y,a,b,z=70,ekor=1,f='#fff',c=INK)=>muncul(t,x,y,a,b,()=>{X.font=`900 ${z}px Jakarta`;const u=X.measureText(s).width+80;kartu(-u/2,-z*.85,u,z*1.7,z*.6);if(ekor){X.fillStyle='#fff';X.beginPath();X.moveTo(ekor*20-24,z*.8);X.lineTo(ekor*60,z*1.4);X.lineTo(ekor*20+26,z*.8);X.fill()}tulis(s,0,4,z,c,{al:'center'})});
const sumber=(t,s,a,b)=>muncul(t,W/2,1330,a,b,()=>{X.font='700 34px Jakarta';const u=X.measureText(s).width+56;X.fillStyle='rgba(20,24,38,.72)';X.beginPath();X.roundRect(-u/2,-32,u,64,32);X.fill();tulis(s,0,2,34,'#fff',{al:'center',w:700})});
// ================= FILM
let a,b;
// 1. sayap di awan, cahaya tembus lubang
a=0;b=w('hook','penuh')+.02;
const terbang=(t,o={})=>{angkasa(t,o);P1.visible=true;P1.position.set(80,0+.06*sin(t*2.1),0);P1.rotation.set(.03*sin(t*1.7),0,.05*sin(t*1.3)+(o.roll||0));putarBal(P1,t);lubWarna('#ffdca8',2.2)};
sh(a,b,(t,a,b)=>{terbang(t,{v:9});asap.kolom(t,[80-3.6,.1,.1],{n:18,naik:.1,lebar:.2,s0:.1,s1:.9,o:.4,laju:1.6})},K([a,{p:[85.6,1.5,4.6],l:[82.4,.15,.9],f:46,fok:[82.8,.15,1],ap:.4,roll:-.22}],[b,{p:[84.6,1.15,2.9],l:[82.7,.12,.9],f:42,fok:[82.8,.15,1],ap:.45,roll:-.05},'rem']));
a=b;b=w('hook','tapi')-.08;
sh(a,b,(t)=>{terbang(t,{v:12})},K([a,{p:[82.2,.85,2.0],l:[82.75,.1,.95],f:38,fok:[82.8,.14,1],ap:.6,roll:.16}],[b,{p:[83.3,.62,1.75],l:[83.05,.1,.9],f:36,fok:[83.05,.14,.9],ap:.6,roll:-.04},'dorong']),{pindah:'potong'});
jd('Penuh lubang!',.06,w('hook','tapi')-.12,{z:112,w:MR});
// 3. lempeng mau ditaruh di sayap
a=b;b=w('hook','malah')-.05;const ms=w('hook','mesinnya')+.02;
sh(a,b,(t,a,b)=>{hanggar(t);montir.set({x:2.95,z:3.05,ry:PI+.15,mulut:MUL.senyum,aL:[-1.75,.12,-.25],aR:[-1.75,.12,-.25],tanganL:'pegang',tanganR:'pegang',ke:[2.8,1.4,1]},t);const l=lempeng[0];l.visible=true;l.position.set(2.92,lerp(1.95,1.66,io(prog(t,a,b))),2.2+.0*t);l.rotation.set(.15,0,.06*sin(t*8))},K([a,{p:[5.7,2.6,4.7],l:[3.0,1.5,2.4],f:46,fok:[2.9,1.7,2.2],ap:.35,roll:.1}],[b,{p:[5.2,2.25,5.0],l:[2.95,1.5,2.4],f:44,fok:[2.9,1.7,2.2],ap:.35,roll:-.02},'halus']),{pindah:'zoom',lama:.36});
// 4. eh, mesinnya
a=b;b=at('perang')-.1;
sh(a,b,(t,a,b)=>{hanggar(t);const u=inn(prog(t,a+.05,ms)),l=lempeng[0];l.visible=true;l.scale.setScalar(.92);l.position.set(lerp(3.4,1.75,u),lerp(2.6,1.72,u)+.3*sin(u*PI),lerp(1.9,1.62,u));l.rotation.set(lerp(-2.4,0,u),lerp(1.5,0,u),lerp(3,0,u));const q=t-ms;if(q>0){bara.m.visible=true;for(let i=0;i<90;i++){const A=i*2.4,v=.8+1.6*((i*.618)%1);bara.set(i,1.75+cos(A)*v*q,1.75+(1.2+1.4*((i*.41)%1))*q-4*q*q,1.7+sin(A)*v*q,max(0,1-q*1.8)*1.5+.001)}}montir.set({x:2.95,z:2.95,ry:PI+.7,mulut:MUL.kaget,mata:1.35,alis:1,ke:[1.75,1.5,1.8],aL:[-1.1,.4,-1.2],aR:[-1.1,.4,-1.2],tanganL:'buka',tanganR:'buka'},t)},(t,a,b)=>{const u=EZ.dorong(prog(t,a,b));return{p:[lerp(4.1,2.9,u),lerp(1.9,2.15,u),lerp(5.6,5.1,u)],l:[lerp(2.4,1.85,u),lerp(1.8,1.55,u),1.9],f:44,fok:[1.75,1.5,2.2],ap:.35,roll:lerp(-.12,.03,u),gc:.05*exp(-max(0,t-ms)*7)*(t>ms)}},{pindah:'potong'});
jd('Kok MESINNYA?',ms-.05,b+.05,{z:112,w:INK});
// 5. perang dunia kedua: hanggar berkabut
a=b;b=w('perang','pesawat')-.12;
sh(a,b,(t,a,b)=>{hanggar(t,{s:3});P1.position.set(-1.0,YP,2.4);P1.rotation.y=.28;P2.visible=true;P2.position.set(4.1,YP,-5.4);P2.rotation.y=-.2;P3.visible=true;P3.position.set(-5.0,YP,-6.5);P3.rotation.y=.3;montir.set({x:2.9,z:3.4,...langkah((t-a)*7,.5),ry:-PI/2,x:lerp(4.6,2.6,prog(t,a,b)),mulut:MUL.datar},t);perwira.set({x:1.5,z:5.4,ry:-2.5,mulut:MUL.datar,aL:[.35,.1,-.9],aR:[.35,.1,-.9],ke:[-1,1.6,2]},t);asap.kolom(t,[0,.0,-3],{n:24,naik:.7,lebar:5,s0:1.4,s1:3,o:.16,laju:.12})},K([a,{p:[3.4,3.5,12.6],l:[0,1.7,0],f:52,fok:[0,1.5,3],ap:.15,roll:.05}],[b,{p:[1.6,2.0,10.6],l:[-.2,1.75,0],f:50,fok:[-.5,1.5,4],ap:.2,roll:-.02},'halus']),{pindah:'kupas',lama:.62});
jd('Perang Dunia II',w('perang','perang')-.25,b,{z:104,w:INK});
// 6. pesawat pulang, mendarat dari kabut
a=b;b=w('perang','badannya')-.1;
sh(a,b,(t,a,b)=>{hanggar(t,{s:4});const u=out(prog(t,a-.2,b+.3));P1.position.set(0,YP+.03*abs(sin(t*21))*(1-u),lerp(-13,-.8,u));P1.rotation.set(0,.0,.03*sin(t*6)*(1-u));putarBal(P1,t,34*(1-.5*u));asap.kolom(t,[1.75,1.5,P1.position.z+.4],{n:20,naik:.9,lebar:.7,s0:.2,s1:1.2,o:.42,laju:.8,angin:-.4});for(let i=0;i<14;i++){const q=(t*1.5+i/14)%1;asap.set(24+i,(i%2?1:-1)*1.75+.5*sin(i),.15+.4*q,P1.position.z+1.2-2.5*q,.3+q,.3*(1-q),i,'#d9c8b0')}},K([a,{p:[2.3,.55,7.4],l:[0,1.7,-3],f:48,fok:[0,1.5,-1],ap:.3,roll:-.09,gc:.03}],[b,{p:[1.6,.75,6.2],l:[0,1.75,0],f:48,fok:[0,1.5,1.5],ap:.35,roll:.03,gc:.008},'halus']),{pindah:'potong'});
jd('Pulang!',w('perang','pulang')-.06,b,{z:120,w:HJ});
// 7. menyusuri badan bolong
a=b;b=at('tebak')-.08;
sh(a,b,(t,a,b)=>{hanggar(t);lubWarna('#120d08')},K([a,{p:[1.85,2.4,-2.9],l:[.45,1.75,-1.9],f:42,fok:[.5,1.85,-1.9],ap:.55,roll:.14}],[b,{p:[1.75,2.25,-.35],l:[.5,1.85,-.5],f:42,fok:[.6,1.85,-.6],ap:.55,roll:-.02},'lurus']),{pindah:'sapu',arah:1});
// 8. dari atas, titik merah muncul
a=b;b=w('tebak','mesinnya')-.1;const t0=w('tebak','bolong')-.1;
const SPW=i=>i<34?t0+.1+i*.022:w('tebak','badannya')-.1+(i-34)*.026;
sh(a,b,(t,a,b)=>{hanggar(t,{s:3});H0.visible=false;sinar.forEach(m=>m.visible=false);kabutPintu.visible=false;isi.intensity=.95;L1.intensity=26;L1.distance=16;L1.position.set(-2,5,1);jadiT(t,54,SPW)},K([a,{p:[.8,10.5,2.2],l:[0,1.4,.55],f:50,fok:[0,1.6,.6],ap:.1,roll:.42}],[b,{p:[.05,12.8,.6],l:[0,1.4,.1],f:50,fok:[0,1.6,.6],ap:.1,roll:.0},'rem']),{pindah:'putar',lama:.44});
jd('Bolong: sayap + badan',w('tebak','sayap')-.1,b,{z:80,w:MR});
// 9. mesin mulus
a=b;b=w('tebak','jadi')-.1;
sh(a,b,(t,a,b)=>{hanggar(t);const u=EZ.io(prog(t,a+.05,a+.6));P1.kap[1].position.z=2.0+1.4*u;P1.kap[1].position.y=-.02+.9*u;P1.kap[1].rotation.set(-.9*u,0,0);P1.bal[1].visible=true;P1.bal[1].rotation.z=.4+.8*t;sorot.position.set(3.4,2.6,6);sorot.target.position.set(1.75,1.4,2.2);sorot.angle=.4;sorot.intensity=26},K([a,{p:[2.9,1.75,4.9],l:[1.75,1.42,2.2],f:40,fok:[1.75,1.4,2.3],ap:.5,roll:-.1}],[b,{p:[2.35,1.5,4.3],l:[1.75,1.5,2.2],f:40,fok:[1.75,1.4,2.3],ap:.5,roll:.03},'dorong']),{pindah:'potong'});
jd('Mesin: mulus',w('tebak','mulus')-.12,b,{z:110,w:HJ});
// 10. dilapis yang mana
a=b;b=at('logis')-.08;
sh(a,b,(t,a,b)=>{hanggar(t);P1.position.z=-1.2;montir.set({x:.05,z:4.9,ry:0,mulut:MUL.ragu,alis:.8,hy:.7*sin((t-a)*4.2),mata:1.15,aL:[-1.25,.1,-.9],aR:[-1.25,.1,-.9],tanganL:'pegang',tanganR:'pegang'},t);const l=lempeng[0];l.visible=true;l.position.set(.05,1.08,5.32);l.rotation.set(PI/2-.25,0,.05*sin(t*5));l.scale.setScalar(.8)},K([a,{p:[-.8,1.25,8.4],l:[0,1.5,4.4],f:44,fok:[0,1.4,5],ap:.35,roll:.08}],[b,{p:[.25,1.4,7.9],l:[0,1.5,4.4],f:44,fok:[0,1.4,5],ap:.35,roll:-.02},'halus']),{pindah:'sapu',arah:-1});
// 11. sayap ditumpuki besi
a=b;b=w('logis','kelihatannya')-.08;const JL=i=>at('logis')-.05+i*.075;
const PL=i=>{const s=i%2?1:-1,j=floor(i/2);return[s*(2.75+.62*(j%3)),.24+.06*floor(j/3)+.1*(j%3)*.2,.95+.12*sin(i*3)]};
const tumpukB=(t,berat=0)=>{lempeng.forEach((l,i)=>{const q=t-JL(i),p=PL(i);if(q<-.18)return;const y=q<0?3*(-q/.18)**1.5:.05*exp(-q*10)*abs(sin(q*30));l.visible=true;l.position.set(p[0],YP+p[1]+y-berat*.0,p[2]);l.rotation.set(0,.3*sin(i*5),(p[0]>0?1:-1)*.03)})};
sh(a,b,(t,a,b)=>{hanggar(t);tumpukB(t);perwira.set({x:2.35,z:4.2,ry:.1,mulut:MUL.grin,alis:.5,aR:[-1.5,.1,-1.35],tanganR:'genggam',aL:[.3,.1,-.9],ke:[1,1.6,9]},t)},K([a,{p:[3.6,2.1,8.0],l:[2.0,1.6,2],f:46,fok:[1.5,1.7,2.5],ap:.25,roll:-.08}],[b,{p:[3.0,2.4,7.4],l:[2.3,1.65,2],f:46,fok:[1.2,1.7,3],ap:.25,roll:.02},'halus']),{pindah:'potong'});
jd('Lapis sayapnya?',at('logis')-.05,w('logis','masuk')-.1,{z:100,w:OR});
// 12. saking berat, melorot
a=b;b=at('wald')-.12;const ml=w('logis','akal')-.08;
sh(a,b,(t,a,b)=>{hanggar(t);const u=t>ml?1-exp(-(t-ml)*9)*cos((t-ml)*20):0;P1.position.y=YP-.42*u;P1.rotation.x=.0;P1.rotation.z=.10*u;tumpukB(t);lempeng.forEach((l,i)=>{l.position.y+=-.42*u+l.position.x*.10*u;l.position.x-=0;l.rotation.z+=.1*u});perwira.set({x:.2,z:4.7,ry:PI-.2,mulut:MUL.kaget,mata:1.3,alis:1.2,ke:[0,1.5,2],aL:[-1.4,.5,-1.3],aR:[-1.4,.5,-1.3],tanganL:'buka',tanganR:'buka'},t);if(t>ml)for(let i=0;i<22;i++){const q=prog(t,ml,ml+.8);asap.set(i,(i%2?1:-1)*(1.75+.9*out(q)*cos(i)),.15+.3*q,1.6+.9*out(q)*sin(i*1.7),.4+.9*q,.5*(1-q),i,'#d9c8b0')}},(t,a,b)=>({p:[lerp(-2.6,-1.9,prog(t,a,b)),1.35,lerp(9.2,8.7,prog(t,a,b))],l:[.5,1.55,1.5],f:52,fok:[0,1.4,3],ap:.2,roll:.03,gc:.07*(t>ml)*exp(-max(0,t-ml)*6)}),{pindah:'potong'});
// 13. Abraham Wald
a=b;b=w('wald','ngitungnya')-.1;
sh(a,b,(t,a,b)=>{hanggar(t);P1.position.set(-1.5,YP,-3.4);papanT.visible=true;papanT.position.set(.55,0,3.2);papanT.rotation.y=-.12;papanT.isi(54);const u=ease(t,a+.12,a+.55);wald.set({x:-.38,z:3.85,ry:lerp(PI-.5,.12,u),mulut:MUL.senyum,alis:.2,aR:[-1.15,-.15,-1.5],tanganR:'jepit',aL:[-.2,.1,-.5],ke:u>.5?[.1,1.5,8]:[.5,1.7,3]},t);sorot.position.set(-1.4,3.2,6.6);sorot.target.position.set(0,1.4,3.4);sorot.angle=.5;sorot.intensity=22},K([a,{p:[1.0,1.35,6.9],l:[.0,1.45,3.6],f:44,fok:[-.3,1.45,3.95],ap:.4,roll:-.08}],[b,{p:[.1,1.45,6.2],l:[-.02,1.5,3.6],f:44,fok:[-.3,1.45,3.95],ap:.42,roll:.02},'dorong']),{pindah:'kupas',arah:-1,lama:.6});
// 14. ngitungnya beda: papan
a=b;b=w('wald','yang')-.08;
sh(a,b,(t,a,b)=>{hanggar(t);P1.visible=false;papanT.visible=true;papanT.position.set(0,0,3.2);papanT.isi(54);const u=prog(t,a,b);taruh(jariW,[lerp(.62,-.55,u),lerp(1.5,2.05,u)+.05*sin(t*14),3.27],[.45,-.7,.75],.2,'jepit',1.35);sorot.position.set(-1.6,3.2,6);sorot.target.position.set(0,1.7,3.2);sorot.angle=.5;sorot.intensity=17},K([a,{p:[.7,1.6,5.6],l:[.1,1.62,3.2],f:42,fok:[0,1.7,3.25],ap:.35,roll:.1}],[b,{p:[-.2,1.72,5.3],l:[0,1.62,3.2],f:42,fok:[0,1.7,3.25],ap:.35,roll:-.02},'halus']),{pindah:'potong'});
jd('Ngitungnya beda',w('wald','ngitungnya')-.04,w('wald','cuma')-.12,{z:98,w:INK});
// 15. yang kamu lihat ini
a=b;b=w('wald','cuma')-.1;
sh(a,b,(t,a,b)=>{hanggar(t,{s:3});P1.position.set(-1.9,YP,2.0);P1.rotation.y=.5;P2.visible=P3.visible=true;P2.position.set(3.3,YP,-1.6);P2.rotation.y=.5;P3.position.set(-2.6,YP,-6.8);P3.rotation.y=.5;wald.set({x:1.55,z:6.6,ry:PI-.5,aR:[-1.55,-.2,-.2],tanganR:'tunjuk',mulut:MUL.datar,ke:[-1,1.6,1]},t)},K([a,{p:[2.9,1.9,9.6],l:[.1,1.6,2],f:50,fok:[-.5,1.5,4],ap:.2,roll:-.08}],[b,{p:[2.2,2.2,9.7],l:[-.1,1.6,2],f:50,fok:[-.5,1.5,4],ap:.2,roll:.02},'halus']),{pindah:'sapu',arah:1});
// 16. satu-satu pulang
a=b;b=at('hilang')-.1;
sh(a,b,(t,a,b)=>{angkasa(t,{v:6});lubWarna('#1a120c');[P1,P2,P3].forEach((p,i)=>{p.visible=true;const u=prog(t,a-.3+i*.3,b+.5+i*.3);p.position.set(80+[-2.2,2.6,-.2][i],lerp([2.4,3.6,5.2][i],[-1.4,-.4,1.6][i],u),lerp(-26,1.5-i*3.5,u));p.rotation.set(.08,0,.10*sin(t*1.5+i*2));putarBal(p,t+i)});asap.kolom(t,[P1.position.x+1.7,P1.position.y+.1,P1.position.z-.5],{n:16,naik:.6,lebar:.3,s0:.2,s1:1.6,o:.5,laju:.9,angin:.6})},K([a,{p:[80.6,.3,11],l:[80,1.0,-8],f:48,fok:9,ap:.2,roll:.06}],[b,{p:[79.6,.2,10],l:[80,1.0,-8],f:48,fok:9,ap:.2,roll:-.05},'halus']),{pindah:'zoom',lama:.4});
jd('Cuma yang PULANG',w('wald','berhasil')-.08,b,{z:84,w:HJ});
// 17. tempat parkir kosong
a=b;b=w('hilang','karena')-.1;
sh(a,b,(t,a,b)=>{hanggar(t,{s:1.6});P1.visible=false;kapur.visible=true;kapur.position.set(0,.012,1.2);L1.intensity=3;L3.intensity=2;L2.intensity=6;sorot.position.set(.5*sin(t*1.6),5,1.6);sorot.target.position.set(0,0,1.6);sorot.angle=.62;sorot.penumbra=.5;sorot.intensity=46;sorot.color.set('#ffe2b8');montir.set({x:-1.0,z:4.9,ry:PI-.15,mulut:MUL.sedih,alis:.6,hx:.35,aL:[.1,.02,-.3],aR:[.1,.02,-.3],ke:[0,0,2]},t)},K([a,{p:[1.6,3.6,9.0],l:[0,.45,1.6],f:46,fok:[0,.1,2],ap:.2,roll:.05}],[b,{p:[.8,4.2,8.4],l:[0,.4,1.5],f:46,fok:[0,.1,2],ap:.2,roll:0},'halus']),{pindah:'kilat',lama:.4});
jd('Yang kena mesin...',at('hilang')-.02,b,{z:92,w:INK});
// 18. langit kosong
a=b;b=at('istilah')-.12;
sh(a,b,(t,a,b)=>{angkasa(t,{v:1.2});suasana('subuh');S.fog.color.set('#c98a6a');S.fog.density=.012;surya.position.set(80,3,-9);const u=prog(t,a,b);P1.visible=true;P1.position.set(80.4+.8*u,2.0-.7*u,lerp(-10,-27,u));P1.rotation.set(0,PI,.12);putarBal(P1,t);lubWarna('#050505');for(let i=0;i<34;i++){const q=i/34,z=lerp(-3,P1.position.z,q);asap.set(i,81.9+.8*u*q+.25*sin(i),2.1-.7*u*q+.18*sin(i*1.7),z,.5+1.3*(1-q),.34*(1-.4*(1-q)),i,'#5a4a4a')}},K([a,{p:[79.7,1.2,3],l:[80.2,2.0,-12],f:44,fok:14,ap:.2,roll:-.05}],[b,{p:[79.9,1.5,2.4],l:[80.3,1.9,-14],f:46,fok:16,ap:.2,roll:0},'lurus']),{pindah:'kupas',lama:.7});
// 19. bagian yang nggak ada datanya
a=b;b=w('istilah','ini')-.12;
sh(a,b,(t,a,b)=>{hanggar(t);P1.position.set(2.2,YP,-4);papanT.visible=true;papanT.position.set(.1,0,3.2);papanT.isi(54,t>w('istilah','yang')?2:t>a+.35?1:0);wald.set({x:-.86,z:4.0,ry:.6,mulut:MUL.datar,aR:[-1.75,.5,-.45],aL:[-.2,.1,-.5],tanganR:'tunjuk',ke:[.5,1.9,3.3],alis:-.2},t);sorot.position.set(-1.4,3.2,6.6);sorot.target.position.set(0,1.6,3.3);sorot.angle=.5;sorot.intensity=19},K([a,{p:[-.9,1.5,7.0],l:[-.3,1.55,3.3],f:46,fok:[0,1.7,3.3],ap:.3,roll:.07}],[b,{p:[.1,1.6,6.6],l:[-.2,1.6,3.3],f:44,fok:[0,1.7,3.3],ap:.3,roll:-.02},'halus']),{pindah:'sapu',arah:-1});
jd('Datanya cuma yang selamat',at('istilah')-.02,b,{z:66,w:MR});
// 20. survivorship bias: kamera lewat mesin
a=b;b=at('warung')-.12;const sb=w('istilah','survivorship');
sh(a,b,(t,a,b)=>{hanggar(t,{s:3});putarBal(P1,t,1.4);P1.kap[1].visible=false;jadiT(t,54,i=>a-1);sorot.position.set(3.2,2.8,6.5);sorot.target.position.set(1.75,1.4,2.2);sorot.angle=.5;sorot.intensity=24},K([a,{p:[3.9,2.5,7.2],l:[1.5,1.5,2],f:46,fok:[1.75,1.4,2.3],ap:.35,roll:-.12}],[b,{p:[1.2,1.75,4.9],l:[1.7,1.45,2],f:44,fok:[1.75,1.4,2.3],ap:.45,roll:.03},'halus']),{pindah:'putar',lama:.4});
jd('SURVIVORSHIP BIAS',sb-.06,b+.04,{z:88,w:OR});
// 21. pesawat kertas nyebrang ke warung
a=b;b=w('warung','sama')-.1;
sh(a,b,(t,a,b)=>{hanggar(t);P1.position.set(-1.2,YP,-2);kertasP.visible=true;const u=prog(t,a,b);kertasP.position.set(lerp(-1.3,.9,u),1.55+.25*sin(u*5),lerp(3.4,6.4,u));kertasP.rotation.set(-.15*cos(u*5),lerp(.75,.35,u),.35*sin(t*5));kertasP.scale.setScalar(1.5);wald.set({x:-1.5,z:3.1,ry:.6,mulut:MUL.senyum,aR:[-2.2,.2,-.3],tanganR:'jepit',ke:[1,1.5,7]},t)},K([a,{p:[.2,1.35,7.3],l:[-.9,1.5,3.4],f:46,fok:[-.6,1.5,4.6],ap:.4,roll:.1}],[b,{p:[.7,1.4,8.0],l:[.4,1.55,5],f:46,fok:[.8,1.5,6.2],ap:.4,roll:-.05},'halus']),{pindah:'potong'});
a=b;b=at('kumis')-.12;
sh(a,b,(t,a,b)=>{malam(t);mejaS('nasi');duduk(tamu[0],t,-.96);duduk(tamu[3],t,.32);KU(t,{aR:[-1.2-.35*sin(t*9),.1,-1]});kertasP.visible=true;const u=prog(t,a,b);kertasP.position.set(lerp(BX+2.2,BX-.2,u),lerp(2.2,1.25,u)+.12*sin(u*7),lerp(5.2,2.4,u));kertasP.rotation.set(.2,lerp(-2.2,-2.7,u),.4*sin(t*5));kertasP.scale.setScalar(1.4)},K([a,{p:[BX+2.4,1.7,7.4],l:[BX+.3,1.45,0],f:50,fok:[BX,1.3,2],ap:.25,roll:-.12}],[b,{p:[BX+.7,1.55,6.6],l:[BX+.05,1.4,0],f:48,fok:[BX,1.3,1.5],ap:.25,roll:.03},'halus']),{pindah:'kilat',lama:.3});
jd('Hubungannya sama warung?',w('warung','hubungannya')-.1,b,{z:64,w:INK});
// 23. Pak Kumis
a=b;b=w('kumis','tiap')-.1;const kt=(t)=>{kms.rotation.z=.10*sin(t*11)};
sh(a,b,(t,a,b)=>{malam(t);KU(t,{x:BX+.35,z:-.05,mulut:MUL.senyum,alis:.6,aL:[.3,.1,-.9],aR:[-1.35,.2,-2.25],tanganR:'jepit',ke:[BX+.4,1.5,5]});kt(t);kms.scale.setScalar(1+.12*exp(-max(0,t-a-.1)*5)*sin((t-a)*22))},K([a,{p:[BX+1.2,1.3,2.6],l:[BX+.35,1.42,0],f:42,fok:[BX+.35,1.45,.15],ap:.45,roll:.1}],[b,{p:[BX+.45,1.42,2.05],l:[BX+.35,1.45,0],f:42,fok:[BX+.35,1.45,.15],ap:.5,roll:-.02},'dorong']),{pindah:'zoom',lama:.36});
jd('Pak Kumis',w('kumis','pak')-.05,b+.1,{z:124,w:OR});
// 24. enak nggak?
a=b;b=w('kumis','semua')-.1;
sh(a,b,(t,a,b)=>{malam(t);mejaS('nasi');KU(t,{x:BX-.35,z:1.15,ry:.35,lean:.3,mulut:t>w('kumis','enak')?MUL.o:MUL.senyum,omong:.8,mata:1.2,alis:.8,aL:[-.5,.1,-1.2],aR:[-.5,.1,-1.2],ke:[BX+.32,1.1,2.9]});duduk(tamu[1],t,.32,{ke:[BX-.3,1.4,1.2],mulut:MUL.datar,aR:[-1.2,-.1,-1.9],tanganR:'jepit'});duduk(tamu[0],t,-.96,{aR:[-1.2+.2*sin(t*5),-.1,-1.8],tanganR:'jepit'})},K([a,{p:[BX+2.0,1.45,3.9],l:[BX-.05,1.2,1.6],f:46,fok:[BX-.2,1.3,1.6],ap:.35,roll:-.08}],[b,{p:[BX+1.5,1.4,4.2],l:[BX-.05,1.25,1.6],f:46,fok:[BX-.2,1.3,1.6],ap:.35,roll:.03},'halus']),{pindah:'sapu',arah:1});
// 25. semua jawab enak
a=b;b=at('iya')-.1;const EN=w('kumis','enak',1);
sh(a,b,(t,a,b)=>{malam(t,{so:15,api:0});wK.visible=false;mejaS('nasi');sorot.position.set(BX-.8,3.0,-.2);sorot.target.position.set(BX,1,2.8);[0,1,3,4].forEach((n,i)=>{const g=t>EN-.05+i*.05?1:0;duduk(tamu[n],t,-.96+i*.64,{ry:PI,ke:[BX,1.3,0],mulut:g?MUL.grin:MUL.datar,alis:.5*g,aR:g?[-1.5,-.05,-1.5]:[-.95,.1,-1.15],tanganR:'genggam',bob:-.36+.03*g*abs(sin(t*9+i))})})},K([a,{p:[BX-1.3,1.5,-.35],l:[BX-.1,1.0,2.7],f:52,fok:[BX,1,2.7],ap:.2,roll:.08}],[b,{p:[BX+.1,1.55,-.85],l:[BX,1.0,2.7],f:52,fok:[BX,1,2.7],ap:.2,roll:-.02},'halus']),{pindah:'potong'});
// 26. ya iyalah
a=b;b=w('iya','yang')-.08;
sh(a,b,(t,a,b)=>{malam(t);KU(t,{x:BX+.2,z:-.1,mulut:MUL.grin,mata:.7,alis:.8,hx:.12*sin(t*8),aL:[-.4,.2,-1.8],aR:[-.4,.2,-1.8]});kt(t)},K([a,{p:[BX-.55,1.35,2.2],l:[BX+.2,1.42,0],f:40,fok:[BX+.2,1.45,.1],ap:.5,roll:-.08}],[b,{p:[BX+.05,1.42,1.9],l:[BX+.2,1.44,0],f:40,fok:[BX+.2,1.45,.1],ap:.5,roll:.03},'dorong']),{pindah:'potong'});
jd('Ya iyalah',at('iya')-.03,b,{z:120,w:HJ});
// 27. bangku kosong, siluet yang sudah pergi
a=b;b=at('diam')-.1;const ba=(t,t0,ke_=1)=>bayang.forEach((m,i)=>{const u=ease(t,t0+i*.12,t0+.3+i*.12);m.visible=u>0;m.material.opacity=u*(.75+.2*sin(t*5+i*2))*ke_;m.position.set(BX+[-.96,-.32,.32,.96][i],1.02+.02*sin(t*2+i),2.8);m.rotation.y=0});
sh(a,b,(t,a,b)=>{malam(t,{l:6,so:14});mejaS('piring');duduk(tamu[3],t,1.6,{x:BX+1.5,z:1.2,ry:PI-.6,...{bob:-.36}});tamu[3].root.visible=false;ba(t,a+.15);KU(t,{x:BX+.5,z:-1.4,ke:[BX,1.1,2.5],mulut:MUL.senyum})},K([a,{p:[BX+1.3,1.5,6.9],l:[BX,1.15,1.6],f:46,fok:[BX,1,2.8],ap:.3,roll:.07}],[b,{p:[BX-.5,1.6,6.2],l:[BX,1.2,1.6],f:46,fok:[BX,1,2.8],ap:.3,roll:-.03},'halus']),{pindah:'kupas',arah:1,lama:.6});
jd('Yang ini udah pergi',w('iya','udah')-.05,b,{z:90,w:MR});
// 28. bayar, senyum, diam
a=b;b=w('diam','cuma')-.1;
sh(a,b,(t,a,b)=>{malam(t);mejaS('nasi');kaleng.position.x=BX-.8;KU(t,{x:BX-.05,z:1.45,ry:.2,mulut:MUL.senyum,ke:[BX+.2,1.4,3],aR:[-1.2,.1,-1.1],tanganR:'buka'});tamu[2].set({x:BX+.2,z:2.78,ry:PI+.25,mulut:t>w('diam','nggak',1)?MUL.datar:MUL.senyum,mata:t>w('diam','nggak',1)?.75:1,alis:.1,aR:[-1.35,.1,-.7],tanganR:'jepit',aL:[-.1,.05,-.3],ke:[BX-.3,1.45,1]},t);koin.visible=true;koin.position.set(BX+.1,1.06,2.42);koin.rotation.set(.3,.4,0)},K([a,{p:[BX+3.3,1.5,3.3],l:[BX,1.25,2.12],f:44,fok:[BX+.3,1.35,2.8],ap:.4,roll:-.07}],[b,{p:[BX+2.9,1.5,2.0],l:[BX+.1,1.28,2.25],f:44,fok:[BX+.35,1.35,2.85],ap:.4,roll:.02},'halus']),{pindah:'sapu',arah:-1});
jd('Nggak komplain',w('diam','nggak',1)-.05,b,{z:104,w:INK});
// 29. pindah ke sebelah
a=b;b=w('diam','dan')-.1;const isiT=(t)=>{kaleng2.visible=true;kaleng2.position.set(BX+5.7,.86,-.0);kaleng2.rotation.y=-.3;for(let i=0;i<14;i++)kr(i,BX+5.55+.09*(i%4)+.02*sin(i*5),1.12+.045*floor(i/4),-.05+.06*((i*7)%3),[1.2*sin(i),i,.6*cos(i*2)],2.0);tini.set({x:BX+6.7,z:-1.0,ry:-.35,mulut:MUL.grin,alis:.6,aR:[-2.3,.35,-.5+.4*sin(t*8)],tanganR:'buka',aL:[-.6,.1,-1]},t)};
sh(a,b,(t,a,b)=>{malam(t,{so:0});isiT(t);L3.intensity=16;const u=prog(t,a,b);tamu[2].set({x:lerp(BX+1.6,BX+5.0,u),z:lerp(3.1,2.0,u),ry:PI/2+.35,...langkah((t-a)*9,.65),mulut:MUL.senyum},t);tamu[1].set({x:BX+6.9,z:2.2,ry:PI-.2,mulut:MUL.tawa,aR:[-1.2,.1,-1.6]},t);tamu[0].set({x:BX+6.0,z:2.0,ry:PI+.3,mulut:MUL.grin,aL:[-1.2,.1,-1.5]},t)},K([a,{p:[BX+3.0,1.7,8.6],l:[BX+3.4,1.4,1],f:50,fok:[BX+3,1.3,2.6],ap:.2,roll:.07}],[b,{p:[BX+4.7,1.6,8.0],l:[BX+5.4,1.4,.6],f:48,fok:[BX+5.2,1.3,2],ap:.2,roll:-.03},'halus']),{pindah:'potong'});
jd('Pindah ke sebelah',w('diam','pindah')-.05,b,{z:98,w:OR});
// 30. dadah, nggak tahu alasannya
a=b;b=at('cara')-.1;
sh(a,b,(t,a,b)=>{malam(t,{l:8});mejaS('piring');KU(t,{x:BX+.25,z:1.05,mulut:t>w('diam','nggak',2)?MUL.ragu:MUL.senyum,alis:t>w('diam','nggak',2)?.9:.4,mata:1.1,roll:.12*ease(t,w('diam','tahu')-.1,w('diam','tahu')+.2),aR:t>w('diam','tahu')?[-1.5,-.15,-2.3]:[-2.4,.35,-.5+.5*sin(t*10)],tanganR:t>w('diam','tahu')?'genggam':'buka',ke:[BX+2,1.4,5]})},K([a,{p:[BX+1.5,1.4,4.9],l:[BX+.2,1.25,1],f:44,fok:[BX+.25,1.4,1.2],ap:.4,roll:-.06}],[b,{p:[BX+.7,1.45,4.2],l:[BX+.24,1.3,1],f:44,fok:[BX+.25,1.4,1.2],ap:.4,roll:.03},'halus']),{pindah:'potong'});
jd('Kenapa ya?',w('diam','tahu')-.08,b,{z:110,w:INK});
// 31. pilot Pak Kumis memeriksa
a=b;b=w('cara','satu')-.12;
sh(a,b,(t,a,b)=>{hanggar(t);P1.kap[1].visible=false;pilot.visible=true;kumis.set({x:2.62,z:3.4,ry:-PI/2-.3,lean:.22,mulut:MUL.o,mata:1.25,alis:.4,aR:[-1.5,-.1,-.75],tanganR:'genggam',aL:[.3,.1,-1],ke:[1.8,1.4,2.3]},t);kaca.visible=true;kaca.position.set(2.16+.05*sin(t*4),1.38,3.2);kaca.rotation.set(0,1.0,.1);sorot.position.set(3.4,2.8,6);sorot.target.position.set(1.9,1.4,2.4);sorot.angle=.5;sorot.intensity=26},K([a,{p:[-.1,1.45,5.6],l:[2.0,1.42,3.0],f:46,fok:[2.4,1.45,3],ap:.35,roll:.1}],[b,{p:[.9,1.55,5.7],l:[2.1,1.42,3.0],f:42,fok:[2.4,1.45,3],ap:.4,roll:-.03},'halus']),{pindah:'kilat',lama:.32});
jd('Cari lubang di MESINNYA',w('cara','lubang')-.1,b,{z:78,w:OR});
// 32-33. piring balik
const sisa=(t)=>{malam(t,{so:0,api:0});botolV(false);meja.visible=true;sorot.position.set(BX+.9,2.4,3.0);sorot.target.position.set(BX,.75,2.05);sorot.angle=.5;sorot.intensity=11;L1.intensity=5};
a=b;b=w('cara','apa')-.1;
sh(a,b,(t,a,b)=>{sisa(t);piring.forEach((p,i)=>{const q=t-(a+.1+i*.13),u=out(clamp(q/.35));if(q<0)return;p.visible=true;p.position.set(BX+lerp(2.2,-.36+.36*(i%3),u),.757,1.93+.31*floor(i/3));p.rotation.y=(1-u)*6})},K([a,{p:[BX+.9,1.75,3.3],l:[BX,.76,2.1],f:42,fok:[BX,.77,2.1],ap:.3,roll:.14}],[b,{p:[BX+.2,1.98,2.7],l:[BX,.72,2.1],f:42,fok:[BX,.77,2.1],ap:.25,roll:.0},'halus']),{pindah:'sapu',arah:1});
jd('1. Piring yang balik',w('cara','lihat')-.1,b,{z:88,w:INK});
a=b;b=at('tanya')-.1;
sh(a,b,(t,a,b)=>{sisa(t);piring.forEach((p,i)=>{p.visible=true;p.position.set(BX-.36+.36*(i%3),.757,1.93+.31*floor(i/3));const q=t-(w('cara','selalu')-.12+i*.085),r=ring[i];if(q>0){r.visible=true;r.scale.setScalar(1.5+1.4*exp(-q*9));r.position.set(p.position.x+.066,.795,p.position.z-.062)}})},K([a,{p:[BX-.25,1.62,2.75],l:[BX-.05,.75,2.08],f:40,fok:[BX,.77,2.05],ap:.3,roll:-.1}],[b,{p:[BX+.05,1.72,2.55],l:[BX,.73,2.07],f:42,fok:[BX,.77,2.05],ap:.25,roll:.02},'dorong']),{pindah:'potong'});
jd('Selalu disisain',w('cara','selalu')-.08,b,{z:104,w:MR});
// 34. ganti pertanyaannya
a=b;b=w('tanya','tapi')-.12;const cr=w('tanya','nggak')-.05;
sh(a,b,(t,a,b)=>{malam(t);const s=soal[0];s.visible=true;const e=out(prog(t,a,a+.35));s.position.set(BX+.1,lerp(2.6,1.02,e),1.25);s.rotation.set(-.04,.05*sin(t*2),.03*sin(t*3));s.coret(t<cr?0:min(1,floor(prog(t,cr,cr+.22)*6)/6));KU(t,{x:BX+.1,z:.85,mulut:t>cr?MUL.kaget:MUL.senyum,mata:t>cr?1.3:1,aL:[-1.3,.35,-.9],aR:[-1.3,.35,-.9],ke:[BX,1,3]})},(t,a,b)=>{const u=EZ.halus(prog(t,a,b));return{p:[BX+lerp(-1.0,.25,u),lerp(1.2,1.3,u),lerp(4.0,3.75,u)],l:[BX+.1,1.18,1],f:44,fok:[BX+.1,1.1,1.25],ap:.35,roll:lerp(.08,-.02,u),gc:.03*(t>cr)*exp(-max(0,t-cr)*8)}},{pindah:'sapu',arah:-1});
jd('2. Ganti pertanyaannya',w('tanya','ganti')-.08,b,{z:80,w:INK});
// 35. apa yang kurang?
a=b;b=at('turun')-.1;
sh(a,b,(t,a,b)=>{malam(t);const s=soal[1],q=prog(t,a,a+.4),e=1-exp(-q*5)*cos(q*9);s.visible=true;s.position.set(BX+.1,1.0,1.25+.5*(1-min(1,e)));s.rotation.set(-.04,(1-min(1,e))*PI,.02*sin(t*3));KU(t,{x:BX+.1,z:.85,mulut:MUL.grin,alis:.8,aL:[-1.3,.35,-.9],aR:[-1.3,.35,-.9],ke:[BX+.2,1.4,5]});kt(t)},K([a,{p:[BX+.9,1.25,4.4],l:[BX+.1,1.2,1],f:44,fok:[BX+.1,1.1,1.25],ap:.35,roll:-.07}],[b,{p:[BX+.05,1.3,4.0],l:[BX+.1,1.2,1],f:44,fok:[BX+.1,1.1,1.25],ap:.35,roll:.02},'dorong']),{pindah:'potong'});
// 36. menu yang turun
a=b;b=w('turun','sekarang')-.06;
sh(a,b,(t,a,b)=>{malam(t);catat.visible=true;catat.position.set(BX-.1,0,1.7);catat.rotation.y=.08;catat.isi(t<w('turun','dulu')-.1?0:1)},K([a,{p:[BX+1.0,1.3,4.9],l:[BX-.1,1.0,1.7],f:42,fok:[BX-.1,1,1.75],ap:.35,roll:.1}],[b,{p:[BX+.3,1.2,4.6],l:[BX-.1,.99,1.7],f:42,fok:[BX-.1,1,1.75],ap:.35,roll:0},'halus']),{pindah:'sapu',arah:1});
jd('3. Menu yang turun',w('turun','cari')-.08,w('turun','itu')-.12,{z:92,w:INK});
a=b;b=at('turun')+0;b=w('turun','itu')-.1;
sh(a,b,(t,a,b)=>{malam(t);catat.visible=true;catat.position.set(BX-.1,0,1.7);catat.rotation.y=.08;const n=[w('turun','sekarang'),w('turun','jarang'),w('turun','dipesan')-.05].filter(q=>t>q-.05).length;catat.isi(1+n);mi.visible=true;mi.position.set(BX+.5,.56+.02*sin(t*9),2.35);mi.rotation.y=-.4;mi.scale.setScalar(1.25);mi.bal.rotation.z=t*20},K([a,{p:[BX-.5,1.3,4.7],l:[BX-.05,1.0,1.7],f:42,fok:[BX-.1,1,1.75],ap:.35,roll:-.08}],[b,{p:[BX+.15,1.2,4.5],l:[BX,.99,1.7],f:42,fok:[BX,1,1.9],ap:.35,roll:.02},'halus']),{pindah:'potong'});
// 38. mi terbang pergi
a=b;b=at('rating')-.12;
sh(a,b,(t,a,b)=>{angkasa(t,{v:3});suasana('subuh');S.fog.color.set('#c98a6a');S.fog.density=.012;const u=prog(t,a,b);mi.visible=true;mi.scale.setScalar(4);mi.position.set(80+.3+.5*u,1.35+.35*u+.05*sin(t*5),lerp(1.2,-4.4,inn(u)));mi.rotation.set(-.12,PI+.35-.2*u,.15*sin(t*2.5));mi.bal.rotation.z=t*40;asap.kolom(t,[mi.position.x,mi.position.y+.3,mi.position.z],{n:14,naik:.7,lebar:.3,s0:.12,s1:.6,o:.4,laju:.8,angin:-.5})},K([a,{p:[78.6,3.0,6.6],l:[80.3,1.4,.8],f:42,fok:[80.4,1.5,1],ap:.35,roll:-.1}],[b,{p:[79.4,2.7,5.6],l:[80.6,1.75,-3],f:44,fok:[80.8,1.7,-3.5],ap:.3,roll:.04},'halus']),{pindah:'zoom',lama:.38});
jd('Pesawat yang nggak pulang',w('turun','pesawat')-.1,b,{z:66,w:MR});
// 39. ngomong langsung nggak enak
a=b;b=w('rating','kalau')-.1;
sh(a,b,(t,a,b)=>{malam(t);mejaS('nasi');kaleng.position.x=BX-.85;KU(t,{x:BX+.05,z:1.42,ry:.25,lean:.34,mata:1.45,mulut:MUL.o,alis:.6,aL:[-.4,.1,-1],aR:[-.4,.1,-1],ke:[BX+.32,1.15,2.75]});duduk(tamu[4],t,.32,{lean:-.16,mulut:MUL.sedih,mata:1.2,alis:1,hy:.12*sin(t*10),ke:[BX+.05,1.5,1.5]})},K([a,{p:[BX+3.7,1.55,3.4],l:[BX+.18,1.25,2.2],f:40,fok:[BX+.2,1.35,2.1],ap:.4,roll:.09}],[b,{p:[BX+3.3,1.5,2.7],l:[BX+.18,1.25,2.2],f:38,fok:[BX+.2,1.35,2.1],ap:.4,roll:-.02},'dorong']),{pindah:'sapu',arah:-1});
// 40. di HP lebih santai
a=b;b=w('rating','ngasih')-.12;
sh(a,b,(t,a,b)=>{malam(t);mejaS('nasi');duduk(tamu[4],t,.32,{ry:PI-2.35,x:BX+.32,mulut:MUL.senyum,alis:.4,aL:[-1.05,-.1,-1.55],aR:[-1.05,-.1,-1.55],tanganL:'pegang',tanganR:'pegang',ke:[BX+.75,.95,3.2]});hpX.visible=true;hpX.layar('n0',nilai(0,0));hpX.position.set(BX+.62,.93,3.05);hpX.rotation.set(-.6,PI+.75,0);hpX.scale.setScalar(1.15);KU(t,{x:BX-.6,z:-1.2})},K([a,{p:[BX+1.9,1.45,4.5],l:[BX+.35,1.05,2.8],f:42,fok:[BX+.4,1.1,2.9],ap:.45,roll:-.07}],[b,{p:[BX+1.3,1.35,4.75],l:[BX+.38,1.08,2.8],f:40,fok:[BX+.4,1.1,2.9],ap:.45,roll:.02},'halus']),{pindah:'potong'});
jd('Di HP lebih santai',w('rating','orang')-.1,b,{z:94,w:HJ});
// 41-42. nilai dan komentar
const hpD=(t,l,k)=>{hpX.visible=true;hpX.layar(l,k);hpX.position.set(BX+.1,1.12+.003*sin(t*3),2.5);hpX.rotation.set(-.12,.05,-.02);hpX.scale.setScalar(1.15);tgT.visible=true;tgT.position.copy(hpX.position);tgT.quaternion.copy(hpX.quaternion);tgT.scale.setScalar(1.15)};
a=b;b=w('paket','bisa')-.1;const n0=w('rating','nilai')-.18,k0=w('rating','komentar')-.12;
sh(a,b,(t,a,b)=>{malam(t,{so:6});mejaS('nasi');const n=clamp(floor((t-n0)/.11)+1,0,3),h=clamp(floor((t-k0)*26),0,KOM.length);hpD(t,'n'+n+'|'+h,nilai(n,h));const nx=lerp(.063,.098,clamp((n-1)/2)),e=ease(t,n0-.25,n0)-ease(t,k0-.1,k0+.15);taruh(jariT,[BX+.075+.03*clamp((t-n0)/.33)+.09*(1-e),1.145-.05*(1-e),2.518+.06*(1-e)],[.55,-.7,.45],.2,'tunjuk')},K([a,{p:[BX-.15,1.22,3.35],l:[BX+.1,1.1,2.5],f:36,fok:[BX+.1,1.12,2.5],ap:.4,roll:-.08}],[k0,{p:[BX+.08,1.15,3.12],l:[BX+.105,1.1,2.5],f:36,fok:[BX+.1,1.12,2.5],ap:.4,roll:.01},'halus'],[b,{p:[BX+.14,1.13,3.0],l:[BX+.105,1.105,2.5],f:36,fok:[BX+.1,1.12,2.5],ap:.4,roll:.02},'lurus']),{pindah:'zoom',lama:.34});
jd('Nilai + komentar',w('rating','nilai')-.1,at('paket')-.1,{z:100,w:OR});jd('Genfity Order',w('paket','genfity')-.06,w('paket','paket')-.2,{z:104,w:OR});
// 43. masuk ke tablet warung
a=b;b=w('paket','paket')-.16;
sh(a,b,(t,a,b)=>{malam(t);padL(1);pad.visible=true;pad.position.set(BX+.2,1.14,.05);pad.rotation.set(-.15,0,.03*sin((t-a)*30)*exp(-(t-a)*5));pad.scale.setScalar(1.05);KU(t,{x:BX+.2,z:-.42,mulut:MUL.o,mata:1.35,alis:1,ke:[BX+.2,1.15,.1],aL:[-1.0,.2,-.9],aR:[-1.0,.2,-.9]})},K([a,{p:[BX+.95,1.6,2.0],l:[BX+.2,1.3,-.2],f:42,fok:[BX+.2,1.2,.05],ap:.35,roll:.08}],[b,{p:[BX+.25,1.5,1.75],l:[BX+.2,1.3,-.2],f:42,fok:[BX+.2,1.2,.05],ap:.35,roll:-.02},'dorong']),{pindah:'potong'});
a=b;b=at('akhir')-.14;
sh(a,b,(t)=>{malam(t);mejaS('nasi');duduk(tamu[0],t,-.96);duduk(tamu[1],t,-.32);duduk(tamu[3],t,.96);KU(t,{aR:[-1.2-.35*sin(t*9),.1,-1]})},K([a,{p:[BX+1.5,1.8,7.4],l:[BX,1.3,0],f:48,fok:1,ap:.9,roll:.05}],[b,{p:[BX-1.0,1.9,7.6],l:[BX,1.3,0],f:48,fok:1,ap:.9,roll:-.03},'halus']),{pindah:'putar',lama:.44});
// 45. akhirnya nanya
a=b;b=w('akhir','semua')-.12;
sh(a,b,(t,a,b)=>{malam(t);mejaS('nasi');KU(t,{x:BX+0,z:1.1,mulut:MUL.senyum,omong:1,alis:.7,mata:1.15,lean:.1,aL:[-.8,.3,-1.5],aR:[-1.2,-.05,-1.8],tanganR:'jepit',ke:[BX,1.2,3.5]});kt(t);[0,1,3,4].forEach((n,i)=>duduk(tamu[n],t,-.96+i*.64,{ke:[BX,1.4,1]}))},K([a,{p:[BX+1.0,1.75,5.4],l:[BX,1.25,1.2],f:46,fok:[BX,1.4,1.2],ap:.3,roll:-.07}],[b,{p:[BX+.1,1.65,4.4],l:[BX,1.3,1.2],f:44,fok:[BX,1.4,1.2],ap:.35,roll:.02},'dorong']),{pindah:'sapu',arah:1});
// 46. semua menoleh
a=b;b=w('akhir','kerupuknya')-.08;const kp=w('akhir','kompak')-.02;
sh(a,b,(t,a,b)=>{malam(t,{so:15,api:0});wK.visible=false;mejaS('nasi');sorot.position.set(BX-.8,3.0,-.2);sorot.target.position.set(BX,1,2.8);[0,1,3,4].forEach((n,i)=>duduk(tamu[n],t,-.96+i*.64,{ke:t>kp?[BX,1.55,-1.2]:[BX+(i<2?1.5:-1.5),1.1,2.7],mulut:t>kp?MUL.ngeyel:MUL.senyum,alis:t>kp?-.8:.2,mata:t>kp?1.2:1}))},(t,a,b)=>{const u=EZ.halus(prog(t,a,b));return{p:[BX+lerp(.6,0,u),1.5,lerp(-.9,-.2,u)],l:[BX,1.02,2.7],f:52,fok:[BX,1,2.7],ap:.2,roll:lerp(.05,0,u),gc:.03*(t>kp)*exp(-max(0,t-kp)*8)}},{pindah:'potong'});
// 47. kerupuknya, Pak
a=b;b=at('cta')-.12;const kk=w('akhir','kerupuknya');
sh(a,b,(t,a,b)=>{malam(t,{so:16});meja.visible=true;kaleng.visible=true;kaleng.position.set(BX+0,.757,2.15);kaleng.scale.setScalar(1.35);const u=out(prog(t,kk-.02,kk+.18));kaleng.tutup.rotation.z=-1.2*u;kaleng.tutup.position.x=.30*u;KU(t,{x:BX,z:1.1,mulut:MUL.kaget,mata:1.5,alis:1.3,lean:.22,ke:[BX,1.1,2.2],aL:[-.6,.5,-1.8],aR:[-.6,.5,-1.8],tanganL:'buka',tanganR:'buka'});kms.rotation.z=.25*sin(t*30)*exp(-max(0,t-kk)*3);for(let i=0;i<8;i++){const q=(t-kk)*.8-i*.05;asap.set(i,BX+.12*sin(i*3)*q,1.28+.4*q,2.15,.12+.4*q,q>0?.35*(1-min(1,q)):0,i,'#cbb89a')}},(t,a,b)=>{const u=EZ.dorong(prog(t,a,b));return{p:[BX+lerp(.6,.05,u),lerp(1.5,1.55,u),lerp(4.1,3.6,u)],l:[BX,1.22,1.7],f:44,fok:[BX,1.2,1.9],ap:.35,roll:lerp(-.08,.01,u),gc:.05*exp(-max(0,t-kk)*6)*(t>kk)}},{pindah:'zoom',lama:.3});
jd('KERUPUKNYA, PAK!',kk-.05,b,{z:98,w:MR});
// 48. warung yang diam-diam kamu tinggalin
a=b;b=w('cta','kenapa')-.12;
sh(a,b,(t,a,b)=>{malam(t,{l:6});KU(t,{x:BX-.2,z:1.2,ry:.35,mulut:MUL.sedih,alis:.9,aL:[.05,.05,-.3],aR:[-2.2,.35,-.5+.3*sin(t*7)],tanganR:'buka',ke:[BX+1.5,1.4,5]});const u=prog(t,a,b);tamu[2].set({x:lerp(BX+.55,BX+1.35,u),z:lerp(3.9,4.9,u),ry:.55,...langkah((t-a)*7,.45),mulut:MUL.senyum,mata:1,ke:[BX+.6+.9*u,1.35,9],hy:0},t);sorot.position.set(BX-.6,3.2,7.6);sorot.target.position.set(BX+1,1,4.4);sorot.angle=.5;sorot.intensity=30;ba(t,a,.55);bayang.forEach((m,i)=>{m.position.set(BX-1.3+i*.8,.95,2.2)});isiT(t)},K([a,{p:[BX+1.4,1.35,7.4],l:[BX+.3,1.3,2],f:46,fok:[BX+.8,1.3,4.2],ap:.35,roll:.07}],[b,{p:[BX+1.0,1.4,7.9],l:[BX+.45,1.3,2],f:46,fok:[BX+1.2,1.3,4.8],ap:.35,roll:-.02},'halus']),{pindah:'kupas',arah:-1,lama:.6});
jd('Kamu pernah ninggalin?',w('cta','warung')-.02,b,{z:70,w:INK});
// 49. gigit kerupuk, hujan kerupuk
a=b;b=w('cta','punya')-.12;
sh(a,b,(t,a,b)=>{malam(t);kaleng.visible=true;meja.visible=true;kaleng.position.set(BX-.4,.757,2.1);kaleng.tutup.visible=false;for(let i=0;i<12;i++)kr(i,BX-.4+.09*(i%3-1),1.1+.05*floor(i/3),2.08+.05*((i*5)%3-1),[1.1*sin(i),i,.5],2.0);for(let i=12;i<56;i++){const q=((t-a)*.9+i*.137)%1;kr(i,BX+((i*.618)%1-.5)*3.4,3.1-3.1*q,.3+((i*.379)%1)*3.6,[t*5+i,i,t*4],2.0)}KU(t,{x:BX+.15,z:1.1,mulut:abs(sin(t*9))>.5?MUL.tawa:MUL.senyum,mata:.6,alis:.6,aR:[-1.6,-.2,-2.0],tanganR:'jepit',aL:[-2.3,.4,-.5],tanganL:'buka',ke:[BX,1.4,5]});kr(60,BX+.02,1.35,1.5,[PI/2,0,0],1.9)},K([a,{p:[BX-.7,1.35,3.7],l:[BX+.05,1.35,1.2],f:42,fok:[BX+.15,1.4,1.3],ap:.4,roll:-.08}],[b,{p:[BX+.2,1.4,3.5],l:[BX+.05,1.35,1.2],f:42,fok:[BX+.15,1.4,1.3],ap:.4,roll:.03},'dorong']),{pindah:'potong'});
// 50. penutup: pesawat muat kerupuk
a=b;b=D_;
sh(a,b,(t,a,b)=>{malam(t,{l:12,so:26});P1.visible=true;P1.position.set(BX-.4,3.35+.06*sin(t*1.6),-4.2);P1.rotation.set(.05,.25,.04*sin(t*1.3));P1.scale.setScalar(.62);putarBal(P1,t);const L=(p,x,z,ry,o={})=>p.set({x:BX+x,z,ry,bob:.05*abs(sin(t*8+x*3)),mulut:x>0?MUL.tawa:MUL.grin,alis:.5,ke:[BX,1.4,9],aR:[-2.5,.35,-.5+.35*sin(t*9+x)],tanganR:'buka',...o},t);L(kumis,0,2.3,0,{aL:[-2.5,.35,-.5-.35*sin(t*9)],tanganL:'buka'});kt(t);L(tamu[2],-.74,2.05,.15);L(tamu[1],.74,2.05,-.15);L(tamu[0],-1.3,1.5,.25);L(tamu[4],1.32,1.5,-.25);for(let i=0;i<48;i++){const q=((t-a)*.33+i*.0271*4)%1;kr(i,BX+((i*.618)%1-.5)*4.4,4.4-4.6*q,.6+((i*.379)%1)*3.6,[t*3+i,i,t*2.4],1.9)}},K([a,{p:[BX+1.5,1.1,7.2],l:[BX,1.5,1.5],f:48,fok:[BX,1.3,2.3],ap:.25,roll:.08}],[a+1.1,{p:[BX+.1,1.3,8.0],l:[BX,1.75,1.5],f:48,fok:[BX,1.3,2.3],ap:.25,roll:0},'halus'],[b,{p:[BX-.1,1.35,8.3],l:[BX,1.78,1.5],f:48,fok:[BX,1.3,2.3],ap:.25,roll:0},'lurus']),{pindah:'zoom',lama:.36});
const kunci=/^(lubang|mesinnya|pulang|bolong|mulus|survivorship|bias|enak|sebelah|disisain|kurang|jarang|nilai|komentar|gratis|kerupuknya|tinggalin|order\.genfity\.com)$/i;
//BUNYI
{const C=(n,t,g=1,p=0)=>cue(n,t,g,p);
 C('angin3',.02,.9,-.3);C('baling',.02,1,.2);C('peluit',.1,.5);C('baling',1.0,.7,-.3);for(let i=0;i<4;i++)C('besiP',w('hook','lubang')-.1+i*.09,.35,-.4+i*.25);
 C('sapu3',w('hook','tapi')-.35,.7);C('derit',w('hook','harus'),.5);C('besiP',w('hook','ditebalin')+.1,.6);C('angin3',ms-.42,.9,.5);C('gong',ms-.02,.8);C('besiP',ms-.02,1.2);C('hantam',ms-.02,.9);C('kagetan',ms+.12,.6);
 C('kelupas3',at('perang')-.4,.7);C('langkah3',at('perang')+.2,.8,.4);C('taiko3',w('perang','perang')-.05,.8);C('baling',w('perang','pesawat')-.2,1.3);C('baling',w('perang','pesawat')+.8,.9,.3);C('derit',w('perang','pulang')+.1,.7,-.2);C('angin3',w('perang','badannya')-.2,.5);for(let i=0;i<5;i++)C('batuGo',w('perang','badannya')+.05+i*.17,.4,-.4+i*.2);
 C('sapu3',at('tebak')-.28,.6);for(let i=0;i<54;i+=3)C('umbi',SPW(i),.5,-.7+(i%8)*.18);C('hantam',w('tebak','sayap')-.02,.45);C('hantam',w('tebak','badannya')-.02,.45);
 C('putar3',w('tebak','mesinnya')-.4,.6);C('laci3',w('tebak','mesinnya')+.0,.7,.3);C('denting8',w('tebak','mulus')-.02,.8);C('rolling',w('tebak','mulus')+.1,.5,.3);
 C('sapu3',w('tebak','jadi')-.35,.6,-.4);[0,.42,.84].forEach((d,i)=>{C('tempel',w('tebak','jadi')+d,.7,-.4+i*.4);C('pegas',w('tebak','jadi')+d,.35)});
 for(let i=0;i<14;i++)C('besiP',JL(i),.55+.03*i,i%2?.45:-.45);C('koinUp',w('logis','masuk'),.5);C('derit',ml-.25,1);C('hantam',ml,1.1);C('gong',ml+.02,.6);C('tolak',ml+.3,.6);C('besiP',ml+.2,.7,.5);
 C('kelupas3',at('wald')-.38,.7);C('langkah3',at('wald')+.1,.7);C('denting8',w('wald','ahli')-.05,.7);C('gesekPena',w('wald','ngitungnya')-.02,1.2);C('sapu3',w('wald','cuma')-.36,.6,.4);C('baling',w('wald','berhasil')-.25,1.2,-.3);C('baling',w('wald','berhasil')+.6,.8,.3);C('naik3',w('wald','pulang')-.4,.5);
 C('saklar3',at('hilang')-.08,1);C('jantung',at('hilang')+.25,.9);C('angin3',w('hilang','karena')-.3,1);C('baling',w('hilang','karena'),.45,.3);C('lemas',w('hilang','pulang')-.1,.45);
 C('sapu3',at('istilah')-.35,.6,-.3);C('gesekPena',w('istilah','yang')-.05,1);C('umbi',w('istilah','yang')+.05,.7,-.3);C('umbi',w('istilah','yang')+.12,.7,.3);C('putar3',sb-.42,.7);C('taiko3',sb-.03,1);C('hantam',sb-.03,.6);C('baling',sb+.1,.6);
 C('kertasBanyak',at('warung')-.08,.6);C('angin3',at('warung')+.2,.8,-.3);C('sapu3',w('warung','sama')-.3,.6,.4);C('tumis3',w('warung','sama')-.1,.8,.2);
 C('pegas',at('kumis')+.05,.9);C('denting8',w('kumis','pak')-.02,.7);C('wajan3',w('kumis','tiap')-.1,.6,.3);C('umbi',w('kumis','enak')-.08,.9);[0,1,2,3].forEach(i=>C('umbi',EN-.05+i*.06,.9,-.6+i*.4));C('sorak3',EN,.5);
 C('pegas',at('iya')-.05,.6);C('bayar3',at('iya')+.1,.4);C('kelupas3',w('iya','yang')-.4,.7);bayang.forEach((_,i)=>C('gulungS',w('iya','yang')+.1+i*.12,.35,-.5+i*.33));C('lemas',w('iya','udah')+.1,.6);
 C('koinSatu',at('diam')+.35,1);C('krik',w('diam','nggak',1)+.1,.9,.4);C('langkah3',w('diam','cuma')-.05,1);C('sorak3',w('diam','sebelah')-.1,.4,.5);C('kriuk',w('diam','sebelah')+.3,.8,.4);C('krik',w('diam','tahu')+.1,1,-.3);C('tolak',w('diam','tahu')-.05,.4);
 C('sapu3',at('cara')-.3,.6);C('baling',at('cara')+.1,.5);C('denting8',w('cara','lubang')-.1,.7);for(let i=0;i<6;i++)C('piringB',w('cara','satu')-.02+i*.13,.9,-.5+(i%3)*.5);for(let i=0;i<6;i++)C('umbi',w('cara','selalu')-.12+i*.085,.6,-.4+(i%3)*.4);
 C('sapu3',at('tanya')-.35,.6);C('papan',at('tanya')+.2,.8);C('gesekPena',cr,.9);C('tolak',cr+.1,.8);C('putar3',w('tanya','tapi')-.15,.6);C('tempel',w('tanya','tapi')+.12,1);C('denting8',w('tanya','kurang')-.05,.6);
 C('sapu3',at('turun')-.35,.6,.4);C('laci3',w('turun','dulu')-.1,.6);[w('turun','sekarang'),w('turun','jarang'),w('turun','dipesan')-.05].forEach((q,i)=>C(i?'bipRendah':'umbi',q,.8));C('baling',w('turun','dipesan')-.4,.6,.5);C('baling',w('turun','itu')-.1,1);C('lemas',w('turun','pulang')-.1,.6);
 C('kagetan',at('rating')+.1,.5);C('telan',w('rating','enak')+.3,.9,.3);C('saklar3',w('rating','kalau')-.05,.6);[0,1,2].forEach(i=>C('bip',n0+i*.11,.7+.12*i));for(let i=0;i<9;i++)C('ketik3',k0+i*.11,.5);
 C('dengungHP',w('paket','bisa')-.1,.7);C('bayar3',w('paket','bisa')+.05,.6);C('sapu3',w('paket','paket')-.42,.6);C('ketukKeras',w('paket','gratis')-.05,1.1);C('bayar3',w('paket','gratis')+.05,.8);
 C('sapu3',at('akhir')-.32,.6);C('umbi',w('akhir','apa')-.1,.8);C('hantam',kp,.6);C('besiP',kk-.02,.7);C('naik3',kk-.4,.6);C('hantam',kk,.9);C('sorak3',kk+.05,.7);C('krik',w('akhir','pak')+.1,.8);
 C('kelupas3',at('cta')-.4,.6);C('langkah3',at('cta')+.1,1,.3);C('derit',w('cta','tinggalin'),.3);C('kriuk',w('cta','kenapa')+.02,1.3);C('kriuk',w('cta','kenapa')+.42,1);C('tumpah',w('cta','kenapa')-.05,.6);
 C('sorak3',w('cta','punya')-.1,.7);C('baling',w('cta','punya')-.1,.6);for(let i=0;i<12;i++)C('ketik3',w('cta','order')-.12+i*.085,.55);C('bayar3',w('cta','order')+1.0,1);C('kriuk',w('cta','order')+1.7,1.1)}
const atasT=t=>{judul(t);sumber(t,'Kisah populer, disederhanakan. Sumber: ams.org',at('perang')+.3,w('perang','badannya')-.1);
 [['A. Sayap',0],['B. Badan',.42],['C. Mesin',.84]].forEach(([s,d],i)=>cap(t,s,[290,790,540][i],[400,400,540][i],w('tebak','jadi')+d,at('logis')-.14,[MR,OR,HJ][i],[-.05,.05,0][i],80));
 {const a=at('wald')+.05,b=w('wald','ngitungnya')-.12;muncul(t,W/2,400,a,b,()=>{kartu(-400,-105,800,210,40);tulis('Abraham Wald',0,-28,84,INK,{al:'center'});tulis('ahli statistik',0,56,48,'#6b7080',{al:'center',w:700})})}
 balon(t,'Enak nggak?',W/2-120,390,w('kumis','enak')-.08,w('kumis','semua')-.12,96);[0,1,2,3].forEach(i=>balon(t,'Enak!',[230,820,360,700][i],[360,430,580,650][i],EN-.05+i*.06,at('iya')-.12,[92,104,84,96][i],i%2?-1:1));
 balon(t,'E... enak, Pak',W/2+110,390,at('rating')+.25,w('rating','kalau')-.12,84,-1);balon(t,'Apa yang kurang?',W/2,390,w('akhir','apa')-.1,w('akhir','semua')-.12,92);
 balon(t,'Kenapa?',W/2+90,390,w('cta','kenapa')-.05,w('cta','punya')-.14,110,-1);
 gratis(t,w('paket','paket')-.1,w('paket','gratis')-.1,w('paket','starter')+.1,at('akhir')-.2);penutup(t,w('cta','punya')-.1,w('cta','order')-.05)};
putar({c:Object.fromEntries(['perang','tebak','logis','wald','hilang','istilah','warung','kumis','iya','diam','cara','tanya','turun','rating','paket','akhir','cta'].map(k=>[k,at(k)-.12]).concat([['sunyi',w('hilang','karena')-.1],['tutup',w('cta','punya')-.14]])),film:F,atas:atasT,bpm:100,kunci,
 mute:[[ms-.34,ms-.03],[ml-.05,ml+.3],[at('hilang')-.1,w('hilang','karena')-.12],[sb-.34,sb-.05],[w('iya','yang')-.1,w('iya','yang')+.35],[cr-.3,cr-.02],[w('akhir','kompak')-.05,kk-.04]],
 suasanaBunyi:[['siang',at('perang')-.1,at('hilang')-.1,.35],['malam',w('warung','sama')-.1,w('cara','satu'),.8],['orang',at('kumis')-.1,at('iya')+1,.8],['orang',w('diam','dan')-.1,at('cara')-.1,1],['malam',w('cara','satu')-.1,w('turun','itu')-.1,.7],['orang',at('rating')-.1,at('paket')+1,.5],['orang',at('akhir')-.1,90.3,.8]],
 musik:[['barak','0','tebak'],['detektif','tebak','logis'],['barak','logis','wald'],['radio','wald','hilang'],['senar','sunyi','istilah'],['radio','istilah','warung'],['jalan','warung','diam'],['lesu','diam','cara'],['detektif','cara','turun'],['tegang','turun','rating',.9],['jalan','rating','paket'],['pesta','paket','akhir'],['jalan','akhir','cta'],['lesu','cta','tutup'],['pesta','tutup','D']]});
