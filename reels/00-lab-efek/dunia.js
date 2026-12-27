// LAB EFEK: gang sore dengan motor retro (rancangan sendiri, bukan merek apa pun). Tiap bahan punya saklar supaya bisa dilihat sebelum dan sesudahnya.
import {S,THREE,R,surya,sin,cos,PI,lerp,clamp,deru,tanah,Asap,ao,rnd} from '/film/sinema.js';
import {B,Susun,nyala} from '/film/bahan.js';import {BT,tepi,basah,lantai,rumpun,rimbun,tambal} from '/film/efek.js';
import {jala,elip,kaps,kotak,smin,smax,lin,camp} from '/film/manusia.js';
const TAU=PI*2;
export const E={tekstur:{value:1},kasar:{value:1},tepi:{value:1},tembus:{value:1},basah:{value:1}};const NM=[];
// saklar: tekstur 0 = warna rata, kasar 0 = kilap rata
const sk=m=>{if(!m.map)return m;const o=tambal(m,'saklar',{e1:E.tekstur,e3:E.kasar},{fs:[['#include <common>','#include <common>\nuniform float e1,e3;'],['#include <map_fragment>','vec3 dk_=diffuseColor.rgb;\n#include <map_fragment>\n{vec3 a_=texture2D(map,vMapUv).rgb,b_=textureLod(map,vMapUv,9.).rgb;diffuseColor.rgb=dk_*mix(b_,a_,e1);}'],['#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.78,roughnessFactor,e3);']]});if(o.normalMap)NM.push(o);return o};
export const timbul=k=>NM.forEach(m=>m.normalScale.setScalar((m.userData.dalam||1)*k));
const bs=m=>{const o=basah(m,{skala:1.3,batas:.47});o.userData.u.bK=E.basah;return o};
const ikat=(m,k,u)=>{const o=m.clone();o.onBeforeCompile=(s,r)=>{m.onBeforeCompile.call(m,s,r);s.uniforms[k]=u};o.customProgramCacheKey=()=>m.customProgramCacheKey()+'|ikat'+k;return o};
const bata=sk(BT.bata),batu=sk(BT.batuKali),kayu=sk(B.kayu),kayuT=sk(B.kayuTua),gent=sk(BT.genteng),temb=sk(B.tembok),besi=sk(B.besi),anyam=sk(B.anyam),kardus=sk(BT.kardus);for(const m of[bata,batu])m.userData.dalam=1.7;
export const TU={value:1},TK={value:1};
{BT.daun;const d=BT.daun;d.onBeforeCompile=(f=>(s,r)=>{f.call(d,s,r);s.uniforms.sK=TU})(d.onBeforeCompile)}
const lt=lantai(BT.paving,64);{const f=lt.onBeforeCompile,b=lt;b.onBeforeCompile=s=>{f(s);s.uniforms.e1=E.tekstur;s.uniforms.e3=E.kasar;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float e1,e3;').replace('#include <map_fragment>','vec3 dk_=diffuseColor.rgb;\n#include <map_fragment>\n{vec3 a_=texture2D(map,vMapUv).rgb,b_=textureLod(map,vMapUv,9.).rgb;diffuseColor.rgb=dk_*mix(b_,a_,e1);}')};b.customProgramCacheKey=()=>'lab-lantai';b.userData.dalam=1.5;NM.push(b)}
// ---------- motor retro, menghadap kiri
export const motor=new THREE.Group();motor.rotation.y=.42;S.add(motor);
{const MT=lin('#4fb0a0'),KR=lin('#f4ead4'),RX=(x,y,a)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)];
 const f=(x,y,z)=>{let d=elip(x,y,z,.40,.50,0,.44,.235,.185);d=smax(d,-(Math.hypot(x-.56,y-.235)-.265),.03);d=smin(d,elip(x,y,z,.05,.60,0,.22,.13,.13),.12);
  d=smin(d,kotak(x,y,z,-.18,.285,0,.28,.026,.17,.02),.07);const[a,b]=RX(x+.47,y-.62,-.24);d=smin(d,kotak(a,b,z,0,0,0,.022,.36,.21-.12*clamp((b+.05)*1.4),.02),.06);
  let q=elip(x,y,z,-.68,.33,0,.27,.2,.095);q=smax(q,-(Math.hypot(x+.68,y-.235)-.262),.02);q=smax(q,.24-y,.02);d=Math.min(d,q);
  let h=elip(x,y,z,-.60,1.05,0,.12,.10,.105);h=smin(h,kaps(x,y,z,[-.56,1.05,-.2],[-.56,1.05,.2],.035,.035),.05);h=smin(h,kaps(x,y,z,[-.52,.9,0],[-.58,1.03,0],.045,.045),.05);return Math.min(d,h)};
 const g=jala(f,[-1.0,.2,-.28],[.92,1.2,.28],.0125,(x,y,z)=>{const s=Math.abs(z)>.12&&y<.42+.1*(x-.2)&&x>.1;return MT});
 export_mesh(g);
 const k=new Susun(),HT={c:'#23211f'};
 for(const x of[-.68,.56]){k.cincin(B.polos,.185,.052,[x,.237,0],[0,0,0],{c:'#1b1a1a',n:48,m:14}).pipa(B.logam,.135,.135,.05,[x,.237,0],[PI/2,0,0],{c:'#d9dde2'}).pipa(B.logam,.05,.05,.12,[x,.237,0],[PI/2,0,0],{c:'#f2f2f2'});for(let i=0;i<5;i++){const a=i*TAU/5;k.pipa(B.polos,.022,.022,.054,[x+.09*cos(a),.237+.09*sin(a),0],[PI/2,0,0],{c:'#2a2a2a',n:12})}k.cincin(B.keramik,.150,.012,[x,.237,.034],[0,0,0],{c:'#f4ead4'}).cincin(B.keramik,.150,.012,[x,.237,-.034],[0,0,0],{c:'#f4ead4'})}
 k.tambah(B.plastik,new THREE.SphereGeometry(1,28,16),[.30,.755,0],[0,0,-.03],[.34,.06,.135],{c:'#7a4526'}).tambah(B.plastik,new THREE.SphereGeometry(1,20,12),[.56,.80,0],[0,0,.2],[.13,.05,.12],{c:'#7a4526'});
 for(const s of[-1,1]){k.selang(B.logam,[[-.56,1.05,s*.16],[-.53,1.07,s*.26],[-.47,1.06,s*.36]],.013,{c:'#eee'}).pipa(B.plastik,.021,.021,.12,[-.475,1.06,s*.36],[PI/2,.25*s,0],{...HT}).selang(B.logam,[[-.56,1.08,s*.18],[-.55,1.2,s*.25],[-.53,1.29,s*.3]],.007,{c:'#eee'}).tambah(B.logam,new THREE.SphereGeometry(1,20,12),[-.53,1.32,s*.31],[0,0,.2],[.02,.05,.062],{c:'#f4f4f4'})}
 k.cincin(B.logam,.068,.012,[-.71,1.055,0],[0,PI/2,0],{c:'#f8f8f8'}).pipa(B.logam,.02,.02,.4,[.44,.2,.13],[0,0,PI/2],{c:'#cfd2d6'}).pipa(B.logam,.032,.036,.3,[.62,.2,.17],[0,0,PI/2],{c:'#cfd2d6'}).selang(B.logam,[[.1,.26,.13],[.14,.12,.17],[.16,.02,.2]],.012,{c:'#cfd2d6'});
 for(const s of[-1,1])k.selang(B.logam,[[.62,.66,s*.10],[.86,.68,s*.10],[.88,.76,s*.09]],.009,{c:'#eee'});for(let i=0;i<4;i++)k.pipa(B.logam,.007,.007,.2,[.66+i*.065,.685,0],[PI/2,0,0],{c:'#eee'});
 k.kotak(kardus,.3,.24,.3,[.77,.82,0],[0,.06,0],{c:'#fff',k:3,e:.01}).kotak(B.plastik,.305,.02,.06,[.77,.945,0],[0,.06,0],{c:'#ef5a12'});
 motor.add(k.jadi());
 function export_mesh(g){const m=new THREE.Mesh(g,ikat(tepi(new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.32,clearcoat:1,clearcoatRoughness:.07}),{kuat:1,warna:'#ffd6a0',tajam:2.2}),'tK',TK));m.castShadow=m.receiveShadow=true;motor.add(m)}}
