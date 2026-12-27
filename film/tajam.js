// GAYA TAJAM: mesin kedua. Bentuk bersudut (low poly rapi), badan proporsi dewasa, bayangan sela (AO), huruf Plus Jakarta Sans.
// Dipakai reel 04 ke atas. Tidak mengubah reel lama: hanya meminjam renderer, waktu kata, dan logo dari stage.js.
import {THREE,R,cam,rt,cv,X,W,H,PI,sin,cos,TM,D,P,at,end,wd,LOGO,C,clamp,lerp,prog,io,out,inn,ease,spring,rnd,tex,rr,scr} from './stage.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {AoPass} from './ao.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export {THREE,cam,X,W,H,PI,sin,cos,D,P,at,end,wd,LOGO,C,clamp,lerp,prog,io,out,inn,ease,spring,rnd,tex,rr,scr};
const F='Jakarta';await Promise.all([500,700,800].map(async g=>{const f=new FontFace(F,`url(/node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-${g}-normal.woff2)`,{weight:''+g});document.fonts.add(await f.load())}));
export const INK='#1d2233',OR='#ef5a12',KN='#ffc42e',KR='#fff7ea';
// ---------- bentuk: semua digabung per bagian, warna per titik, permukaan bersudut
export const VM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.82});
const col=new THREE.Color(),mx=new THREE.Matrix4(),eu=new THREE.Euler(),qt=new THREE.Quaternion();
export class Rakit{constructor(){this.g=[]}
 geo(g,c,p=[0,0,0],r=[0,0,0],s=1,v=.025){g=g.index?g.toNonIndexed():g.clone();for(const k of Object.keys(g.attributes))if(k!=='position')g.deleteAttribute(k);const S=Array.isArray(s)?s:[s,s,s];g.applyMatrix4(mx.compose(new THREE.Vector3(...p),qt.setFromEuler(eu.set(...r)),new THREE.Vector3(...S)));if(S[0]*S[1]*S[2]<0){const a=g.attributes.position.array;for(let i=0;i<a.length;i+=9)for(let k=0;k<3;k++){const q=a[i+3+k];a[i+3+k]=a[i+6+k];a[i+6+k]=q}}g.computeVertexNormals();const n=g.attributes.position.count,a=new Float32Array(n*3);col.set(c);let z=(this.g.length*7+3)%97;for(let i=0;i<n;i+=6){z=(z*31+17)%97;const f=1+(z/97-.5)*2*v;for(let j=i;j<Math.min(n,i+6);j++)a.set([col.r*f,col.g*f,col.b*f],j*3)}g.setAttribute('color',new THREE.BufferAttribute(a,3));this.g.push(g);return this}
 box(a,b,d,c,p,r,ch=.018){return this.geo(ch?new RoundedBoxGeometry(a,b,d,1,Math.min(ch,a/2.1,b/2.1,d/2.1)):new THREE.BoxGeometry(a,b,d),c,p,r)}
 cyl(a,b,h,c,p,r,n=8){return this.geo(new THREE.CylinderGeometry(a,b,h,n),c,p,r)}
 ico(q,c,p,s=1,n=1,r){return this.geo(new THREE.IcosahedronGeometry(q,n),c,p,r,s)}
 loft(sec,c,p,r,s){return this.geo(loft(sec),c,p,r,s)}
 jadi(m=VM){const x=new THREE.Mesh(mergeGeometries(this.g),m);x.castShadow=x.receiveShadow=true;return x}}
// badan berpenampang kotak bersudut dipotong. sec: [y, setengah lebar, setengah tebal, potongan sudut .35, geser x, geser z]
export function loft(sec){const ring=([y,a,d,c=.35,x=0,z=0])=>[[a,d*(1-c)],[a*(1-c),d],[-a*(1-c),d],[-a,d*(1-c)],[-a,-d*(1-c)],[-a*(1-c),-d],[a*(1-c),-d],[a,-d*(1-c)]].map(([i,j])=>[i+x,y,j+z]);const R=sec.map(ring),v=[],T=(...q)=>q.forEach(a=>v.push(...a));const up=sec[sec.length-1][0]>sec[0][0];
 for(let i=0;i<R.length-1;i++)for(let k=0;k<8;k++){const a=R[i][k],b=R[i][(k+1)%8],c=R[i+1][(k+1)%8],d=R[i+1][k];up?T(a,d,b,b,d,c):T(a,b,d,b,c,d)}
 for(const[r,f]of[[R[0],up],[R[R.length-1],!up]])for(let k=1;k<7;k++)f?T(r[0],r[k],r[k+1]):T(r[0],r[k+1],r[k]);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(v),3));return g}
