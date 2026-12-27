// Reel 02: es teh hilang. Tokoh utamanya segelas es teh di Meja 3. Semua waktu diambil dari kata di timing.json.
import {THREE,C,W,PI,sin,cos,P,D,QR,LOGO,X,clamp,lerp,prog,out,inn,ease,spring,rr,txt,tex,mat,mesh,rbox,cyl,ball,grp,acts,path,live,sm,mj,T,TAB,setClock,setPesanan,setLaporan,order,report,kasir,FOOD,makeChar,at,end,wd,w,cam,phone,pad,gen,cast,A,B,hpA,hpG,seat,eat,crowd,NONE,steam,tables,qrShow,food,scr,shot,place,gone,ticket,bubble,jatuh,tulisHook,cue,mainkan} from '/film/stage.js';
import {kartuBantah,kartuGratis,kartuPenutup} from '/film/kartu.js';
setPesanan([3]);                                                                 // nambah es teh saja
setLaporan({ribu:2646,item:179,top:[['teh','Es Teh',68],['soto','Soto Ayam',52],['ayam','Ayam Bakar',38]]}); // 68x5 + 52x18 + 38x25 + 21x20 ribu = 2.646 ribu
const c={ml:at('maling')-P,dk:at('duduk')-P,tr:at('teriak')-P,nl:at('nulis')-P,ct:at('contoh')-P,sb:at('sebulan')-P,q1:at('qr1')-P,nb:at('nambah')-P,ps:at('pesan')-P,ks:at('kasir2')-P,nm:at('nm1')-P,mm:at('malam')-P,kr:at('kira')-P,en:at('enggak')-P,gr:at('gratis')-P,tt:at('tetap')-P,cta:at('cta')-P};
const CK=[0,c.ml,c.dk,c.tr,c.nl,c.ct,c.sb,c.q1,c.nb,c.ps,c.ks,c.nm,c.mm,c.kr,c.gr,c.tt,c.cta,D+1];
const HB=wd('hook','habis')+.1,BY=wd('hook','bayar')-.02,UG=wd('duduk','uangnya')-.08,TR=wd('teriak','teriak')-.12,KM=wd('sebulan','keminum')-.05,JT=wd('sebulan','ribu')+.2;
const ORD={menu:wd('pesan','scan')-c.ps+.3,pick:wd('pesan','pilih')-c.ps+.14,cart:wd('pesan','terus')-c.ps-.02,send:wd('pesan','pesan')-c.ps+.14};ORD.pick2=ORD.pick;
const K1=c.ks-.5,KD=wd('kasir2','masuk')+.08,KP=KD+.5,SV=wd('nm1','pesan')-.05;
const LP=wd('malam','hp')-.2,RP={omzet:LP+.35,full:wd('malam','ketahuan')+.1,top:wd('laris','laris')-.2},ES=wd('laris','es')-.08;
const ISI=wd('tetap','tetap')+.1,LN=wd('beda','bedanya')+.2,MU=wd('beda','kebayar')-.12;
// ---------- benda khusus reel ini
// gelas es teh: isi(0..1), goyang es
const kaca=new THREE.MeshStandardMaterial({color:'#cfeaf7',transparent:true,opacity:.11,roughness:.02,side:2,depthWrite:false}),es=mat('#f3fbff',{transparent:true,opacity:.78,roughness:.4}),teh=mat('#8f4a00',{transparent:true,opacity:.93,roughness:.35,emissive:'#5c2600',emissiveIntensity:.5,envMapIntensity:.3});
const mkGelas=(z=1)=>{const t=mesh(new THREE.CylinderGeometry(.066,.066,1,40).translate(0,.5,0),teh,[0,.022,0]),e=[0,1,2].map(i=>rbox(.052,.052,.052,es,[0,0,0],.012)),b=mesh(new THREE.CylinderGeometry(.078,.07,.27,40,1,true),kaca,[0,.145,0]);b.castShadow=false;b.renderOrder=3;
  const s=cyl(.0085,.0085,.36,C.orange,[.022,.205,-.012],[0,0,-.17],14),g=grp(cyl(.07,.07,.018,mat('#d8edf7',{roughness:.1}),[0,.012,0]),t,...e,s,b,mesh(new THREE.TorusGeometry(.078,.0045,10,48),mat('#ffffff',{roughness:.05}),[0,.28,0],[PI/2,0,0]));g.scale.setScalar(z);w.S.add(g);
  g.isi=(v,q=0)=>{t.visible=v>.004;t.scale.y=Math.max(.004,v*.235);const y=.022+v*.235;e.forEach((m,i)=>{const d=[.052,.05,.105][i]+.0,k=Math.max(d,y-[.012,.02,-.012][i]);m.position.set([-.028,.03,.0][i],k+.006*q*sin(q*30+i*2),[.012,-.012,.022][i]);m.rotation.set(.3*i+q*.8*sin(i+q*9),i*.9,.35*i-.2+q*.6)})};g.isi(1);return g};
