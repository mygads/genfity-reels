// DUNIA 11b: savana. Gedung kantor kaca di tengah rumput, kawanan karyawan pindah ke arah +x, warung di bawah pohon akasia.
import {S,THREE,tex,sin,cos,PI,lerp,clamp,deru,suasana,genangan,surya,sorot,isi,langit,tanah,L1,L2,L3,Asap,X,W,H,cam,rnd} from '/film/sinema.js';
import {manusia,jala,elip,kaps,smin,lin,camp,langkah} from '/film/manusia.js';import {B,Susun,nyala} from '/film/bahan.js';
import {BT,lantai,kabut,tembusCahaya,tambal,rimbun} from '/film/efek.js';import {G,T,bidang,hpG} from '/film/benda.js';
const {abs,max,min,floor,hypot}=Math;
export const OX=-16,WX=15; // muka kantor dan muka warung
export const acak=(i,k=1)=>{const z=sin(i*127.1+k*311.7)*43758.5453;return z-floor(z)};
// ---------- tanah
{const m=lantai(BT.pasir,26);m.color.set('#d9ae6a');const g=new THREE.Mesh(new THREE.CircleGeometry(150,48),new THREE.MeshStandardMaterial({color:'#c79a55',roughness:1}));g.rotation.x=-PI/2;g.position.y=-.03;g.receiveShadow=true;S.add(g)}
// bukit jauh
{const m=new THREE.MeshStandardMaterial({color:'#b39a72',roughness:1});for(let i=0;i<16;i++){const a=i/16*PI*2,r=78+14*acak(i,3),b=new THREE.Mesh(new THREE.SphereGeometry(1,28,12),m);b.scale.set(18+14*acak(i,1),2.6+2.4*acak(i,2),13);b.position.set(r*cos(a),-1.4,r*sin(a));b.rotation.y=-a+PI/2;S.add(b)}}
// ---------- rumput: rumpun bilah, bergoyang di kartu grafis
const uT={value:0};export const angin=t=>{uT.value=t};
const rumpunG=(n,h0,h1,w,sb)=>{const P=[],N=[],C=[],Q=[],a=lin('#7d5f28'),b=lin('#d9ad55'),c=lin('#f6dc97');for(let i=0;i<n;i++){const an=i*2.4+acak(i,sb),r=.17*Math.sqrt(acak(i,sb+1)),h=lerp(h0,h1,acak(i,sb+2)),l=.10+.32*acak(i,sb+3),x0=r*cos(an),z0=r*sin(an),px=-sin(an+.7),pz=cos(an+.7),o=P.length/3;for(let j=0;j<=4;j++){const v=j/4,k=l*h*v*v,ww=w*(1-v*.86);for(const s of[-1,1]){P.push(x0+cos(an)*k+px*ww*s,h*v*(1-.12*l*v),z0+sin(an)*k+pz*ww*s);N.push(cos(an)*.35,.9,sin(an)*.35);C.push(...(v<.5?camp(a,b,v*2):camp(b,c,v*2-1)))}}for(let j=0;j<4;j++){const q=o+j*2;Q.push(q,q+1,q+2,q+1,q+3,q+2)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(Q);return g};
const rumputM=tambal(tembusCahaya(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,side:2}),{warna:'#ffe2a0',kuat:.7}),'angin',{uT},{vs:[['#include <common>','#include <common>\nuniform float uT;'],['#include <begin_vertex>',`#include <begin_vertex>
#ifdef USE_INSTANCING
{vec2 w_=instanceMatrix[3].xz;float k_=position.y*position.y;float g_=sin(uT*1.5+w_.x*.55+w_.y*.35)*.5+.5;transformed.x+=k_*(.10+.30*g_+.05*sin(uT*5.2+w_.x*3.1+w_.y*2.3));transformed.z+=k_*.10*sin(uT*2.1+w_.y*1.3);}
#endif`]]});
const tj=new THREE.Object3D(),wr=new THREE.Color();
const ladang=(n,g,f)=>{const m=new THREE.InstancedMesh(g,rumputM,n);let j=0;for(let i=0;i<n;i++){const p=f(i);if(!p)continue;tj.position.set(p[0],0,p[1]);tj.rotation.set(0,acak(i,5)*6.28,0);tj.scale.setScalar(p[2]);tj.scale.y*=.8+.4*acak(i,6);tj.updateMatrix();m.setMatrixAt(j,tj.matrix);wr.setHSL(.10+.035*acak(i,7),.55,.62+.2*acak(i,8));m.setColorAt(j,wr);j++}m.count=j;m.frustumCulled=false;m.receiveShadow=true;m.castShadow=false;S.add(m);return m};
// jalur yang sudah diinjak kawanan: sedikit rumput di |z|<1.7, bersih di depan kantor dan warung
const bersihDi=(x,z)=>{const j=abs(z-.25*sin(x*.4)),k=x<OX+1.2&&abs(z)<5.6||x<OX-6&&abs(z)<6&&x>OX-7||x>WX-2.6&&x<WX+4&&abs(z)<3;return k?0:j<1.5?0:j<2.3?.45:1};
export const rumput=[ladang(8200,rumpunG(11,.34,.62,.0085,11),i=>{const x=-29+58*acak(i,1),z=-27+40*acak(i,2)**.9,k=bersihDi(x,z);return k&&acak(i,3)<k+.05?[x,z,.75+.75*max(0,deru(x*.35,z*.35,3))+.35*acak(i,4)]:null}),
 ladang(1500,rumpunG(7,.10,.24,.007,31),i=>{const x=-28+56*acak(i,1),z=-3+6*acak(i,2);return x<OX+.6||x>WX-1.2&&abs(z)<2.6?null:[x,z,.7+.5*acak(i,4)]})];
