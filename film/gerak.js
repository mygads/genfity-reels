// GERAK: pilihan gerakan siap pakai. Semua dihitung dari t (detik), jadi hasilnya selalu sama. Tidak ada yang menyimpan keadaan.
import {THREE,S,sin,cos,PI,clamp,lerp,prog,kitar,tembus,deru} from './sinema.js';
const {exp,abs,max,min,sqrt,floor}=Math,TAU=PI*2,mj=p=>{p=clamp(p);return p*p*p*(p*(p*6-15)+10)};
// ---------- KAMERA TENANG. Pakai: sh(a,b,isi,KM.dorong({ke:[0,1,0],jarak:6}))
const kam=(p,l,o)=>({p,l,f:o.f||30,fok:l,ap:o.ap??.12,roll:0,gy:0,...(o.x||{})});
const D0={ke:[0,.8,0],jarak:6,az:.15,el:.22};
export const KM={
 diam:o=>()=>(o={...D0,...o},kam(kitar(o.ke,o.jarak,o.az,o.el),o.ke,o)),
 dorong:o=>(t,a,b)=>{const q={...D0,maju:.18,...o},u=mj((t-a)/(b-a));return kam(kitar(q.ke,q.jarak*(1-q.maju*u),q.az,q.el),q.ke,q)},
 mundur:o=>(t,a,b)=>{const q={...D0,maju:.3,...o},u=mj((t-a)/(b-a));return kam(kitar(q.ke,q.jarak*(1-q.maju*(1-u)),q.az,q.el),q.ke,q)},
 samping:o=>(t,a,b)=>{const q={...D0,geser:1.4,...o},u=mj((t-a)/(b-a))-.5,p=kitar(q.ke,q.jarak,q.az,q.el);return kam([p[0]+u*q.geser,p[1],p[2]],[q.ke[0]+u*q.geser,q.ke[1],q.ke[2]],q)},
 naik:o=>(t,a,b)=>{const q={...D0,dari:.3,sampai:2.4,...o},u=mj((t-a)/(b-a)),y=lerp(q.dari,q.sampai,u);return kam([q.ke[0]+q.jarak*sin(q.az),y,q.ke[2]+q.jarak*cos(q.az)],q.ke,q)},
 atas:o=>()=>(o={...D0,...o,el:1.2},kam(kitar(o.ke,o.jarak,o.az,o.el),o.ke,o)),
 ikut:(f,o)=>t=>{const q={...D0,...o},p=f(t-.12),l=[p[0]+q.ke[0],q.ke[1],p[2]+q.ke[2]];return kam(kitar(l,q.jarak,q.az,q.el),l,q)},
 pindah:(A,B,mulai,lama=1.1)=>t=>{const u=mj((t-mulai)/lama),a=A(t),b=B(t),m=(p,q)=>p.map((v,i)=>lerp(v,q[i],u));return{...a,p:m(a.p,b.p),l:m(a.l,b.l),fok:m(a.l,b.l),f:lerp(a.f,b.f,u),ap:lerp(a.ap,b.ap,u)}}};
// ---------- MASUK DAN KELUAR. Semua mengembalikan {x,y,z,rx,ry,rz,s,sy}, pasang dengan pasang(benda,[x,y,z],hasil)
const O={x:0,y:0,z:0,rx:0,ry:0,rz:0,s:1,sy:1},pg=(q,f=2.4,d=7)=>q<=0?0:1-exp(-d*q)*cos(TAU*f*q);
export const pasang=(g,p,m)=>{const q={...O,...m},s=max(.001,q.s);g.position.set(p[0]+q.x,p[1]+q.y,p[2]+q.z);g.rotation.set(q.rx,q.ry,q.rz);const k=1/sqrt(max(.2,q.sy));g.scale.set(s*k,s*q.sy,s*k);g.visible=q.s>.002};
export const tumpuk=(...m)=>m.reduce((a,b)=>{const q={...O,...b};for(const k of['x','y','z','rx','ry','rz'])a[k]+=q[k];a.s*=q.s;a.sy*=q.sy;return a},{...O});
export const MASUK={
 muncul:(t,a)=>({s:pg(t-a,1.6,9)}),
 jatuh:(t,a,h=3)=>{const g=18,T0=sqrt(2*h/g),q=t-a;if(q<0)return{y:h,s:q>-.02?1:0};if(q<T0)return{y:h-g*q*q/2,sy:1+.12*q/T0};let r=q-T0,v=g*T0*.36;const y0=r;for(let i=0;i<3;i++){const d=2*v/g;if(r<d)return{y:v*r-g*r*r/2,sy:1-.22*exp(-y0*16)};r-=d;v*=.36}return{sy:1-.22*exp(-y0*16)}},
 lompat:(t,a,dari=[-2,0,0],lama=.7,h=1.1)=>{const u=clamp((t-a)/lama),q=t-a-lama;return{x:dari[0]*(1-u),y:dari[1]*(1-u)+h*4*u*(1-u),z:dari[2]*(1-u),s:t<a?0:1,sy:q>0?1-.25*exp(-q*12)*cos(q*24):1+.14*sin(PI*u)}},
 geser:(t,a,dari=[-4,0,0],lama=.8)=>{const u=mj((t-a)/lama);return{x:dari[0]*(1-u),y:dari[1]*(1-u),z:dari[2]*(1-u),rz:-.10*sin(PI*u)*Math.sign(dari[0]||1),s:t<a?0:1}},
 tumbuh:(t,a,lama=.9)=>({s:t<a?0:1,sy:max(.02,pg((t-a)/lama,1.3,5.5))}),
 putar:(t,a,lama=.8)=>{const u=mj((t-a)/lama);return{ry:TAU*(1-u),s:u}},
 buka:(t,a,lama=.7)=>({rx:-PI/2*(1-min(1.15,pg((t-a)/lama,1.2,5))),s:t<a?0:1}),
 hilang:(t,a,lama=.25)=>{const u=clamp((t-a)/lama);return{s:(1-u*u)*(1+.18*sin(PI*min(1,u*2)))}},
 terbang:(t,a,lama=.8,h=5)=>{const u=clamp((t-a)/lama);return{y:h*u*u*u-.12*sin(PI*min(1,u*3)),s:u>=1?0:1}}};