const gl=mkGelas(1.15),gl2=mkGelas(1.15),lima=[0,1,2,3,4].map(()=>mkGelas(1.5));const POSG=[T[2][0]-.02,.69,T[2][1]+.33];
// uang kertas contoh
const uang=mesh(new THREE.PlaneGeometry(.38,.18,8,1),new THREE.MeshStandardMaterial({side:2,roughness:.8,map:tex(760,360,(x,W,H)=>{x.fillStyle='#d9a066';x.fillRect(0,0,W,H);x.strokeStyle='#8a5526';x.lineWidth=16;rr(x,22,22,W-44,H-44,30);x.stroke();x.fillStyle='#f0cfa0';x.beginPath();x.arc(W/2,H/2,112,0,7);x.fill();txt(x,'5.000',W/2,H/2+6,150,'#6b3d14',{al:'center',bl:'middle',f:'Lilita',w:400})})}));{const p=uang.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,sin(p.getX(i)*9)*.018);uang.geometry.computeVertexNormals()}w.S.add(uang);
const halo=mesh(new THREE.TorusGeometry(.24,.022,12,48),new THREE.MeshStandardMaterial({color:'#ffd84d',emissive:'#ffc21a',emissiveIntensity:.9,roughness:.3}),[0,0,0],[PI/2-.25,0,0]);w.S.add(halo);
// maling: kupluk, baju garis, karung
const mal=makeChar({skin:'#f1c49c',hair:'#23202c',top:'#2b2e40',stripe:'#ffffff',pants:'#20222e',shoe:'#20222e',fringe:false,scale:.92,seed:21});w.S.add(mal.root);{const H=mal.head.children[0],k=mesh(new THREE.SphereGeometry(1,32,18,0,PI*2,0,1.5),mat('#3c8f6b',{roughness:.95}));k.scale.set(.475,.45,.465);k.position.set(0,.07,-.02);k.rotation.x=-.2;H.add(k,mesh(new THREE.TorusGeometry(.455,.045,12,44),mat('#f2f5ee',{roughness:.95}),[0,.1,-.02],[PI/2-.2,0,0]),ball(.1,mat('#f2f5ee',{roughness:.95}),[0,.56,-.1]));mal.body.add(ball(.3,mat('#b08a5b',{roughness:.95}),[-.05,.72,-.36],[1,1.1,.85]),cyl(.07,.12,.14,mat('#b08a5b',{roughness:.95}),[.1,1.02,-.3],[0,0,-.4]))}
// meja panjang di depan warung untuk hitungan, 30 tumpuk x 5 gelas = 1 bulan
const MJ=[0,.42,5.6],papan=grp(rbox(2.9,.09,1.9,mat('#c98a52',{roughness:.5}),[0,-.045,0],.03));for(const[a,b]of[[-1.3,.8],[1.3,.8],[-1.3,-.8],[1.3,-.8]])papan.add(rbox(.1,.68,.1,C.navy,[a,-.42,b],.02));papan.position.set(...MJ);w.S.add(papan);
const N=150,im=new THREE.InstancedMesh(new THREE.CylinderGeometry(.1,.084,.3,24,1,true).translate(0,.15,0),new THREE.MeshStandardMaterial({color:'#dcf1fb',transparent:true,opacity:.3,roughness:.05,side:2}),N),iz=new THREE.InstancedMesh(new THREE.CylinderGeometry(.084,.08,.035,24).translate(0,.03,0),mat('#8f4a00',{roughness:.35,emissive:'#5c2600',emissiveIntensity:.5}),N);im.castShadow=true;w.S.add(im,iz);const o3=new THREE.Object3D();
const alir=cyl(.007,.009,1,teh,[0,0,0]);w.S.add(alir);
const sendiri=[gl,gl2,...lima,uang,halo,papan,im,iz,alir];
const v3=new THREE.Vector3(),pegang=(ch,i,o,d=[0,0,0])=>{ch.root.updateWorldMatrix(true,true);ch.arms[i].hand.getWorldPosition(v3);o.visible=true;o.position.set(v3.x+d[0],v3.y+d[1],v3.z+d[2])};
const taruh=(g,p,v=0,q=0)=>{g.visible=true;g.position.set(...p);g.isi(v,q)};
// label harga gelas: benda yang sama di awal (BELUM DIBAYAR) dan akhir (LUNAS)
const cap=(s,x,y,z,col,t,k,r=-.09)=>{const p=prog(t,k,k+.14);if(p<=0)return;const e=lerp(1.9,1,out(p));X.save();X.translate(x,y);X.rotate(r);X.scale(e*z,e*z);X.globalAlpha=p;X.font='400 84px Lilita';const q=X.measureText(s).width+70;X.strokeStyle=col;X.lineWidth=12;X.fillStyle='rgba(255,255,255,.96)';rr(X,-q/2,-66,q,132,24);X.fill();X.stroke();txt(X,s,0,5,84,col,{al:'center',bl:'middle',f:'Lilita',w:400});X.restore()};
const harga=(t,a,y,s,col,k)=>{const e=spring(t-a,1.2,7);if(e<.02)return;X.save();X.translate(W/2,y);X.scale(e,e);X.rotate(.025*sin(t*2.6));X.fillStyle='rgba(16,20,46,.24)';rr(X,-330,-76,660,172,40);X.fill();X.fillStyle='#fff';X.strokeStyle=C.navy;X.lineWidth=6;rr(X,-330,-88,660,172,40);X.fill();X.stroke();X.save();rr(X,-306,-64,124,124,24);X.clip();X.drawImage(FOOD.teh,-306,-64,124,124);X.restore();txt(X,'Es Teh',-154,2,58,C.navy,{bl:'middle'});txt(X,'5.000',304,2,72,C.orange,{al:'right',bl:'middle',w:900});cap(s,70,92,.86,col,t,k);X.restore()};
const cy={aL:[-1.5,.02,-.35],aR:[-1.5,.02,-.35]};
const mejaTiga=(t,o={})=>{food(2,true);w.tables[2].gl.visible=false;crowd(t,o.skip||[4])};
const JL=[[1.95,1.75,11.4],[1.95,1.15,2.2]],DEKAT=(d,y,sp)=>[POSG[0]+sin(sp)*d,y,POSG[2]+cos(sp)*d],
 sepi=()=>{food(2,false);crowd(gT,[2,3,4,5]);w.tables[1].g.visible=w.tab.visible=w.et.visible=false;w.tables[2].g.children.forEach(o=>{if(o.isGroup&&o.children.length===2&&o.children[0].position.y>.7)o.visible=false})};let gT=0;