// rumpun lebar, hanya untuk gambar drone (bilah tipis hilang dari ketinggian)
export const rumputA=ladang(5200,rumpunG(16,.3,.55,.045,41),i=>{const x=-30+60*acak(i,11),z=-14+28*acak(i,12),k=bersihDi(x,z-.9*sin(x*.22)*0);return k&&abs(z)>2.6&&acak(i,13)<.35+.9*max(0,deru(x*.3,z*.3,5)+.25)?[x,z,1+.7*acak(i,14)]:null});rumputA.visible=false;
// semak hijau
{const k=new Susun();rimbun(k,[0,.35,0],.62,{n:150,p:.22,l:.075,seed:8,warna:['#8c9a45','#6f8436','#a8a850','#5f7a34'],pipih:.7});const g=k.jadi();for(let i=0;i<30;i++){const x=-27+54*acak(i,15),z=(i%2?1:-1)*(4.2+7*acak(i,16));if(z>0&&z<9||x<OX+2&&abs(z)<7)continue;const c=g.clone();c.position.set(x,0,z);c.rotation.y=i*2;c.scale.setScalar(.8+.9*acak(i,17));S.add(c)}}
// rumput dekat lensa: dipasang mengikuti kamera
const dep=new THREE.InstancedMesh(rumpunG(11,.5,.78,.006,51),rumputM,16);dep.frustumCulled=false;S.add(dep);const vA=new THREE.Vector3(),vB=new THREE.Vector3();for(let i=0;i<16;i++)dep.setColorAt(i,wr.set(i%3?'#e8c67a':'#cfa552'));
export const intip=(q,{buka=1,tinggi=0,n=16,d0=2.0}={})=>{dep.visible=n>0;if(!n)return;vA.set(q.l[0]-q.p[0],0,q.l[2]-q.p[2]).normalize();vB.set(-vA.z,0,vA.x);const th=Math.tan(q.f*1.14/2*PI/180);for(let i=0;i<16;i++){const s=i%2?1:-1,d=d0+1.5*acak(i,61),hw=th*d*.5625,u=lerp(.05+.5*acak(i,62),.55+.75*acak(i,62),buka),e=u,x=s*u*hw*1.25,yT=q.p[1]+d*(q.l[1]-q.p[1])/hypot(q.l[0]-q.p[0],q.l[2]-q.p[2])+th*d*(lerp(.55,-.72,buka)+.5*max(0,e-.55)*(.4+acak(i,63))+tinggi);tj.position.set(q.p[0]+vA.x*d+vB.x*x,yT-.72,q.p[2]+vA.z*d+vB.z*x);tj.rotation.set(0,i*1.9,0);tj.scale.setScalar(i<n?.95:.0001);tj.updateMatrix();dep.setMatrixAt(i,tj.matrix)}dep.instanceMatrix.needsUpdate=true};
// ---------- pohon akasia
const akasia=(()=>{const k=new Susun(),b='#6a4a34';k.selang(B.kayuTua,[[0,-.1,0],[.10,.9,.03],[-.05,1.9,0],[.18,2.7,.05]],.17,{c:b,n:20});for(let i=0;i<6;i++){const a=i*1.05+.3,r=1.5+.6*acak(i,71);k.selang(B.kayuTua,[[.05,1.9+.12*i,0],[r*.45*cos(a),2.9,r*.45*sin(a)],[r*cos(a),3.55+.25*acak(i,72),r*sin(a)]],.055,{c:b,n:14})}
 const w=['#6f8a35','#869c3e','#5b7a30','#9aa94a'];[[0,3.95,0,1.75],[1.6,3.7,.5,1.25],[-1.5,3.75,.6,1.3],[.4,3.65,-1.5,1.2],[-.7,3.6,1.6,1.05]].forEach(([x,y,z,r],i)=>rimbun(k,[x,y,z],r,{n:330,p:.30,l:.10,seed:i+2,warna:w,pipih:.24}));return k.jadi()})();
