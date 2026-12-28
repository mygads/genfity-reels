// DUNIA 09b bagian 2: papan kode di kantor, tumpukan koran di kantin, balok 1:1:3:1:1 di arsip, kode QR sebesar gedung, dan WARUNG SUSUN (x=-40).
import {S,THREE,tex,rnd,PI,sin,cos,clamp,lerp,tembus} from '/film/sinema.js';
import {manusia} from '/film/manusia.js';
import {B,Susun,nyala} from '/film/bahan.js';
import {T,G,bidang,kotakQR,qr,gelas,hp,jariB} from '/film/benda.js';
import {BT,rumpun} from '/film/efek.js';
import {MP,fisik,KR,TC,ruang,lampuG,inst,dus,XB,XG,XW,Y1,Y2} from './dunia.js';
const INK='#1d2233',OR='#ef5a12';
const mat=(t,o={})=>new THREE.MeshStandardMaterial({map:t,roughness:.75,...o});
// ---------- A. papan di kantor: tulisan, foto, dan kode yang belum punya kotak pojok
export const PAy=Y1+2.0,PAw=1.62,PAh=1.42;export const papanA=(()=>{const g=G(),k=new Susun();k.kotak(B.kayu,PAw+.1,PAh+.1,.05,[0,0,-.03],[0,0,0],{c:'#a86b3e'});g.add(k.jadi(),bidang(PAw,PAh,mat(tex(1296,1136,x=>{x.fillStyle='#e4dccb';x.fillRect(0,0,1296,1136);const r=rnd(5),blok=(a,b,w,h,seed)=>{const q=kotakQR(13,seed,false),u=w/13;x.fillStyle=INK;q.forEach((v,i)=>{if(v)x.fillRect(a+(i%13)*u,b+Math.floor(i/13)*u,u+.5,u+.5)})},baris=(a,b,w,n)=>{for(let i=0;i<n;i++){let q=a;while(q<a+w-30){const l=18+r()*60;x.fillStyle='#4a4438';x.fillRect(q,b+i*34,Math.min(l,a+w-q),15);q+=l+13}}};
 T(x,'KABAR PAGI',648,88,120,INK);x.fillStyle=INK;x.fillRect(50,160,1196,8);baris(50,210,340,11);baris(910,210,340,7);blok(470,215,360,360,71);baris(50,640,560,6);x.fillStyle='#b9ab8f';x.fillRect(670,640,260,190);x.fillStyle='#8c7c5e';x.beginPath();x.moveTo(670,830);x.lineTo(760,700);x.lineTo(820,770);x.lineTo(870,720);x.lineTo(930,830);x.fill();blok(960,480,286,286,33);baris(670,870,570,6);baris(50,880,560,6)})),[0,0,0]));g.position.set(XB,PAy,-1.36);S.add(g);return g})();