export const grup=(...a)=>{const g=new THREE.Group();a.flat().forEach(x=>g.add(x));return g};
export const papan=(a,b,t,p=[0,0,0],r=[0,0,0],o={})=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(a,b),new THREE.MeshStandardMaterial({map:t,roughness:.8,...o}));m.position.set(...p);m.rotation.set(...r);m.receiveShadow=true;return m};
// ---------- orang: 1,8 satuan, sekitar 5 kepala, rahang dan hidung bersudut
const mata=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.35}),hit=new THREE.MeshStandardMaterial({color:'#1b1720',roughness:.3}),mul=new THREE.MeshStandardMaterial({color:'#5c1a1d',roughness:.8,side:2}),gigi=new THREE.MeshStandardMaterial({color:'#fffaf0',roughness:.5,side:2});
const bentuk=f=>{const s=new THREE.Shape();f(s);return new THREE.ShapeGeometry(s,5)};
const gGrin=bentuk(s=>{s.moveTo(-.062,.018);s.lineTo(.062,.018);s.quadraticCurveTo(.05,-.05,0,-.052);s.quadraticCurveTo(-.05,-.05,-.062,.018)}),gGigi=bentuk(s=>{s.moveTo(-.056,.016);s.lineTo(.056,.016);s.lineTo(.05,-.006);s.lineTo(-.05,-.006)}),gO=new THREE.CircleGeometry(.034,8),gLengkung=new THREE.TorusGeometry(.046,.008,4,8,PI*.72);
export function orang(o={}){const k=o.kulit||'#d99a6c',ks=new THREE.Color(k).multiplyScalar(.86).getStyle(),rb=o.rambut||'#241a18',bj=o.baju||'#2f6fb0',cl=o.celana||'#39425a',sp=o.sepatu||'#f3efe6',gm=o.gemuk||1;
 const root=grup(),bdn=grup(),tor=grup(),kep=grup();root.add(bdn);bdn.position.y=.86;bdn.add(tor);
 const bt=new Rakit();{const seg=[[-.06,.158*gm,.112*gm],[.06,.156*gm,.112*gm],[.2,.166*gm,.118*gm],[.34,.19,.122],[.45,.2,.112],[.5,.13,.085]];
  if(o.garis){for(let i=0;i<9;i++){const y0=-.06+i*.0567,y1=y0+.0567,f=y=>{let j=0;while(j<4&&y>seg[j+1][0])j++;const q=clamp((y-seg[j][0])/(seg[j+1][0]-seg[j][0]));return[y,lerp(seg[j][1],seg[j+1][1],q),lerp(seg[j][2],seg[j+1][2],q)]};bt.loft([f(y0),f(y1)],i%2?o.garis:bj)}}else bt.loft(seg,bj);
  if(o.jaket)for(const s of[-1,1])bt.loft([[-.08,.074,.135*gm,.3],[.2,.078,.14*gm,.3],[.36,.08,.142,.3],[.47,.085,.128,.3],[.515,.05,.1,.3]],o.jaket,[s*.125,0,0]),bt.box(.03,.3,.02,new THREE.Color(o.jaket).multiplyScalar(.8).getStyle(),[s*.055,.28,.142],[0,0,s*.08],.004);
  if(o.jaket)bt.loft([[-.08,.13,.02],[.46,.17,.02]],o.jaket,[0,0,-.122]);
  if(o.celemek){bt.box(.24,.3,.03,o.celemek,[0,.27,.132*gm+.002],[0,0,0],.01);bt.loft([[-.3,.19,.1],[.12,.172*gm,.118*gm]],o.celemek,[0,0,.02]);for(const s of[-1,1])bt.box(.03,.16,.025,o.celemek,[s*.1,.46,.108],[-.35,0,s*-.12],.005);bt.box(.1,.06,.012,'#ffffff',[0,.32,.152*gm],[0,0,0],.004)}
  if(o.kerah)for(const s of[-1,1])bt.box(.075,.035,.05,o.kerah,[s*.05,.495,.07],[.3,s*.5,s*-.35],.008);
  if(o.tas){bt.loft([[-.02,.13,.075],[.34,.15,.09],[.42,.1,.06]],o.tas,[0,.02,-.2]);}
  bt.box(.31*gm,.05,.225*gm,'#2b2523',[0,-.055,0],[0,0,0],.01);bt.loft([[.47,.055,.055],[.6,.052,.052]],ks)}tor.add(bt.jadi());
 // kepala
 kep.position.y=.56;tor.add(kep);const kp=new Rakit();kp.loft([[0,.058,.07,.4,0,.035],[.03,.096,.11,.4,0,.024],[.115,.146,.146,.38],[.25,.158,.16,.36],[.34,.135,.14,.4],[.385,.07,.075,.4]],k);kp.geo(new THREE.ConeGeometry(.03,.085,4),ks,[0,.165,.165],[-.32,PI/4,0]);for(const s of[-1,1])kp.box(.035,.075,.05,ks,[s*.162,.17,0],[0,0,0],.012);
 const g=o.gaya||'pendek';
 if(g==='jilbab'){const h=o.jilbab;kp.loft([[-.16,.2,.17,.35,0,.0],[-.03,.17,.165,.35,0,.0],[.1,.178,.13,.35,0,-.04],[.28,.182,.15,.35,0,-.028],[.38,.15,.16,.4,0,-.005],[.425,.08,.09,.4]],h);for(const s of[-1,1])kp.loft([[-.06,.03,.07],[.12,.026,.075],[.33,.05,.07,.35,-s*.035]],h,[s*.158,0,.075]);kp.loft([[.305,.13,.03,.35,0,.135],[.36,.13,.06,.35,0,.09],[.41,.09,.07,.4,0,.03]],h);kp.loft([[-.13,.16,.05],[.0,.115,.05]],h,[0,0,.115],[-.12,0,0])}
 else{ // rambut: gumpalan bersudut
  const top=g==='botak'?0:1;if(top){kp.loft([[.2,.168,.1,.35,0,-.072],[.3,.17,.155,.35,0,-.018],[.385,.14,.145,.4,0,-.004],[.425,.07,.08,.4]],rb);for(const s of[-1,1])kp.box(.028,.12,.07,rb,[s*.158,.235,.06],[0,0,0],.01)}
  if(g==='pendek')for(let i=0;i<5;i++)kp.geo(new THREE.ConeGeometry(.062,.15,4),rb,[-.11+i*.055,.365+.012*(i%2),.125],[1.25,.2*(i-2),(i-2)*-.12]);
  if(g==='jabrik')for(let i=0;i<11;i++){const a=i*2.4,q=.03+.09*((i*37%10)/10);kp.geo(new THREE.ConeGeometry(.055,.17,4),rb,[cos(a)*q,.43,sin(a)*q],[sin(a)*.5+.25,0,-cos(a)*.6])}
  if(g==='ikal')for(let i=0;i<17;i++){const a=i*2.4,q=.155*Math.sqrt((i+.6)/17);kp.ico(.068,rb,[cos(a)*q,.45-.55*q,sin(a)*q-.015],1,0,[i,i*2,0])}
  if(g==='bob'){for(const s of[-1,1])kp.loft([[-.03,.035,.1],[.3,.045,.13]],rb,[s*.158,0,-.03],[0,0,s*.05]);kp.loft([[-.04,.14,.05],[.3,.165,.07]],rb,[0,0,-.12]);kp.box(.27,.075,.05,rb,[0,.315,.142],[-.15,0,0],.012)}
  if(g==='kuncir'){kp.box(.26,.06,.05,rb,[0,.33,.138],[-.2,0,.12],.012);kp.loft([[-.2,.02,.02],[-.05,.06,.06],[.06,.05,.05]],rb,[0,.25,-.22],[.35,0,0]);kp.box(.07,.05,.05,o.pita||OR,[0,.31,-.18],[0,0,0],.012)}
  if(g==='topi'){const h=o.topi||OR;kp.loft([[.255,.176,.17,.35],[.36,.165,.16,.4],[.44,.11,.11,.4],[.46,.03,.03]],h);kp.box(.26,.025,.17,h,[0,.268,.225],[.12,0,0],.01);kp.box(.09,.06,.012,'#fff',[0,.345,.166],[-.12,0,0],.004)}
  if(g==='koki'){kp.loft([[.25,.17,.165,.35],[.4,.165,.16,.35]],'#ffffff');kp.loft([[.4,.2,.19,.35],[.5,.23,.215,.35],[.6,.19,.18,.4],[.63,.1,.1]],'#fbf8f2')}
  if(g==='peci')kp.loft([[.26,.17,.168,.35],[.44,.158,.158,.35]],'#23202a');
  if(g==='helm'){kp.loft([[.12,.19,.17,.35,0,-.03],[.26,.2,.2,.35],[.4,.17,.17,.4],[.46,.09,.09]],o.topi||'#17a673');kp.box(.3,.11,.02,'#26304a',[0,.245,.195],[-.1,0,0],.01)}}
 if(o.kumis)kp.box(.1,.024,.03,rb,[0,.128,.155],[0,0,0],.008);if(o.jenggot)kp.loft([[-.045,.05,.05,.4,0,.07],[.015,.1,.115,.4,0,.035],[.052,.132,.137,.4,0,.018]],rb);
 kep.add(kp.jadi());
 const mm=[-1,1].map(s=>{const g=grup(),p=new THREE.Mesh(new THREE.IcosahedronGeometry(.033,2),mata),i=new THREE.Mesh(new THREE.IcosahedronGeometry(.0205,2),hit),l=new Rakit().box(.082,.036,.034,ks,[0,0,0],[0,0,0],.01).jadi();p.scale.set(1,1.1,.5);i.scale.z=.5;i.position.z=.014;g.add(p,i);g.position.set(s*.066,.21,.148);kep.add(g);const a=new Rakit().box(.078,.017,.02,rb,[0,0,0],[0,0,0],.005).jadi();a.castShadow=false;kep.add(a);l.position.set(s*.066,.21,.156);l.castShadow=false;kep.add(l);return{g,i,p,a,l,s}});
 if(o.kacamata){const km=new THREE.MeshStandardMaterial({color:'#22202a',roughness:.4});for(const s of[-1,1]){const t=new THREE.Mesh(new THREE.TorusGeometry(.055,.008,4,8),km);t.position.set(s*.068,.208,.17);kep.add(t)}}
 const M={};{const ad=(n,...q)=>{const g=grup(...q);g.position.set(0,.078,.148);g.rotation.x=.12;kep.add(g);M[n]=g};const mk=(g,m,z=0)=>{const x=new THREE.Mesh(g,m);x.position.z=z;return x};ad('grin',mk(gGrin,mul),mk(gGigi,gigi,.004));const oo=mk(gO,mul);oo.scale.set(.85,1.15,1);ad('o',oo);const sm=mk(gLengkung,mul);sm.rotation.z=-PI*.86;sm.position.y=.03;ad('senyum',sm);const sd=mk(gLengkung,mul);sd.rotation.z=PI*.14;sd.position.y=-.03;ad('sedih',sd);ad('datar',mk(new THREE.BoxGeometry(.075,.012,.01),mul))}
 // lengan & kaki
 const lg=[-1,1].map(s=>{const b=grup(),sk=grup(),tg=grup();b.position.set(s*.205,.43,0);tor.add(b);const a=new Rakit(),c=o.jaket||bj;a.loft([[.045,.05,.055],[-.02,.064,.068],[-.14,.056,.06],[-.27,.047,.05]],c);b.add(a.jadi());sk.position.y=-.265;b.add(sk);const f=new Rakit();if(o.pendek)f.loft([[.01,.044,.047],[-.12,.041,.043],[-.23,.033,.034]],k);else{f.loft([[.01,.05,.053],[-.2,.045,.047]],c);f.loft([[-.19,.034,.034],[-.235,.032,.032]],k)}sk.add(f.jadi());tg.position.y=-.235;sk.add(tg);tg.add(new Rakit().loft([[.01,.036,.03],[-.05,.048,.032],[-.105,.04,.026],[-.125,.026,.018]],k).box(.028,.066,.03,k,[-s*.045,-.035,.012],[0,0,-s*.45],.01).jadi());return{b,sk,tg}});
 const kk=[-1,1].map(s=>{const p=grup(),l=grup(),t=grup();p.position.set(s*.082*gm,-.03,0);bdn.add(p);const r=o.rok;p.add(new Rakit().loft([[.03,.082,.1],[-.12,.086,.098],[-.4,.066,.072]],cl).jadi());l.position.y=-.39;p.add(l);l.add(new Rakit().loft([[.02,.066,.072],[-.2,.062,.068],[-.385,.066,.074]],cl).jadi());t.position.y=-.4;l.add(t);t.add(new Rakit().loft([[-.04,.056,.13,.35,0,.045],[-.012,.058,.13,.35,0,.045],[.035,.05,.07,.35,0,.0],[.05,.045,.05]],sp).box(.116,.022,.265,'#d9d3c6',[0,-.036,.045],[0,0,0],.008).jadi());return{p,l,t}});
 let rok;if(o.rok){rok=new Rakit().loft([[.04,.165,.125],[-.35,.215,.18],[-.72,.235,.2]],o.rok).jadi();bdn.add(rok)}
 const sk=o.tinggi||1;
 return{root,o,kep,tor,tg:lg.map(a=>a.tg),set(p={},t=0){root.visible=p.vis!==false;if(!root.visible)return;const q={...POSE0,...p};root.position.set(q.x,q.y,q.z);root.rotation.set(0,q.ry,0);root.scale.setScalar(sk*q.s);bdn.position.y=.86+q.bob;bdn.rotation.set(0,q.py,q.pz);tor.rotation.set(q.lean,q.ty,q.roll);const nf=1+.012*sin(t*2.1+(o.seed||0)*1.7);tor.scale.set(1,nf,1);kep.rotation.set(q.hx,q.hy,q.hz);
  [q.aL,q.aR].forEach((a,i)=>{const s=i?1:-1;lg[i].b.rotation.set(a[0],(a[3]||0)*-s,a[1]*s);lg[i].sk.rotation.set(a[2],0,0)});[q.lL,q.lR].forEach((a,i)=>{kk[i].p.rotation.set(a[0],0,(i?1:-1)*(a[2]||0));kk[i].l.rotation.set(a[1],0,0);kk[i].t.rotation.x=-(a[0]+a[1])*(q.datar?1:.35)});if(rok)rok.rotation.x=(q.lL[0]+q.lR[0])*.25;
  const sd=(o.seed||0)*1.37,kd=((t+sd)%3.9)<.12||q.mata==='tutup';mm.forEach(m=>{m.i.position.x=.013*q.look[0];m.i.position.y=.014*q.look[1];const e=q.mata==='besar'?1.28:1;m.g.scale.setScalar(e);m.l.visible=q.mata!=='besar'||kd;m.l.position.y=kd?.21:q.mata==='malas'?.228:.24;m.l.scale.y=kd?2.1:.85;m.a.position.set(m.s*.068,.268+q.alis*.02+(e-1)*.05,.156);m.a.rotation.z=-m.s*q.miring});for(const n in M)M[n].visible=n===q.mulut}}}
