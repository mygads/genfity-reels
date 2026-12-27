// EFEK: 11 teknik yang membuat benda terlihat nyata, dan bahan tambahan. Dipakai bersama sinema.js. Contoh hidup: reels/00-lab-efek.
//  1 tekstur   BT.paving, BT.bata, BT.batuKali, BT.genteng, BT.tegel, BT.terazo, BT.kardus, BT.pasir, BT.triplek (plus B.* di bahan.js)
//  2 timbul    normalMap sudah ada di tiap bahan. Lebih dalam: m.normalScale.setScalar(1.6)
//  3 kasar     basah(m): sebagian basah, sebagian kering
//  4 sela      kam: {ao:1.1}      0 = mati
//  5 bayangan  suasana('sore') = matahari rendah dari belakang
//  6 tembus    tembusCahaya(m): daun, kain tipis, kertas, es, lilin
//  7 pantulan  lantai(m): lantai berbahan apa pun dengan genangan yang memantul
//  8 tepi      tepi(m): tepi benda menangkap cahaya
//  9 kabut     kabut('#warna', tebal) SETELAH suasana()
// 10 nyala     nyala('#warna', 4) + kam: {bloom:.3}
// 11 film      ACES selalu menyala. kam: {aces:0} hanya untuk membandingkan
import * as THREE from 'three';import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {S,tanah,basahkan} from './sinema.js';import {petak,fbm,mix,C3} from './bahan.js';import {deru,hal,clamp} from './manusia.js';
const {sin,cos,abs,min,max,hypot,floor,PI}=Math,RW=THREE.RepeatWrapping;
// ---------- menyisipkan rumus ke bahan. Bisa ditumpuk: tepi(basah(bahan))
export function tambal(m,nama,uni,{vs=[],fs=[]}){const o=m.clone(),pr=m.onBeforeCompile,k0=m.customProgramCacheKey.bind(m);o.userData={...m.userData,u:{...(m.userData.u||{}),...uni}};
 o.onBeforeCompile=(s,r)=>{pr.call(o,s,r);Object.assign(s.uniforms,uni);for(const[a,b]of vs)s.vertexShader=s.vertexShader.replace(a,b);for(const[a,b]of fs){if(!s.fragmentShader.includes(a))throw Error('efek '+nama+': titik sisip tidak ada '+a);s.fragmentShader=s.fragmentShader.replace(a,b)}};
 const k=k0()+'|'+nama;o.customProgramCacheKey=()=>k;return o}
