// BAGIAN 2 video 12b: peta jalan yang digelar di meja yang sama, dua warung berdiri seperti buku pop-up, orangnya hidup setinggi 33 cm.
// Satuan di dalam warung = meter orang biasa, lalu dikecilkan MK. ke() mengubah titik warung menjadi titik meja.
import {S,THREE,tex,rnd,PI,sin,cos,lerp,clamp,hal,deru} from '/film/sinema.js';
import {manusia,jala,elip,smin,lin,camp} from '/film/manusia.js';
import {B,Susun} from '/film/bahan.js';
import {T,G,bidang,sekaliG,bohlam,kerupuk,hp,INK,MR,HJ} from '/film/benda.js';
import {YM,HM} from './dunia.js';
const MP=(g,m)=>{const x=new THREE.Mesh(g,m);x.castShadow=x.receiveShadow=true;return x},taruhS=g=>(S.add(g),g),hyp=Math.hypot;
export const MK=.2,WK=[-.40,1.15],WS=[.42,1.15];                                     // pusat warung Pak Kumis dan warung sebelah
export const kd=(W,x,y,z)=>[W[0]+x*MK,YM+.004+y*MK,W[1]+z*MK];
// ================= PETA JALAN (digelar dari gulungan)
const W2=1024,L2=3200,zP=z=>(z+2.6)/5.2*L2,xP=x=>(x+HM)/(2*HM)*W2;
const jalanT=tex(W2,L2,x=>{const r=rnd(8);x.fillStyle='#cfd9b4';x.fillRect(0,0,W2,L2);
 for(let i=0;i<60;i++){x.fillStyle=['#bccb9c','#d9dfbd','#c3d0a6'][i%3];x.beginPath();x.ellipse(r()*W2,r()*L2,60+r()*90,40+r()*70,r()*3,0,7);x.fill()}
 // blok rumah di kejauhan
 for(let j=0;j<7;j++)for(let i=0;i<4;i++){const a=30+i*252,b=60+j*250;if(b>zP(.35)-230)continue;x.fillStyle='#e9dcc0';x.fillRect(a,b,215,200);for(let k=0;k<4;k++){x.fillStyle=['#c9785a','#b9905e','#8fa3a8','#c79a6a'][(i+j+k)%4];x.fillRect(a+14+(k%2)*100,b+14+(k>>1)*92,86,78);x.strokeStyle='rgba(70,40,20,.5)';x.lineWidth=3;x.strokeRect(a+14+(k%2)*100,b+14+(k>>1)*92,86,78)}}
 // trotoar dan jalan di depan warung
 x.fillStyle='#d8cdb6';x.fillRect(0,zP(.72),W2,zP(1.56)-zP(.72));x.strokeStyle='rgba(110,90,60,.35)';x.lineWidth=2;for(let i=0;i<26;i++){x.beginPath();x.moveTo(i*42,zP(.72));x.lineTo(i*42,zP(1.56));x.stroke()}for(let i=0;i<14;i++){x.beginPath();x.moveTo(0,zP(.72)+i*40);x.lineTo(W2,zP(.72)+i*40);x.stroke()}
 x.fillStyle='#5f6468';x.fillRect(0,zP(1.62),W2,zP(2.12)-zP(1.62));x.fillStyle='#efe6d0';x.fillRect(0,zP(1.56),W2,zP(1.62)-zP(1.56));for(let i=0;i<9;i++)x.fillRect(20+i*120,zP(1.87)-5,66,10);
 x.fillStyle='#d8cdb6';x.fillRect(0,zP(2.12),W2,zP(2.24)-zP(2.12));
 x.strokeStyle='rgba(60,70,50,.22)';x.lineWidth=2.5;for(let i=1;i<6;i++){x.beginPath();x.moveTo(i*W2/6,0);x.lineTo(i*W2/6,L2);x.stroke()}for(let i=1;i<19;i++){x.beginPath();x.moveTo(0,i*L2/19);x.lineTo(W2,i*L2/19);x.stroke()}
 const tl=(s,a,b,z,c)=>T(x,s,xP(a),zP(b),z,c);tl('JALAN KENANGAN',0,1.87,40,'#ffffff');tl('KAMPUNG KULINER',0,2.42,56,'#4d3a1c');
 x.globalAlpha=.09;for(let i=0;i<14000;i++){x.fillStyle=i%2?'#fff':'#1c1408';x.fillRect(r()*W2,r()*L2,3,3)}x.globalAlpha=1;
 for(let i=1;i<5;i++){const y=i*L2/5,q=x.createLinearGradient(0,y-16,0,y+16);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(.48,'rgba(20,14,6,.22)');q.addColorStop(.52,'rgba(255,250,230,.3)');q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,y-16,W2,32)}});
