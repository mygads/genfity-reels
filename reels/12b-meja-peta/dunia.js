// DUNIA 12b: ruang peta tahun 1943, malam. Meja peta raksasa (atas meja y=.92, x +-.82, z -2.6..2.6), pesawatnya miniatur 50 cm di atas laut kertas.
// Pangkalan di ujung dekat penonton (z>.5), laut di tengah, daratan musuh di ujung jauh.
import {S,THREE,tex,rnd,PI,sin,cos,lerp,clamp,deru,hal,Asap,Titik,kerucut,tanah,surya} from '/film/sinema.js';
import {manusia,jala,tabung,elip,smin,kain} from '/film/manusia.js';
import {B,Susun,nyala,petak,fbm} from '/film/bahan.js';
import {T,G,bidang,sekaliG,jariB} from '/film/benda.js';
import {BT,lantai,tepi} from '/film/efek.js';
const max=Math.max,min=Math.min,abs=Math.abs,hyp=Math.hypot,RW=THREE.RepeatWrapping,V3=(...a)=>new THREE.Vector3(...a);
const MP=(g,m)=>{const x=new THREE.Mesh(g,m);x.castShadow=x.receiveShadow=true;return x},ke=g=>(S.add(g),g);
{const c=surya.shadow.camera;c.left=c.bottom=-3.4;c.right=c.top=3.4;c.updateProjectionMatrix()}
export const YM=.92,HM=.82,SK=.055,YP=YM+1.425*SK;
// ================= PESAWAT (hidung ke +z)
const pelat=petak(512,(u,v)=>{const a=u*6%1,b=v*4%1,d=min(a,1-a,b*.7,(1-b)*.7),g=hal(.0,.018,d),r=min(abs(a-.05),abs(a-.95)),k=((v*48)%1-.5),rv=r<.02&&abs(k)<.28?1:0,n=fbm(u*7,v*7,3,4),q=fbm(u*2.5,v*9,8,3),au=hal(.16,.34,n);const c=[lerp(108,176,au)*(.86+.3*q),lerp(112,174,au)*(.86+.3*q),lerp(78,164,au)*(.86+.3*q)].map(x=>x*(.55+.45*g));return[g*1.6+rv*.8+n*.15,c,.52-.16*au+.1*q]},{k:2.2,wrap:RW});
const mP=(x,y)=>{const o={};for(const k in pelat){o[k]=pelat[k].clone();o[k].wrapS=o[k].wrapT=RW;o[k].repeat.set(x,y);o[k].needsUpdate=true}return new THREE.MeshStandardMaterial({...o,roughness:1,metalness:.42,side:2})};
const SP=4.5,TB=t=>lerp(1.75,.85,t)*Math.sqrt(max(.0004,1-hal(.9,1,t)*.999)),YT=(x,z)=>{const t=min(1,abs(x)/SP),c=TB(t),s=clamp((z-.95)/(c/2),-1,1);return .17*lerp(1,.45,t)*Math.sqrt(1-s*s)*(.8+.35*s)+.1*t};
const RB=[[0,3.55],[.3,3.44],[.52,3.1],[.66,2.5],[.72,1.7],[.72,.2],[.62,-1.1],[.43,-2.4],[.24,-3.4],[.06,-3.85],[0,-3.87]],rB=z=>{for(let i=0;i<RB.length-1;i++)if(z<=RB[i][1]&&z>=RB[i+1][1])return lerp(RB[i][0],RB[i+1][0],(RB[i][1]-z)/(RB[i][1]-RB[i+1][1]));return 0};
const lubM=new THREE.MeshBasicMaterial({color:'#050505'}),merahM=new THREE.MeshStandardMaterial({color:'#e0261a',roughness:.55,emissive:'#7a0c06',emissiveIntensity:.5,side:2}),koyakM=new THREE.MeshStandardMaterial({color:'#3a3a34',roughness:.6,metalness:.6,side:2});
const koyakG=(()=>{const g=new THREE.CylinderGeometry(1,1.28,.5,18,1,true),p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>0){const k=1+.32*sin(i*2.7);p.setXYZ(i,p.getX(i)*k,.25+.35*abs(sin(i*1.9)),p.getZ(i)*k)}g.computeVertexNormals();return g})(),UP=V3(0,1,0);
const tempatW=(()=>{const r=rnd(77),a=[];while(a.length<22){const x=(r()-.5)*8.2,z=.95+(r()-.5)*1.25,t=abs(x)/SP;if(abs(x)<.85||abs(abs(x)-1.75)<.52||abs(z-.95)>TB(t)*.4)continue;if(a.some(q=>hyp(q[0]-x,q[2]-z)<.42))continue;a.push([x,YT(x,z),z,0,1,0])}return a})(),tempatB=(()=>{const r=rnd(41),a=[];while(a.length<12){const z=lerp(-3.1,-.15,r()),p=(r()-.5)*2.5,R=rB(z);const q=[R*sin(p),R*cos(p),z,sin(p),cos(p),0];if(a.some(o=>hyp(o[0]-q[0],o[1]-q[1],o[2]-q[2])<.40))continue;a.push(q)}return a})();
export const LUB=[...tempatW,...tempatB];
export const pesawat=(isi=1)=>{const g=G(),k=new Susun(),r=rnd(5);
 const bd=MP(new THREE.LatheGeometry(RB.map(([a,z])=>new THREE.Vector2(a,z)),56),mP(3,3));bd.rotation.x=PI/2;bd.rotation.order='YXZ';g.add(bd);
 g.add(MP(tabung((q,a)=>{const x=lerp(-SP,SP,q),t=abs(2*q-1),c=TB(t),s=cos(a);return[x,.17*lerp(1,.45,t)*sin(a)*(.8+.35*s)*(c/lerp(1.75,.85,t))+.1*t,.95+c/2*s]},90,40,{ru:1,rv:1}),mP(5,2)));
 g.add(MP(tabung((q,a)=>{const x=lerp(-1.65,1.65,q),t=abs(2*q-1),c=lerp(.95,.5,t)*Math.sqrt(max(.0004,1-hal(.86,1,t)*.999));return[x,.12+.05*sin(a),-3.25+c/2*cos(a)]},50,24),mP(2,1)));
 g.add(MP(tabung((q,a)=>{const c=lerp(1.25,.6,q)*Math.sqrt(max(.0004,1-hal(.82,1,q)*.999));return[.045*sin(a),.1+1.5*q,-3.2-.22*q+c/2*cos(a)]},40,24),mP(1.4,1)));
 // hidung dan kokpit kaca
 k.bola(B.kaca,.56,[0,.02,3.02],[1,1,1.12]);for(const a of[0,PI/3,-PI/3])k.cincin(B.besi,.57,.016,[0,.02,3.02],[0,0,0],{s:[1,1,1],n:40}).cincin(B.besi,.575,.013,[0,.02,3.04],[0,PI/2+a,0],{n:40});
 k.bola(B.kaca,.44,[0,.6,1.75],[.9,.75,1.7]);for(let i=0;i<4;i++)k.cincin(B.besi,.36-.03*abs(i-1.2),.014,[0,.6,1.3+i*.3],[0,0,0],{arc:PI});k.selang(B.besi,[[0,.74,1.0],[0,.94,1.5],[0,.94,2.0],[0,.68,2.45]],.013);
 // garis krem di ekor dan ujung sayap
 for(const s of[-1,1])k.kotak(B.cat,.02,.34,.42,[s*.062,1.15,-3.4],[-.14,0,0],{c:'#d9c79a',e:.004});
 // mesin
 g.kap=[];g.bal=[];for(const s of[-1,1]){const x=s*1.75;k.putar(B.cat,[[.0,-1.25],[.16,-1.1],[.34,-.5],[.42,.1],[.42,.62]],[x,-.02,1.4],[PI/2,0,0],{c:'#7b7d58'});
  for(let i=0;i<9;i++){const a=i/9*PI*2;for(let j=0;j<6;j++)k.pipa(B.logam,.082,.082,.012,[x+(.17+j*.032)*sin(a),-.02+(.17+j*.032)*cos(a),2.2],[0,0,-a],{c:'#c9ccd2',n:14});k.pipa(B.besi,.06,.06,.24,[x+.25*sin(a),-.02+.25*cos(a),2.2],[0,0,-a],{c:'#7a6a5a',n:12}).pipa(B.logam,.009,.009,.3,[x+.2*sin(a+.2),-.02+.2*cos(a+.2),2.3],[.5,0,-a-.2],{c:'#c98d4a',n:6})}
  k.bola(B.logam,.15,[x,-.02,2.28],[1,1,.9],{c:'#8d9096'}).pipa(B.logam,.03,.03,.5,[x,-.02,2.5],[PI/2,0,0]).pipa(B.besi,.035,.05,.4,[x+s*.36,-.26,1.6],[PI/2,0,0],{c:'#5a3b2a'});
  const c=G(),q=new Susun();q.putar(B.cat,[[.43,0],[.455,.1],[.45,.5],[.38,.62],[.35,.6],[.41,.48],[.42,.02],[.43,0]],[0,0,0],[PI/2,0,0],{c:'#8a8c62',n:44});for(let i=0;i<14;i++)q.bola(B.logam,.012,[.457*sin(i/14*2*PI),.457*cos(i/14*2*PI),.1]);c.add(q.jadi());c.position.set(x,-.02,2.0);g.add(c);g.kap.push(c);
  const b=G(),h=new Susun();h.putar(B.cat,[[.0,.2],[.05,.17],[.09,.06],[.1,0],[0,0]],[0,0,0],[PI/2,0,0],{c:'#d8a02a'});for(let i=0;i<3;i++){const a=i/3*PI*2;h.kotak(B.besi,.11,.72,.022,[.42*sin(a),.42*cos(a),.03],[0,.35,-a],{c:'#23252b',e:.01}).kotak(B.cat,.1,.1,.024,[.8*sin(a),.8*cos(a),.03],[0,.35,-a],{c:'#e0a92c',e:.01})}b.add(h.jadi());b.position.set(x,-.02,2.72);g.add(b);g.bal.push(b);
  // roda
  k.pipa(B.logam,.045,.045,1.0,[x,-.62,1.55],[.12,0,0]).pipa(B.logam,.028,.028,.7,[x,-.6,1.2],[-.6,0,0]).cincin(B.plastik,.235,.11,[x,-1.08,1.6],[0,PI/2,0],{c:'#16171b',m:14}).pipa(B.logam,.15,.15,.1,[x,-1.08,1.6],[0,0,PI/2])}
 k.pipa(B.logam,.03,.03,.7,[0,-.55,-3.0],[.2,0,0]).cincin(B.plastik,.12,.06,[0,-.92,-3.05],[0,PI/2,0],{c:'#16171b'});
 g.add(k.jadi());
 // lubang dan titik merah
 const L=G(),K=[];LUB.forEach((q,i)=>{const s=.062+.04*r(),n=V3(q[3],q[4],q[5]),Q=new THREE.Quaternion().setFromUnitVectors(UP,n),d=new THREE.Mesh(sekaliG('ling',()=>new THREE.CircleGeometry(1,18).rotateX(-PI/2)),lubM),e=new THREE.Mesh(koyakG,koyakM);for(const[m,z,h]of[[d,s*1.25,.008],[e,s,.004]]){m.quaternion.copy(Q);m.scale.setScalar(z);m.position.set(q[0],q[1],q[2]).addScaledVector(n,h);L.add(m)}
  const m=new THREE.Mesh(sekaliG('titik',()=>new THREE.CylinderGeometry(1,1,.12,26)),merahM);m.quaternion.copy(Q);m.position.set(q[0],q[1],q[2]).addScaledVector(n,.03);m.visible=false;g.add(m);K.push(m)});g.add(L);g.lub=L;g.titik=(f)=>K.forEach((m,i)=>{const u=f(i);m.visible=u>.01;m.scale.set(.15*u,.3,.15*u)});
 return g};