export const POSE0={x:0,y:0,z:0,ry:0,bob:0,py:0,pz:0,ty:0,lean:0,roll:0,hx:0,hy:0,hz:0,aL:[0,.09,-.12],aR:[0,.09,-.12],lL:[0,0],lR:[0,0],look:[0,0],alis:0,miring:0,mulut:'senyum',mata:'biasa',s:1};
export const DUDUK={bob:-.36,lL:[-1.5,1.45],lR:[-1.5,1.45],datar:1,aL:[-.75,.12,-.95],aR:[-.75,.12,-.95]};
const cam2=(a,b,p)=>Array.isArray(a)||Array.isArray(b)?(b||a).map((v,i)=>lerp((a||b)[i]||0,v,p)):typeof(b??a)==='number'?lerp(a??0,b??0,p):p<.5?a:b;
export const baur=(a,b,p)=>{const o={};for(const k of new Set([...Object.keys(a),...Object.keys(b)]))o[k]=cam2(a[k]??POSE0[k],b[k]??POSE0[k],p);return o};
const pegas=p=>p<=0?0:p>=1?1:1-Math.exp(-6.5*p)*cos(p*7.2)*(1-p*p*p);
// urutan pose: [[detik, pose, lama]]. Tiap pose berangkat dari pose sebelumnya, ada sedikit lebihan lalu diam
export const urut=(t,dasar,keys)=>{let q={...dasar};for(const[a,p,d=.42]of keys){if(t<a)break;q=baur(q,{...dasar,...p},pegas((t-a)/d))}return q};
export const jalan=(f,o={})=>{const s=sin(f),c=cos(f),b=o.b??1;return{lL:[-.52*s*b,Math.max(0,.95*sin(f+1.15+PI)*b)+.05],lR:[.52*s*b,Math.max(0,.95*sin(f+1.15))*b+.05],aL:[.5*s*b,.09,-.35],aR:[-.5*s*b,.09,-.35],bob:-.03+.028*Math.abs(c)*b,py:.09*s*b,ty:-.14*s*b,lean:.06,...o.p}};
// ---------- benda latar
export const pohon=(k,x,z,s=1,j=0)=>{const h=['#4f9a4a','#5fae4f','#7abb52','#3f8a55'][j%4];k.cyl(.09*s,.14*s,1.3*s,'#7a5237',[x,.65*s,z],[0,j,0],6);const q=[[0,1.9,0,.85],[.45,1.55,.1,.6],[-.42,1.6,-.12,.62],[.05,2.45,.05,.58]];q.forEach(([a,b,c,r],i)=>k.ico(r*s,h,[x+a*s,b*s,z+c*s],[1,.86,1],1,[i+j,j*1.3,i*.7]));return k};
export const rumah=(k,x,z,o={})=>{const{a=4,b=2.6,d=3.4,ry=0,t='#f2e6d3',g='#c4502e',lt=1}=o;const c=cos(ry),s=sin(ry),q=(i,y,j)=>[x+i*c+j*s,y,z-i*s+j*c],h=b*lt;k.box(a,h,d,t,q(0,h/2,0),[0,ry,0],.03);k.box(a+.06,.16,d+.06,'#b9a893',q(0,.08,0),[0,ry,0],0);
 const n=5,rh=1.05;for(const e of[-1,1])for(let i=0;i<n;i++){const u=(i+.5)/n;k.box(a+.55,.085,(d/2+.5)/n*1.28,i%2?g:new THREE.Color(g).multiplyScalar(.9).getStyle(),q(0,h+rh*(1-u)+.04,e*(d/2+.42)*u),[e*Math.atan2(rh,d/2+.42)+.05*e,ry,0].map((v,m)=>m===0?v:v),.01)}
 for(const i of[-1,1])k.loft([[0,.05,d/2,.01],[rh-.04,.05,.03,.01]],t,q(i*(a/2-.06),h,0),[0,ry,0]);for(let l=0;l<lt;l++)for(const i of[-1,1])if(!(l===0&&i===1&&a>3)){k.box(.86,.86,.08,'#ffffff',q(i*a*.25,l*b+1.5,d/2+.01),[0,ry,0],.01);k.box(.7,.7,.1,'#5d8aa8',q(i*a*.25,l*b+1.5,d/2+.015),[0,ry,0],0);k.box(.05,.7,.12,'#ffffff',q(i*a*.25,l*b+1.5,d/2+.02),[0,ry,0],0)}
 if(a>3){k.box(.95,1.9,.08,'#7b4a2c',q(a*.25,.95,d/2+.02),[0,ry,0],.01);k.box(.06,.06,.08,'#e8c15a',q(a*.25+.33,.95,d/2+.07),[0,ry,0],0)}return k};