export const lampuM=new THREE.Mesh(new THREE.SphereGeometry(.058,24,16),new THREE.MeshBasicMaterial());lampuM.position.set(-.695,1.055,0);lampuM.scale.x=.55;motor.add(lampuM);
// ---------- gang
{const k=new Susun(),r=rnd(4);
 k.kotak(bs(batu),5.2,.95,.34,[1.9,.475,-1.75],[0,0,0],{k:.8,e:.03}).kotak(temb,5.3,.09,.42,[1.9,.99,-1.75],[0,0,0],{k:.7,c:'#d8c8b4',e:.02});
 // rumah kiri: dinding bata, pintu kayu, atap genteng
 k.kotak(bs(bata),2.6,2.7,.3,[-2.45,1.35,-2.0],[0,0,0],{k:.62,e:.01}).kotak(bs(bata),.3,2.7,4,[-1.3,1.35,-3.9],[0,0,0],{k:.62,e:.01}).kotak(kayuT,.92,1.95,.1,[-2.1,.98,-1.83],[0,0,0],{k:.9,e:.01});for(let i=0;i<4;i++)k.kotak(kayu,.2,1.8,.04,[-2.42+i*.213,.95,-1.77],[0,0,0],{k:1.1,e:.008,v:.25});k.bola(B.logam,.03,[-1.78,.95,-1.73],1,{c:'#e8b84a'});
 k.tambah(gent,new THREE.BoxGeometry(3.3,.08,1.9),[-2.35,2.95,-1.75],[.5,0,0],1,{k:.75});for(let i=0;i<6;i++)k.kotak(kayuT,.07,.09,1.5,[-3.5+i*.45,2.66,-1.6],[.5,0,0],{k:1,e:.005});
 k.kotak(kayu,.9,.04,.3,[-2.1,.03,-1.55],[0,0,0],{k:1});
 // pot, kursi, keranjang
 for(const[x,z,s,c]of[[-1.12,-1.35,1.1,'#b8643c'],[1.35,-1.35,1.25,'#c97b4a'],[1.95,-1.3,.9,'#a5563a'],[-1.55,-1.05,.75,'#8f4a32']])k.putar(temb,[[0,0],[.13,0],[.185,.24],[.2,.25],[.2,.29],[.165,.29],[.15,.25],[0,.25]].map(([a,b])=>[a*s,b*s]),[x,0,z],[0,0,0],{c,k:2});
 k.putar(anyam,[[.12,0],[.17,.16],[.18,.24]],[2.45,.0,-1.2],[0,0,0],{k:3});for(let i=0;i<9;i++)k.bola(B.makanan,.05,[2.45+.1*cos(i*2.4)*(i<7?1:.3),.23+(i>6?.06:0),-1.2+.1*sin(i*2.4)*(i<7?1:.3)],1,{c:['#f08a2c','#f6b53a','#d8432a'][i%3]});
 // tiang lampu
 k.pipa(besi,.035,.05,1.9,[1.02,.95,-1.45],[0,0,0],{c:'#fff',k:2}).selang(besi,[[1.02,1.9,-1.45],[1.0,2.12,-1.4],[.82,2.18,-1.3],[.7,2.06,-1.25]],.022,{k:2}).pipa(besi,.05,.16,.12,[.7,2.0,-1.25],[0,0,0],{k:2,buka:1});
 // batang pohon
 k.selang(kayuT,[[3.0,0,-2.6],[2.9,1.2,-2.6],[2.55,2.4,-2.5],[2.1,3.4,-2.3]],.13,{k:1.5}).selang(kayuT,[[2.8,1.9,-2.55],[3.4,2.9,-2.4],[3.9,3.5,-2.2]],.08,{k:1.5});
 S.add(k.jadi());
 // daun
 const d=new Susun();rumpun(d,[-1.12,.3,-1.35],{n:26,p:.55,l:.085,s:1,seed:2});rumpun(d,[1.35,.34,-1.35],{n:30,p:.62,l:.12,s:1,seed:5});rumpun(d,[1.95,.24,-1.3],{n:22,p:.36,l:.07,s:1,seed:8,warna:['#8fae3a','#b7c94a','#6f9a34']});rumpun(d,[-1.55,.2,-1.05],{n:20,p:.3,l:.05,s:1,seed:11});
 rimbun(d,[2.0,3.55,-2.3],1.0,{n:300,p:.3,l:.075,seed:3});rimbun(d,[1.0,3.7,-2.0],.75,{n:200,p:.3,l:.075,seed:6});rimbun(d,[3.3,3.7,-2.3],.95,{n:220,p:.3,l:.075,seed:9});
 S.add(d.jadi());
 // kampung di kejauhan: tempat kabut bekerja
 const j=new Susun();for(let b=0;b<6;b++)for(let i=0;i<7;i++){const z=-12-b*6,x=(i-3)*3.4+(b%2)*1.7+r()*.8,w=2+r(),h=1.6+r()*1.3;j.kotak(temb,w,h,2.2,[x,h/2,z],[0,0,0],{c:['#f2dcc0','#e8c9a8','#d9e2dc','#f4e6cf'][i%4],k:.5});for(const s of[-1,1])j.tambah(gent,new THREE.BoxGeometry(w+.5,.1,1.6),[x,h+.38,z+s*.68],[s*.56,0,0],1,{k:.6,v:.25});for(let q=0;q<2;q++)j.kotak(B.polos,.4,.55,.06,[x-.45+q*.9,h*.55,z+1.1],[0,0,0],{c:'#5a4a44'})}
 S.add(j.jadi())}
export const bohlam=new THREE.Mesh(new THREE.SphereGeometry(.06,20,14),new THREE.MeshBasicMaterial());bohlam.position.set(.7,1.93,-1.25);S.add(bohlam);
const c0=new THREE.Color();export const nyalakan=k=>{lampuM.material.color.set('#fff0d0').multiplyScalar(lerp(.75,7,k));bohlam.material.color.set('#ffcf8a').multiplyScalar(lerp(.7,8,k))};
