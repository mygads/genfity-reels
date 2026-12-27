// Dunia reel 03: HP dibelah jadi gedung 4 lantai. Tiap lantai = satu fitur, dijaga satu robot. Tidak memakai set warung lama.
import {THREE,C,PI,sin,cos,clamp,lerp,rr,txt,tex,mat,mesh,rbox,cyl,ball,caps,grp,rnd,env,w,makeChar} from '/film/stage.js';
export const S2=new THREE.Scene();S2.environment=env;S2.environmentIntensity=.3;
export const LANTAI=[7.45,5.05,2.65,.25],WN=['#ff7a2b','#f6b51e','#17a673','#f0568c'],DD=['#ffd9bb','#ffeeb0','#bff0d8','#ffd0de'];
const BG='#7b83f5';S2.background=new THREE.Color(BG);S2.fog=new THREE.Fog(BG,46,90);
const add=(...o)=>{S2.add(...o);return o[0]};
export const sun=new THREE.DirectionalLight('#fff1dc',2.15);sun.position.set(-7,15,17);sun.target.position.set(0,4.5,2);sun.castShadow=true;sun.shadow.mapSize.set(3072,3072);{const c=sun.shadow.camera;c.left=-9;c.right=9;c.top=10;c.bottom=-9;c.near=1;c.far=48}sun.shadow.bias=-.0005;sun.shadow.normalBias=.03;sun.shadow.radius=5;add(sun,sun.target,new THREE.HemisphereLight('#ffffff','#8d86e8',.62));
add(mesh(new THREE.CircleGeometry(80,48),mat('#6f77ee',{roughness:1}),[0,0,0],[-PI/2,0,0]));
const plane=(a,b,t,p,o={})=>{const m=mesh(new THREE.PlaneGeometry(a,b),new THREE.MeshStandardMaterial({map:t,roughness:.6,transparent:true,...o}),p);m.castShadow=false;return m};
// ---------- badan HP: bingkai hitam, sisi depan terbuka
export const HP=new THREE.Group();add(HP);
{const rs=(P,x,y,a,b,r)=>{P.moveTo(x+r,y);P.lineTo(x+a-r,y);P.absarc(x+a-r,y+r,r,-PI/2,0);P.lineTo(x+a,y+b-r);P.absarc(x+a-r,y+b-r,r,0,PI/2);P.lineTo(x+r,y+b);P.absarc(x+r,y+b-r,r,PI/2,PI);P.lineTo(x,y+r);P.absarc(x+r,y+r,r,PI,PI*1.5);return P};
 const s=rs(new THREE.Shape(),-2.42,.0,4.84,10.1,.62);s.holes.push(rs(new THREE.Path(),-2.2,.18,4.4,9.7,.42));const hit=mat('#12141d',{metalness:.4,roughness:.3});
 HP.add(mesh(new THREE.ExtrudeGeometry(s,{depth:2.1,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:4,curveSegments:20}),hit,[0,0,-1.85]),rbox(4.7,9.9,.12,hit,[0,5.05,-1.86],.05),rbox(.12,1.1,.3,hit,[2.5,6.9,-.7],.04),rbox(.12,.6,.3,hit,[-2.5,7.4,-.7],.04),rbox(.12,.6,.3,hit,[-2.5,6.5,-.7],.04),cyl(.05,.05,.03,'#2b3350',[0,9.99,.3],[PI/2,0,0],20))}