export const awan=(k,x,y,z,s)=>{[[0,0,1],[1,-.15,.7],[-1.05,-.12,.74],[.45,.45,.7],[-.4,.38,.62]].forEach(([a,b,r],i)=>k.ico(r*s,'#ffffff',[x+a*s,y+b*s,z],[1.25,.7,.8],1,[i,i*2,0]));return k};
// ---------- panggung: langit, matahari, suasana siang..malam
export const S=new THREE.Scene();S.environment=null;
const sky=new THREE.Mesh(new THREE.SphereGeometry(130,24,16),new THREE.ShaderMaterial({side:1,depthWrite:false,fog:false,uniforms:{a:{value:new THREE.Color()},b:{value:new THREE.Color()}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a,b;varying vec3 p;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(-.02,.42,p.y)),1.);}'}));S.add(sky);
export const sun=new THREE.DirectionalLight();sun.castShadow=true;sun.shadow.mapSize.set(3072,3072);sun.shadow.bias=-.0004;sun.shadow.normalBias=.025;sun.shadow.radius=3;{const c=sun.shadow.camera;c.left=-13;c.right=13;c.top=13;c.bottom=-13;c.near=1;c.far=70}export const hemi=new THREE.HemisphereLight();S.add(sun,sun.target,hemi);S.fog=new THREE.Fog('#fff',34,105);
//           langit atas, bawah, matahari, kuat, arah, hemi atas, hemi bawah, kuat, lampu
const MOOD={pagi:['#6fb4e6','#fbe9d0','#ffe9c4',3.0,[-9,15,13],'#e6f0ff','#d8bd9c',1.95,0],siang:['#5aa9ea','#e8f3f4','#fff6e2',3.2,[4,19,11],'#ecf4ff','#d8c4a4',1.95,0],sore:['#f0a868','#ffe6bd','#ffc68a',3.0,[-15,8,10],'#ffe9d2','#c39c80',1.6,.45],malam:['#1c2350','#5a4f86','#a9b8ff',1.35,[8,14,11],'#98a4e6','#80698a',2.3,1]};
const ca=new THREE.Color(),cb=new THREE.Color(),mixc=(t,a,b,p)=>t.copy(ca.set(a)).lerp(cb.set(b),p);export const lampuS=[];
export function suasana(a,b=a,p=0){const A=MOOD[a],B=MOOD[b],n=i=>lerp(A[i],B[i],p);mixc(sky.material.uniforms.a.value,A[0],B[0],p);mixc(sky.material.uniforms.b.value,A[1],B[1],p);S.fog.color.copy(sky.material.uniforms.b.value);mixc(sun.color,A[2],B[2],p);sun.intensity=n(3);sun.position.set(...A[4].map((v,i)=>lerp(v,B[4][i],p))).add(sun.target.position);mixc(hemi.color,A[5],B[5],p);mixc(hemi.groundColor,A[6],B[6],p);hemi.intensity=n(7);const l=n(8);lampuS.forEach(f=>f(l))}
export const EC=new EffectComposer(R,rt.clone());export const rp=new RenderPass(S,cam),ao=new AoPass(S,cam,W/2,H/2);ao.tembus.push(sky);EC.addPass(rp);EC.addPass(ao);EC.addPass(new UnrealBloomPass(new THREE.Vector2(W/2,H/2),.2,.5,1.5));EC.addPass(new OutputPass());
// BATAS ATAS: judul dan kartu mulai di y 288, di atasnya ketutup nama akun dan tombol Instagram, TikTok, Shorts. Teks bawah tetap di y 1452 (pilihan user)
// gambar 3D diturunkan dan dikecilkan sedikit supaya tidak ketutup judul
{const k=.93;cam.setViewOffset(W,H,W/2-W/2/k,-80/k,W/k,H/k)}
export const lihat=(p,l,f=34)=>{cam.fov=f;cam.position.set(...p);cam.lookAt(...l);cam.updateProjectionMatrix();cam.updateMatrixWorld()};
const mjj=p=>p*p*p*(p*(6*p-15)+10);
// kamera berurutan: [[detik, posisi, titik lihat, fov]]; bergerak halus terus, tidak pernah berhenti mendadak
export const jalur=(t,K)=>{let i=0;while(i<K.length-2&&t>=K[i+1][0])i++;const[a,p0,l0,f0=34]=K[i],[b,p1,l1,f1=34]=K[i+1],p=mjj(prog(t,a,b)),m=(u,v)=>u.map((q,j)=>lerp(q,v[j],p));lihat(m(p0,p1),m(l0,l1),lerp(f0,f1,p))};
// ---------- tulisan
export const tulis=(s,x,y,z,c,o={})=>{X.font=`${o.w||800} ${z}px ${F}`;X.textAlign=o.al||'left';X.textBaseline=o.bl||'middle';X.letterSpacing=(o.ls||0)+'px';if(o.st){X.lineJoin='round';X.strokeStyle=o.st;X.lineWidth=o.sw||10;X.strokeText(s,x,y)}X.fillStyle=c;X.fillText(s,x,y);const q=X.measureText(s).width;X.letterSpacing='0px';return q};
const ukur=(s,z,w=800,ls=0)=>{X.font=`${w} ${z}px ${F}`;X.letterSpacing=ls+'px';const q=X.measureText(s).width;X.letterSpacing='0px';return q};
const tutupAtas=(e,gelap,h=690)=>{const g=X.createLinearGradient(0,0,0,h),c=gelap?'16,18,44':'255,247,234';g.addColorStop(0,`rgba(${c},${.97*e})`);g.addColorStop(.62,`rgba(${c},${.86*e})`);g.addColorStop(1,`rgba(${c},0)`);X.fillStyle=g;X.fillRect(0,0,W,h)};
// judul bagian: kecil di atas, besar di bawahnya, satu kata disorot. {a,b,k:'MASALAH: ...',j:['Semua lewat','*satu orang*'],gelap}
export function kepala(t,L){const l=L.find(q=>t>=q.a&&t<q.b);if(!l)return;const e=out(prog(t,l.a,l.a+.25))*(1-prog(t,l.b-.18,l.b));tutupAtas(e,l.gelap,l.j.length>1?690:560);const ink=l.gelap?'#fff':INK;X.save();X.translate(8,122);X.scale(.9,.9);X.globalAlpha=e;X.fillStyle=OR;X.fillRect(84,190,14,30);tulis(l.k,114,206,33,l.gelap?'rgba(255,255,255,.8)':'#5d6172',{w:700,ls:2.2});
 l.j.forEach((b,i)=>{const q=out(prog(t,l.a+.08+i*.09,l.a+.42+i*.09));let x=84;const y=300+i*106,z=l.z||88;X.save();X.beginPath();X.rect(0,y-62,W,126);X.clip();X.translate(0,70*(1-q));for(const s of b.split('*').entries()){const[n,v]=s;if(!v)continue;if(n%2){const v2=v,u=ukur(v2,z),h=out(prog(t,l.a+.3,l.a+.55));X.fillStyle=OR;X.beginPath();X.roundRect(x-6,y-54,(u+34)*h,108,14);X.fill();tulis(v2,x+11,y+3,z,'#fff');x+=u+44}else x+=tulis(v,x,y+3,z,ink)}X.restore()});X.restore()}
// label dengan garis penunjuk. p = titik dunia, dx,dy = geser kotak dari titik (px)
export function tunjuk(t,s,p,dx,dy,a,b,o={}){const e=out(prog(t,a,a+.22))*(1-prog(t,b-.15,b));if(e<=0)return;const[x,y]=scr(...p),q=out(prog(t,a+.1,a+.32));X.save();X.globalAlpha=e;const ex=x+dx*e,ey=y+dy*e;X.strokeStyle='#fff';X.lineWidth=9;X.beginPath();X.moveTo(x,y);X.lineTo(ex,ey);X.stroke();X.strokeStyle=o.c||INK;X.lineWidth=5;X.stroke();X.fillStyle='#fff';X.beginPath();X.arc(x,y,13,0,7);X.fill();X.fillStyle=o.c||INK;X.beginPath();X.arc(x,y,8,0,7);X.fill();const z=o.z||42,u=ukur(s,z)+44,h=z*1.62;X.beginPath();X.rect(ex-u/2,ey-h/2,u*q,h);X.clip();X.fillStyle=o.c||'#fff';X.beginPath();X.roundRect(ex-u/2,ey-h/2,u,h,12);X.fill();tulis(s,ex,ey+2,z,o.c?'#fff':INK,{al:'center'});X.restore()}
export const kartu=(x,y,a,b,r=30)=>{X.fillStyle='rgba(18,20,40,.2)';X.beginPath();X.roundRect(x,y+14,a,b,r);X.fill();X.fillStyle='#fff';X.beginPath();X.roundRect(x,y,a,b,r);X.fill()};
export const muncul=(t,x,y,a,b,f)=>{const q=t-a,e=(q<=0?0:1-Math.exp(-9*q)*cos(q*9))*(1-inn(prog(t,b-.18,b)));if(e<.02)return;X.save();X.translate(x,y);X.scale(e,e);f(q);X.restore()};
const CH=[];const CY=1452;
function susun(K){for(const l of TM.lines){let g=[];const push=()=>{if(g.length)CH.push({g,a:g[0].a,b:g[g.length-1].b});g=[]};for(const w of l.words){const s=w.w.replace(/[.,]$/,'');if(g.length&&(g.map(q=>q.s).join(' ').length+s.length>19||g.length>=4))push();g.push({s,a:w.s,b:w.e,k:K.test(s.replace('?',''))});if(/[.,?]$/.test(w.w))push()}push()}}
function teks(t){const i=CH.findIndex((c,i)=>t>=c.a-.05&&t<Math.min((CH[i+1]?.a??99)-.05,c.b+.3));if(i<0)return;const c=CH[i];let z=80;const ws=c.g.map(q=>ukur(q.s,z)),sp=22,tot=ws.reduce((a,b)=>a+b,0)+sp*(ws.length-1);X.save();X.translate(W/2,CY);if(tot>860)X.scale(860/tot,860/tot);let x=-tot/2;c.g.forEach((q,j)=>{const e=out(prog(t,q.a-.07,q.a+.09));X.save();X.globalAlpha=lerp(.0,1,e);X.translate(0,16*(1-e));if(q.k){X.fillStyle=OR;X.beginPath();X.roundRect(x-13,-53,ws[j]+26,108,15);X.fill();tulis(q.s,x,3,z,'#fff')}else{X.shadowColor='rgba(12,14,30,.55)';X.shadowBlur=22;X.shadowOffsetY=4;tulis(q.s,x,3,z,'#fff',{st:INK,sw:13});X.shadowColor='transparent';tulis(q.s,x,3,z,'#fff')}X.restore();x+=ws[j]+sp});X.restore()}
// ---------- bunyi & pemutar
const Q=[];export const cue=(n,t,g=1,p=0)=>Q.push([n,+t.toFixed(3),g,p]);
export function putar({c,dorong=[],adegan,KEP=[],kunci=/(?!)/,atas,musik,mute=[],cut={},suasanaBunyi=[],bpm=104}){susun(kunci);const AA=document.createElement('canvas');AA.width=W;AA.height=H;const ax=AA.getContext('2d');
 const kisi=(()=>{const n=document.createElement('canvas');n.width=n.height=256;const x=n.getContext('2d'),d=x.createImageData(256,256),r=rnd(5);for(let i=0;i<d.data.length;i+=4){const v=118+r()*20;d.data.set([v,v,v,255],i)}x.putImageData(d,0,0);return n})();
 window.seek=t=>{X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;let i=0;while(i<adegan.length-1&&t>=adegan[i+1][0])i++;const ov=adegan[i][1](t)||{};ao.enabled=ov.ao!==false;sky.position.copy(cam.position);EC.render();X.filter='contrast(1.03)';X.drawImage(R.domElement,0,0);X.filter='none';
  {const k=dorong.find(q=>Math.abs(t-q)<.2);if(k!==undefined){const d=t-k,p=d<0?inn(1+d/.2):1-out(d/.2),n=7;ax.drawImage(cv,0,0);for(let j=0;j<n;j++){const z=1+p*(d<0?.42:.3)*(.55+.45*j/(n-1));X.globalAlpha=1/(j+1);X.drawImage(AA,W/2-W*z/2,H*.5-H*z/2,W*z,H*z)}X.globalAlpha=1}}
  if(ov.buram){X.filter=`blur(${10*ov.buram}px) brightness(${1-.3*ov.buram})`;X.drawImage(cv,-20,-34,W+40,H+68);X.filter='none'}
  const v=X.createRadialGradient(W/2,H*.48,H*.34,W/2,H*.5,H*.72);v.addColorStop(0,'rgba(20,14,34,0)');v.addColorStop(1,'rgba(20,14,34,.26)');X.fillStyle=v;X.fillRect(0,0,W,H);X.globalCompositeOperation='overlay';X.globalAlpha=.16;X.fillStyle=X.createPattern(kisi,'repeat');X.fillRect(0,0,W,H);X.globalCompositeOperation='source-over';X.globalAlpha=1;
  ov.gambar?.();kepala(t,KEP);atas?.(t);teks(t);return true};
 window.CUES={bpm,mute,musik,ambien:suasanaBunyi,cues:Q.sort((a,b)=>a[1]-b[1]),cut:{...c,...cut},D};window.D=D;window.seek(0);window.READY=true;
 if(!navigator.webdriver){const t0=performance.now(),f=()=>{window.seek(((performance.now()-t0)/1000+(+location.hash.slice(1)||0))%D);requestAnimationFrame(f)};f()}}