// ---------- GERAK TERUS-MENERUS
export const HIDUP={
 napas:(t,n=0)=>({sy:1+.018*sin(t*2.6+n)}),
 ayun:(t,n=0,k=.12,f=1.6)=>({rz:k*sin(t*f*2+n)}),
 lampu:(t,a=0,k=.5)=>({rz:k*exp(-max(0,t-a)*.7)*cos((t-a)*4.4)}),
 melayang:(t,n=0,k=.06)=>({y:k*sin(t*1.7+n),rz:.03*sin(t*1.2+n)}),
 gemetar:(t,k=.012)=>({x:k*sin(t*71),z:k*sin(t*83+1)}),
 pantul:(t,n=0,h=.22,f=2)=>{const u=(t*f+n)%1;return{y:h*4*u*(1-u),sy:1-.16*exp(-u*14)-.16*exp(-(1-u)*14)}},
 denyut:(t,k=.06,f=1.8)=>({s:1+k*max(0,sin(t*f*TAU))**3}),
 angguk:(t,n=0,k=.12)=>({rx:k*max(0,sin(t*3.4+n))})};
// satu reaksi pada detik a: kena, kaget, geleng
export const REAKSI={
 kena:(t,a,k=.25)=>t<a?{}:{rz:k*exp(-(t-a)*6)*sin((t-a)*26)},
 gepeng:(t,a,k=.35)=>t<a?{}:{sy:1-k*exp(-(t-a)*8)*cos((t-a)*28)},
 kaget:(t,a,h=.22)=>{const u=clamp((t-a)/.32);return{y:h*4*u*(1-u),sy:1+.16*sin(PI*u)}},
 geleng:(t,a,l=.8,k=.4)=>{const u=clamp((t-a)/l);return{ry:k*sin(u*TAU*2.5)*sin(PI*u)}}};
export const beruntun=(n,a,jeda,f)=>Array.from({length:n},(_,i)=>f(a+i*jeda,i));      // barisan yang masuk satu-satu
export const guling=(x,r)=>({rz:-x/r});                                               // roda: putaran = jarak, jadi tidak licin
// tali atau rantai menggantung antara dua titik, kendur k
export const tali=(A,B,k=.3,n=12)=>Array.from({length:n+1},(_,i)=>{const u=i/n;return[lerp(A[0],B[0],u),lerp(A[1],B[1],u)-k*4*u*(1-u),lerp(A[2],B[2],u)]});
// kain berkibar: pakai PlaneGeometry(l,t,24,12), menempel di sisi kiri
export function kibar(g,t,{k=.12,f=5,ang=1}={}){const a=g.attributes.position,b=g.userData.b||=a.array.slice();g.computeBoundingBox();let x0=1e9,x1=-1e9;for(let i=0;i<b.length;i+=3){x0=min(x0,b[i]);x1=max(x1,b[i])}for(let i=0;i<a.count;i++){const x=b[i*3],y=b[i*3+1],u=(x-x0)/(x1-x0);a.setXYZ(i,x,y-.06*u*u*(1-ang),b[i*3+2]+k*u*sin(u*7-t*f+y*2))}a.needsUpdate=true;g.computeVertexNormals()}
// ---------- PARTIKEL. new Butir('hujan',400,{luas:[8,5,6]}), lalu tiap gambar: hujan.set(t,kuat 0-1)
const RESEP={
 hujan:{g:()=>new THREE.BoxGeometry(.006,.34,.006),w:['#cfe0ff'],o:.42,j:9,mir:.05},
 salju:{g:()=>new THREE.IcosahedronGeometry(.025,0),w:['#ffffff'],o:.95,j:.7,goy:.35},
 daun:{g:()=>{const g=new THREE.PlaneGeometry(.12,.2,2,2),a=g.attributes.position;for(let i=0;i<a.count;i++)if(abs(a.getY(i))>.05)a.setX(i,a.getX(i)*.25);return g},w:['#d98a2b','#c4502e','#8fa83a','#e8b84a'],o:1,j:.8,goy:.7,put:3},
 konfeti:{g:()=>new THREE.PlaneGeometry(.07,.11),w:['#ef5a12','#ffc42e','#1f9d63','#3a7bd5','#ff6fa3','#ffffff'],o:1,j:1.6,goy:.3,put:7},
 debu:{g:()=>new THREE.IcosahedronGeometry(.0045,1),w:['#fff0d0'],o:.55,j:.06,goy:.5},
 kunang:{g:()=>new THREE.IcosahedronGeometry(.02,1),w:['#e8ff8a'],o:1,j:-.08,goy:.9,ny:5},
 bara:{g:()=>new THREE.IcosahedronGeometry(.012,0),w:['#ff9a3c'],o:1,j:-1.1,goy:.4,ny:6},
 gelembung:{g:()=>new THREE.SphereGeometry(.05,14,10),w:['#e8f6ff'],o:.35,j:-.55,goy:.25}};