export const BOLONG=[1,-1,1];                                        // sisi lubang lift di bawah lantai 1,2,3
export const lampu=[];
LANTAI.forEach((y,i)=>{const g=new THREE.Group();g.position.y=y;HP.add(g);
 const dd=tex(880,480,(x,a,b)=>{x.fillStyle=DD[i];x.fillRect(0,0,a,b);x.fillStyle='rgba(255,255,255,.35)';for(let k=0;k<11;k+=2)x.fillRect(k*80,0,80,b);x.fillStyle=WN[i];x.globalAlpha=.9;x.fillRect(0,b-92,a,92);x.globalAlpha=1;x.fillStyle='#fff';x.fillRect(0,b-104,a,12)});
 g.add(plane(4.4,2.4,dd,[0,1.13,-1.72],{transparent:false,roughness:.9}));
 for(const s of[-1,1])g.add(rbox(.04,2.4,1.95,mat(DD[i],{roughness:.9}),[s*2.19,1.13,-.76],.01));
 const lt=mat(i%2?'#fdf3e0':'#fff8ee',{roughness:.5}),b=BOLONG[i];
 if(b===undefined)g.add(rbox(4.4,.14,1.95,lt,[0,-.07,-.76],.02));else g.add(rbox(3.4,.14,1.95,lt,[-b*.5,-.07,-.76],.02),rbox(1.0,.14,.55,lt,[b*1.7,-.07,-1.46],.02));
 g.add(rbox(b===undefined?4.4:3.4,.15,.05,WN[i],[b===undefined?0:-b*.5,-.07,.225],.01));
 for(const x of[-1.1,1.1]){const l=ball(.09,new THREE.MeshStandardMaterial({color:'#fff',emissive:'#ffdf9c',emissiveIntensity:.7}),[x,2.19,-.5],[1,.6,1]);l.castShadow=false;g.add(l)}
 const p=new THREE.PointLight('#fff0d8',.7,4.2,1.4);p.position.set(0,1.75,.5);g.add(p);
 const k=mesh(new THREE.PlaneGeometry(4.4,2.44),new THREE.MeshStandardMaterial({color:'#161a2c',roughness:.12,metalness:.3,transparent:true}),[0,1.12,.27]);k.castShadow=false;g.add(k);lampu.push({k,p,g})});
// tabung lift + pelat
const tb=new THREE.MeshStandardMaterial({color:'#bfe3ff',transparent:true,opacity:.07,roughness:.05,depthWrite:false,side:2});
BOLONG.forEach((b,i)=>{const m=cyl(.5,.5,2.4,tb,[b*1.68,LANTAI[i]-1.2,-.36],[0,0,0],40);m.castShadow=false;HP.add(m);for(const y of[-.12,-2.3])HP.add(mesh(new THREE.TorusGeometry(.5,.03,10,48),mat('#ffffff',{metalness:.2,roughness:.25}),[b*1.68,LANTAI[i]+y,-.36],[PI/2,0,0]))});
// ---------- makanan kecil
const pir=()=>cyl(.15,.1,.025,mat('#ffffff',{roughness:.2}),[0,.0125,0]);
export const MK={
 ayam:()=>{const c=w.mkChick();c.scale.setScalar(.8);c.position.set(-.02,.085,0);return grp(pir(),c,cyl(.03,.03,.01,'#8fd05f',[-.06,.03,.1]),ball(.025,mat('#c22f1d'),[.08,.035,.08],[1,.6,1]))},
 nasi:()=>{const g=grp(pir(),ball(.1,mat('#dd8f3c',{roughness:.85}),[0,.03,0],[1,.75,1]),cyl(.055,.058,.01,mat('#fff'),[0,.108,0]),ball(.023,'#ffb52e',[0,.112,0],[1,.6,1]));for(let i=0;i<9;i++)g.add(ball(.011,i%2?'#5fb548':'#e34a2f',[sin(i*2.4)*.075,.075,cos(i*2.4)*.075]));return g},
 soto:()=>{const g=grp(mesh(new THREE.SphereGeometry(.14,28,12,0,6.3,PI/2,PI/2),mat('#fff',{side:2,roughness:.2}),[0,.14,0]),cyl(.127,.127,.01,mat('#f2ab1f',{roughness:.15}),[0,.115,0]),mesh(new THREE.TorusGeometry(.138,.009,8,36),C.orange,[0,.14,0],[PI/2,0,0]),ball(.045,'#fff8ea',[.045,.12,.03],[1,.6,1]),ball(.022,'#ffb52e',[.045,.143,.03],[1,.5,1]));for(let i=0;i<5;i++)g.add(ball(.013,'#58b544',[-.05+sin(i*2)*.04,.123,cos(i*3)*.06]));return g},
 teh:()=>grp(cyl(.062,.05,.17,mat('#a9591a',{transparent:true,opacity:.95,roughness:.15}),[0,.09,0]),cyl(.072,.056,.23,new THREE.MeshStandardMaterial({color:'#dff2fb',transparent:true,opacity:.22,roughness:.03,depthWrite:false}),[0,.115,0]),rbox(.045,.045,.045,'#ffffff',[.012,.185,.01],.01,[.3,.5,0]),rbox(.04,.04,.04,'#ffffff',[-.025,.18,-.012],.01,[0,.9,.3]),cyl(.008,.008,.27,C.orange,[.022,.2,-.01],[0,0,-.2],10))};