const SC=[
// 0. close-up gelas: isinya disedot habis, es batu jatuh ke dasar
t=>{qrShow(false);w.mood(0,.22);gT=t;sepi();const v=.7*(1-ease(t,-.25,HB))+.015,q=t>HB-.1?Math.exp(-(t-HB+.1)*2.6):.15;taruh(gl,POSG,v,q);gl.rotation.z=.05*Math.exp(-Math.max(0,t-HB)*4)*sin((t-HB)*24)*(t>HB);
  shot(t,0,c.ml,DEKAT(2.15,1.16,.66),[POSG[0],.945,POSG[2]],DEKAT(1.95,1.12,.56),[POSG[0],.94,POSG[2]],30);return{warm:1,ov:()=>{const g=X.createLinearGradient(0,0,0,720);g.addColorStop(0,'rgba(24,27,51,.82)');g.addColorStop(.6,'rgba(24,27,51,.55)');g.addColorStop(1,'rgba(24,27,51,0)');X.fillStyle=g;X.fillRect(0,0,W,720);harga(t,wd('hook','tapi')-.1,590,'BELUM DIBAYAR',C.red,BY)}}},
// 1. bukan maling
t=>{qrShow(false);w.mood(.62,0);crowd(t,NONE);food(2,false);const a=c.ml,g=path(t,[[a-.5,.7,3.35],[a+1.7,2.3,3.5]]);mal.set({...g,ry:g.ry-.75,lean:.2,bob:g.bob*1.6,aL:[-1.35,.1,-1.0],aR:[-1.5,.15,-1.1],mouth:'grin',brow:.35,look:[.5,0],hy:-.25,hx:-.05},t);pegang(mal,1,gl,[.08,-.2,.13]);gl.isi(.015);
  const x=g.x;shot(t,a,c.dk,[1.75,1.6,9.6],[1.75,1.05,3],[2.1,1.55,9.2],[2.1,1.05,3]);return{ov:()=>cap('BUKAN',W/2,400,1.9,C.red,t,wd('maling','maling')-.1)}},
// 2. orangnya duduk manis, uangnya siap
t=>{qrShow(false);w.mood(0,.22);mejaTiga(t);const a=c.dk;taruh(gl,POSG,.015);
  A.set(acts(t,seat(4,{ry:.45}),[[-9,{mouth:'smile',aL:[-1.0,-.28,-1.1],aR:[-1.0,-.28,-1.1],look:[.3,0]}],[wd('duduk','manis')-.1,{mouth:'smile',eye:0,hz:.16,hx:.05,aL:[-1.0,-.28,-1.1],aR:[-1.0,-.28,-1.1]}],[UG,{mouth:'grin',browY:.07,ry:.25,look:[.3,.1],aL:[-.7,.1,-.75],aR:[-2.35,.25,-.35]},1.3]],5),t);
  {const e=spring(t-wd('duduk','manis')+.1,1.3,8)*(1-ease(t,UG-.05,UG+.15));A.root.updateWorldMatrix(true,true);A.head.getWorldPosition(v3);halo.visible=e>.02;halo.scale.setScalar(Math.max(.01,e));halo.position.set(v3.x+.02,v3.y+.92+.02*sin(t*4),v3.z)}
  if(t>UG-.02){pegang(A,1,uang,[.13,.17,.16]);uang.rotation.set(-.1,.12*sin(t*5),.12+.1*sin(t*7));uang.scale.setScalar(1.15*clamp((t-UG+.02)/.12))}
  shot(t,a,c.tr,[1.62,1.7,8.6],[1.62,1.12,2.2],[1.5,1.6,7.4],[1.45,1.12,2.2]);return{warm:1}},
// 3. nambah sambil teriak pas rame
t=>{qrShow(false);w.mood(0,.12);mejaTiga(t,{skip:[4,0,6,3,2,7]});taruh(gl,POSG,.015);const a=c.tr,R=wd('teriak','pas')-.1,k=[R,R+.3,R+.58,R+.86];
  A.set(acts(t,seat(4,{ry:.35}),[[-9,{mouth:'smile'}],[wd('teriak','nambahnya')-.1,{mouth:'O',browY:.05,aR:[-2.5,.3,-.25],hy:.1}],[TR,{mouth:'O',ms:1.55,eye:.8,browY:.09,hx:-.2,aL:[-2.1,-.25,-1.35],aR:[-2.7,.3,-.15],bob:.05},1.5]],5),t);
  [[0,0],[6,1],[3,2]].forEach(([i,j])=>cast[i].set(acts(t,seat(i),[[-9,{mouth:'smile'}],[k[j],{mouth:'O',ms:1.2,browY:.07,aR:[-2.6,.3,-.2],bob:.03},1.3]],i),t));
  const g=path(t,[[a-.4,-1.6,1.3],[a+.9,.35,1.3],[a+1.9,.1,3.6],[a+3.1,-.9,3.9]]);gen.set({...g,...cy,mouth:t>R?'O':'flat',browY:.05,brow:-.3,sweat:1,lean:.12},t);
  shot(t,a,c.nl,[.35,2.7,15.6],[.35,1.2,1.4],[.05,2.7,17.2],[.05,1.25,1.4]);
  return{ov:()=>{const q=(x,y,z,s,a)=>{const o=scr(x,y,z);bubble(s,clamp(o[0],210,870),o[1],t,a)};q(T[2][0]-.85,1.98,T[2][1],'Es teh satu lagi!',TR);[[0,'Sambalnya!'],[6,'Kerupuk!'],[3,'Tisu dong!']].forEach(([i,s],j)=>{const z=seat(i);q(z.x,[2.75,1.95,2.75,2.0][j],z.z,s,k[j])})}}},
// 4. nggak ada yang sempat nulis: tangan penuh, catatannya bolong
t=>{qrShow(false);w.mood(0,.12);crowd(t,[0,2,3,4,6,7,9]);const a=c.nl;w.tables[3].g.visible=false;
  gen.set(acts(t,{x:0,z:3.4},[[-9,{mouth:'O',brow:-.4,browY:.06,sweat:1,look:[-.6,.1],hy:-.35,aL:[-1.55,-.35,-.5],aR:[-1.55,-.35,-.5]}],[a+.5,{mouth:'O',brow:-.4,browY:.06,sweat:1,look:[.6,.1],hy:.35,aL:[-1.55,-.35,-.5],aR:[-1.55,-.35,-.5]}],[wd('nulis','nulis')-.05,{mouth:'sad',brow:-.55,browY:.07,sweat:1,look:[0,.2],hx:.05,aL:[-1.0,-.45,-1.3],aR:[-1.0,-.45,-1.3]}]],1),t);
  shot(t,a,c.ct,[0,1.75,10.6],[0,1.42,3],[0,1.7,10.0],[0,1.42,3]);
  return{ov:()=>{const e=spring(t-a-.05,1.2,8);if(e<.02)return;X.save();X.translate(W/2,560);X.rotate(-.04+.01*sin(t*3));X.scale(e,e);X.fillStyle='rgba(16,20,46,.25)';rr(X,-330,-190,660,420,26);X.fill();X.fillStyle='#fffaf0';rr(X,-330,-204,660,420,26);X.fill();X.fillStyle=C.orange;rr(X,-330,-204,660,104,[26,26,0,0]);X.fill();txt(X,'CATATAN MEJA 3',0,-148,60,'#fff',{al:'center',bl:'middle',f:'Lilita',w:400});X.strokeStyle='#cfd8ea';X.lineWidth=4;for(const y of[0,96,192]){X.beginPath();X.moveTo(-290,y+8);X.lineTo(290,y+8);X.stroke()}txt(X,'1 Ayam Bakar',-280,-14,56,C.navy);const k=wd('nulis','sempat'),b=out(prog(t,k,k+.25));if(b>0){X.globalAlpha=b;X.setLineDash([18,14]);X.strokeStyle=C.red;X.lineWidth=7;rr(X,-296,24,592,76,18);X.stroke();X.setLineDash([]);txt(X,'es teh... mana?',-272,64,48,C.red,{bl:'middle'})}X.restore()}}},
// 5. contoh: lima gelas sehari
t=>{const a=c.ct,k0=wd('contoh','lima')-.12,s0=wd('contoh','segelas')-.05;w.mood(0,.22);crowd(t,NONE);papan.visible=true;
  lima.forEach((g,i)=>{const d=jatuh(t-k0-i*.13+.2,1.6);if(d.on){taruh(g,[(i-2)*.47,MJ[1]+d.y,MJ[2]+.5],.03,.3*Math.exp(-Math.max(0,t-k0-i*.13-.1)*4));g.scale.set(1.5*(1+.08*d.b),1.5*(1-.12*d.b),1.5*(1+.08*d.b))}});
  gen.set(acts(t,{x:0,y:-.1,z:4.2},[[-9,{mouth:'smile'}],[k0,{mouth:'O',browY:.07,hx:.12,look:[-.5,-.5],hy:-.2}],[k0+.5,{mouth:'O',browY:.07,hx:.12,look:[.5,-.5],hy:.2}],[s0,{mouth:'flat',brow:-.2,browY:.04,hx:.05,aR:[-1.6,-.4,-1.85],hz:.08}]],1),t);
  shot(t,a,c.sb,[0,1.85,14.6],[0,.98,5],[0,1.8,14.0],[0,.98,5]);
  return{ov:()=>lima.forEach((g,i)=>{const e=spring(t-s0-i*.09,1.4,9);if(e<.02)return;const o=scr((i-2)*.47,MJ[1]+.5,MJ[2]+.5);X.save();X.translate(o[0],o[1]-62);X.scale(e,e);X.fillStyle=C.navy;rr(X,-76,-36,152,72,22);X.fill();txt(X,'5.000',0,3,50,C.yellow,{al:'center',bl:'middle',w:900});X.restore()})}},
// 6. sebulan: 30 tumpuk gelas, 750 ribu ikut keminum
t=>{const a=c.sb;w.mood(0,.22);crowd(t,NONE);papan.visible=im.visible=iz.visible=true;
  for(let i=0;i<N;i++){const r=Math.floor(i/5),h=i%5,x=r%6,z=Math.floor(r/6),n=(4-z)*6+x,d=jatuh(t-a+.12-n*.033-h*.012,2.2);o3.position.set((x-2.5)*.44,MJ[1]+h*.085+d.y,MJ[2]+(z-2)*.37);o3.scale.setScalar(d.on?1:.0001);o3.updateMatrix();im.setMatrixAt(i,o3.matrix);iz.setMatrixAt(i,o3.matrix)}im.instanceMatrix.needsUpdate=iz.instanceMatrix.needsUpdate=true;
  gen.set(acts(t,{x:0,y:-.05,z:4.1},[[-9,{mouth:'flat',hx:.05}],[a+.35,{mouth:'O',browY:.1,brow:-.3,wide:1,look:[0,-.4],aL:[-2.0,.35,-.7],aR:[-2.0,.35,-.7]},1.3],[KM,{mouth:'sad',brow:-.6,browY:.07,look:[0,-.5],hx:.14,aL:[-2.5,-.1,-1.4],aR:[-2.5,-.1,-1.4]}]],1),t);
  shot(t,a,c.q1,[0,2.75,13.8],[0,1.12,5],[0,2.9,14.8],[0,1.2,5]);
  return{ov:()=>{const e=spring(t-a-.05,1.2,8);if(e<.02)return;const n=Math.round(lerp(1,30,ease(t,a+.1,JT))),s='Rp'+(n*25)+'.000',v=1-ease(t,KM,KM+.75),z=190;X.save();X.translate(W/2,470);X.scale(e,e);txt(X,s,0,0,z,'#fff',{al:'center',bl:'middle',f:'Lilita',w:400,st:C.navy,sw:34});txt(X,s,0,0,z,'#fff',{al:'center',bl:'middle',f:'Lilita',w:400});
    X.save();X.beginPath();X.moveTo(-540,120);const y=lerp(96,-110,v);for(let x=-540;x<=540;x+=30)X.lineTo(x,y+8*sin(x*.02+t*9));X.lineTo(540,120);X.closePath();X.clip();txt(X,s,0,0,z,C.orange,{al:'center',bl:'middle',f:'Lilita',w:400});X.restore();
    X.font='700 44px Outfit';X.fillStyle='rgba(35,40,78,.92)';rr(X,-330,122,660,74,37);X.fill();txt(X,`5 gelas x 5.000 x ${n} hari`,0,161,42,'#fff',{al:'center',bl:'middle'});X.restore()}}},
// 7. QR di tiap meja, dari atas lalu turun ke Meja 3
t=>{const a=c.q1,t0=wd('qr1','tiap')-.1,ord=[3,0,1,4,2];mejaTiga(t);taruh(gl,POSG,.015);tables((m,i)=>{const d=jatuh(t-t0-ord.indexOf(i)*.12,1.3);m.st.visible=d.on;m.st.position.y=.69+d.y;m.st.scale.set(.82*(1+d.b*.14),.82*(1-d.b*.2),.82*(1+d.b*.14))});
  A.set(acts(t,seat(4,{ry:.5}),[[-9,{}],[t0+.6,{mouth:'grin',browY:.07,look:[.5,-.2]}]],5),t);gen.set(acts(t,{x:.1,z:3.2,ry:.35},[[-9,{mouth:'smile'}],[t0,{mouth:'grin',browY:.05,aR:[-1.9,.35,-.35],look:[.5,0]}]],1),t);
  shot(t,a,c.nb,[.3,6.4,12.6],[.3,.5,1.3],[1.3,3.6,11.6],[1.35,.9,1.9])},
// 8. "mau nambah es teh?"
t=>{const a=c.nb,s=wd('nambah','es')-.1;mejaTiga(t);A.set(acts(t,seat(4,{ry:.4}),[[-9,{mouth:'O',hx:.16,look:[.3,-.6],aL:[-.7,.1,-.75],aR:[-.95,-.1,-1.0]}],[s,{mouth:'grin',browY:.07,look:[.6,-.1],hy:.12,aL:[-1.3,.05,-.95],aR:[-.7,.1,-.75]}]],5),t);taruh(gl,POSG,.015,.15*sin(prog(t,a,s)*PI));
  if(t>s-.1){pegang(A,0,hpA,[.02,.1,.06]);hpA.visible=true}
  const z=inn(prog(t,c.ps-.4,c.ps+.02)),m=(u,v,q)=>u.map((k,i)=>lerp(k,v[i],q));cam.fov=30;cam.position.set(...m([1.66,1.55,7.7],[2.2,1.0,4.3],z));cam.lookAt(...m([1.62,1.1,2.3],[2.17,.93,2.33],z));cam.updateProjectionMatrix();cam.updateMatrixWorld();
  return{ov:()=>{const o=scr(1.15,2.02,2.4);bubble('Nambah, ah!',clamp(o[0],220,860),o[1],t,s,c.ps-.25)}}},
// 9. HP: scan, pilih es teh, pesan
t=>{const a=c.ps;mejaTiga(t);A.set(acts(t,seat(4,{ry:.35,aR:[-1.12,.02,-1.15]}),[[-9,{}],[a+ORD.send+.3,{mouth:'grin',browY:.06}]],5),t);taruh(gl,POSG,.015);
  {const k=out(prog(t,a,a+1.2)),m=(u,v)=>u.map((q,i)=>lerp(q,v[i],k));cam.fov=30;cam.position.set(...m([2.2,1.0,4.3],[1.75,1.4,7.7]));cam.lookAt(...m([2.17,.93,2.33],[1.75,1.1,2.4]));cam.updateProjectionMatrix();cam.updateMatrixWorld()}phone.t.redraw(x=>order(x,t-a,ORD,QR));place(phone.g,t,a-.06,[575,1000,.3]);
  return{dim:ease(t,a-.05,a+.3),ov:()=>{const e=spring(t-K1,1.25,7.5),f=prog(t,c.ks-.2,c.ks);if(e>.01)ticket(540,lerp(1010,760,clamp(e))-1300*inn(f),Math.max(.05,e)*1.12,.05*sin(t*2.4)-.12*f)}}},
// 10. tiket mendarat di kasir, lengkap nomor meja
t=>{const a=c.ks,NO=wd('kasir2','nomor')-.05;crowd(t,[0,1,2,3,4,5,6,7,9]);w.tk=t-KD;w.et.visible=false;gen.set(acts(t,{x:-1.62,y:.46,z:-2.62,ry:.12,aL:[-.7,.1,-.7],aR:[-.7,.1,-.7]},[[-9,{hy:-.1,look:[-.2,.2]}],[KD-.42,{mouth:'O',browY:.07,hy:.2,look:[.6,.6],wide:1}],[KD+.1,{mouth:'grin',browY:.07,hy:.25,look:[.6,-.2],aL:[-1.0,.1,-1.25]}]],1),t);
  shot(t,a,c.nm,[-1.17,1.95,4.9],[-1.17,1.45,-1.9],[-1.17,1.9,4.4],[-1.17,1.45,-1.9]);const s=scr(TAB[0],1.37,TAB[2]);if(t>KP){pad.t.redraw(x=>kasir(x,t-KD,LOGO));place(pad.g,t,KP,s)}
  return{dim:ease(t,KP,KP+.3),ov:()=>{const p=prog(t,KD-.6,KD),q=t-KD;if(p<1&&p>0)ticket(lerp(620,s[0],p),lerp(-220,s[1],p*p*.7+p*.3),lerp(1.05,.2,p*p),.3*sin(p*PI));if(q>0&&q<.4){X.strokeStyle=`rgba(255,201,60,${1-q/.4})`;X.lineWidth=14*(1-q/.4)+2;X.beginPath();X.arc(s[0],s[1],80+out(q/.4)*230,0,7);X.stroke()}
    const e=spring(t-NO,1.3,8);if(e>.02){X.save();X.translate(W/2,1240);X.scale(e,e);X.fillStyle=C.orange;rr(X,-250,-70,500,140,70);X.fill();txt(X,'MEJA 3',0,5,96,'#fff',{al:'center',bl:'middle',f:'Lilita',w:400});X.restore()}}}},
// 11. es teh kedua diantar, "pesan dari meja"
t=>{const a=c.nm;mejaTiga(t,{skip:[2,3,4]});const g=path(t,[[a-1.1,-.9,.9],[SV-.3,1.85,1.3]],{ry1:0}),h=sm(t,SV-.26,SV+.06),p2=[POSG[0]-.02,POSG[1],POSG[2]];w.tables[2].st.position.set(.36,.69,-.1);
  gen.set(t<SV-.26?{...g,aL:[-.1,.14,-.3],aR:[-1.45,.02,-.4],mouth:'grin',browY:.05}:acts(t,{x:1.85,z:1.3,ry:0},[[-9,{mouth:'grin',aR:[-1.45,.02,-.4]}],[SV-.22,{mouth:'grin',lean:.14,aR:[-1.35,-.1,-.15]}],[SV+.35,{mouth:'grin',browY:.07,aR:[-2.3,.4,-.5]}]],1),t);
  gen.root.updateWorldMatrix(true,true);gen.arms[1].hand.getWorldPosition(v3);taruh(gl2,[lerp(v3.x,p2[0],h),lerp(v3.y+.02,p2[1],h)+.12*sin(h*PI),lerp(v3.z+.08,p2[2],h)],.86,.2*Math.exp(-Math.max(0,t-SV)*3));
  A.set(acts(t,seat(4,{ry:.5}),[[-9,{mouth:'smile',look:[-.5,.2],hy:-.25}],[SV,{mouth:'grin',browY:.08,look:[.3,-.3],aL:[-1.25,.25,-1.1],aR:[-1.25,.25,-1.1],bob:.03},1.3]],5),t);
  shot(t,a,c.mm,[1.88,1.85,11.6],[1.88,1.16,2.2],[1.88,1.75,10.6],[1.88,1.12,2.2]);return{warm:1}},
// 12. malam: buka HP, ternyata es teh paling laris
t=>{const a=c.mm;w.mood(.72,0);crowd(t,NONE);tables(m=>m.bowl.visible=m.gl.visible=false);w.et.visible=false;w.tab.visible=false;steam(t,0);setClock('21.05');
  gen.set(acts(t,{x:-1.9,y:.46,z:-2.58},[[-9,{mouth:'smile',aL:[-.8,.1,-.8],aR:[-.8,.1,-.8]}],[wd('malam','buka')-.3,{mouth:'smile',hx:.12,look:[.3,-.4],aL:[-.8,.1,-.8],aR:[-1.35,-.05,-1.15]}],[RP.full-.1,{mouth:'O',browY:.1,wide:1,look:[.2,-.2],aL:[-1.9,.4,-.8],aR:[-1.35,-.05,-1.15]},1.3],[ES,{mouth:'grin',browY:.08,aL:[-2.4,.4,-.4],aR:[-1.35,-.05,-1.15]}]],1),t);if(t>wd('malam','buka')-.35&&t<LP+.4){pegang(gen,1,hpG,[-.02,.1,.06]);hpG.visible=true}
  w.hm.rotation.z=.4;w.hm.position.set(-sin(.4)*.07,cos(.4)*.07,.05);w.mm.rotation.z=PI;w.mm.position.set(0,-.11,.05);shot(t,a,c.kr,[-1.75,2.2,5.2],[-1.8,1.5,-2.2],[-1.85,2.1,4.4],[-1.85,1.5,-2.2]);
  if(t>LP){phone.t.redraw(x=>report(x,t,RP,LOGO));place(phone.g,t,LP,[600,1130])}
  return{dim:ease(t,LP,LP+.35),ov:()=>{const e=spring(t-ES,1.2,8);if(e<.02)return;X.save();X.translate(W/2,1020);X.scale(e*1.06,e*1.06);X.shadowColor='rgba(8,10,30,.4)';X.shadowBlur=50;X.shadowOffsetY=24;X.fillStyle='#fff';rr(X,-400,-126,800,252,40);X.fill();X.shadowColor='transparent';X.strokeStyle=C.yellow;X.lineWidth=10;X.stroke();X.save();rr(X,-370,-98,196,196,30);X.clip();X.drawImage(FOOD.teh,-370,-98,196,196);X.restore();txt(X,'PALING LARIS',-142,-46,42,C.orange,{w:900});txt(X,'Es Teh',-144,34,84,C.navy,{f:'Lilita',w:400});txt(X,'68 terjual hari ini',-142,88,40,'#667085',{w:700});X.restore()}}},
// 13. pasti mahal? enggak
t=>{const a=c.kr,e=at('enggak');w.mood(0,.3);w.front.visible=true;crowd(t,[3,4,6,7]);w.tables[2].g.visible=w.tables[3].g.visible=false;cast[5].set({vis:false});
  gen.set(acts(t,{x:.62,y:-.34,z:6.8,ry:-.25},[[-9,{mouth:'smile',look:[-.5,0]}],[e-.02,{mouth:'grin',browY:.06,aL:[-1.35,-.45,-1.25],aR:[-1.35,-.45,-1.25]},1.3]],1),t);A.set(acts(t,{x:-.66,y:-.34,z:6.8,ry:.25,lL:0,lR:0},[[-9,{mouth:'flat',brow:-.3,aR:[-1.5,-.3,-1.75],aL:[-.6,-.25,-1.3],look:[.4,.3],hz:.09}],[e+.12,{mouth:'O',browY:.1,wide:1,aL:[-.3,.2,-.5],aR:[-.3,.2,-.5]}]],5),t);
  shot(t,a,c.tt,[0,1.5,19.0],[0,2.0,4],[0,1.45,18.0],[0,1.95,4]);if(t<a+.4){setClock('21.05');phone.t.redraw(x=>report(x,t,RP,LOGO));place(phone.g,t,-9);gone(phone.g,t,a-.14)}
  return{warm:1,ov:()=>kartuBantah(t,{a:a-.1,e,kepala:'Pasti ada yang mikir...',kutipan:'“Pasti mahal?”'})}},
// 14. GRATIS
t=>{const a=c.gr,g=wd('gratis','gratis'),n=wd('gratis','nggak');w.mood(0,.3);w.front.visible=true;crowd(t,[3,4,6,7]);w.tables[2].g.visible=w.tables[3].g.visible=false;cast[5].set({vis:false});
  gen.set(acts(t,{x:.62,y:-.34,z:6.8},[[-9,{mouth:'grin',aL:[-1.35,-.45,-1.25],aR:[-1.35,-.45,-1.25]}],[g-.04,{mouth:'grin',browY:.08,aL:[-2.6,.45,-.3],aR:[-2.6,.45,-.3],bob:.08,look:[0,.3]},1.3],[n+.1,{mouth:'grin',browY:.05,aL:[-2.0,.3,-.7],aR:[-2.0,.3,-.7],look:[0,.3]}]],1),t);
  A.set(acts(t,{x:-.66,y:-.34,z:6.8,lL:0,lR:0},[[-9,{mouth:'O',browY:.1,wide:1,look:[.2,.4],aL:[-.3,.2,-.5],aR:[-.3,.2,-.5]}],[g+.1,{mouth:'grin',browY:.09,look:[.2,.4],aL:[-2.6,.45,-.3],aR:[-2.6,.45,-.3],bob:.06},1.3],[n+.25,{mouth:'grin',browY:.05,look:[.2,.4],aL:[-1.25,.1,-1.3],aR:[-1.25,.1,-1.3]}]],5),t);
  shot(t,c.kr,c.tt,[0,1.5,19.0],[0,2.0,4],[0,1.45,18.0],[0,1.95,4]);return{warm:1,ov:()=>kartuGratis(t,{a,g,n:[n,wd('gratis','bayar'),wd('gratis','sama')]})}},
// 15. balik ke gelas yang sama: terisi lagi, sekarang lunas, lalu semua meja
t=>{const a=c.tt;w.mood(0,.3);const jauh=t>MU+.12;if(jauh)mejaTiga(t,{skip:[]});else{gT=t;sepi()}const p0=a+.12,v=lerp(.015,.86,sm(t,p0,ISI+.35)),far=sm(t,MU,MU+.75);w.tables[2].st.position.set(.3,.69,-.24);taruh(gl,POSG,v,t<ISI+.4?.12:.1*Math.exp(-(t-ISI-.4)*3));
  if(t>p0-.15&&t<ISI+.4){const y0=.69+(.03+v*.235)*1.15,top=1.9;alir.visible=true;const q=clamp((t-p0+.15)/.15),k=clamp((t-ISI-.2)/.2),hi=lerp(top,y0,k),lo=lerp(top,y0,q);alir.scale.set(1,Math.max(.01,hi-lo),1);alir.position.set(POSG[0]-.02,(hi+lo)/2,POSG[2]+.02)}
  const m=(u,z)=>u.map((k,i)=>lerp(k,z[i],far)),n=sm(t,a,MU),l0=[POSG[0],.875,POSG[2]];shot(0,0,1,m(DEKAT(lerp(1.65,1.95,n),lerp(1.04,1.1,n),lerp(.56,.66,n)),[.2,2.8,18.6]),m(l0,[.2,1.45,1.6]));
  return{warm:1,ov:()=>{if(t<MU+.12){X.save();X.globalAlpha=1-prog(t,MU-.08,MU+.1);harga(t,a+.1,470,'LUNAS','#0a9d63',LN);X.restore()}T.forEach(([x,z],i)=>{const e=spring(t-MU-.3-i*.09,1.4,9);if(e<.02)return;const o=scr(x,z>2?1.95:2.75,z);X.save();X.translate(clamp(o[0],100,980),o[1]);X.scale(e,e);X.fillStyle='#fff';X.beginPath();X.arc(0,0,58,0,7);X.fill();X.fillStyle='#12b76a';X.beginPath();X.arc(0,0,48,0,7);X.fill();X.strokeStyle='#fff';X.lineWidth=13;X.lineCap=X.lineJoin='round';X.beginPath();X.moveTo(-21,2);X.lineTo(-6,17);X.lineTo(22,-15);X.stroke();X.restore()})}}},
// 16. alamat web, maskot angkat es teh penuh
t=>{const a=c.cta,b=wd('cta','gratis')-.1,k=wd('cta','order.');w.mood(0,.3);w.front.visible=true;crowd(t,[3,6,7]);w.tables[3].g.visible=false;
  gen.set(acts(t,{x:0,y:-.34,z:7.6},[[-9,{mouth:'grin',aR:[-1.5,.1,-.6]}],[a+.1,{mouth:'grin',browY:.07,aL:[-2.4,.45,-.4],aR:[-1.55,.2,-.75],bob:.05},1.3],[b+.1,{mouth:'grin',browY:.05,aL:[-1.9,.05,-.9],aR:[-1.55,.2,-.75],look:[0,.4]}]],1),t);pegang(gen,1,gl,[0,-.06,.1]);gl.scale.setScalar(1.35);gl.isi(.86,.08);
  shot(t,a,D,[0,1.5,19.4],[0,2.15,4],[0,1.45,18.6],[0,2.1,4]);return{warm:1,ov:()=>kartuPenutup(t,{a,b,k})}}];