export const pohon=[[-9,-11,1.25],[-1,-17,1.5],[6,-9.5,1.1],[13,-15,1.6],[21,-7,1.3],[-20,-17,1.4],[WX+3.6,-3.6,1.25],[27,5,1.4],[-26,-8,1.5],[-5,-25,1.7]].map(([x,z,s],i)=>{const g=akasia.clone();g.position.set(x,0,z);g.rotation.y=i*1.7;g.scale.setScalar(s);S.add(g);return g});
// ---------- jerapah yang menonton
const jerapahG=(()=>{const bd=lin('#d9a257'),tt=lin('#7c4420'),f=(x,y,z)=>{let d=elip(x,y,z,0,2.35,0,.80,.46,.36);d=smin(d,kaps(x,y,z,[.55,2.5,0],[1.35,4.5,0],.27,.13),.2);d=smin(d,elip(x,y,z,1.62,4.55,0,.30,.13,.11),.09);for(const s of[-1,1]){d=smin(d,kaps(x,y,z,[1.36,4.62,.05*s],[1.32,4.86,.07*s],.022,.03),.03);d=smin(d,kaps(x,y,z,[1.30,4.58,.10*s],[1.18,4.64,.24*s],.05,.02),.04);for(const a of[-.55,.55])d=smin(d,kaps(x,y,z,[a,2.1,.18*s],[a+.02*s,.02,.18*s],.13,.055),.12)}return smin(d,kaps(x,y,z,[-.76,2.45,0],[-.92,1.6,0],.04,.03),.05)};
 return jala(f,[-1.1,-.05,-.5],[2.0,4.95,.5],.045,(x,y,z)=>{let a=9,b=9;const u=x*3.1+z*2,v=y*3.1;for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const i=floor(u)+p,j=floor(v)+q,d=hypot(i+acak(i*3+j*7,81)-u,j+acak(i*5+j*11,82)-v);if(d<a){b=a;a=d}else if(d<b)b=d}return y<.9||x>1.5?bd:camp(bd,tt,clamp((b-a-.10)*9))})})();
