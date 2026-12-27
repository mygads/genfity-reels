// PANGGUNG BERSAMA semua reel: renderer, pemeran, dunia, HP/tablet, kamera, caption, transisi. Jangan isi cerita di sini.
// Cerita ada di reels/<nama>/film.js, yang memanggil mainkan({...}) di akhir. Mengubah file ini = mengubah SEMUA reel.
import {THREE,C,clamp,lerp,prog,io,out,inn,ease,spring,rnd,tex,rr,txt,mesh,rbox,cyl,grp,mat} from './util.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {makeChar} from './char.js';
import {acts,path,live,sm,mj} from './anim.js';
import {buildWorld,T,POT,TAB} from './world.js';
import {FOOD,MENU,PSN,totalPesanan,rupiah,setClock,bakeFood,order,stock,rowCard,report,kasir,makePhone,makeTablet} from './ui.js';
export * from './util.js';export * from './anim.js';export * from './ui.js';export {T,POT,TAB} from './world.js';export {makeChar} from './char.js';
export const REEL=new URLSearchParams(location.search).get('reel');if(!REEL)throw Error('buka dengan ?reel=nama-folder');
const SET={};
export const W=1080,H=1920,PI=Math.PI,sin=Math.sin,cos=Math.cos,P=.07;               // P: gambar mendahului kata 0,07 dtk
export const [TM,QR]=await Promise.all([fetch(`/reels/${REEL}/timing.json`).then(r=>r.json()),fetch('/film/qr.json').then(r=>r.json())]);export const D=TM.duration;
await Promise.all(['500 20px Outfit','700 20px Outfit','900 20px Outfit','400 20px Lilita'].map(f=>document.fonts.load(f,'Aa1')));
export const L={};TM.lines.forEach(l=>L[l.id]=l);export const at=id=>L[id].s,end=id=>L[id].e;
export const wd=(id,s,n=0)=>{const h=L[id].words.filter(a=>a.w.toLowerCase().startsWith(s))[n];if(!h)throw Error('kata tidak ada: '+id+' '+s);return h.s};
export const load=u=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=u});export const LOGO=await load('/film/assets/order-logo.png');
export const cv=document.getElementById('c'),X=cv.getContext('2d');
export const R=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
{const g=R.getContext(),e=g.getExtension('WEBGL_debug_renderer_info');window.GPU=e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):'?'}
R.setPixelRatio(1);R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.toneMapping=THREE.NeutralToneMapping;R.toneMappingExposure=1.02;R.setClearColor(0,0);
export const env=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;
export const w=buildWorld(QR),S=w.S;S.environment=env;w.mood(0,0);bakeFood(R,env,w.mkChick);
export const cam=new THREE.PerspectiveCamera(30,W/H,.1,140);
export const rt=new THREE.WebGLRenderTarget(W,H,{type:THREE.HalfFloatType,samples:4}),EC=new EffectComposer(R,rt);EC.addPass(new RenderPass(S,cam));EC.addPass(new UnrealBloomPass(new THREE.Vector2(W/2,H/2),.08,.45,1.05));EC.addPass(new OutputPass());
// panggung perangkat: kamera, lampu dan posisi SAMA di semua adegan HP
export const PS=new THREE.Scene();PS.environment=env;PS.environmentIntensity=.6;export const pc=new THREE.PerspectiveCamera(30,W/H,.1,60);pc.position.set(0,0,12);
export const pl=new THREE.DirectionalLight('#fff',2.2);pl.position.set(-4,6,8);PS.add(pl,new THREE.HemisphereLight('#fff','#c8ccd8',1));export const phone=makePhone(),pad=makeTablet();PS.add(phone.g,pad.g);
// pemeran: pelanggan utama = A (kaus biru garis) + B (topi merah), selalu di Meja 3
export const gen=makeChar({skin:'#f7c9a4',hair:'#2f1d15',top:C.navy,apron:C.orange,tuft:true,half:true,pants:'#4a5170',shoe:'#fff',seed:1});S.add(gen.root);
export const cast=[
 {skin:'#f8d0ae',hair:'#4a2d1d',top:'#43b085',short:true,s:[0,-1]},{skin:'#f6c8a2',top:'#ffafbf',hijab:'#6c5cc4',s:[0,1]},
 {skin:'#e0aa80',hair:'#777',grey:true,peci:true,top:'#f7f3ea',kumis:true,s:[1,-1]},{skin:'#f9d3b3',hair:'#5d3622',top:'#ffd668',bun:C.orange,short:true,s:[1,1]},
 {skin:'#f3c096',hair:'#2b1a13',top:'#4c8ff0',stripe:'#ffffff',short:true,s:[2,-1]},{skin:'#eab58b',hair:'#2f1d14',top:'#ee6468',cap:'#23284e',short:true,s:[2,1]},
 {skin:'#f8d0ae',top:'#fff3dc',hijab:'#35ab9b',s:[3,-1]},{skin:'#f3c39c',hair:'#251814',top:'#9d74f8',tuft:true,short:true,s:[3,1]},
 {skin:'#f6c8a2',hair:'#6a4025',top:'#ff9a72',bun:'#fff',short:true,s:[4,-1]},{skin:'#e0aa80',hair:'#251814',top:'#5b6a82',short:true,stripe:'#f4923e',s:[4,1]}].map((o,i)=>{const c=makeChar({...o,scale:.92,seed:i+2});S.add(c.root);c.o=o;return c});