const LB=[[c.tr,''],[c.ct,'Contoh hitungan'],[c.q1,''],[c.nm,'Pesan dari meja',1],[c.mm,''],[ES+.1,'Laporan penjualan',1],[c.kr,'']];
const WH=new Set([c.dk,c.ct,c.mm,c.tt]);
// ---------- bunyi
cue('slurp',.05,1);cue('clink',HB,1);cue('clink',HB+.14,.7,.1);cue('card',wd('hook','tapi')-.05,.8);cue('stamp',BY+.06,1);
for(let i=0;i<4;i++)cue('step',c.ml+.1+i*.24,.4,-.2+i*.12);cue('no',wd('maling','maling')-.04,1);cue('ok',wd('duduk','manis')-.05,.45);cue('koin',UG+.05,1);
cue('pop',TR,1,.2);{const R=wd('teriak','pas')-.1;[0,.3,.58].forEach((d,i)=>cue('pop',R+d,.85,[-.4,.1,-.2,.4][i]))}for(let i=0;i<9;i++)cue('step',c.tr+.1+i*.28,.4,(i%3-1)*.2);
cue('paper',c.nl+.02,.9);cue('sad',wd('nulis','sempat'),.8);
for(let i=0;i<5;i++){cue('clink',wd('contoh','lima')-.02+i*.13-.2+.18,.9,(i-2)*.2);cue('note'+i,wd('contoh','segelas')-.05+i*.09,.9,(i-2)*.2)}
for(let i=0;i<10;i++)cue('clink',c.sb+.25+i*.1,.5,(i%5-2)*.2);cue('stamp',JT,.6);cue('slurp',KM-.02,1.1);cue('soft',KM+.8,.8);
[0,1,2,3,4].forEach(j=>cue('tap',wd('qr1','tiap')+.2+j*.12,.75,(j-2)*.2));cue('clink',c.nb+.1,.5);cue('pop',wd('nambah','es')-.1,.8);cue('swish',c.ps-.3,.8);cue('scan',c.ps+ORD.menu-.24,.8);cue('click',c.ps+ORD.pick,1);cue('slide',c.ps+ORD.cart,.6);cue('click',c.ps+ORD.send,1);cue('ok',c.ps+ORD.send+.25,.8);
cue('card',K1+.05,.7);cue('swish',c.ks-.25,.8);cue('bell',KD,1,-.1);cue('swish',KP,.6);cue('stamp',wd('kasir2','nomor'),.6);for(let i=0;i<3;i++)cue('step',c.nm+i*.22,.35,-.3+i*.1);cue('plate',SV+.04,.8);cue('clink',SV+.1,.8);cue('joy',SV+.15,.6);
cue('soft',c.mm+.1,.5);cue('swish',LP,.7);cue('count',RP.omzet,.7);cue('pop',RP.top,.6);cue('joy',ES+.04,.9);cue('stamp',ES,.6);
cue('slide',c.kr,.6);cue('sad',wd('kira','mahal'),.5);cue('stamp',at('enggak')+.05,1);cue('swish',c.gr,.5);cue('stamp',wd('gratis','gratis')+.08,.9);cue('joy',wd('gratis','gratis')+.1,1);['nggak','bayar','sama'].forEach((k,i)=>cue('note'+(i*2),wd('gratis',k)-.03,.9));
cue('tuang',c.tt+.1,1);cue('clink',ISI+.4,.7);cue('stamp',LN+.05,.9);cue('koin',LN+.1,1);cue('swish',MU,.6);for(let i=0;i<5;i++)cue('note'+i,MU+.3+i*.09,.9,(i-2)*.2);
cue('reveal',c.cta+.12,.9);cue('pop',wd('cta','gratis')-.1,.6);for(let i=0;i<12;i++)cue('key',wd('cta','order.')+i*.1,.55);cue('click',wd('cta','order.')+1.4,1);
for(const k of WH)cue('whip',k,.8);cue('pop',c.nm,.6);
mainkan({c,CK,SC,LB,WH,mute:[[HB-.05,HB+.45],[KM+.05,c.q1],[wd('kira','mahal')+.1,at('enggak')+.05]],
 judul:t=>tulisHook(t,[['HABIS DIMINUM',228,104,'#fff'],['GAK DIBAYAR',366,158,C.yellow]],c.ml),
 kunci:/^(es|teh|tehnya|habis|diminum|bayar|maling|meja|tiga|uangnya|siap|teriak|rame|nulis|lima|750|ribu|keminum|qr|scan|pilih|pesan|kasir|nomor|mejanya|hp|laris|mahal|enggak|gratis|sekali|kebayar|semua|order\.genfity\.com)$/i,
 sebelum:()=>{sendiri.forEach(o=>o.visible=false);mal.set({vis:false});gl.rotation.set(0,0,0);gl.scale.setScalar(1.15);uang.scale.setScalar(1)},
 cut:{lpp:LP,es:ES},bunyi:{omzet:RP.omzet,full:RP.full},
 musik:[['tip','0','dk',['Am','F'],1],['tip','dk','tr',['Dm','E'],.9],['groove','tr','nl',['Am','E'],.8,.6,.9],['tip','nl','ct',['Dm','E'],.9],['groove','ct','sb',['Dm','Am'],.45,.6,.7],['tip','sb','q1',['F','E'],1.1],['groove','q1','nm',['C','G','Am','F'],.7,.65,.9],['groove','nm','mm',['F','G'],.85,.8,1],
  ['malam','mm','lpp'],['tip','lpp','es',['Am','F'],.9],['groove','es','kr',['C','G'],.8,.8,1],['tip','kr','en',['Dm','E'],.95],['groove','en','tt',['C','F'],.95,.8,1],['theme','gr','tt'],['groove','tt','cta',['Am','F','G','G'],.7,.7,.9],['groove','cta','D',['F','C','G','C'],.9,.8],['theme','cta','D',.9]]});