export {YT,rB};
const salin=()=>{const p=ke(P1.clone(true)),c=p.children;p.bal=P1.bal.map(b=>c[P1.children.indexOf(b)]);p.lub=c[P1.children.indexOf(P1.lub)];p.scale.setScalar(SK);return p};
export const P1=ke(pesawat());P1.scale.setScalar(SK);export const P2=salin(),P3=salin(),J1=salin(),J2=salin(),J3=salin();for(const p of[J1,J2,J3])p.lub.visible=false;
export const putarBal=(p,t,v=30)=>p.bal.forEach((b,i)=>b.rotation.z=t*v+i);
// baja sayap: mengikuti lengkung sayap, jadi rapat. Dan baja mesin: selubung yang pas di kap mesin
const baja=()=>tepi(new THREE.MeshPhysicalMaterial({color:'#8f99a6',metalness:.8,roughness:.46,clearcoat:.15}),{warna:'#ffe0b0',kuat:.35});const BJ=baja();
export const bajaS=[-1,1].map(s=>{const g=G(),b=new THREE.BoxGeometry(1.5,1,.95,24,1,14),p=b.attributes.position,cx=s*2.98,cz=.93;for(let i=0;i<p.count;i++){const x=p.getX(i)+cx,z=p.getZ(i)*(1-.10*(abs(x)-2.2))+cz;p.setXYZ(i,x-cx,YT(x,z)+(p.getY(i)>0?.075:-.03),z-cz)}b.computeVertexNormals();g.add(MP(b,BJ));const k=new Susun();for(let i=0;i<6;i++)for(const e of[-.38,.38]){const x=cx-.62+i*.25,z=cz+e*(1-.10*(abs(x)-2.2));k.bola(B.logam,.034,[x-cx,YT(x,z)+.08,z-cz],[1,.6,1],{c:'#eef1f5',n:10,m:8})}g.add(k.jadi());g.tempat=[cx,0,cz];g.position.set(...g.tempat);P1.add(g);return g});
export const bajaM=[-1,1].map(s=>{const g=G(),k=new Susun();g.add(MP(new THREE.LatheGeometry([[.47,-.95],[.505,-.9],[.52,0],[.515,.45],[.45,.68],[.40,.68],[.455,.44],[.46,0]].map(q=>new THREE.Vector2(...q)),48).rotateX(PI/2),(()=>{const m=BJ.clone();m.side=2;m.onBeforeCompile=BJ.onBeforeCompile;m.customProgramCacheKey=BJ.customProgramCacheKey;return m})()));for(const z of[-.8,0,.4])for(let i=0;i<14;i++){const a=i/14*PI*2;k.bola(B.logam,.03,[.52*sin(a),.52*cos(a),z],1,{c:'#eef1f5',n:8,m:6})}g.add(k.jadi());g.tempat=[s*1.75,-.02,2.02];g.position.set(...g.tempat);P1.add(g);return g});
// lingkaran penanda mesin (mendatar, terlihat dari atas dan dari depan)
export const lingM=new THREE.MeshBasicMaterial({color:'#ff7a1c',transparent:true,depthWrite:false});
export const ling=[-1,1].map(s=>{const m=new THREE.Mesh(new THREE.TorusGeometry(.95,.06,10,64).rotateX(PI/2),lingM);m.position.set(s*1.75,.55,1.75);P1.add(m);return m});
// ================= PETA: satu lembar kertas, bagian lautnya bergelombang
const W2=1024,L2=3200,zP=z=>(z+2.6)/5.2*L2,xP=x=>(x+HM)/(2*HM)*W2;
const pant=x=>zP(.42)+46*sin(x/120)+26*sin(x/47+1)+90*deru(x/210,3,5),jauh=x=>zP(-1.72)+60*sin(x/160+2)+30*sin(x/52)+80*deru(x/190,8,2);
export const siluet=(x,a,b,s)=>{x.save();x.translate(a,b);x.scale(s,s);x.beginPath();x.moveTo(0,3.55);x.bezierCurveTo(.6,3.4,.74,2.6,.72,1.82);for(const[p,q]of[[1.3,1.8],[1.3,2.7],[2.2,2.7],[2.2,1.72],[4.4,1.38],[4.5,.95],[4.4,.53],[.72,.1],[.45,-2.4],[.36,-2.8],[1.6,-3.0],[1.6,-3.5],[.1,-3.75]])x.lineTo(p,q);x.lineTo(-.1,-3.75);for(const[p,q]of[[1.6,-3.5],[1.6,-3.0],[.36,-2.8],[.45,-2.4],[.72,.1],[4.4,.53],[4.5,.95],[4.4,1.38],[2.2,1.72],[2.2,2.7],[1.3,2.7],[1.3,1.8],[.72,1.82]])x.lineTo(-p,q);x.bezierCurveTo(-.74,2.6,-.6,3.4,0,3.55);x.closePath();x.restore()};
export const SLOT=[[-.28,2.05],[.28,1.45],[-.28,.85],[.28,2.05],[-.28,1.45],[.28,.85]];      // 0-2 terisi (P2,P1,P3), 3-5 kosong
export const petaT=tex(W2,L2,x=>{const r=rnd(4);let g=x.createLinearGradient(0,0,0,L2);g.addColorStop(0,'#2d7f86');g.addColorStop(.5,'#2a6f82');g.addColorStop(1,'#3b9298');x.fillStyle=g;x.fillRect(0,0,W2,L2);
 const darat=(f,at,c1,c2)=>{for(const[o,c]of[[34,'rgba(190,226,214,.35)'],[17,'rgba(214,234,214,.5)'],[0,c1]]){x.fillStyle=c;x.beginPath();x.moveTo(-9,at?-9:L2+9);for(let i=-9;i<=W2+9;i+=6)x.lineTo(i,f(i)+(at?o:-o));x.lineTo(W2+9,at?-9:L2+9);x.fill()}x.strokeStyle=c2;x.lineWidth=5;x.beginPath();for(let i=-9;i<=W2+9;i+=6)x.lineTo(i,f(i));x.stroke()};
 darat(pant,0,'#d9c690','#6d5a34');darat(jauh,1,'#c9a878','#6d4a34');
 for(let i=0;i<46;i++){const a=r()*W2,b=zP(.62)+r()*(L2-zP(.62));x.strokeStyle='rgba(120,112,60,.22)';x.lineWidth=3;for(let j=0;j<4;j++){x.beginPath();x.ellipse(a,b,20+j*17,12+j*11,r(),0,7);x.stroke()}}
 x.strokeStyle='rgba(20,50,60,.30)';x.lineWidth=2.5;for(let i=1;i<6;i++){x.beginPath();x.moveTo(i*W2/6,0);x.lineTo(i*W2/6,L2);x.stroke()}for(let i=1;i<19;i++){x.beginPath();x.moveTo(0,i*L2/19);x.lineTo(W2,i*L2/19);x.stroke()}
 // landasan dan tempat parkir
 x.fillStyle='#8d8672';x.fillRect(xP(-.60),zP(.62),xP(.60)-xP(-.60),zP(2.45)-zP(.62));x.strokeStyle='#efe6c8';x.lineWidth=6;x.strokeRect(xP(-.58),zP(.64),xP(.58)-xP(-.58),zP(2.43)-zP(.64));x.setLineDash([34,26]);x.beginPath();x.moveTo(W2/2,zP(.7));x.lineTo(W2/2,zP(2.4));x.stroke();x.setLineDash([]);
 x.setLineDash([16,11]);SLOT.forEach(([a,b])=>{x.save();x.translate(xP(a),zP(b));x.scale(W2/(2*HM)*SK,L2/5.2*SK);siluet(x,0,0,1);x.restore();x.lineWidth=6;x.strokeStyle='#fff6dc';x.stroke()});x.setLineDash([]);
 // rute
 x.strokeStyle='#c8321e';x.lineWidth=7;x.setLineDash([30,20]);for(const a of[-.28,.28]){x.beginPath();x.moveTo(xP(a*.7),zP(-2.1));x.quadraticCurveTo(xP(a*2.0),zP(-.6),xP(a),zP(.6));x.stroke()}x.setLineDash([]);
 const tl=(s,a,b,z,c)=>{x.save();x.translate(xP(a),zP(b));T(x,s,0,0,z,c);x.restore()};tl('PANGKALAN',0,2.52,50,'#4d3a1c');tl('DAERAH MUSUH',0,-2.25,74,'#6b2418');
 x.globalAlpha=.10;for(let i=0;i<14000;i++){x.fillStyle=i%2?'#fff':'#1c1408';x.fillRect(r()*W2,r()*L2,3,3)}x.globalAlpha=1;
 // bekas lipatan
 for(let i=1;i<5;i++){const y=i*L2/5,q=x.createLinearGradient(0,y-16,0,y+16);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(.48,'rgba(20,14,6,.25)');q.addColorStop(.52,'rgba(255,250,230,.35)');q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,y-16,W2,32)}});