export class Butir{constructor(j,n=200,{luas=[8,5,6],pusat=[0,0,0],seed=1}={}){const r=this.r=RESEP[j];if(!r)throw Error('partikel tidak ada: '+j+'. Pilihan: '+Object.keys(RESEP));this.n=n;this.l=luas;this.p=pusat;this.sd=seed;const m=r.ny?new THREE.MeshBasicMaterial({transparent:true}):new THREE.MeshStandardMaterial({roughness:.6,side:2,transparent:r.o<1,opacity:r.o,depthWrite:r.o>=1});this.m=new THREE.InstancedMesh(r.g(),m,n);this.m.frustumCulled=false;const c=new THREE.Color();for(let i=0;i<n;i++){c.set(r.w[i%r.w.length]);if(r.ny)c.multiplyScalar(r.ny);this.m.setColorAt(i,c)}if(r.o<1)tembus.push(this.m);S.add(this.m);this.d=new THREE.Object3D()}
 set(t,kuat=1){const{r,n,l,p,d,m,sd}=this;m.visible=kuat>0;if(!m.visible)return;const h=(i,k)=>{const z=sin(i*127.1+k*311.7+sd*74.7)*43758.5453;return z-floor(z)};for(let i=0;i<n;i++){const v=r.j*(.75+.5*h(i,1)),u=(((h(i,2)-v*t/l[1])%1)+1)%1,g=r.goy||0;d.position.set(p[0]+(h(i,3)-.5)*l[0]+g*sin(t*(.7+h(i,4))+i)+(r.mir||0)*u*l[1],p[1]+u*l[1],p[2]+(h(i,5)-.5)*l[2]+g*.6*cos(t*(.6+h(i,6))+i*2));const q=(r.put||0)*t;d.rotation.set(q*(.4+h(i,7))+i,q*(.3+h(i,8)),r.put?q*.3+i:(r.mir||0));d.scale.setScalar(i<n*kuat?(.7+.6*h(i,9))*(r.ny?.55+.45*sin(t*(2+3*h(i,4))+i):1):0);d.updateMatrix();m.setMatrixAt(i,d.matrix)}m.instanceMatrix.needsUpdate=true}}
// letusan sekali dari satu titik (konfeti, percikan, kepingan). new Letus('konfeti',60,[0,1,0]) lalu .set(t,detikMulai)
export class Letus extends Butir{constructor(j,n=60,dari=[0,1,0],{kuat=4,g=7}={}){super(j,n);this.dr=dari;this.k=kuat;this.gv=g}
 set(t,a,lama=2.4){const q=t-a,{d,m,n,r}=this;m.visible=q>=0&&q<lama;if(!m.visible)return;const h=(i,k)=>{const z=sin(i*127.1+k*311.7)*43758.5453;return z-floor(z)};for(let i=0;i<n;i++){const A=h(i,1)*TAU,v=this.k*(.5+.7*h(i,2)),e=.45+1.0*h(i,3),k=(1-exp(-1.6*q))/1.6;d.position.set(this.dr[0]+cos(A)*cos(e)*v*k,max(.01,this.dr[1]+sin(e)*v*1.35*k-this.gv*.5*q*q*(r.put?.38:1)),this.dr[2]+sin(A)*cos(e)*v*k);d.rotation.set(q*9*h(i,4)+i,q*7*h(i,5),i);d.scale.setScalar(1-prog(q,lama*.7,lama));d.updateMatrix();m.setMatrixAt(i,d.matrix)}m.instanceMatrix.needsUpdate=true}}