jalanT.anisotropy=16;
export const jalan=(()=>{const N=420,g=new THREE.PlaneGeometry(2*HM-.03,5.16,2,N);g.rotateX(-PI/2);const m=MP(g,new THREE.MeshPhysicalMaterial({map:jalanT,roughness:.78,side:2,normalMap:B.kertas.normalMap,normalScale:new THREE.Vector2(.4,.4)}));m.castShadow=true;m.frustumCulled=false;taruhS(m);const p=g.attributes.position,s0=[];for(let i=0;i<p.count;i++)s0.push(p.getZ(i)+2.58);
 // f 0..1: seberapa jauh gulungan terbuka, dari ujung jauh ke arah penonton
 m.buka=f=>{const F=f*5.75,R0=.062;for(let i=0;i<p.count;i++){const s=s0[i];if(s<=F){p.setY(i,YM+.0035);p.setZ(i,s-2.58);continue}const d=s-F,a=d/R0,R=R0*(1-.0085*a);p.setY(i,YM+.0045+R0-R*cos(a));p.setZ(i,F-2.58+R*sin(a))}p.needsUpdate=true;g.computeVertexNormals()};m.buka(1);return m})();
// ================= WARUNG: papan-papannya punya engsel
const ST=(a,b,n=16)=>tex(1024,256,x=>{for(let i=0;i<n;i++){x.fillStyle=i%2?a:b;x.fillRect(i*1024/n,0,1024/n+1,256)}});
const warung=(o)=>{const g=G();g.scale.setScalar(MK);
 {const k=new Susun();k.kotak(B.tembok,3.7,.05,3.3,[0,.025,-.25],[0,0,0],{c:'#b9a98c',e:.01});g.add(k.jadi())}
 // dinding belakang: engsel di lantai belakang
 const bl=G();{const k=new Susun();k.kotak(B.tembok,3.5,2.5,.07,[0,1.25,0],[0,0,0],{c:o.dd});for(const i of[0,8])k.kotak(B.kayuTua,.07,2.5,.09,[-1.72+i*.43,1.25,.0]);for(const y of[1.45,1.95]){k.kotak(B.kayuTua,2.7,.045,.26,[.15,y,.16]);for(let i=0;i<9;i++){const X=-1.0+i*.29,c=['#d8a02a','#e9e2d0','#c2281c','#6a8a3a'][(i+(y>1.6?1:0))%4];i%3===2?k.putar(B.keramik,[[0,0],[.05,0],[.09,.06],[.085,.06],[0,.012]],[X,y+.025,.16],[0,0,0],{c:'#eee6d6'}):k.putar(B.kaca,[[0,0],[.055,0],[.058,.16],[.04,.19],[.04,.21],[0,.21]],[X,y+.025,.16],[0,0,0],{c})}}
  bl.add(k.jadi());const mn=bidang(.82,.66,new THREE.MeshStandardMaterial({map:tex(820,660,x=>{x.fillStyle='#23332b';x.fillRect(0,0,820,660);x.strokeStyle='#b98a4e';x.lineWidth=26;x.strokeRect(13,13,794,634);T(x,'MENU',410,105,88,'#ffe08a');[['Nasi goreng','15rb'],['Mi rebus','12rb'],['Es teh','4rb']].forEach(([a,b],i)=>{T(x,a,70,250+i*140,74,'#fff',{al:'left'});T(x,b,750,250+i*140,74,'#8fe0a0',{al:'right'})})}),roughness:.9}),[-1.22,1.0,.05]);bl.add(mn)}
 bl.position.set(0,.05,-1.72);g.add(bl);
 // dinding samping: engsel di sisi
 const sp=[-1,1].map(s=>{const q=G(),k=new Susun();k.kotak(B.tembok,.06,1.0,2.0,[0,.5,0],[0,0,0],{c:o.dd}).kotak(B.kayuHalus,.1,.05,2.06,[0,1.02,0]);for(const z of[-.95,.95])k.kotak(B.kayuTua,.08,2.45,.08,[0,1.22,z]);q.add(k.jadi());q.position.set(s*1.72,.05,-.7);g.add(q);return q});
 // atap: engsel di puncak dinding belakang, plus tenda bergaris
 const at=G();{const seng=new THREE.PlaneGeometry(3.9,2.3,120,8),p=seng.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,.028*sin(p.getX(i)*26));seng.rotateX(-PI/2);seng.computeVertexNormals();const a=MP(seng,new THREE.MeshStandardMaterial({color:o.at,roughness:.5,metalness:.35,side:2}));a.position.set(0,0,1.15);at.add(a);
  const mt=new THREE.MeshStandardMaterial({map:ST(o.a,o.b),side:2,roughness:.8}),td=new THREE.PlaneGeometry(3.9,.75,60,10),q=td.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i),v=(q.getY(i)+.375)/.75;q.setXYZ(i,x,lerp(-.30,0,v)-(v<.02?.06*Math.abs(sin(x*4.0)):0),lerp(2.95,2.28,v))}td.computeVertexNormals();at.add(MP(td,mt))}
 at.position.set(0,2.62,-1.78);g.add(at);
 // papan nama berdiri di atas atap
 const pn=G();{const k=new Susun();k.kotak(B.kayu,3.3,.66,.06,[0,.40,0],[0,0,0],{e:.01});for(const x of[-1.2,1.2])k.kotak(B.kayuTua,.06,.3,.06,[x,.05,-.03]);pn.add(k.jadi(),bidang(3.18,.55,new THREE.MeshStandardMaterial({map:tex(1908,330,x=>{x.fillStyle=o.pp;x.fillRect(0,0,1908,330);T(x,o.nama,954,172,190,'#fff')}),roughness:.8}),[0,.40,.033]))}pn.position.set(0,2.44,.62);g.add(pn);
 // meja saji, kompor, bangku panjang pelanggan
 const isi=G();{const k=new Susun();k.kotak(B.kayu,1.9,.82,.5,[.55,.41,-1.25],[0,0,0],{c:o.gr}).kotak(B.kayuHalus,2.0,.04,.58,[.55,.84,-1.25]);k.putar(B.logam,[[0,0],[.2,0],[.24,.1],[.24,.3],[.22,.3],[0,.28]],[.1,.86,-1.25],[0,0,0],{c:'#c4c8cf'}).putar(B.logam,[[.245,0],[.2,.06],[.03,.09],[0,.12]],[.1,1.16,-1.25],[0,0,0],{c:'#d6dade'}).putar(B.besi,[[0,0],[.12,.01],[.24,.07],[.3,.14],[.23,.085],[0,.014]],[.75,.88,-1.25],[0,0,0],{c:'#33363c'});for(let i=0;i<7;i++)k.putar(B.keramik,[[0,0],[.08,0],[.14,.022],[.07,.008],[0,.008]],[1.25,.86+i*.016,-1.25],[0,0,0],{c:i%2?'#e8e4d8':'#cfe0e6'});
  k.kotak(B.kayu,3.0,.05,.52,[.25,.74,.72],[0,0,0],{c:o.mj});for(const x of[-1.15,1.65])for(const z of[.52,.92])k.kotak(B.kayuTua,.06,.72,.06,[x,.36,z]);
  BG.forEach((x,i)=>k.putar(B.plastik,[[0,.44],[.14,.44],[.155,.425],[.185,.02],[.165,.02],[.14,.4],[0,.42]],[x,.05,.12],[0,0,0],{c:['#2f7fd0','#e23b2e','#e8b02a'][i%3],n:24}));
  isi.add(k.jadi());for(let i=0;i<4;i++){const b=bohlam(1,3);b.position.set(-1.2+i*.8,2.13,.75);isi.add(b)}}g.add(isi);
 g.position.set(o.w[0],YM+.004,o.w[1]);
 // f(i) = seberapa berdiri tiap bagian: 0 belakang, 1 samping, 2 atap, 3 papan nama, 4 isi
 g.berdiri=f=>{const q=[0,1,2,3,4].map(i=>Math.max(.001,f(i)));bl.rotation.x=(1-q[0])*1.52;sp.forEach((m,i)=>{m.rotation.z=(1-q[1])*(i?1.5:-1.5)});at.visible=q[2]>.01&&q[0]>.6;at.rotation.x=-(1-q[2])*1.45;pn.visible=q[3]>.01;pn.scale.set(1,q[3],1);isi.visible=q[4]>.01;isi.scale.set(1,q[4],1)};g.atap=at;return taruhS(g)};