petaT.anisotropy=16;
export const peta=(()=>{const g=new THREE.PlaneGeometry(2*HM,5.2,70,240);g.rotateX(-PI/2);const m=MP(g,new THREE.MeshPhysicalMaterial({map:petaT,roughness:.74,sheen:.25,normalMap:B.kertas.normalMap,normalScale:new THREE.Vector2(.5,.5)}));m.position.y=YM;m.castShadow=false;ke(m);const p=g.attributes.position,X0=[],Z0=[],K=[];for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);X0.push(x);Z0.push(z);K.push(hal(.28,-.05,z)*hal(-1.62,-1.25,z)*hal(HM,HM-.1,abs(x)))}
 m.tinggi=(x,z,t,k)=>.020*k*(sin(z*9.5+t*2.1+1.6*sin(x*2.6+t*.4))+.55*sin(x*8.2-z*5.1+t*1.6)+.35*sin(z*21+x*9-t*2.7));
 m.set=(t,k=1,R=[])=>{for(let i=0;i<p.count;i++){let h=.0;if(K[i]>0){h=(m.tinggi(X0[i],Z0[i],t,k)+.02*k)*K[i];for(const[a,b,s]of R){const q=t-s;if(q>0&&q<2.6){const d=hyp(X0[i]-a,Z0[i]-b);h+=.05*sin((d-q*.42)*40)*Math.exp(-(((d-q*.42)/.09)**2))*(1-q/2.6)-.10*Math.exp(-((d/.13)**2))*Math.exp(-q*2.2)}}}p.setY(i,h)}p.needsUpdate=true;g.computeVertexNormals()};return m})();