// pesanan: nama, menu, harga saat dipesan (ayam sedang harga spesial 20.000). Total 88.000
export const PSN6=[['Dini','ayam','Ayam Bakar',20],['Bayu','nasi','Nasi Goreng',20],['Rara','soto','Soto Ayam',18],['Tono','teh','Es Teh',5],['Sari','ayam','Ayam Bakar',20],['Edo','teh','Es Teh',5]];
export const SL=i=>[[-.3,0,.3][i%3],.13,i<3?-.16:.17];
export const kereta=grp(rbox(.98,.1,.7,C.orange,[0,.02,0],.05),rbox(.9,.03,.62,'#fff6ea',[0,.08,0],.03));for(const x of[-.32,.32])for(const z of[-.28,.28])kereta.add(cyl(.065,.065,.06,C.navy,[x,-.05,z],[PI/2,0,0],20));add(kereta);
export const isi=PSN6.map(p=>{const m=MK[p[1]]();m.scale.setScalar(1.15);add(m);return m});
export const pelat=grp(cyl(.47,.47,.05,mat('#ffffff',{roughness:.3}),[0,0,0],[0,0,0],40),cyl(.38,.38,.055,WN[0],[0,.002,0],[0,0,0],40));add(pelat);
// ---------- robot
export const topi=c=>grp(mesh(new THREE.SphereGeometry(.31,30,14,0,PI*2,0,PI/2),c,[0,0,0]),(()=>{const b=cyl(.27,.27,.045,c,[0,.0,.33],[.12,0,0]);b.scale.z=.95;return b})(),(()=>{const q=mesh(new THREE.CircleGeometry(.12,28),mat('#ffffff',{roughness:.6}),[0,.17,.268],[-.55,0,0]);q.castShadow=false;return q})(),ball(.035,'#fff',[0,.31,0]),mesh(new THREE.TorusGeometry(.306,.018,8,40),'#ffffff',[0,.012,0],[PI/2,0,0]));
const angka=(n,c)=>tex(128,128,x=>{x.fillStyle=c;x.beginPath();x.arc(64,64,60,0,7);x.fill();txt(x,''+n,64,70,92,'#fff',{al:'center',bl:'middle',f:'Lilita',w:400})});
export function robot(i){const c=WN[i],pt=mat('#fbfcff',{roughness:.3}),gl=mat('#141a30',{roughness:.65}),ny=new THREE.MeshBasicMaterial({color:'#8df5ff',toneMapped:false}),root=new THREE.Group(),B=new THREE.Group();root.add(B);add(root);
 const kaki=[-1,1].map(s=>{const g=grp(caps(.055,.1,gl,[0,-.08,0]),rbox(.17,.1,.23,c,[0,-.19,.03],.045));g.position.set(s*.13,.25,0);B.add(g);return g});
 B.add(rbox(.54,.46,.4,pt,[0,.45,0],.13),rbox(.56,.09,.42,c,[0,.3,0],.04),plane(.2,.2,angka(i+2,c),[0,.5,.206]));
 const lg=[-1,1].map(s=>{const g=new THREE.Group();g.position.set(s*.3,.6,0);const el=new THREE.Group();el.position.y=-.19;const tg=new THREE.Group();tg.position.y=-.2;g.add(ball(.075,c),caps(.045,.11,gl,[0,-.1,0]),el);el.add(caps(.045,.09,gl,[0,-.07,0]),tg);tg.add(ball(.085,pt,[0,0,0]));B.add(g);return{g,el,tg}});
 const K=new THREE.Group();K.position.y=.72;B.add(K);K.add(cyl(.09,.11,.08,gl,[0,0,0]),rbox(.76,.54,.5,pt,[0,.29,0],.17),rbox(.62,.38,.06,gl,[0,.27,.235],.12));for(const s of[-1,1])K.add(cyl(.08,.08,.07,c,[s*.4,.28,0],[0,0,PI/2],24));
 const N=o=>{o.castShadow=o.receiveShadow=false;return o};
 const mata=[-1,1].map(s=>{const b=N(caps(.036,.055,ny,[s*.135,.3,.272])),h=N(mesh(new THREE.TorusGeometry(.05,.017,8,18,PI),ny,[s*.135,.285,.272]));K.add(b,h);return{b,h}});
 const M={smile:N(mesh(new THREE.TorusGeometry(.05,.013,8,18,PI),ny,[0,.205,.272],[0,0,PI])),grin:N(mesh(new THREE.CircleGeometry(.062,22,PI,PI),ny,[0,.21,.274])),O:N(mesh(new THREE.TorusGeometry(.032,.013,8,20),ny,[0,.18,.272])),flat:N(caps(.013,.07,ny,[0,.185,.272],[0,0,PI/2])),sad:N(mesh(new THREE.TorusGeometry(.045,.013,8,18,PI),ny,[0,.155,.272]))};for(const k in M)K.add(M[k]);
 const tp=topi(c);tp.position.set(0,.52,0);tp.rotation.x=-.06;K.add(tp);const D0={x:0,y:0,z:0,ry:0,bob:0,lean:0,roll:0,aL:[0,.15,-.2],aR:[0,.15,-.2],hx:0,hy:0,hz:0,eye:1,mouth:'smile',s:1,vis:true,sq:0,lL:0,lR:0};
 return{root,tg:lg.map(a=>a.tg),K,set(q={},t=0){const p={...D0,...q};root.visible=p.vis;if(!p.vis)return;root.scale.setScalar(p.s);root.position.set(p.x,p.y,p.z);root.rotation.y=p.ry;B.position.y=p.bob;B.rotation.set(p.lean,0,p.roll);B.scale.set(1+p.sq*.5,1-p.sq,1+p.sq*.5);[p.aL,p.aR].forEach((a,j)=>{lg[j].g.rotation.set(a[0],a[3]||0,(j?1:-1)*a[1]);lg[j].el.rotation.set(a[2],0,0)});kaki[0].rotation.x=p.lL;kaki[1].rotation.x=p.lR;K.rotation.set(p.hx,p.hy,p.hz);
  const bl=(t+i*1.7)%3.7,tutup=p.eye<.42,v=!tutup&&bl<.13?.15:1;mata.forEach(m=>{m.b.visible=!tutup;m.h.visible=tutup;m.b.scale.y=v});for(const k in M)M[k].visible=k===p.mouth}}}