export const jerapah=[[-3.5,-13,1],[-6.2,-15.5,.86]].map(([x,z,s],i)=>{const m=new THREE.Mesh(jerapahG,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8}));m.position.set(x,0,z);m.scale.setScalar(s);m.rotation.y=i?-.5:-.25;m.castShadow=true;S.add(m);return m});
// ---------- gedung kantor. Setempat: muka +z, dunia: (OX+z, y, -x)
export const kO=(x,y,z)=>[OX+z,y,-x];
export const kantor=G();kantor.position.set(OX,0,0);kantor.rotation.y=PI/2;S.add(kantor);
const kacaG=new THREE.MeshPhysicalMaterial({color:'#6fa3b4',roughness:.10,metalness:.35,clearcoat:1,envMapIntensity:1.5});
{const k=new Susun(),c='#e9e4d8',a='#3b4a55';k.kotak(B.cat,.35,7.6,5,[-4.85,3.8,-2.5],[0,0,0],{c}).kotak(B.cat,.35,7.6,5,[4.85,3.8,-2.5],[0,0,0],{c}).kotak(B.cat,10.05,.3,5.3,[0,7.65,-2.5],[0,0,0],{c}).kotak(B.cat,10,7.6,.2,[0,3.8,-5],[0,0,0],{c}).kotak(B.cat,10.3,.42,.5,[0,2.92,.0],[0,0,0],{c}).kotak(B.cat,10,.22,.3,[0,5.3,0],[0,0,0],{c}).kotak(B.beton,4.6,.10,1.6,[0,.02,.75],[0,0,0],{c:'#cfc8ba'}).kotak(B.cat,3.6,.14,1.5,[0,2.62,.72],[0,0,0],{c:'#ef5a12'});
 for(let i=0;i<=8;i++)k.kotak(B.besi,.08,4.5,.12,[-4.6+i*1.15,5.35,.02],[0,0,0],{c:a});for(const s of[-1,1]){k.kotak(B.besi,.10,2.75,.14,[s*1.42,1.38,.02],[0,0,0],{c:a});for(const x of[2.6,3.7])k.kotak(B.besi,.07,2.75,.10,[s*x,1.38,.02],[0,0,0],{c:a})}
 // lobi
 k.kotak(B.cat,9.4,2.8,.1,[0,1.4,-3.4],[0,0,0],{c:'#f1d9b0'}).kotak(B.kayuHalus,1.6,1.0,.5,[-2.6,.5,-2.6]).kotak(B.polos,9.4,.04,4.6,[0,.05,-2.3],[0,0,0],{c:'#b8a88e'}).kotak(B.plastik,1.0,.30,.24,[0,2.42,-3.2],[0,0,0],{c:'#fafafa',e:.05}).kotak(B.polos,.8,.03,.02,[0,2.33,-3.07],[0,0,0],{c:'#4a525c'});
 for(let i=0;i<4;i++)k.kotak(B.plastik,1.5,.62,1.1,[-3+i*2,8.12,-1.6-1.6*(i%2)],[0,0,0],{c:'#eef0f0'}).pipa(B.besi,.44,.44,.04,[-3+i*2,8.45,-1.6-1.6*(i%2)],[0,0,0],{c:'#5a646c'});kantor.add(k.jadi());
 const g=bidang(9.4,4.5,kacaG,[0,5.3,-.02]);kantor.add(g);for(const s of[-1,1])kantor.add(bidang(3.2,2.7,kacaG,[s*3.05,1.4,-.02]))}