export const [,,,,A,B]=cast;
// HP kecil di tangan: bodi hitam & layar menu yang sama dengan HP besar
export const miniT=tex(390,820,(x)=>{x.scale(.5,.5);stock(x,-1,[9,10])});
export const mkHp=()=>grp(rbox(.15,.31,.022,'#0d0f16',[0,0,0],.018),mesh(new THREE.PlaneGeometry(.136,.286),new THREE.MeshBasicMaterial({map:miniT,transparent:true,toneMapped:false}),[0,0,.0125]));
export const hpA=mkHp(),hpG=mkHp();for(const[c,g]of[[A,hpA],[gen,hpG]]){g.position.set(0,.03,.1);g.rotation.set(1.25,PI,0);c.arms[1].hand.add(g)}
export const nota=mesh(w.slip.geometry,w.slipWet.material);S.add(nota);
// pesanan Meja 3 yang benar-benar datang: ayam bakar + es teh
export const mc=w.mkChick();mc.scale.setScalar(1.25);mc.position.set(-.03,.1,0);export const meal=grp(cyl(.23,.16,.035,mat('#ffffff',{roughness:.2}),[0,.02,0]),mc,cyl(.05,.05,.014,'#9bd36a',[-.1,.045,.13]),cyl(.05,.05,.014,'#9bd36a',[-.02,.045,.155]),mesh(new THREE.SphereGeometry(.04,20,14),mat('#c22f1d',{roughness:.2}),[.12,.045,.11]),cyl(.065,.05,.2,mat('#c4681c',{transparent:true,opacity:.85,roughness:.05}),[.31,.1,.04]),rbox(.05,.05,.05,'#fff',[.32,.19,.04],.01));S.add(meal);
export const POSE={sit:{y:.04,lL:-1.5,lR:-1.5,aL:[-.7,.1,-.75],aR:[-.7,.1,-.75]}};
export const seat=(i,q={})=>{const[a,s]=cast[i].o.s;return{...POSE.sit,x:T[a][0]+s*.92,z:T[a][1]+.05,ry:-s*.85,...q}};
export const S1=i=>i*1.31+.7;
// makan: angkat sendok, suap, turun. Tiap orang beda jadwal, ada jeda ngobrol
export const eat=(t,i)=>{const P=3.4+(i%3)*.5,q=((t+i*1.13)%P)/P,e=mj(prog(q,.1,.26))*(1-mj(prog(q,.4,.58))),talk=mj(prog(q,.62,.7))*(1-mj(prog(q,.9,1)));return live(seat(i,{aR:[lerp(-.85,-1.72,e),.05,lerp(-.95,-1.75,e)],hx:.14-.08*e-.1*talk,hy:(i%2?-.25:.25)*talk,mouth:e>.7?'O':talk>.5?'grin':'smile'}),t,S1(i))};
export const crowd=(t,skip=[])=>cast.forEach((c,i)=>c.set(skip.includes(i)?{vis:false}:eat(t,i),t));
export const NONE=[0,1,2,3,4,5,6,7,8,9];
export const steam=(t,a=.13)=>w.steam.forEach((s,i)=>{const p=(t*.3+i*.1+9)%1;s.position.set(POT[0]+sin(i*2.7+p*2)*.22,POT[1]+.1+p*1.2,POT[2]+cos(i*1.9)*.2);s.scale.setScalar(.35+p*.8);s.material.opacity=a*sin(p*PI)});
export const tables=(f)=>w.tables.forEach(f),qrShow=v=>tables(a=>a.st.visible=v);
export const food=(i,v)=>{w.tables[i].bowl.visible=w.tables[i].gl.visible=v};
export function reset(t){w.mood(0,0);w.front.visible=false;w.rail.visible=false;w.tab.visible=true;w.front.position.y=0;w.front.scale.setScalar(1);tables(a=>{a.g.position.y=0;a.g.scale.setScalar(1)});meal.visible=false;setClock('12.05');w.pile.scale.setScalar(1);w.pile.children.forEach(m=>m.scale.setScalar(1));[w.slip,w.slipWet,w.packet,w.pile,w.tower,nota,hpA,hpG,...w.fly,...w.trail,...w.puff,...w.drops,...w.rings].forEach(o=>o.visible=false);tables(a=>{a.g.children.forEach(o=>o.visible=true);a.g.visible=a.st.visible=true;a.st.position.set(.27,.69,-.02);a.st.scale.setScalar(.82);a.bowl.visible=a.gl.visible=true;a.bowl.scale.setScalar(1);a.gl.scale.setScalar(1)});w.et.visible=true;w.chick.forEach(c=>{c.visible=true;c.position.y=.13;c.scale.setScalar(1)});w.tk=-1;steam(t);w.hm.rotation.z=-.6;w.mm.rotation.z=-2;w.hm.position.set(sin(.6)*.07,cos(.6)*.07,.05);w.mm.position.set(sin(2)*.11,cos(2)*.11,.05);gen.set({vis:false});phone.g.visible=pad.g.visible=false;SET.sebelum?.(t)}
const v3=new THREE.Vector3();export const scr=(x,y,z)=>{v3.set(x,y,z).project(cam);return[(v3.x+1)*W/2,(1-v3.y)*H/2]};
// kamera: satu gerakan halus per adegan
export const shot=(t,a,b,p0,l0,p1=p0,l1=l0,f0=30,f1=f0)=>{const p=sm(t,a,b),m=(u,v)=>u.map((q,i)=>lerp(q,v[i],p));cam.fov=lerp(f0,f1,p);cam.position.set(...m(p0,p1));cam.lookAt(...m(l0,l1));cam.updateProjectionMatrix();cam.updateMatrixWorld()};
// perangkat masuk: 'kanan' = ayun, 'zoom' = tumbuh dari benda di layar (px). Selalu berhenti di tempat yang sama
export const px=(x,y)=>[(x-540)/960*3.215,(960-y)/960*3.215];
export const place=(g,t,t0,from,y=.38)=>{const q=t-t0,e=q<=0?0:1-Math.exp(-6.2*q)*(1+6.2*q),o=1-e;g.visible=q>0;g.scale.setScalar(1);if(from){const[a,b]=px(...from);g.scale.setScalar(lerp(from[2]||.1,1,e));g.position.set(a*o,lerp(b,y+sin(t*.9)*.018,e),0);g.rotation.set(.015*sin(t*.7),-.17+.05*sin(t*.55)+.5*o,.1*o)}
  else{g.position.set(3.6*o,y+sin(t*.9)*.018-.3*o,1.6*o);g.rotation.set(.015*sin(t*.7),-.17+.05*sin(t*.55)-1.15*o,-.16*o)}};