export const SAS=[[0,.21,.5],[-.53,.18,.44],[.57,-.07,.42],[-.4,-.3,.46],[.0,-.24,.36],[.42,-.44,.44]];
export const bidik=(()=>{const g=G(),k=new Susun();for(const a of[-1,1])for(const b of[-1,1])k.kotak(B.polos,.34,.055,.02,[a*.33,b*.5,0],[0,0,0],{c:OR,e:.004}).kotak(B.polos,.055,.34,.02,[a*.5,b*.33,0],[0,0,0],{c:OR,e:.004});g.add(k.jadi());S.add(g);return g})();
// ---------- B. koran, majalah, lup
export const koranT=[0,1,2].map(n=>tex(360,480,x=>{x.fillStyle=['#e6dfcf','#dfe7ea','#f0dcc4'][n];x.fillRect(0,0,360,480);const r=rnd(n+3);T(x,['KORAN','MAJALAH','KABAR'][n],180,46,58,['#1d2233','#c4553a','#1d2233'][n]);x.fillStyle=['#8c8370','#e0a12e','#5d87a1'][n];x.fillRect(24,88,312,150);x.fillStyle='#5a5344';for(let j=0;j<13;j++){let q=24;while(q<320){const l=10+r()*34;x.fillRect(q,258+j*16,Math.min(l,336-q),7);q+=l+7}}}));
const kg=new THREE.PlaneGeometry(.30,.40,1,1);export const lembar=koranT.map(t=>inst(kg,mat(t,{side:2,roughness:.9}),16));
const tg=new THREE.BoxGeometry(.31,.021,.36);export const tumpuk=['#e9e1cf','#d6cfbd','#c4553a','#5d87a1'].map(c=>inst(tg,new THREE.MeshStandardMaterial({color:c,roughness:.95}),70));
export const dusK=[0,1,2].map(i=>dus(i===1?'dikit':'penuh'));
export const lup=(()=>{const g=G(),k=new Susun();k.cincin(B.logam,.095,.012,[0,.17,0],[0,0,0],{c:'#d9b060',n:50,m:12}).pipa(B.kayuTua,.013,.016,.16,[0,0,0]);const m=new THREE.Mesh(new THREE.CircleGeometry(.09,40),new THREE.MeshPhysicalMaterial({color:'#dff3ff',transparent:true,opacity:.28,roughness:.05}));m.position.y=.17;g.add(k.jadi(),m);S.add(g);return g})();
// ---------- C. balok hitam putih di arsip
export const UB=.245,YB=Y2+.86;export const alas=(()=>{const k=new Susun();k.kotak(B.kayu,2.0,.06,.62,[XG,YB-.03,.36],[0,0,0],{c:'#c0804c'}).kotak(B.kayu,1.86,.78,.5,[XG,Y2+.41,.36],[0,0,0],{c:'#8f5730'}).kotak(B.cat,1.7,.1,.02,[XG,Y2+.6,.62],[0,0,0],{c:TC});const g=k.jadi();S.add(g);return g})();
export const balok=[[1,-3],[1,-2],[3,0],[1,2],[1,3]].map(([w,x],i)=>{const k=new Susun();k.kotak(B.plastik,w*UB*.985,.56,.4,[0,.28,0],[0,0,0],{c:i%2?'#f6f2e8':'#15171f',e:.02});const g=k.jadi();g.x=XG+x*UB;S.add(g);return g});
// ---------- D. kode QR sebesar gedung (karangan, tidak bisa discan)
export const NQ=21,UQ=.44,LQ=NQ*UQ;export const QRG=(()=>{const g=G();S.add(g);const mk=(c,n)=>{const m=new THREE.InstancedMesh(new THREE.BoxGeometry(UQ*.995,UQ*.995,.12),new THREE.MeshStandardMaterial({color:c,roughness:.6}),n);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;g.add(m);return m},a=kotakQR(NQ,91),h=[],p=[];for(let j=0;j<NQ;j++)for(let i=0;i<NQ;i++){if((i<8&&j<8)||(i>12&&j<8)||(i<8&&j>12))continue;(a[j*NQ+i]?h:p).push([i,j])}
 g.sel=[[mk('#1a1c26',h.length),h],[mk('#efe9dc',p.length),p]];const o=new THREE.Object3D();g.atur=f=>{for(const[m,L]of g.sel){L.forEach(([i,j],n)=>{const s=f(i,j);o.position.set((i-10)*UQ,(10-j)*UQ,.5*(1-s));o.rotation.set((1-s)*2.2,0,0);o.scale.setScalar(Math.max(.0001,s));o.updateMatrix();m.setMatrixAt(n,o.matrix)});m.instanceMatrix.needsUpdate=true}};
 g.mata=[[3.5,3.5],[16.5,3.5],[3.5,16.5]].map(([i,j],n)=>{const e=G(),k=new Susun(),u=UQ;k.kotak(B.cat,8*u,8*u,.12,[0,0,-.01],[0,0,0],{c:'#efe9dc',e:.01,k:.4});const q=G(),kk=new Susun(),dx=n===1?.5*u:-.5*u,dy=n===2?-.5*u:.5*u;for(const[a,b,w,h]of[[0,3,7,1],[0,-3,7,1],[-3,0,1,5],[3,0,1,5]])kk.kotak(B.cat,w*u,h*u,.2,[a*u,b*u,0],[0,0,0],{c:'#1a1c26',e:.012,k:.4});q.add(kk.jadi());const b=new Susun();b.kotak(B.cat,3*u,3*u,.24,[0,0,0],[0,0,0],{c:OR,e:.03,k:.4});const bj=b.jadi();q.add(bj);q.position.set(dx,dy,.06);e.add(k.jadi(),q);e.q=q;e.bj=bj;e.d=[(i-10)*u,(10-j)*u,0];g.add(e);return e});return g})();