export const kipas=[0,1,2,3].map(i=>{const k=new Susun();for(let j=0;j<4;j++)k.kotak(B.plastik,.74,.02,.13,[0,0,0],[0,j*PI/4,0],{c:'#2c343a'});const g=k.jadi();g.position.set(-3+i*2,8.50,-1.6-1.6*(i%2));kantor.add(g);return g});
export const daunPintu=[-1,1].map(s=>{const k=new Susun();for(const x of[-.66,.66])k.kotak(B.logam,.05,2.5,.04,[x,1.3,0],[0,0,0],{c:'#cfd6da'});for(const y of[.07,2.53])k.kotak(B.logam,1.36,.06,.04,[0,y,0],[0,0,0],{c:'#cfd6da'});const g=k.jadi();g.add(bidang(1.3,2.44,B.kaca,[0,1.3,0]));g.s=s;kantor.add(g);return g});
export const pintu=q=>daunPintu.forEach(g=>g.position.set(g.s*(.68+1.28*q),0,-.10));
{const t=tex(1200,220);t.redraw((x,w,h)=>{x.fillStyle='#1f2a36';x.fillRect(0,0,1200,220);T(x,'KANTOR',600,118,176,'#fff')});kantor.add(bidang(1.9,.35,new THREE.MeshBasicMaterial({map:t}),[0,2.95,.27]))}
// ---------- warung. Setempat: muka +z, dunia: (WX-z, y, x)
export const kW=(x,y,z)=>[WX-z,y,x];
export const warung=G();warung.position.set(WX,0,0);warung.rotation.y=-PI/2;S.add(warung);
{const k=new Susun();for(const x of[-1.5,1.5])for(const z of[.35,-1.9])k.pipa(B.kayu,.05,.06,2.6,[x,1.3,z]);
 k.kotak(B.kayu,3.1,.07,.72,[0,.93,.22]);for(let i=0;i<10;i++)k.kotak(B.kayu,.295,.86,.04,[-1.36+i*.302,.47,.52],[0,0,0],{c:i%2?'#3f9c93':'#f3e6cb'});
 k.kotak(B.kayuTua,3.4,.06,.08,[0,2.55,.42]).kotak(B.kayuTua,3.4,.06,.08,[0,2.72,-1.95]);
 // atap ilalang berlapis
 for(let j=0;j<7;j++)for(let i=0;i<34;i++){const x=-1.85+i*.112+.03*acak(i+j*40,91),z=.86-j*.45;k.kotak(B.anyam,.13,.03,.66,[x,2.66+.022*j+.03*acak(i+j*40,92),z],[.10+.09*acak(i+j*40,93),.10*(acak(i+j*40,94)-.5),0],{c:['#d8b56a','#c39c52','#e6c983'][(i*7+j)%3],e:0})}
 // rak belakang rendah, panci, piring
 k.kotak(B.kayuTua,2.6,.06,.4,[0,.86,-1.75]);for(const x of[-1.2,1.2])k.kotak(B.kayuTua,.07,.86,.36,[x,.43,-1.75]);
 k.putar(B.logam,[[0,0],[.22,0],[.24,.05],[.24,.27],[.25,.28],[0,.28]],[-.75,.89,-1.72]).putar(B.logam,[[.25,0],[.20,.05],[.03,.08],[.03,.12],[0,.12]],[-.75,1.17,-1.72]);for(let i=0;i<7;i++)k.putar(B.keramik,[[0,0],[.06,0],[.12,.025],[.118,.03],[0,.012]],[.55,.89+i*.014,-1.72],[0,0,0],{c:i%2?'#f5f1e8':'#dfe9ea'});
 for(let i=0;i<3;i++)k.pipa(B.kaca,.055,.055,.17,[.95+i*.15,.98,-1.72]).pipa(B.makanan,.045,.045,.11,[.95+i*.15,.955,-1.72],[0,0,0],{c:['#c4452e','#e2b04a','#6f8f3c'][i]});
 // nampan ayam miring ke pembeli
 k.kotak(B.logam,1.16,.02,.60,[.40,1.085,.24],[.36,0,0]).kotak(B.kayu,1.2,.05,.03,[.40,.995,.54],[.36,0,0]).kotak(B.kayu,.03,.05,.62,[-.19,1.10,.24],[.36,0,0]).kotak(B.kayu,.03,.05,.62,[.99,1.10,.24],[.36,0,0]).kotak(B.kayu,1.1,.18,.03,[.40,1.06,-.04]);
 warung.add(k.jadi());
 const t=tex(1500,330);t.redraw(x=>{x.fillStyle='#c4452e';x.fillRect(0,0,1500,330);x.fillStyle='#f3e6cb';x.fillRect(18,18,1464,294);x.fillStyle='#c4452e';x.fillRect(30,30,1440,270);T(x,'WARUNG RINI',750,174,204,'#fff6df')});const b=bidang(1.8,.396,new THREE.MeshStandardMaterial({map:t,roughness:.9}),[0,2.36,.80]);b.rotation.x=.05;b.castShadow=true;warung.add(b)}