// ================= AWAN KAPAS digantung benang
const kapasM=new THREE.MeshPhysicalMaterial({color:'#f6f1e8',roughness:1,sheen:1,sheenRoughness:.8,sheenColor:new THREE.Color('#ffffff')});
const kapasG=[0,1,2].map(n=>{const r=rnd(n+9),b=Array.from({length:7},(_,i)=>[(i-3)*.046,.02*r()+.028*(1-abs(i-3)/3),(r()-.5)*.05,.04+.035*(1-abs(i-3)/3.4)]);return jala((x,y,z)=>{let d=9;for(const q of b)d=smin(d,hyp(x-q[0],y-q[1],z-q[2])-q[3],.03);return d+.009*deru(x*34,y*34,z*34)+.005*deru(x*90,y*90,z*90)},[-.25,-.1,-.13],[.25,.14,.13],.0075)});
export const awan=[[-.52,1.50,-.95,1.5],[.55,1.38,-1.25,1.7],[-.60,1.30,.05,1.15],[.62,1.46,-.25,1.2],[-.42,1.86,-1.9,1.3]].map(([x,y,z,s],i)=>{const g=G(),m=MP(kapasG[i%3],kapasM);m.scale.set(s,s*.9,s);g.add(m);for(const e of[-.09,.09]){const b=new THREE.Mesh(sekaliG('benang',()=>new THREE.CylinderGeometry(.0008,.0008,2.2,5).translate(0,1.1,0)),new THREE.MeshBasicMaterial({color:'#8a7a60'}));b.position.x=e*s;g.add(b)}g.position.set(x,y,z);g.d=[x,y,z];return ke(g)});
const flakM=new THREE.MeshStandardMaterial({color:'#2c2927',roughness:1});export const flak=Array.from({length:5},(_,i)=>{const m=MP(kapasG[i%3],flakM);m.scale.setScalar(.5);return ke(m)});
export const asap=new Asap(70,'#3a3634'),putih=new Asap(40,'#efe6d8'),api=new Titik(24,[7,2.4,.5],.011);
// ================= RUANGAN
lantai(B.kayuTua,34);
{const k=new Susun(),r=rnd(3);
 // meja: bingkai dan kaki
 k.kotak(B.kayuTua,2*HM+.16,.12,5.36,[0,YM-.085,0],[0,0,0],{k:.8});for(const s of[-1,1]){k.kotak(B.kayuHalus,.09,.05,5.38,[s*(HM+.045),YM-.005,0],[0,0,0],{e:.018,k:.8}).kotak(B.kayuHalus,2*HM+.18,.05,.09,[0,YM-.005,s*2.645],[0,0,0],{e:.018,k:.8});for(const z of[-2.3,-.2,2.3])k.kotak(B.kayuTua,.13,.8,.13,[s*.70,.42,z],[0,0,0],{e:.015}).kotak(B.kayuTua,.17,.06,.17,[s*.70,.03,z])}
 k.kotak(B.kayuTua,1.4,.08,.08,[0,.22,2.3]).kotak(B.kayuTua,.08,.08,4.6,[0,.22,0]);
 // dinding: papan bawah, cat hijau tua di atas
 for(let i=0;i<14;i++)k.kotak(B.kayuTua,.54,1.15,.05,[-3.5+i*.54,.575,-4.8],[0,0,0],{e:.01,k:.7});k.kotak(B.tembok,7.6,2.8,.1,[0,2.5,-4.88],[0,0,0],{c:'#6f8674',k:.5}).kotak(B.kayuHalus,7.6,.09,.09,[0,1.19,-4.8]);
 for(const s of[-1,1]){k.kotak(B.tembok,.1,3.8,14,[s*3.1,1.9,1.8],[0,0,0],{c:'#6f8674',k:.5});for(let i=0;i<24;i++)k.kotak(B.kayuTua,.05,1.15,.54,[s*3.05,.575,-4.5+i*.54],[0,0,0],{e:.01,k:.7})}
 for(let i=0;i<6;i++)k.kotak(B.kayuTua,6.4,.2,.16,[0,3.72,-4+i*1.9],[0,0,0],{k:.6});k.kotak(B.tembok,6.6,.05,14,[0,3.85,1.8],[0,0,0],{c:'#8d8570'});
 // meja radio di dinding belakang
 k.kotak(B.kayu,1.5,.05,.55,[1.95,.80,-4.45]).kotak(B.kayuTua,.06,.8,.5,[1.28,.4,-4.45]).kotak(B.kayuTua,.06,.8,.5,[2.62,.4,-4.45]);k.kotak(B.cat,.62,.46,.34,[1.75,1.06,-4.5],[0,0,0],{c:'#4c5644',e:.02}).kotak(B.cat,.42,.36,.3,[2.35,1.01,-4.5],[0,0,0],{c:'#5a5c48',e:.02});for(let i=0;i<5;i++)k.pipa(B.logam,.032,.032,.03,[1.53+i*.11,.95,-4.32],[PI/2,0,0]);for(const x of[1.6,1.9])k.cincin(B.emas,.075,.01,[x,1.14,-4.325],[0,0,0]);
 // lemari arsip dan gulungan peta
 k.kotak(B.cat,.7,1.35,.5,[-2.45,.675,-4.45],[0,0,0],{c:'#58644f',e:.015});for(let i=0;i<4;i++)k.kotak(B.cat,.62,.28,.02,[-2.45,.22+i*.32,-4.19],[0,0,0],{c:'#66735b',e:.006}).kotak(B.logam,.16,.03,.03,[-2.45,.25+i*.32,-4.165]);for(let i=0;i<6;i++)k.pipa(B.kertas,.035,.035,.85,[-2.7+i*.1,1.42+(i%2)*.05,-4.45],[PI/2+.04*i,0,.1*i],{c:'#e8dcbc'});
 // cangkir, asbak, pensil, map di tepi meja
 k.putar(B.keramik,[[0,0],[.03,0],[.036,.06],[.032,.06],[.027,.008],[0,.008]],[-.70,YM+.002,2.36],[0,0,0],{c:'#efe7d4'}).pipa(B.makanan,.031,.031,.003,[-.70,YM+.05,2.36],[0,0,0],{c:'#3a1f10'}).cincin(B.keramik,.018,.005,[-.742,YM+.032,2.36],[0,0,0],{c:'#efe7d4'});
 for(const[x,z,a,c]of[[.69,2.2,.5,'#d8a02a'],[.72,2.3,.9,'#b8382a'],[-.7,.62,2.2,'#d8a02a']])k.pipa(B.cat,.0045,.0045,.17,[x,YM+.006,z],[PI/2,a,0],{c,n:6});
 k.kotak(B.kertas,.2,.012,.28,[.68,YM+.008,.62],[0,.2,0],{c:'#c8a46a'}).kotak(B.kertas,.18,.006,.26,[.69,YM+.017,.61],[0,.1,0],{c:'#f1ead6'});
 ke(k.jadi());
 // peta dinding dan papan tulis
 const pd=tex(1100,760,x=>{x.fillStyle='#d9c99c';x.fillRect(0,0,1100,760);x.fillStyle='#7fa7a4';x.fillRect(30,30,1040,700);x.fillStyle='#cdb27c';for(const[a,b,c,d]of[[260,250,170,150],[330,470,120,170],[790,280,250,190],[880,560,180,130]]){x.beginPath();for(let i=0;i<=60;i++){const q=i/60*PI*2,m=1+.28*deru(cos(q)*2+a,sin(q)*2+b,3);x.lineTo(a+c*cos(q)*m,b+d*sin(q)*m)}x.fill()}x.strokeStyle='#b8301e';x.lineWidth=7;x.setLineDash([22,14]);for(let i=0;i<4;i++){x.beginPath();x.moveTo(320+i*20,300+i*70);x.quadraticCurveTo(560,150+i*110,800,260+i*70);x.stroke()}});
 S.add(bidang(2.9,2.0,new THREE.MeshStandardMaterial({map:pd,roughness:.9}),[-.35,2.35,-4.80]));
}
// lampu gantung hijau, dua buah di atas meja
export const lampu=[-1.3,1.45].map(z=>{const g=G(),k=new Susun();k.putar(B.cat,[[.03,.20],[.07,.19],[.12,.13],[.30,.0],[.305,-.012],[.292,-.004],[.11,.115],[.03,.17]],[0,0,0],[0,0,0],{c:'#1f6b4c',n:48}).pipa(B.besi,.008,.008,1.4,[0,.9,0],[0,0,0],{n:8});g.add(k.jadi());const b=new THREE.Mesh(new THREE.SphereGeometry(.055,20,14),nyala('#ffd9a0',5));b.position.y=.03;g.add(b);const c=kerucut(.26,.95,1.35,'#ffd6a0',.10);{const u=c.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setY(i,.01+.98*u.getY(i))}S.remove(c);g.add(c);g.position.set(0,2.62,z);return ke(g)});
export const depan=ke(G());{const k=new Susun(),z=5.2;k.kotak(B.tembok,6.6,3.8,.1,[0,1.9,z],[0,0,0],{c:'#6f8674',k:.5});for(let i=0;i<13;i++)k.kotak(B.kayuTua,.5,1.15,.05,[-3.1+i*.52,.575,z-.08],[0,0,0],{e:.01,k:.7});k.kotak(B.kayuHalus,6.4,.09,.09,[0,1.19,z-.09]);
 for(const x of[-1.15,1.15]){k.kotak(B.kayuTua,1.02,1.5,.08,[x,2.2,z-.08],[0,0,0],{e:.012});for(const y of[1.97,2.43])k.kotak(B.kayu,.92,.04,.05,[x,y,z-.135]);k.kotak(B.kayu,.04,1.4,.05,[x,2.2,z-.135]);for(const e of[-1,1])for(let i=0;i<4;i++)k.pipa(BT.kainTipis,.055,.06,1.75,[x+e*(.50+i*.075),2.2,z-.17],[0,0,0],{c:'#4a3a2c',n:14});k.pipa(B.emas,.018,.018,1.7,[x,3.1,z-.17],[0,0,PI/2])}
 k.pipa(B.kayuHalus,.21,.21,.06,[0,2.62,z-.09],[PI/2,0,0],{n:48}).pipa(B.kertas,.18,.18,.01,[0,2.62,z-.125],[PI/2,0,0],{c:'#efe6cc',n:48}).kotak(B.besi,.012,.13,.008,[.03,2.665,z-.135],[0,0,.6]).kotak(B.besi,.016,.09,.008,[-.035,2.64,z-.135],[0,0,-1.1]);for(let i=0;i<12;i++)k.kotak(B.besi,.008,.026,.006,[.155*sin(i/6*PI),2.62+.155*cos(i/6*PI),z-.133],[0,0,-i/6*PI],{e:0});
 depan.add(k.jadi());for(const x of[-1.15,1.15])depan.add(bidang(.92,1.4,new THREE.MeshBasicMaterial({map:tex(256,384,x=>{const g=x.createLinearGradient(0,0,0,384);g.addColorStop(0,'#16264e');g.addColorStop(1,'#3d6190');x.fillStyle=g;x.fillRect(0,0,256,384);x.fillStyle='#dfe8ff';const r=rnd(5);for(let i=0;i<26;i++)x.fillRect(r()*256,r()*230,2,2)})}),[x,2.2,z-.125],[0,PI,0]))}