export const BG=[-.95,-.35,.25,.85,1.45];                                             // letak lima bangku
export const warK=warung({w:WK,nama:'WARUNG PAK KUMIS',dd:'#f0cf94',at:'#a8553c',a:'#d8483a',b:'#f6efe2',pp:'#b3261e',gr:'#c98a4e',mj:'#c79a63'}),
 warS=warung({w:WS,nama:'WARUNG SEBELAH',dd:'#a9d6c2',at:'#4f7a70',a:'#2f8f7a',b:'#f6efe2',pp:'#1f6b5c',gr:'#7fa08c',mj:'#b9a27a'});
// ================= PIRING SISA (besar, ukuran asli) yang mendarat di landasan
const pir=(k,w='#efeadf')=>k.putar(B.keramik,[[0,0],[.08,0],[.14,.022],[.138,.027],[.078,.008],[0,.008]],[0,0,0],[0,0,0],{c:w,n:48}).cincin(B.keramik,.126,.002,[0,.0215,0],[PI/2,0,0],{c:'#2f6fb0',n:48});
export const piring=[0,1,2,3,4,5].map(i=>{const k=new Susun(),r=rnd(i+3);pir(k);for(let j=0;j<18;j++){const a=r()*6.3,d=r()*.075;k.bola(B.makanan,.006,[d*cos(a),.012,d*sin(a)],[1.7,.8,.9],{c:'#d9963e',r:[0,a,0],n:8,m:6})}const a=0;for(let j=0;j<5;j++){const p=[.045*cos(a)+.022*j-.04,.016+j*.0045,-.045+.016*sin(j*2)];k.pipa(B.makanan,.027,.027,.006,p,[.2*sin(j),0,.22],{c:'#d6e8ac',n:22}).cincin(B.makanan,.0265,.003,p,[PI/2+.2*sin(j),.22,0],{c:'#3f8a34',n:22})}k.pipa(B.logam,.004,.004,.13,[.06,.03,.05],[PI/2-.12,0,-.8],{n:6}).bola(B.logam,.017,[.015,.018,.012],[1,.3,1.4],{r:[0,.8,0]});return taruhS(k.jadi())});
export const ringM=new THREE.MeshBasicMaterial({color:'#ff3a22',transparent:true,depthWrite:false});export const ring=piring.map(()=>taruhS(new THREE.Mesh(new THREE.TorusGeometry(.075,.0055,10,48).rotateX(PI/2),ringM)));
// ================= MI REBUS bersayap
export const mi=[0,1,2,3].map(n=>{const g=G(),k=new Susun(),r=rnd(4+n);k.putar(B.keramik,[[0,0],[.05,0],[.056,.014],[.1,.045],[.135,.1],[.131,.102],[.095,.052],[.05,.024],[0,.02]],[0,0,0],[0,0,0],{c:'#f2efe6',n:52}).cincin(B.keramik,.134,.004,[0,.1,0],[PI/2,0,0],{c:'#c2281c',n:52}).cincin(B.keramik,.112,.004,[0,.062,0],[PI/2,0,0],{c:'#c2281c',n:52}).pipa(B.keramik,.118,.09,.03,[0,.07,0],[0,0,0],{c:'#b8742a'});
 for(let i=0;i<34;i++){const a=r()*6.3,R=.02+.075*r(),P=[];for(let j=0;j<8;j++){const b=a+j*.55;P.push([R*cos(b)+.012*sin(j*2+i),.090+.014*sin(j*1.7+i)+.006*r(),R*sin(b)+.012*cos(j+i)])}k.selang(B.makanan,P,.0044,{n:26,m:6,c:i%3?'#f0c65a':'#e3ae42'})}
 k.bola(B.makanan,.036,[.035,.106,.02],[1,.55,1],{c:'#fbf6ea'}).bola(B.makanan,.018,[.035,.121,.02],[1,.6,1],{c:'#f0a01e'});for(let i=0;i<9;i++)k.pipa(B.makanan,.007,.007,.006,[-.05+.012*(i%4),.108,-.03+.016*(i%3)],[r(),r(),0],{c:'#5aa03a',n:8});
 for(const s of[-1,1])k.kotak(B.cat,.26,.012,.09,[s*.24,.06,0],[0,0,s*.12],{c:'#7b7d58',e:.004}).kotak(B.cat,.05,.0124,.09,[s*.33,.071,0],[0,0,s*.12],{c:'#d9c79a',e:.004});k.kotak(B.cat,.12,.008,.05,[0,.08,-.19],[0,0,0],{c:'#7b7d58',e:.003}).kotak(B.cat,.008,.08,.05,[0,.115,-.19],[0,0,0],{c:'#7b7d58',e:.003}).pipa(B.cat,.01,.014,.09,[0,.075,-.155],[PI/2,0,0],{c:'#7b7d58'});g.add(k.jadi());
 const b=G(),h=new Susun();h.bola(B.cat,.015,[0,0,.01],[1,1,1.4],{c:'#d8a02a'});for(const a of[0,PI])h.kotak(B.besi,.016,.075,.004,[.038*sin(a),.038*cos(a),0],[0,.4,-a],{c:'#23252b',e:.002});b.add(h.jadi());b.position.set(0,.07,.15);g.add(b);g.bal=b;return taruhS(g)});