// ---------- G. kode tunggal di kardus tahun 1994
const sq=(n,seed,o=mat)=>mat(tex(420,420,x=>{x.fillStyle='#ece6d8';x.fillRect(0,0,420,420);qr(x,34,34,352,seed)}),{emissive:'#1f9d63',emissiveIntensity:0});
export const stiker=bidang(.34,.34,sq(0,57));S.add(stiker);
// ---------- H. WARUNG SUSUN: dapur di bawah, empat meja di atasnya, lift makanan di tengah, teras di atap
export const XS=-40,Z1=2.8,Z2=5.6,ZR=8.4,xL=XS-1.65,xR=XS+1.65;export const WS=G();S.add(WS);
export const MEJA=[[xL,Z2,7],[xR,Z2,9],[xL,Z1,3],[xR,Z1,5]];
const stand=(n,s=.72)=>{const g=G(),k=new Susun();k.kotak(B.kayu,.4,.05,.14,[0,.025,0],[0,0,0],{c:'#a86b3e'}).kotak(B.plastik,.36,.46,.014,[0,.28,0],[0,0,0],{c:'#ddd6c8'});g.add(k.jadi(),bidang(.345,.44,mat(tex(552,704,x=>{x.fillStyle='#e6e0d4';x.fillRect(0,0,552,704);x.fillStyle=OR;x.fillRect(0,0,552,160);T(x,'MEJA '+n,276,84,104,'#fff');qr(x,56,196,440,100+n*7)}),{roughness:.5}),[0,.28,.0075]));g.scale.setScalar(s);S.add(g);return g};
{const k=new Susun();
 for(const y of[0,Z1,Z2,ZR])k.kotak(B.cat,6.3,.14,2.62,[XS,y-.085,-.29],[0,0,0],{c:KR,k:.5}).kotak(B.cat,6.32,.03,.02,[XS,y-.085,1.025],[0,0,0],{c:TC,e:.003});
 for(const x of[-3.05,3.05])k.kotak(B.cat,.2,ZR,2.6,[XS+x,ZR/2,-.29],[0,0,0],{c:KR,k:.5});k.kotak(B.cat,6.2,ZR,.1,[XS,ZR/2,-1.6],[0,0,0],{c:'#d9b48c',e:0});
 ruang(k,WS,XS,0,{w:5.9,h:2.66,d:'#f0cf83',b:'#e9c26c',j:3,p:'#c98d3a',lt:'#f0e6d6',lm:'tegel'});
 ruang(k,WS,xL,Z2,{w:2.6,h:2.66,d:'#8fcabd',b:'#7dbdaf',j:2,p:'#e8713c',lt:'#b98a5e'});ruang(k,WS,xR,Z2,{w:2.6,h:2.66,d:'#f3cfd0',b:'#ecbcbf',j:1,p:'#c9808a',lt:'#a87a52'});ruang(k,WS,xL,Z1,{w:2.6,h:2.66,d:'#b4d1e0',b:'#a3c4d6',j:0,p:'#5d87a1',lt:'#c79a6a'});ruang(k,WS,xR,Z1,{w:2.6,h:2.66,d:'#eeb09c',b:'#e79f89',j:3,p:'#b9604c',lt:'#9a6f48'});
 // lorong lift makanan: berlubang setinggi meja
 for(const s of[-1,1])for(const y of[Z1,Z2])k.kotak(B.cat,.09,.70,2.5,[XS+s*.30,y+.35,-.25],[0,0,0],{c:KR}).kotak(B.cat,.09,1.30,2.5,[XS+s*.30,y+2.0,-.25],[0,0,0],{c:KR}).kotak(B.cat,.13,.05,2.5,[XS+s*.30,y+.72,-.25],[0,0,0],{c:TC}).kotak(B.cat,.13,.05,2.5,[XS+s*.30,y+1.34,-.25],[0,0,0],{c:TC});
 k.kotak(B.cat,.52,ZR-Z1,.04,[XS,(ZR+Z1)/2,-1.46],[0,0,0],{c:'#3d6b66',k:.5,e:0});for(const x of[-.17,.17])k.pipa(B.logam,.014,.014,ZR-1.2,[XS+x,(ZR+1.2)/2,-.2],[0,0,0],{c:'#8f959f'});
 MEJA.forEach(([x,y],i)=>{const s=x<XS?1:-1,mx=x+s*.42;k.kotak(B.kayu,1.6,.05,.62,[mx,y+.73,.28],[0,0,0],{c:'#d99a5e'});for(const a of[-.72,.72])for(const b of[.05,.5])k.kotak(B.kayu,.06,.7,.06,[mx+a,y+.36,b],[0,0,0],{c:'#a86b3e'});lampuG(k,WS,x+s*.2,y+2.12,['#e8713c','#c9808a','#2f5d50','#a33b2a'][i]);
  k.kotak(B.kayu,.9,.6,.04,[x-s*.55,y+1.72,-1.45],[0,0,0],{c:'#8f5730'}).kotak(B.kertas,.8,.5,.02,[x-s*.55,y+1.72,-1.42],[0,0,0],{c:['#ffe2b0','#cfe3ee','#f7c9a8','#d8e6c0'][i],e:0});for(let q=0;q<3;q++)k.kotak(B.kertas,.16,.18+.07*((q+i)%3),.02,[x-s*.55-.22+q*.22,y+1.60+.035*((q+i)%3),-1.4],[0,0,0],{c:['#c4553a','#e0a12e','#5f9f4a','#5d87a1'][(q+i)%4],e:0});
  k.putar(B.keramik,[[0,0],[.08,0],[.12,.14],[.1,.24],[.09,.24],[0,.05]],[x-s*1.05,y,-1.0],[0,0,0],{c:TC,s:1.3});rumpun(k,[x-s*1.05,y+.28,-1.0],{n:14,p:.5,l:.07,seed:i+2});gelas(k,x-s*.22,y+.755,.36)});
 // dapur
 k.kotak(B.kayu,2.9,.07,.7,[XS,.86,.35],[0,0,0],{c:'#e0b27c'}).kotak(B.cat,2.8,.8,.6,[XS,.42,.35],[0,0,0],{c:TC});for(let i=0;i<7;i++)k.kotak(B.cat,.34,.62,.02,[XS-1.2+i*.4,.42,.66],[0,0,0],{c:'#d8694c'});
 k.kotak(B.logam,1.2,.85,.6,[XS-2.2,.42,-1.1],[0,0,0],{c:'#aeb4be'}).putar(B.logam,[[0,0],[.24,0],[.25,.05],[.25,.36],[.27,.37],[.24,.37],[.23,.05],[0,.03]],[XS-2.4,.85,-1.1],[0,0,0],{c:'#c9ced6'}).putar(B.logam,[[0,.1],[.05,.1],[.25,.02],[.26,0],[0,0]],[XS-2.4,1.23,-1.1],[0,0,0],{c:'#c9ced6'});k.kotak(B.cat,.9,1.9,.6,[XS+2.35,.95,-1.1],[0,0,0],{c:'#8fb8c9'}).kotak(B.logam,.03,.5,.04,[XS+2.0,1.2,-.78]);
 for(let j=0;j<2;j++){const y=1.65+j*.42;k.kotak(B.kayu,2.2,.04,.24,[XS,y,-1.36],[0,0,0],{c:'#b57f4a'});for(let i=0;i<8;i++){const x=XS-.94+i*.27;if((i+j)%2)k.pipa(B.kaca,.055,.055,.17,[x,y+.105,-1.34]).pipa(B.makanan,.05,.05,.11,[x,y+.077,-1.34],[0,0,0],{c:['#e0a030','#b5402a','#6f9a3a'][i%3]});else for(let q=0;q<3;q++)k.putar(B.keramik,[[0,0],[.045,0],[.085,.06],[.08,.06],[.04,.012],[0,.012]],[x,y+.02+q*.022,-1.34],[0,0,0],{c:'#f6f1e4'})}}
 for(const x of[-1.05,1.05])lampuG(k,WS,XS+x,2.15,'#a33b2a');
 // teras atap
 k.kotak(BT.terazo,6.1,.04,2.5,[XS,ZR,-.28],[0,0,0],{k:.6,e:0});for(let i=0;i<22;i++)k.kotak(B.cat,.06,.62,.05,[XS-2.94+i*.28,ZR+.33,-1.42],[0,0,0],{c:KR});for(const y of[.2,.56])k.kotak(B.cat,6,.05,.05,[XS,ZR+y,-1.45],[0,0,0],{c:KR});for(const x of[-2.7,2.7]){k.kotak(B.cat,.5,.4,.5,[XS+x,ZR+.2,-.9],[0,0,0],{c:TC});rumpun(k,[XS+x,ZR+.4,-.9],{n:20,p:.6,l:.08,seed:4+x})}
 WS.add(k.jadi())}