export const rb=[0,1,2,3].map(robot);
// ---------- lantai 1: enam HP di dinding
const kartuHp=(n,m,h)=>tex(200,360,(x,a,b)=>{x.fillStyle='#0d0f16';rr(x,0,0,a,b,34);x.fill();x.fillStyle='#fff';rr(x,12,12,a-24,b-24,24);x.fill();x.fillStyle=C.orange;rr(x,12,12,a-24,84,[24,24,0,0]);x.fill();txt(x,n,a/2,56,50,'#fff',{al:'center',bl:'middle',f:'Lilita',w:400});txt(x,m.split(' ')[0],a/2,232,40,C.navy,{al:'center'});txt(x,m.split(' ').slice(1).join(' '),a/2,276,40,C.navy,{al:'center'});x.fillStyle='#12b76a';rr(x,30,300,a-60,32,16);x.fill()});
export const hpk=PSN6.map((p,i)=>{const g=grp(rbox(.5,.9,.05,'#0d0f16',[0,0,0],.05),plane(.48,.87,kartuHp(p[0],p[2]),[0,0,.028],{roughness:.35}));g.position.set(-1.55+i*.62,LANTAI[0]+1.72,-1.55);HP.add(g);return g});export const HPS=.86;
// ---------- lantai 2: papan harga berputar, jam, tombol
const papanT=(hr,sp)=>tex(1000,460,(x,a,b)=>{x.fillStyle=sp?C.orange:C.navy;rr(x,0,0,a,b,50);x.fill();x.strokeStyle='#fff';x.lineWidth=12;rr(x,20,20,a-40,b-40,38);x.stroke();txt(x,'AYAM BAKAR',a/2,120,86,sp?'#fff':C.yellow,{al:'center',f:'Lilita',w:400});txt(x,hr,a/2,sp?318:352,sp?210:230,'#fff',{al:'center',f:'Lilita',w:400});if(sp)txt(x,'jam 14.00 sampai 16.00',a/2,404,58,'#ffe9b0',{al:'center'})});
export const papan=grp(rbox(2.06,.94,.08,'#fff',[0,0,0],.05),plane(2.0,.92,papanT('25.000',0),[0,0,.045]),(()=>{const p=plane(2.0,.92,papanT('20.000',1),[0,0,-.045]);p.rotation.x=PI;return p})());papan.position.set(.82,LANTAI[1]+1.58,-1.25);HP.add(papan,cyl(.025,.025,2.6,mat('#c9cfdd',{metalness:.6,roughness:.3}),[.82,LANTAI[1]+1.58,-1.25],[0,0,PI/2],10));
export const jam=grp(cyl(.56,.56,.1,'#ffffff',[0,0,0],[PI/2,0,0],48),mesh(new THREE.TorusGeometry(.56,.05,12,56),C.navy,[0,0,.03]),mesh(new THREE.CircleGeometry(.5,40,-PI/6,PI/3),new THREE.MeshStandardMaterial({color:'#ffb27a',roughness:.7}),[0,0,.054]));for(let k=0;k<12;k++)jam.add(rbox(.028,k%3?.05:.1,.02,C.navy,[sin(k*PI/6)*.45,cos(k*PI/6)*.45,.06],.006,[0,0,-k*PI/6]));
const jr=(l,wd,c)=>{const g=grp(rbox(wd,l,.025,c,[0,l/2-.03,.085],.012));jam.add(g);return g};const jp=jr(.29,.055,C.navy),mn=jr(.42,.036,C.orange);jam.add(ball(.045,C.navy,[0,0,.09]));jam.position.set(-1.38,LANTAI[1]+1.52,-1.55);HP.add(jam);export const setJam=h=>{jp.rotation.z=-h/12*PI*2;mn.rotation.z=-(h%1)*PI*2};
export const kenop=ball(.17,mat('#e8322a',{roughness:.25}),[0,.53,0],[1,.6,1]);export const tombol=grp(cyl(.2,.25,.5,'#ffffff',[0,.25,0]),cyl(.21,.21,.05,C.navy,[0,.5,0]),kenop);tombol.position.set(.02,LANTAI[1],-.95);HP.add(tombol);
// ---------- lantai 3: rak 14 ayam dan papan stok
export const rak=new THREE.Group();rak.position.set(-.45,LANTAI[2],-1.3);HP.add(rak);for(let r=0;r<3;r++)rak.add(rbox(2.2,.05,.5,'#ffffff',[0,.14+r*.42,0],.02));for(const x of[-1.1,1.1])rak.add(rbox(.06,1.3,.5,WN[2],[x,.65,0],.02));
export const ay=[];for(let k=0;k<14;k++){const r=Math.floor(k/5),n=r===2?4:5,m=w.mkChick();const mm=[];m.traverse(o=>{if(o.isMesh)mm.push([o,o.material])});m.userData.mm=mm;m.position.set((k%5-(n-1)/2)*.42,.255+(2-r)*.42,.06);m.scale.setScalar(1.35);rak.add(m);ay.push(m)}
const hantu=mat('#93a8a0',{transparent:true,opacity:.28,roughness:1,depthWrite:false});export const pudar=(m,v)=>m.userData.mm.forEach(([o,a])=>{o.material=v?hantu:a;o.castShadow=!v});
export const silang=[0,1].map(()=>{const m=mat('#e8322a',{roughness:.4}),g=grp(rbox(.4,.075,.06,m,[0,0,0],.02,[0,0,PI/4]),rbox(.4,.075,.06,m,[0,0,0],.02,[0,0,-PI/4]));rak.add(g);return g});
const stT=(n,k)=>tex(900,340,(x,a,b)=>{x.fillStyle=k?'#e8322a':C.navy;rr(x,0,0,a,b,46);x.fill();txt(x,k||'STOK AYAM',52,k?142:108,k?74:68,k?'#fff':C.yellow,{f:'Lilita',w:400});txt(x,n==='HABIS'?'cuma perkiraan':k?'perkiraan, dari penjualan':'berkurang sendiri',52,k?222:182,46,'#ffffff',{w:500});txt(x,'per hari laku 4',52,k?284:244,46,'rgba(255,255,255,.75)',{w:500});txt(x,''+n,a-52,n==='HABIS'?218:250,n==='HABIS'?124:240,'#fff',{al:'right',f:'Lilita',w:400})});
const stk={14:stT(14),12:stT(12),8:stT(8,'BESOK'),4:stT(4,'LUSA'),0:stT('HABIS','3 HARI LAGI')};export const papanS=plane(1.9,.72,stk[14],[-.45,LANTAI[2]+1.74,-1.02]);HP.add(papanS);export const setStok=n=>{papanS.material.map=stk[n]};
// ---------- lantai 4: enam orang + nota panjang yang dipotong
const orgO=[{skin:'#f6c8a2',top:'#ffb3c4',hijab:'#6c5cc4'},{skin:'#e0aa80',hair:'#251814',top:'#f0803c',short:true},{skin:'#f9d3b3',hair:'#5d3622',top:'#ffd668',bun:C.orange,short:true},{skin:'#f3c096',hair:'#2b1a13',top:'#4c8ff0',stripe:'#ffffff',short:true},{skin:'#f8d0ae',top:'#fff3dc',hijab:'#35ab9b'},{skin:'#eab58b',hair:'#2f1d14',top:'#5b6a82',cap:'#23284e',short:true}];
export const org=orgO.map((o,i)=>{const c=makeChar({...o,scale:.52,seed:i+30});S2.add(c.root);return c});export const OX=i=>-1.85+i*.56;
const nT=(n,m,h)=>tex(300,330,(x,a,b)=>{x.fillStyle='#fffdf6';x.fillRect(0,0,a,b);x.fillStyle=WN[3];x.fillRect(0,0,a,76);txt(x,n,a/2,42,56,'#fff',{al:'center',bl:'middle',f:'Lilita',w:400});txt(x,m,a/2,152,42,C.navy,{al:'center'});txt(x,h+'.000',a/2,264,88,C.orange,{al:'center',f:'Lilita',w:400})});
export const nt=PSN6.map(p=>{const m=plane(.56,.62,nT(p[0],p[2],p[3]),[0,0,0],{side:2,transparent:false,roughness:.9});m.castShadow=true;S2.add(m);return m});
export const tehTono=MK.teh();tehTono.scale.setScalar(1.15);add(tehTono);
export const gunting=(()=>{const st=mat('#dfe5ee',{metalness:.7,roughness:.25}),b=s=>{const g=grp(rbox(.055,.42,.03,st,[0,.24,0],.012),mesh(new THREE.TorusGeometry(.07,.024,8,24),WN[3],[s*.035,-.09,0]));return g};const a=b(-1),c=b(1),g=grp(a,c,ball(.03,C.navy));add(g);g.buka=v=>{a.rotation.z=v;c.rotation.z=-v};return g})();
// ---------- luar HP: podium 1-5, topi melayang, kompor
export const POD=[[-1.5,.4,8.2],[1.5,.4,8.2],[-1.62,2.45,6],[1.62,2.45,6],[0,3.35,3.9]];
export const NAIK=.95;export const pod=POD.map(([x,h0,z],i)=>{const h=h0+(i===1?NAIK:0);const g=new THREE.Group();g.position.set(x,0,z);const c=i?WN[i-1]:C.navy;g.add(rbox(2.5,h,1.7,mat('#f4f5ff',{roughness:.6}),[0,h/2,0],.08),rbox(2.56,.12,1.76,c,[0,h-.03,0],.05));const q=plane(.62,.62,angka(i+1,c),[0,Math.max(.36,h-.5),.93],{});q.renderOrder=2;if(h0<1){q.position.set(.82,h-.2,.93);q.scale.setScalar(.5)}g.add(q);add(g);return g});
const siluet=tex(420,630,x=>{x.beginPath();x.ellipse(210,170,98,104,0,0,7);x.fillStyle='rgba(255,255,255,.2)';x.fill();const b=()=>{x.beginPath();x.roundRect(118,272,184,190,54);x.moveTo(140,300);x.quadraticCurveTo(66,300,72,356);x.moveTo(280,300);x.quadraticCurveTo(354,300,348,356);x.moveTo(150,462);x.lineTo(150,570);x.lineTo(196,570);x.lineTo(198,470);x.moveTo(270,462);x.lineTo(270,570);x.lineTo(224,570);x.lineTo(222,470)};b();x.fill();x.strokeStyle='#fff';x.lineWidth=9;x.lineCap='round';x.setLineDash([20,17]);x.stroke();x.beginPath();x.ellipse(210,170,98,104,0,0,7);x.stroke();x.setLineDash([]);for(const s of[-1,1]){x.beginPath();x.arc(210+s*36,186,9,0,7);x.fillStyle='#fff';x.fill()}});
export const hantuK=WN.map(c=>{const t=topi(c),p=grp(rbox(.36,.24,.05,c,[0,-.52,.02],.06),rbox(.52,.36,.05,c,[0,-.76,.02],.1),rbox(.24,.13,.03,'#fff',[0,-.76,.06],.04),...[-1,1].map(s=>caps(.018,.2,c,[s*.13,-.34,.0],[0,0,s*.25]))),a=ball(.075,c,[-.42,-.5,.08]),b=ball(.075,c,[.42,-.5,.08]),sl=plane(1.4,2.1,siluet,[0,-.62,-.04],{emissive:'#ffffff',emissiveIntensity:.25}),g=grp(t,p,a,b,sl);g.userData={a,b,p};add(g);return g});
export const mas=makeChar({skin:'#f7c9a4',hair:'#2f1d15',top:C.navy,apron:C.orange,tuft:true,half:true,pants:'#4a5170',shoe:'#fff',seed:1,scale:2});S2.add(mas.root);
export const KPR=[-2.35,0,7.4];export const kompor=grp(rbox(2.5,1.42,1.3,mat('#e9ecf4',{roughness:.35}),[0,.71,0],.08),rbox(2.6,.1,1.4,C.navy,[0,1.45,0],.04),rbox(1.5,.62,.04,'#2a3050',[-.1,.66,.65],.06),...[0,1,2].map(k=>cyl(.08,.08,.08,C.orange,[-.6+k*.35,1.18,.67],[PI/2,0,0],20)));kompor.position.set(...KPR);add(kompor);
export const wajan=grp(mesh(new THREE.SphereGeometry(.62,36,14,0,6.3,PI/2+.35,PI/2-.35),mat('#2c3142',{side:2,metalness:.5,roughness:.35}),[0,.58,0]),rbox(.62,.07,.1,'#8a4f2a',[.88,.42,0],.03));add(wajan);
export const api=[...Array(12)].map((_,i)=>{const m=mesh(new THREE.ConeGeometry(.075,.32,12),new THREE.MeshBasicMaterial({color:i%2?'#4db8ff':'#ffa22e',transparent:true,opacity:.92}),[0,0,0]);m.castShadow=false;add(m);return m});
const rr1=rnd(4);export const butir=[...Array(46)].map((_,i)=>{const m=i%6?ball(.045+rr1()*.03,['#e8a24c','#f2c078','#d98a3a','#5fb548','#e34a2f'][i%5],[0,0,0]):ball(.07,'#fff3c9',[0,0,0],[1.3,.5,1]);m.userData={a:rr1()*6.28,r:Math.sqrt(rr1())*.42,v:.8+rr1()*.5,p:rr1()};add(m);return m});
export const asap=[...Array(18)].map((_,i)=>{const m=ball(.42,mat(['#54566e','#6d7088','#8a8da3'][i%3],{roughness:1}),[0,0,0]);m.userData={a:i*2.4,r:rr1(),h:rr1()};add(m);return m});