// ================= PAPAN PERTANYAAN: dua sisi, dibalik oleh dua orang
export const papan=(()=>{const g=G(),k=new Susun();k.kotak(B.kayu,1.10,.50,.03,[0,0,0],[0,0,0],{e:.01});g.add(k.jadi());const m=(s,bg,sis)=>{const t=tex(1300,560),q=bidang(1.04,.448,new THREE.MeshStandardMaterial({map:t,roughness:.9,color:'#d8d3c8'}),[0,0,sis*.017],[sis<0?PI:0,0,0]);g.add(q);return c=>{if(q.c===c)return;q.c=c;t.redraw(x=>{x.fillStyle=bg;x.fillRect(0,0,1300,560);T(x,s,650,286,sis>0?190:136,INK);if(c>0){x.strokeStyle=MR;x.lineWidth=42;x.lineCap='round';x.beginPath();x.moveTo(110,440);x.lineTo(lerp(110,1190,Math.min(1,c)),lerp(440,130,Math.min(1,c)));x.stroke()}})}};g.coret=m('Enak nggak?','#f6efe2',1);m('Apa yang kurang?','#dff3e2',-1)(0);g.coret(0);return taruhS(g)})();
// ================= HP raksasa buat orang mini, kerupuk ukuran asli, siluet yang hilang
export const hpX=hp();
export const krup=(()=>{const m=MP(kerupuk(),new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.6,clearcoat:.1}));return taruhS(m)})();
export const krupK=Array.from({length:10},()=>taruhS(MP(krup.geometry,krup.material)));
export const hilang=[0,1].map(()=>{const m=bidang(.62,1.15,new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,side:2,map:tex(620,1150,x=>{x.strokeStyle='#ffffff';x.lineWidth=22;x.setLineDash([44,28]);x.fillStyle='rgba(214,48,28,.55)';x.beginPath();x.arc(310,240,165,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(90,1120);x.lineTo(90,690);x.quadraticCurveTo(90,450,310,450);x.quadraticCurveTo(530,450,530,690);x.lineTo(530,1120);x.closePath();x.fill();x.stroke()})}));m.scale.setScalar(MK);return taruhS(m)});
// ================= ORANG MINI
const O=o=>{const p=manusia(o);S.add(p.root);return p};
export const kumis=O({gaya:'pendek',rambut:'#2a1c14',baju:'#c9472f',celemek:'#f0e6cf',celana:'#2f3440',kulit:'#b9794c',gemuk:1.1,kumis:1,seed:71,tinggi:1.02,alisTebal:.0095}),
 tini=O({gaya:'jilbab',jilbab:'#f2b53a',baju:'#1f8a6a',rok:'#24504a',celana:'#24504a',celemek:'#fff2dc',kulit:'#cf9566',lembut:1,hidung:.84,mataBesar:1.15,seed:61,tinggi:.95}),
 tamu=[{gaya:'bob',rambut:'#2a1b16',baju:'#e07a9a',celana:'#38405a',kulit:'#dba878',lembut:1,hidung:.82,mataBesar:1.2,seed:81,tinggi:.94},{gaya:'ikal',baju:'#3d8fc0',celana:'#2f3440',kulit:'#a8673a',seed:15,tinggi:1.02,kerah:1},{gaya:'jilbab',jilbab:'#8fb8e8',baju:'#5a6fc0',rok:'#33406a',celana:'#33406a',kulit:'#d6a074',lembut:1,hidung:.84,mataBesar:1.15,seed:23,tinggi:.93},{gaya:'pendek',baju:'#7ab04a',celana:'#3a3f50',kulit:'#c68a58',seed:47,tinggi:1},{gaya:'peci',baju:'#e9e2cf',celana:'#4a3a30',kulit:'#a8713f',seed:35,tinggi:.99,kacamata:1}].map(O);