export const berdiri=MEJA.map(([x,y,n])=>{const g=stand(n);g.position.set(x+(x<XS?1:-1)*.42,y+.755,.44);return g});
export const baru=[10,11,12].map(n=>stand(n,.86));
export const mejaT=(()=>{const k=new Susun();k.kotak(B.kayu,1.5,.06,.5,[0,.80,0],[0,0,0],{c:'#d99a5e'}).kotak(B.cat,1.4,.76,.42,[0,.39,0],[0,0,0],{c:'#8fcabd'}).kotak(B.cat,1.3,.08,.02,[0,.55,.22],[0,0,0],{c:OR});const g=k.jadi();g.position.set(XS-.42,ZR+.02,.35);S.add(g);return g})();
export const nomorB=MEJA.map(([x,y,n])=>{const m=bidang(.62,.62,new THREE.MeshBasicMaterial({transparent:true,map:tex(256,256,x=>{x.clearRect(0,0,256,256);x.fillStyle=OR;x.beginPath();x.arc(128,128,122,0,7);x.fill();T(x,String(n),128,138,170,'#fff')})}));tembus.push(m);m.castShadow=false;m.d=[x+(x<XS?1:-1)*.42,y+1.46,.95];S.add(m);return m});
export const tiketB=(()=>{const m=bidang(.44,.56,mat(tex(528,672,x=>{x.fillStyle='#f3ecdd';x.fillRect(0,0,528,672);x.fillStyle=OR;x.fillRect(0,0,528,190);T(x,'MEJA 7',264,102,128,'#fff');T(x,'Soto ayam',40,300,62,INK,{al:'left'});T(x,'1',488,300,66,INK,{al:'right'});T(x,'Es teh',40,400,62,INK,{al:'left'});T(x,'1',488,400,66,INK,{al:'right'});x.fillStyle=INK;for(let i=0;i<20;i++)x.fillRect(40+i*23,480,13,5);T(x,'BARU MASUK',264,570,66,TC)}),{side:2}));m.castShadow=true;S.add(m);return m})();
export const baki=(()=>{const g=G(),k=new Susun();k.kotak(B.kayu,.44,.025,.40,[0,.012,0],[0,0,0],{c:'#8f5730'});g.add(k.jadi());const m=G(),q=new Susun();q.putar(B.keramik,[[0,0],[.06,0],[.075,.012],[.15,.095],[.142,.095],[.07,.02],[0,.02]],[0,0,0],[0,0,0],{c:'#fffaf0'}).pipa(B.makanan,.13,.12,.012,[0,.082,0],[0,0,0],{c:'#e2a53a'});for(let i=0;i<11;i++)q.kotak(B.makanan,.045,.014,.022,[.08*cos(i*2.4),.092,.08*sin(i*2.4)],[0,i,0],{c:i%3?'#f0d9a6':'#4f9a4a',e:.004});m.add(q.jadi());S.add(g,m);g.soto=m;return g})();
export const hpB=hp();
// ---------- J. papan catur di meja Pak Slamet
export const catur=(()=>{const g=G(),k=new Susun(),u=.05;k.kotak(B.kayu,u*8.7,.026,u*8.7,[0,.013,0],[0,0,0],{c:'#8f5730'});for(let i=0;i<8;i++)for(let j=0;j<8;j++)k.kotak(B.polos,u,.004,u,[(i-3.5)*u,.027,(j-3.5)*u],[0,0,0],{c:(i+j)%2?'#5b3a24':'#e8cfa0',e:0});const bd=(x,z,c,h)=>k.putar(B.plastik,[[0,0],[.017,0],[.018,.006],[.009,.014],[.007,h*.6],[.013,h*.66],[.012,h*.86],[.004,h],[0,h]],[(x-3.5)*u,.029,(z-3.5)*u],[0,0,0],{c,n:16});for(let i=0;i<8;i++){bd(i,0,'#20242c',.06+.02*(i===3||i===4));bd(i,i===4?3:1,'#20242c',.042);bd(i,7,'#f4ecd8',.06+.02*(i===3||i===4));bd(i,i===3?4:6,'#f4ecd8',.042)}g.add(k.jadi());S.add(g);return g})();
export const tgS=jariB('#a8713f','#8a3b2a');
// ---------- orang baru
export const koki=manusia({kulit:'#c98f5e',baju:'#f3f0e8',kerah:1,celemek:'#c4553a',celana:'#3b3a44',gaya:'pendek',topiKoki:1,rambut:'#1c1512',gemuk:1.1,seed:31}),
 pemilik=manusia({kulit:'#d6a073',baju:'#ef8a3c',gaya:'jilbab',rambut:'#2f7f78',rok:'#3f5f78',seed:34}),
 pbA=manusia({kulit:'#cf9a6a',baju:'#e9b52b',kerah:1,celana:'#3f4f6a',gaya:'ikal',rambut:'#1c1512',seed:37}),
 pbB=manusia({kulit:'#b9804f',baju:'#3f8f6f',celana:'#5a4a3e',gaya:'pendek',rambut:'#17120f',seed:41});
for(const p of[koki,pemilik,pbA,pbB])S.add(p.root);
export const sembunyi2=()=>{for(const p of[koki,pemilik,pbA,pbB])p.root.visible=false;for(const g of[papanA,bidik,lup,alas,...balok,QRG,stiker,WS,...berdiri,...baru,mejaT,...nomorB,tiketB,baki,baki.soto,hpB,catur,tgS,...dusK])g.visible=false;for(const i of[...lembar,...tumpuk])i.m.visible=false};