// perangkat keluar: ancang-ancang sedikit, lalu jatuh ke bawah / geser ke kiri
export const gone=(g,t,t1,dir='bawah')=>{const p=prog(t,t1,t1+.42);if(p>=1)g.visible=false;const e=p*p*(2.4*p-1.4);if(dir==='kiri'){g.position.x-=5*e;g.rotation.y+=.7*e}else{g.position.y-=5.6*e;g.rotation.x-=.5*e}};
// tiket pesanan: benda yang membawa penonton dari HP ke kasir
export const ticket=(x,y,s,r=0,a=1)=>{if(s<=.01||a<=0)return;X.save();X.globalAlpha=a;X.translate(x,y);X.rotate(r);X.scale(s,s);X.shadowColor='rgba(8,10,30,.4)';X.shadowBlur=46;X.shadowOffsetY=22;X.fillStyle='#fff';rr(X,-330,-150,660,300,40);X.fill();X.shadowColor='transparent';X.strokeStyle=C.orange;X.lineWidth=9;X.stroke();X.fillStyle=C.orange;rr(X,-330,-150,660,96,[40,40,0,0]);X.fill();txt(X,'MEJA 3',0,-99,60,'#fff',{al:'center',bl:'middle',f:'Lilita',w:400});PSN.map(i=>MENU[i]).forEach((m,j)=>{const i=PSN.length>1?j:.42;X.save();rr(X,-296+i*318,-30,96,96,20);X.clip();X.drawImage(FOOD[m[0]],-296+i*318,-30,96,96);X.restore();txt(X,'1x',-186+i*318,6,32,'#667085',{w:700});txt(X,m[1],-186+i*318,48,34,C.navy)});txt(X,rupiah(totalPesanan()),0,112,44,C.navy,{al:'center',bl:'middle'});X.restore()};
// ---------- lapisan 2D: 1 label atas, 1 caption. Titik & ukuran tetap
export const LY=232,CY=1478;
export const label=(s,t,a,ok)=>{const e=spring(t-a,1.5,10);if(e<=.02||!s)return;X.save();X.translate(W/2,LY);X.scale(e,e);X.font='700 40px Outfit';const q=X.measureText(s).width+(ok?150:92);X.fillStyle='rgba(16,20,46,.28)';rr(X,-q/2,-36,q,88,44);X.fill();X.fillStyle=ok?C.navy:'#fff';X.strokeStyle=ok?'#fff':C.navy;X.lineWidth=6;rr(X,-q/2,-44,q,88,44);X.fill();X.stroke();if(ok){X.fillStyle=C.orange;X.beginPath();X.arc(-q/2+52,0,25,0,7);X.fill();X.strokeStyle='#fff';X.lineWidth=7;X.lineCap=X.lineJoin='round';X.beginPath();X.moveTo(-q/2+41,1);X.lineTo(-q/2+49,10);X.lineTo(-q/2+64,-9);X.stroke()}txt(X,s,ok?32:0,2,40,ok?'#fff':C.navy,{al:'center',bl:'middle'});X.restore()};
export const bubble=(s,x,y,t,a,b=99)=>{const e=spring(t-a,1.4,9)*(1-inn(prog(t,b-.15,b)));if(e<=.02)return;const ls=s.split('\n');X.save();X.translate(x,y);X.scale(e,e);X.font='700 42px Outfit';const q=Math.max(...ls.map(l=>X.measureText(l).width))+76,h=ls.length*54+44;X.fillStyle='rgba(16,20,46,.2)';rr(X,-q/2,-h-22,q,h,32);X.fill();X.fillStyle='#fff';X.strokeStyle=C.navy;X.lineWidth=6;X.lineJoin='round';X.beginPath();X.roundRect(-q/2,-h-30,q,h,32);X.stroke();X.beginPath();X.moveTo(-22,-33);X.lineTo(0,2);X.lineTo(26,-33);X.stroke();X.fill();rr(X,-q/2,-h-30,q,h,32);X.fill();ls.forEach((l,i)=>txt(X,l,0,-h-30+22+27+i*54,42,C.navy,{al:'center',bl:'middle'}));X.restore()};
const CH=[];const susunCaption=KEY=>{for(const l of TM.lines){let g=[];const push=()=>{if(g.length)CH.push({id:l.id,s:g.map(q=>q.s).join(' '),g,a:g[0].a,b:g[g.length-1].b});g=[]};for(const a of l.words){const s=a.w.replace(/^order[.,]?$/,'ORDER').replace(/[.,]$/,''),z={s,a:a.s,b:a.e,k:KEY.test(s.replace('?',''))};if(g.length&&(g.map(q=>q.s).join(' ').length+s.length>18||g.length>=3))push();g.push(z);if(/[.,?]$/.test(a.w))push()}push()}}
export const caption=t=>{const i=CH.findIndex((c,i)=>t>=c.a-.05&&t<Math.min((CH[i+1]?.a??99)-.05,c.b+.3));if(i<0)return;const c=CH[i],q=t-c.a+.05,e=1+.13*Math.exp(-q*16)*cos(q*22)-(q<.05?.12:0);let z=98;X.save();X.translate(W/2,CY);X.scale(e,e);X.font=`400 ${z}px Lilita`;const sp=24,ws=c.g.map(a=>X.measureText(a.s).width),tot=ws.reduce((a,b)=>a+b,0)+sp*(ws.length-1);if(tot>850)X.scale(850/tot,850/tot);for(const p of[0,1]){let x=-tot/2;c.g.forEach((a,j)=>{if(!p){X.shadowColor='rgba(10,12,30,.35)';X.shadowOffsetY=9;X.lineJoin='round';X.lineWidth=26;X.strokeStyle=C.navy;X.textAlign='left';X.textBaseline='middle';X.strokeText(a.s,x,0);X.shadowColor='transparent'}else txt(X,a.s,x,0,z,a.k?C.yellow:'#fff',{bl:'middle',f:'Lilita',w:400});x+=ws[j]+sp})}X.restore()};
// benda jatuh lalu memantul: {on, y, b(pantulan)}
export const jatuh=(q,h)=>{const f=clamp(q/.3);return{on:q>0,y:h*(1-f*f),b:q>.3?Math.exp(-(q-.3)*10)*cos((q-.3)*27):0}};
// tulisan hook di atas layar. baris = [[teks,y,ukuran,warna],...]; hilang menjelang detik `akhir`
export const tulisHook=(t,baris,akhir)=>{const o=1-inn(prog(t,akhir-.32,akhir-.12));if(o<=0)return;X.save();X.globalAlpha=o;for(const[s,y,z,col]of baris){X.save();X.translate(W/2,y-60*(1-o));txt(X,s,0,0,z,col,{al:'center',bl:'middle',f:'Lilita',w:400,st:C.navy,sw:30});txt(X,s,0,0,z,col,{al:'center',bl:'middle',f:'Lilita',w:400});X.restore()}X.restore()};
// petunjuk bunyi untuk tools/audio.py: cue(nama, detik, keras, kiri-kanan). Nama bunyi: lihat BANK di tools/audio.py
const Q=[];export const cue=(n,t,g=1,p=0)=>Q.push([n,+t.toFixed(3),g,p]);
/* c: {nama: detik} titik potong; CK: [0,...,D+1] batas adegan; SC: fungsi per adegan t=>({dim,warm,ov}); LB: label atas [detik,teks,centang];
   WH: Set detik transisi geser; judul(t): tulisan hook; kunci: RegExp kata kuning; sebelum(t): atur ulang tiap frame; mute: [[a,b]] musik diam;
   musik: [jenis,dari,sampai,...] (nama titik di c/cut); cut: titik tambahan untuk musik; bunyi: {omzet,full,flut} ukuran bunyi khusus */