// ================= ORANG
const O=o=>{const p=manusia(o);S.add(p.root);return p};
export const wald=O({gaya:'rapi',rambut:'#33241b',baju:'#e9e4d6',celana:'#3a3e48',kerah:1,kancing:1,kulit:'#e8bf9c',kacamata:1,seed:52,alisTebal:.0085,tinggi:1}),
 perwira=O({gaya:'rapi',baju:'#6f6a45',celana:'#55512f',kerah:1,kancing:1,kumis:1,rambut:'#5b3a22',kulit:'#dda37c',seed:28,tinggi:1.05,gemuk:1.12,alisTebal:.009}),
 operator=O({gaya:'bob',rambut:'#7a3f22',baju:'#4f6484',celana:'#33415c',rok:'#33415c',kerah:1,kancing:1,kulit:'#ecc5a4',lembut:1,hidung:.84,mataBesar:1.18,seed:61,tinggi:.95}),
 radio=O({gaya:'pendek',rambut:'#2a1c14',baju:'#5a6a7e',celana:'#39455a',kerah:1,kulit:'#c98f68',seed:19,tinggi:1});
{// rompi dan dasi Wald
 const K=kain({warna:'#59483a',garis:'#64523f'}),D=kain({warna:'#7a2430',garis:'#8f3340'});
 const TR=[[-.1,.15,.108],[0,.152,.112],[.1,.157,.116],[.22,.17,.12],[.33,.184,.12],[.41,.188,.108],[.465,.15,.088]],w=y=>{let i=0;while(i<TR.length-2&&y>TR[i+1][0])i++;const a=TR[i],b=TR[i+1],p=(y-a[0])/(b[0]-a[0]);return[lerp(a[1],b[1],p),lerp(a[2],b[2],p)]};
 wald.tor.add(MP(tabung((q,a)=>{const y=lerp(-.09,.45,q),[p,d]=w(y),v=.05+.85*hal(.16,.45,y),A=lerp(v,PI*2-v,a/(PI*2)),c=cos(A),s=sin(A),e=.82,L=hal(.33,.45,y);return[(p+.013-.035*L)*Math.sign(s)*abs(s)**e,y+.055*L,(d+.013)*Math.sign(c)*abs(c)**e+.006]},40,60,{ru:3,rv:2}),K));
 wald.tor.add(MP(tabung((q,a)=>{const y=lerp(.12,.49,q),[p,d]=w(min(y,.46)),b=q>.93?.021:lerp(.034,.017,q/.93);return[b*sin(a),y,d+.012+.008*cos(a)-(y>.46?.0:0)]},20,16),D));}
{// topi, tanda pangkat, dan pita perwira
 const k=new Susun();k.putar(B.polos,[[.168,.335],[.176,.40],[.208,.432],[.203,.452],[.125,.492],[0,.498]],[0,0,-.02],[-.05,0,0],{c:'#5f5a3a',n:48}).cincin(B.polos,.176,.013,[0,.352,-.035],[PI/2-.05,0,0],{c:'#3a3522',n:48,s:[1,1,2.4]}).bola(B.emas,.024,[0,.405,.158],[1,1.1,.5],{c:'#e8b84a'});perwira.kep.add(k.jadi());
 const vz=MP(tabung((q,a)=>{const A=lerp(-1.05,1.05,a/(PI*2)),r=.172+.075*q*cos(A*.9);return[r*sin(A),.338-.05*q*q-.012*q,r*cos(A)-.03]},8,30),new THREE.MeshPhysicalMaterial({color:'#17130f',roughness:.2,clearcoat:1,side:2}));perwira.kep.add(vz);
 const m=new Susun();for(const s of[-1,1])m.kotak(B.polos,.09,.012,.05,[s*.135,.462,0],[0,0,-s*.42],{c:'#3a3522'}).bola(B.emas,.011,[s*.135,.472,0],[1,.6,1],{c:'#e8b84a'});['#b8302a','#e8c04a','#2f5f9a','#3f8a5a'].forEach((c,i)=>m.kotak(B.polos,.022,.018,.006,[.062+(i%2)*.0+i*.023,.345,.136-.006*i],[0,.28,0],{c}));perwira.tor.add(m.jadi())}
{const k=new Susun();k.cincin(B.besi,.186,.008,[0,.245,-.02],[0,0,0],{arc:PI,n:40});for(const s of[-1,1])k.pipa(B.plastik,.042,.042,.035,[s*.185,.19,-.018],[0,0,PI/2],{c:'#1c1a1a'});operator.kep.add(k.jadi());const j=k;radio.kep.add(operator.kep.children.at(-1).clone(true))}
// tongkat panjang operator untuk mendorong penanda
export const tongkat=(()=>{const k=new Susun();k.pipa(B.kayuHalus,.008,.008,1.3,[0,0,.65],[PI/2,0,0],{n:10}).kotak(B.kayuHalus,.16,.03,.014,[0,-.006,1.3],[0,0,0],{e:.004});return ke(k.jadi())})();
export const penanda=[['#c8321e',-.35],['#e8b02a',.1],['#c8321e',.42]].map(([c,x])=>{const k=new Susun();k.kotak(B.cat,.09,.03,.06,[0,.015,0],[0,0,0],{c,e:.005}).pipa(B.kayu,.003,.003,.1,[0,.08,0]).kotak(B.cat,.055,.035,.003,[.028,.112,0],[0,0,0],{c:'#f3ead0',e:0});const g=ke(k.jadi());g.position.set(x,YM,-2.05);return g});
export const buku=(()=>{const k=new Susun();[['#7a2a24',.30,.24,.05,.05],['#2f4f6a',.27,.21,.05,-.09]].forEach(([c,a,b,h,q],i)=>{const y=i*.057;k.kotak(B.kain||B.cat,a,.006,b,[0,y+.003,0],[0,q,0],{c,e:.002}).kotak(B.kertas,a-.014,h-.004,b-.014,[0,y+.028,0],[0,q,0],{c:'#efe4c8',e:.002}).kotak(B.cat,a,.006,b,[0,y+.054,0],[0,q,0],{c,e:.002})});const g=ke(k.jadi());g.position.set(0,YM+.001,2.10);return g})();
export const jariW=jariB('#e8bf9c','#e9e4d6');