const pahaG=(()=>{const c1=lin('#c9781f'),c2=lin('#8c4612'),t=lin('#f0e2c4');return jala((x,y,z)=>{let d=elip(x,y,z,-.03,0,0,.066,.042,.046);d=smin(d,kaps(x,y,z,[0,0,0],[.062,0,0],.032,.014),.02);d+=.0045*deru(x*90,y*90,z*90);d=smin(d,kaps(x,y,z,[.05,0,0],[.112,0,0],.0085,.0085),.006);d=smin(d,elip(x,y,z,.118,.007,0,.012,.011,.011),.005);return smin(d,elip(x,y,z,.118,-.007,0,.012,.011,.011),.005)},[-.115,-.06,-.065],[.14,.06,.065],.0048,(x,y,z)=>x>.076?t:camp(c1,c2,clamp(.45+.8*deru(x*55,y*55,z*55))))})();
export const ayam=Array.from({length:12},(_,i)=>{const m=new THREE.Mesh(pahaG,B.makanan);m.castShadow=m.receiveShadow=true;const c=i%4,r=floor(i/4),z=.05+r*.185;m.dasar=[-.03+c*.285,1.145-(z-.24)*.376,z];m.rotation.set(.36,.35*(acak(i,95)-.5),0);m.scale.setScalar(1.12);warung.add(m);return m});
// ---------- mangkuk kuah dan batang kayu untuk duduk
export const mangkok=(()=>{const k=new Susun();k.putar(B.keramik,[[0,0],[.05,0],[.055,.012],[.10,.055],[.115,.085],[.110,.086],[.095,.055],[.05,.018],[0,.016]],[0,0,0],[0,0,0],{c:'#f4efe4'}).cincin(B.keramik,.113,.004,[0,.084,0],[PI/2,0,0],{c:'#c4452e'});const g=k.jadi(),q=new THREE.Mesh(new THREE.CircleGeometry(.100,36),new THREE.MeshPhysicalMaterial({color:'#d9922e',roughness:.06,clearcoat:1,transparent:true,opacity:.93}));q.rotation.x=-PI/2;q.position.y=.064;g.kuah=q;g.add(q);for(let i=0;i<5;i++){const d=new THREE.Mesh(new THREE.CircleGeometry(.007,10),new THREE.MeshStandardMaterial({color:'#5f8f3a'}));d.rotation.x=-PI/2;d.position.set(.06*cos(i*2.2),.0655,.055*sin(i*2.2+.4));g.add(d)}S.add(g);return g})();
export const batang=(()=>{const k=new Susun();k.pipa(B.kayuTua,.21,.23,1.7,[0,.22,0],[0,0,PI/2],{c:'#8a6446'});for(const s of[-1,1])k.pipa(B.kayu,.195,.195,.01,[s*.852,.22,0],[0,0,PI/2],{c:'#e8c490'});const g=k.jadi();S.add(g);return g})();
// ---------- tokoh, semua memakai kartu nama
const KT=(p,w,nm)=>{const g=G(),m=new THREE.MeshStandardMaterial({color:w,roughness:.7,side:2});for(const s of[-1,1]){const c=new THREE.CatmullRomCurve3([[.060,.535,-.03],[.082,.50,.05],[.062,.40,.128],[.030,.29,.146],[.004,.205,.150]].map(q=>new THREE.Vector3(q[0]*s,q[1],q[2])));const t=new THREE.Mesh(new THREE.TubeGeometry(c,20,.0068,6),m);t.castShadow=true;g.add(t)}
 const t=tex(300,420);t.redraw(x=>{x.fillStyle='#fff';x.fillRect(0,0,300,420);x.fillStyle=w;x.fillRect(0,0,300,96);T(x,'KARYAWAN',150,50,42,'#fff');x.fillStyle='#d7dde2';x.fillRect(85,120,130,150);x.fillStyle='#8a97a3';x.beginPath();x.arc(150,175,32,0,7);x.fill();x.beginPath();x.ellipse(150,268,54,46,0,PI,0);x.fill();T(x,nm,150,335,52,'#1d2233');x.fillStyle='#b9c1c8';x.fillRect(60,376,180,12)});
 const k=G();k.position.set(0,.205,.152);const b=new THREE.Mesh(new THREE.BoxGeometry(.088,.124,.004),[0,0,0,0,1,0].map(q=>q?new THREE.MeshStandardMaterial({map:t,roughness:.35}):new THREE.MeshStandardMaterial({color:'#fff'})));b.position.y=-.066;b.castShadow=true;k.add(b);g.add(k);p.tor.add(g);p.kartu=k;return p};