const DUNIA=n=>[['#include <common>',`#include <common>\nvarying vec3 ${n};`],['#include <project_vertex>',`#include <project_vertex>\n{vec4 w_=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nw_=instanceMatrix*w_;\n#endif\n${n}=(modelMatrix*w_).xyz;}`]];
const DERAU='float h_(vec3 p){return fract(sin(dot(p,vec3(12.98,78.23,37.7)))*43758.5);}float n_(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h_(i),h_(i+vec3(1,0,0)),f.x),mix(h_(i+vec3(0,1,0)),h_(i+vec3(1,1,0)),f.x),f.y),mix(mix(h_(i+vec3(0,0,1)),h_(i+vec3(1,0,1)),f.x),mix(h_(i+vec3(0,1,1)),h_(i+vec3(1,1,1)),f.x),f.y),f.z);}';
// 8. tepi: cahaya menempel di tepi, lebih kuat di sisi atas. m.userData.u.tK.value = kuat
export const tepi=(m,{warna='#ffd9a0',kuat=.8,tajam=3}={})=>tambal(m,'tepi',{tW:{value:new THREE.Color(warna)},tK:{value:kuat},tP:{value:tajam}},{fs:[['#include <common>','#include <common>\nuniform vec3 tW;uniform float tK,tP;'],['#include <opaque_fragment>','{vec3 V_=normalize(vViewPosition);float r_=pow(1.-clamp(abs(dot(V_,normal)),0.,1.),tP);vec3 a_=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;outgoingLight+=tW*tK*r_*(.45+.55*clamp(dot(normal,a_)+.35,0.,1.));}\n#include <opaque_fragment>']]});
// 6. tembus cahaya: sisi yang membelakangi matahari ikut menyala dengan warnanya sendiri. Ikut lampu searah pertama (surya)
export const tembusCahaya=(m,{warna='#ffffff',kuat=.9}={})=>tambal(m,'tembus',{sW:{value:new THREE.Color(warna)},sK:{value:kuat}},{fs:[['#include <common>','#include <common>\nuniform vec3 sW;uniform float sK;'],['#include <lights_fragment_end>',`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
{vec3 L_=directionalLights[0].direction,V_=normalize(vViewPosition);float b_=clamp(dot(-normal,L_),0.,1.),d_=pow(clamp(dot(-V_,normalize(L_+normal*.25)),0.,1.),3.);reflectedLight.directDiffuse+=directionalLights[0].color*sW*diffuseColor.rgb*sK*(b_*.42+d_*.35);}
#endif`]]});
// 3. basah: bercak basah (gelap, licin) dan bercak kering (terang, kusam)
export const basah=(m,{kuat=1,skala=1.6,batas=.5}={})=>tambal(m,'basah',{bK:{value:kuat},bS:{value:skala},bB:{value:batas}},{vs:DUNIA('vB_'),fs:[['#include <common>','#include <common>\nvarying vec3 vB_;uniform float bK,bS,bB;'+DERAU],['#include <map_fragment>','#include <map_fragment>\nfloat bm_=n_(vB_*bS)*.65+n_(vB_*bS*2.7)*.35;bm_=smoothstep(bB-.07,bB+.1,bm_)*bK;diffuseColor.rgb*=mix(1.,.5,bm_);'],['#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.14,bm_);']]});
// 7. lantai: ganti lantai jalan dengan bahan lain, genangannya tetap memantul. air 0 = kering
// lantai 60 meter; ulang 60 = satu petak bahan per meter
export function lantai(m,ulang=60){const o=m.clone();o.vertexColors=false;for(const k of['map','normalMap','roughnessMap'])if(m[k]){o[k]=m[k].clone();o[k].wrapS=o[k].wrapT=RW;o[k].repeat.set(ulang,ulang);o[k].needsUpdate=true}basahkan(o);tanah.material=o;return o}
export const kabut=(warna,tebal)=>{S.fog.color.set(warna);S.fog.density=tebal};
// ---------- 1. bahan tambahan
const simpan={},T=(n,f)=>simpan[n]??=f(),M=(n,f,o={})=>T('m'+n,()=>new THREE.MeshStandardMaterial({...T(n,f),vertexColors:true,roughness:1,...o}));
const susunan=(u,v,a,b,geser=.5)=>{const j=floor(v*b),x=u*a+(j%2)*geser,i=floor(x);return[((i%a)+a)%a,j,x-i,v*b-j]},nat=(p,q,a,b,l)=>min(min(p,1-p)/a,min(q,1-q)/b)/l;
const sel=(u,v,n,s)=>{const x=u*n,y=v*n,i=floor(x),j=floor(y);let a=9,b=9,id=0;for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const I=((i+p)%n+n)%n,J=((j+q)%n+n)%n,h=k=>{const z=sin(I*127.1+J*311.7+s*17+k*74.7)*43758.5;return z-floor(z)},d=hypot(i+p+.12+.76*h(1)-x,j+q+.12+.76*h(2)-y);if(d<a){b=a;a=d;id=h(3)}else if(d<b)b=d}return[b-a,id]};
export const BT={
 get paving(){return M('paving',()=>petak(512,(u,v)=>{const[i,j,p,q]=susunan(u,v,4,8),e=hal(.0,1,nat(p,q,4,8,.012)),c=.5+.5*deru(i*3.7,j*5.3,2),n=fbm(u*22,v*22,3),s=deru(u*150,v*150,1),k=.82+.3*c+.22*n+.1*s;return[e*3.4+n*.9+s*.25,mix([58,50,46],[172*k,138*k,120*k],e),clamp(.9-.12*c-.1*n)]},{k:2.6,wrap:RW}))},
 get bata(){return M('bata',()=>petak(512,(u,v)=>{const[i,j,p,q]=susunan(u,v,4,12),e=hal(0,1,nat(p,q,4,12,.009)),c=.5+.5*deru(i*4.1,j*2.9,7),n=fbm(u*26,v*26,5),k=.75+.4*c+.25*n;return[e*3+n*1.1,mix([176,166,152],[178*k,84*k,58*k],e),.9]},{k:2.6,wrap:RW}))},
 get batuKali(){return M('batuKali',()=>petak(512,(u,v)=>{const[d,c]=sel(u,v,6,3),e=hal(.02,.2,d),n=fbm(u*18,v*18,4),k=.7+.45*c+.35*n;return[Math.sqrt(clamp(d*1.7))*5.5+n*1.2,mix([84,78,72],[146*k,140*k,134*k],e),.85-.15*c]},{k:2.4,wrap:RW}))},
 get genteng(){return M('genteng',()=>petak(512,(u,v)=>{const a=8,b=6,j=floor(v*b),q=v*b-j,x=u*a,p=x-floor(x),c=.5+.5*deru(floor(x)%a*3.1,j*4.7,3),n=fbm(u*20,v*20,6),k=(.62+.3*c+.25*n)*(.5+.5*hal(0,.16,q));return[sin(p*PI)*5+(1-q)*4+n,[206*k,98*k,62*k],.82]},{k:2.2,wrap:RW}))},
 get tegel(){return M('tegel',()=>petak(512,(u,v)=>{const x=u*4%1-.5,y=v*4%1-.5,e=hal(.496,.482,max(abs(x),abs(y))),r=hypot(x,y),a=Math.atan2(y,x),f=abs(r-.27-.07*cos(a*8))<.035?1:0,g=r<.12+.03*cos(a*4)?1:0,h=hypot(abs(x)-.5,abs(y)-.5)<.17?1:0,n=1+.08*fbm(u*9,v*9,3);return[e*1.4,mix([120,112,104],mix(mix([236,226,206],[38,96,104],f||h),[206,104,54],g).map(z=>z*n),e),.3+.12*fbm(u*6,v*6,8)]},{k:1.6,wrap:RW}))},
 get terazo(){return M('terazo',()=>petak(512,(u,v)=>{const[d,c]=sel(u,v,22,9),e=hal(.18,.26,d)*(c>.35?1:0),w=[[92,84,80],[196,120,84],[240,236,228],[120,142,136]][floor(c*3.99)];return[.1*e,mix([222,214,202],w,e*.9),.28]},{k:.4,wrap:RW}))},
 get kardus(){return M('kardus',()=>petak(512,(u,v)=>{const g=sin(u*60*PI)*.5,n=fbm(u*6,v*40,3),s=deru(u*170,v*170,2),k=.95+.07*g+.12*n+.06*s;return[g*.5+n*.5+s*.2,[196*k,152*k,104*k],.94]},{k:1.1,wrap:RW}))},
 get pasir(){return M('pasir',()=>petak(512,(u,v)=>{const w=sin((v*14+fbm(u*3,v*3,2)*2.4)*PI),s=deru(u*200,v*200,4),k=.93+.06*w+.13*s;return[w*1.4+s*.7,[226*k,194*k,142*k],.97]},{k:1.5}))},
 get triplek(){return M('triplek',()=>petak(512,(u,v)=>{const n=fbm(u*2.2,v*14,5),g=abs(sin((v*9+n*7)*PI)),s=deru(u*8,v*190,3),k=.9+.09*g+.08*s;return[g*.3+s*.3,[222*k,184*k,132*k],.7]},{k:.7}))},
 get daun(){return T('mdaun',()=>tembusCahaya(new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.48,side:2,clearcoat:.25,clearcoatRoughness:.5}),{warna:'#f2f0a0',kuat:1}))},
 get kainTipis(){return T('mkt',()=>tembusCahaya(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9,side:2}),{kuat:1.1}))},
 get lilin(){return T('mli',()=>tembusCahaya(new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.4,clearcoat:.3}),{warna:'#ffb27a',kuat:.8}))},
 get catMobil(){return T('mcm',()=>tepi(new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.3,clearcoat:1,clearcoatRoughness:.06}),{kuat:.9}))}};