export function mainkan({c,CK,SC,LB=[],WH=new Set(),judul,kunci=/(?!)/,sebelum,mute=[],musik=[],cut={},bunyi={}}){
SET.sebelum=sebelum;susunCaption(kunci);if(CK.length!==SC.length+1)throw Error(`CK ${CK.length} harus = jumlah adegan ${SC.length} + 1`);for(let i=1;i<CK.length;i++)if(!(CK[i]>CK[i-1]))throw Error('urutan CK salah di adegan '+i);
const mk=(a,b)=>{const q=document.createElement('canvas');q.width=a;q.height=b;return[q,q.getContext('2d')]};const[tmp,tx]=mk(W,H),[sm2,sx]=mk(W/2,H/2),[AA,ax]=mk(W,H);
let lastTk=null;
function paint(i,t){reset(t);const r=SC[i](t)||{};if(w.tk!==lastTk){w.tabTex.redraw(x=>kasir(x,w.tk,LOGO));lastTk=w.tk}EC.render();X.filter='saturate(1.1) contrast(1.04)';X.drawImage(R.domElement,0,0);X.filter='none';
  if(r.warm){X.globalCompositeOperation='soft-light';X.fillStyle='rgba(255,190,110,.2)';X.fillRect(0,0,W,H);X.globalCompositeOperation='source-over'}
  if(r.dim){sx.drawImage(R.domElement,0,0,W/2,H/2);X.globalAlpha=r.dim*.85;X.filter='blur(5px)';X.drawImage(sm2,-12,-20,W+24,H+40);X.filter='none';X.globalAlpha=1;const g=X.createRadialGradient(W/2,H*.45,120,W/2,H*.45,H*.62);g.addColorStop(0,`rgba(20,26,58,${.28*r.dim})`);g.addColorStop(1,`rgba(20,26,58,${.62*r.dim})`);X.fillStyle=g;X.fillRect(0,0,W,H)}
  const v=X.createRadialGradient(W/2,H*.47,H*.36,W/2,H*.5,H*.7);v.addColorStop(0,'rgba(16,14,40,0)');v.addColorStop(1,'rgba(16,14,40,.2)');X.fillStyle=v;X.fillRect(0,0,W,H);
  if(phone.g.visible||pad.g.visible){R.setRenderTarget(null);R.clear();R.render(PS,pc);X.save();X.shadowColor='rgba(8,10,30,.42)';X.shadowBlur=70;X.shadowOffsetY=34;X.drawImage(R.domElement,0,0);X.restore()}
  r.ov?.()}
const idx=t=>{let i=0;while(i<SC.length-1&&t>=CK[i+1])i++;return i};
window.seek=t=>{X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;const h=.11,k=[...WH].find(q=>Math.abs(t-q)<h);
  if(k!==undefined){const p=mj((t-k+h)/(2*h)),i=CK.findIndex(q=>Math.abs(q-k)<1e-6),vel=1-Math.abs(p*2-1);paint(i-1,Math.min(t,k-.001));ax.drawImage(cv,0,0);paint(i,Math.max(t,k));tx.drawImage(cv,0,0);const n=10;for(let j=0;j<n;j++){X.globalAlpha=1/(j+1);const q=clamp(p+(j/(n-1)-.5)*.2*vel);X.drawImage(AA,-q*W,0);X.drawImage(tmp,(1-q)*W,0)}X.globalAlpha=1}
  else paint(idx(t),t);
  judul?.(t);let l=null;for(const q of LB)if(t>=q[0])l=q;if(l)label(l[1],t,l[0],l[2]);caption(t);return true};
window.CUES={...bunyi,mute,musik,cues:Q.sort((a,b)=>a[1]-b[1]),cut:{...c,...cut},D};
window.CK=CK;window.D=D;window.seek(0);window.READY=true;
if(!navigator.webdriver){const t0=performance.now();const f=()=>{window.seek(((performance.now()-t0)/1000+(+location.hash.slice(1)||0))%D);requestAnimationFrame(f)};f()}
}