export const terserah=KT(manusia({seed:3,kulit:'#c58a5c',baju:'#3f7fc0',kerah:1,kancing:1,celana:'#2c3446',gaya:'rapi',sepatu:'#3a241a',gemuk:1.06,alisTebal:.0075}),'#ef5a12','ANDRE');
export const ngikut=KT(manusia({seed:5,kulit:'#d39c70',baju:'#f1ead9',garis:'#8fb0d6',kerah:1,celana:'#5a5148',gaya:'ikal',sepatu:'#efe9dc',tinggi:.98}),'#1f9d63','BAGAS');
const lain=[{seed:7,kulit:'#d9a47c',baju:'#e07a5f',rok:'#3a3f5c',celana:'#3a3f5c',gaya:'bob',n:'SARI',tinggi:.95},{seed:9,kulit:'#c08a62',baju:'#f0e2c6',celana:'#35454f',gaya:'jilbab',jilbab:'#2f7f86',n:'NISA',tinggi:.94},{seed:11,kulit:'#b87d50',baju:'#8dbb86',kotak:'#4d7f52',kerah:1,celana:'#3b3f52',gaya:'pendek',kacamata:1,n:'DEDI'},{seed:13,kulit:'#dba986',baju:'#8a6bb8',celana:'#2f3444',gaya:'kuncir',kacamata:1,n:'LALA',tinggi:.96},{seed:15,kulit:'#a86f46',baju:'#d9a441',batik:'#7a3b1d',kerah:1,celana:'#33302e',gaya:'pendek',gemuk:1.22,kumis:1,n:'HENDRA',tinggi:.97},{seed:17,kulit:'#cc9468',baju:'#3b4d78',celana:'#4a4038',gaya:'jilbab',jilbab:'#c0566a',n:'PUTRI',tinggi:.93}].map(o=>KT(manusia(o),['#ef5a12','#1f9d63','#3a7bd5'][o.seed%3],o.n));
export const [sari,nisa,dedi,lala,hendra,putri]=lain;
export const magang=KT(manusia({seed:21,kulit:'#cf9a6c',baju:'#fbfaf5',kerah:1,kancing:1,celana:'#1f2026',gaya:'pendek',sepatu:'#1b1b1f',tinggi:.90,kepala:1.05,mataBesar:1.2}),'#8a93a0','MAGANG');
export const rini=manusia({seed:23,kulit:'#c98f63',baju:'#c8452f',celana:'#43536b',celemek:'#f2c14e',gaya:'jilbab',jilbab:'#f0e2c4',tinggi:.95});
export const heroes=[terserah,sari,dedi,nisa,hendra,lala,putri,ngikut];
export const semua=[...heroes,magang,rini];semua.forEach(p=>S.add(p.root));
export const hpN=hpG();S.add(hpN);
// ---------- kawanan jauh: tubuh sederhana, dipakai hanya dari jauh atau dari atas
const NK=34,BG={ds:new THREE.CapsuleGeometry(.165,.34,6,14),kp:new THREE.SphereGeometry(.135,18,14),rb:new THREE.SphereGeometry(.150,18,10,0,PI*2,0,PI*.56),kk:new THREE.CapsuleGeometry(.068,.62,4,10),tg:new THREE.CapsuleGeometry(.048,.44,4,10),kt:new THREE.BoxGeometry(.09,.13,.01)};BG.ds.scale(1.12,1,.74);BG.kk.translate(0,-.38,0);BG.tg.translate(0,-.24,0);
const IM=(g,n,c)=>{const m=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({color:'#fff',roughness:.85}),n);m.frustumCulled=false;m.castShadow=m.receiveShadow=true;for(let i=0;i<n;i++)m.setColorAt(i,wr.set(c(i)));S.add(m);return m};
const BJU=['#3f7fc0','#f1ead9','#e07a5f','#8dbb86','#d9a441','#8a6bb8','#f7f4ec','#3f9c93','#c8566a','#5b6b8c'],KL=['#c58a5c','#d9a47c','#a86f46','#cf9a6c'],RB=['#1c1412','#2b1b14','#17151c','#2f7f86','#c0566a','#3a2418'];
const wb=i=>BJU[i*7%10],K_={ds:IM(BG.ds,NK,wb),kp:IM(BG.kp,NK,i=>KL[i%4]),rb:IM(BG.rb,NK,i=>RB[i*5%6]),k1:IM(BG.kk,NK,i=>['#2c3446','#3b3f52','#4a4038'][i%3]),k2:IM(BG.kk,NK,i=>['#2c3446','#3b3f52','#4a4038'][i%3]),t1:IM(BG.tg,NK,wb),t2:IM(BG.tg,NK,wb),kt:IM(BG.kt,NK,()=>'#ffffff')};
const ak=new THREE.Matrix4(),lk=new THREE.Matrix4(),eu=new THREE.Euler(),qq=new THREE.Quaternion(),p3=new THREE.Vector3(),s3=new THREE.Vector3();
const psg=(m,i,x,y,z,rx=0,rz=0)=>{lk.compose(p3.set(x,y,z),qq.setFromEuler(eu.set(rx,0,rz)),s3.set(1,1,1));m.setMatrixAt(i,lk.premultiply(ak))};
export const jauh=f=>{for(let i=0;i<NK;i++){const q=f&&f(i);if(!q){ak.makeScale(0,0,0)}else{const s=q.s||(.92+.12*acak(i,97));ak.compose(p3.set(q.x,q.y||0,q.z),qq.setFromEuler(eu.set(0,q.ry??PI/2,0)),s3.set(s,s,s))}const a=q?.55*sin(q.f)*(q.g??1):0,b=q?.03*abs(cos(q.f)):0;psg(K_.ds,i,0,1.14+b,0,.06);psg(K_.kp,i,0,1.60+b,.02);psg(K_.rb,i,0,1.625+b,-.012,-.25);psg(K_.k1,i,-.085,.84+b,0,-a);psg(K_.k2,i,.085,.84+b,0,a);psg(K_.t1,i,-.215,1.36+b,0,a*.9,-.10);psg(K_.t2,i,.215,1.36+b,0,-a*.9,.10);psg(K_.kt,i,0,1.10+b,.135)}for(const m of Object.values(K_)){m.instanceMatrix.needsUpdate=true;m.visible=!!f}};
// ---------- debu injakan
export const debu=new Asap(26,'#e6c48c');
// ---------- alat adegan
export const jln=(p,t,o)=>{const{x,z,b=.85,ry=PI/2,fs=0,...r}=o;p.set({x,z,ry,...langkah(x/.255*Math.sign(sin(ry)||1)+p.o.seed*1.3+fs,b),...r},t);p.kartu&&(p.kartu.rotation.z=.16*sin(x/.255+p.o.seed),p.kartu.rotation.x=-.08)};
export const matahari=(x,z,luas=9)=>{surya.target.position.set(x,0,z);surya.position.set(x-7,12,z+6.5);surya.color.set('#fff0cf');surya.intensity=3.9;const c=surya.shadow.camera;c.left=-luas;c.right=luas;c.top=luas;c.bottom=-luas;c.far=60;c.updateProjectionMatrix();surya.target.updateMatrixWorld()};
export const bersih=t=>{suasana('siang');kabut('#f3dfb8',.0075);genangan(0,0);angin(t);const u=langit.material.uniforms;u.a.value.set('#3d8fd0');u.b.value.set('#8fc9ee');isi.intensity=1.0;isi.color.set('#e6efff');isi.groundColor.set('#d9a860');S.environmentIntensity=.55;L1.intensity=L2.intensity=L3.intensity=sorot.intensity=0;
 for(const p of semua)p.root.visible=false;for(const g of[mangkok,batang,hpN])g.visible=false;jauh(null);rumputA.visible=false;debu.mati();pintu(0);kipas.forEach((g,i)=>g.rotation.y=t*(7+i));ayam.forEach(m=>{m.visible=true;m.position.set(...m.dasar)});
 jerapah.forEach((m,i)=>{m.rotation.z=.018*sin(t*.8+i*2);m.rotation.y=(i?-.5:-.25)+.06*sin(t*.35+i)})};
const pv=new THREE.Vector3();export const layarDi=p=>{pv.set(...p).project(cam);return[(pv.x+1)/2*W,(1-pv.y)/2*H]};