// ---------- daun dan tanaman. k = Susun
export const daunG=(p=.3,l=.1,lengkung=.5)=>T(`d${p}_${l}_${lengkung}`,()=>{const g=new THREE.PlaneGeometry(1,1,6,12),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i)*2,v=a.getY(i)+.5,w=l*sin(PI*v**.75)**.8;a.setXYZ(i,x*w,v*p*cos(lengkung*v),-p*sin(lengkung*v)*v+abs(x)*w*.35)}g.computeVertexNormals();return g});
const HIJAU=['#3f8f3a','#57a844','#78bd4e','#2f7a3c'];
export function rumpun(k,[x,y,z],{n=16,p=.34,l=.07,s=1,seed=1,warna=HIJAU}={}){for(let i=0;i<n;i++){const h=j=>.5+.5*deru(i*5.3+seed*9,j*7.7,seed),a=i*2.4+h(1),m=.25+.85*(i/n);k.tambah(BT.daun,daunG(p,l,.7),[x,y,z],[0,0,0],1,{c:warna[i%warna.length],v:.2});const g=k.m.get(BT.daun).at(-1);g.translate(-x,-y,-z);g.rotateX(m);g.rotateY(a);const q=s*(.75+.5*h(2));g.scale(q,q,q);g.translate(x,y,z)}return k}
export function rimbun(k,[x,y,z],r=1,{n=260,p=.2,l=.06,seed=1,warna=HIJAU,pipih=.7}={}){for(let i=0;i<n;i++){const v=1-2*(i+.5)/n,q=Math.sqrt(1-v*v),a=i*2.39996,h=.72+.4*deru(i*3.1,seed*7,2);k.tambah(BT.daun,daunG(p,l,.7),[0,0,0],[0,0,0],1,{c:warna[(i*7+seed)%warna.length],v:.25});const g=k.m.get(BT.daun).at(-1);g.rotateX(.9+1.3*deru(i*1.7,seed,5));g.rotateY(a*1.7);g.translate(x+r*h*q*cos(a),y+r*h*v*pipih,z+r*h*q*sin(a))}return k}
// ---------- model dari luar (Blender dan lainnya), format .glb. Taruh di film/assets/model/ dan catat sumber serta lisensinya
export async function muatModel(url,{tinggi,lantai:dasar=true}={}){const g=(await new GLTFLoader().loadAsync(url)).scene;g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});const b=new THREE.Box3().setFromObject(g),z=b.getSize(new THREE.Vector3());if(tinggi)g.scale.multiplyScalar(tinggi/z.y);if(dasar){g.updateMatrixWorld(true);const c=new THREE.Box3().setFromObject(g);g.position.y-=c.min.y}const p=new THREE.Group();p.add(g);S.add(p);return p}
