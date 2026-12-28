// REEL 12b: ruang peta. Bagian 1: cerita Wald. Bagian 2 (mulai 34,6): meja yang sama jadi peta jalan, warung dan orangnya miniatur hidup (kota.js). Bahasa kameranya beda dari 17c: terbang bareng miniatur, mundur besar, tegak dari atas, dua orang berhadapan, lalu meluncur di atas peta.
import {S,THREE,cam,D,X,W,H,PI,sin,cos,at,wd,end,cue,suasana,putar,genangan,surya,sorot,isi,langit,clamp,lerp,prog,io,out,inn,INK,OR,kartu,tulis,muncul,L1,L2,L3,tex} from '/film/sinema.js';
import {F,K,sh,jd,judul,pop,taruh,cap,gratis,penutup} from '/film/bantu.js';import {MR,HJ,T,bidang} from '/film/benda.js';import {MUL,DUDUK,langkah} from '/film/manusia.js';import {kabut} from '/film/efek.js';import {mj} from '/film/anim.js';
import {MK,WK,WS,BG,kd,jalan,warK,warS,piring,ring,mi,papan,hpX,krup,krupK,hilang,kumis,tini,tamu} from './kota.js';
import * as D_ from './dunia.js';const {YM,HM,SK,YP,P1,P2,P3,J1,J2,J3,bajaS,bajaM,ling,lingM,peta,awan,flak,asap,putih,api,lampu,wald,perwira,operator,radio,tongkat,penanda,jariW,depan,buku,SLOT,siluet,putarBal,LUB}=D_;
const {abs,max,min,exp}=Math,w=wd,V=THREE.Vector3,v=new V(),u01=(t,a,b)=>mj(prog(t,a,b));
const c2=w('perang','pesawat')-.12,c3=at('tebak')-.1,c4=at('logis')-.1,c5=at('wald')-.1,c6=at('hilang')-.1,c7=at('istilah')-.1,AKHIR=at('warung')-.08;
const tMs=w('hook','mesinnya'),tSy=w('tebak','sayap'),tBd=w('tebak','badannya'),tMm=w('tebak','mesinnya'),tBs=w('tebak','besi'),tLh=w('wald','lihat'),tPl=w('wald','berhasil'),tSb=w('istilah','survivorship');
const L=Object.fromEntries([[P2,0],[P1,1],[P3,2],[J3,3],[J1,4],[J2,5]].map(([p,i])=>[p.uuid,SLOT[i]]));
const semua=[P1,P2,P3,J1,J2,J3];
// tanda tempat kosong: garis pesawat menyala
const kosong=[3,4,5].map(i=>{const m=bidang(10*SK,10*SK,new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,map:tex(512,512,x=>{x.setLineDash([16,10]);siluet(x,256,256,51.2);x.lineWidth=.22;x.scale(1,1);x.strokeStyle='#ffb03a';x.lineWidth=13;x.stroke();x.fillStyle='rgba(255,140,40,.42)';x.fill()})}),[SLOT[i][0],YM+.006,SLOT[i][1]],[PI/2,0,0]);m.material.side=2;m.scale.y=1;S.add(m);return m});
const parkir=(p,i)=>{p.visible=true;p.position.set(SLOT[i][0],YP,SLOT[i][1]);p.rotation.set(0,0,0);p.scale.setScalar(SK)};
const terbang=(p,t,x,y,z,o={})=>{p.visible=true;p.scale.setScalar(SK);p.position.set(x,y+.006*sin(t*1.7+x*9),z);p.rotation.set((o.p||0)+.02*sin(t*1.3+x*5),o.y||0,(o.r||0)+.05*sin(t*1.05+x*7));putarBal(p,t,34)};
const bersih=()=>{for(const g of[...semua,...bajaS,...bajaM,...ling,...flak,...kosong,jariW,tongkat,depan,buku])g.visible=false;lampu.forEach(g=>g.visible=true);for(const p of[wald,perwira,operator,radio])p.root.visible=false;for(const a of[asap,putih])a.mati();for(let i=0;i<24;i++)api.set(i,0,-9,0,0);P1.titik(()=>0);langit.visible=false;awan.forEach(g=>{g.visible=true;g.position.set(...g.d)});L1.intensity=L2.intensity=L3.intensity=0;for(const g of[...bajaS,...bajaM]){g.position.set(...g.tempat);g.rotation.set(0,0,0);g.scale.setScalar(1)}};
const cahaya=(t,{muka=[0,2.1,4.4],km=7,utama=22,x=0,z=.7}={})=>{suasana('malam');genangan(0,0);S.environmentIntensity=.42;isi.color.set('#8fa6b8');isi.groundColor.set('#5a4028');isi.intensity=.55;kabut('#2a2a26',.02);
 surya.target.position.set(0,1,.5);surya.position.set(-3.6,5.2,3.2);surya.color.set('#9fb8ff');surya.intensity=.55;surya.target.updateMatrixWorld();
 sorot.color.set('#ffd29a');sorot.position.set(x+.25,3.35,z-.5);sorot.target.position.set(x,.9,z);sorot.target.updateMatrixWorld();sorot.angle=.92;sorot.penumbra=.75;sorot.intensity=utama;sorot.distance=0;
 L1.color.set('#ffdcb2');L1.position.set(...muka);L1.intensity=km;L2.color.set('#ffc98a');L2.position.set(1.1,1.95,-1.7);L2.intensity=5;L3.color.set('#8fb0ff');L3.position.set(-2.4,2.3,-3.6);L3.intensity=5};
// ---------- orang di latar: operator menggeser penanda, petugas radio
const latar=(t)=>{const d=.10*sin(t*.9),x0=.1+.1*sin(t*.35);tongkat.visible=true;tongkat.position.set(x0,1.10,-3.0+d);tongkat.rotation.set(.135,.06*sin(t*.5),0);
 operator.set({x:x0-.06,z:-3.12,ry:.05,lean:.16,hx:.12,ke:[x0,YM+.25,-1.2],kuatKe:.7,mata:1.12,keL:[x0-.03,1.075,-2.78+d],keR:[x0+.03,1.10,-2.95+d],ikL:1,ikR:1,tanganL:'genggam',tanganR:'genggam',mulut:MUL.senyum},t);
 penanda.forEach((g,i)=>{g.position.z=-2.05+(i===1?.5*d:0)});
 radio.set({x:1.85,z:-3.95,ry:PI-.15,lean:.1,mulut:MUL.datar,aR:[-.9,.3,-1.9],aL:[-.75,.1,-1.0],hy:.15*sin(t*.6)},t)};
const Wd=(t,o={})=>wald.set({x:-1.06,z:1.35,ry:PI/2,lean:.10,mulut:MUL.datar,...o},t),Pw=(t,o={})=>perwira.set({x:1.08,z:1.3,ry:-PI/2,mulut:MUL.datar,...o},t);
const tepiW={keL:[-.80,YM+.05,1.60],keR:[-.80,YM+.05,1.12],ikL:1,ikR:1,tanganL:'rileks',tanganR:'rileks'};
// ---------- 1. terbang bareng pesawat, lalu mundur: ternyata miniatur di meja
const jalur=t=>[-.02+.10*sin(t*.95-.6),YM+.34+.035*sin(t*1.5),-1.2+.25*t];
sh(0,c2,t=>{bersih();cahaya(t,{z:lerp(-.2,.7,u01(t,4.6,7)),utama:26});peta.set(t*1.5,1);latar(t);
 const p=jalur(t),gt=.16*exp(-max(0,t-.62)*5)*sin((t-.62)*24)*(t>.62)+.14*exp(-max(0,t-1.1)*5)*sin((t-1.1)*24)*(t>1.1);terbang(P1,t,...p,{r:-.24*sin(t*.95+.9)+gt,p:.03});
 terbang(P2,t+3,-.36,YM+.42,-1.85+.15*t);terbang(P3,t+5,.40,YM+.46,-2.15+.15*t);
 awan.forEach((g,i)=>{g.position.z=g.d[2]+.35-.10*t;g.position.y=g.d[1]+.008*sin(t+i)});
 [[.5,-.20,.13,.12],[1.0,.21,.10,.02],[1.75,-.24,.02,-.10],[2.7,.22,.16,-.05]].forEach(([a,dx,dy,dz],i)=>{const q=t-a;if(q<0||q>2.6)return;const m=flak[i],pp=jalur(a);m.position.set(pp[0]+dx,pp[1]+dy+.02*q,pp[2]+dz-.12*q);const o=1-prog(q,.9,2.4);for(let k=0;k<10;k++){const g=1-exp(-q*14),A=k*2.4,R=.052*g*Math.sqrt(k/10);asap.set(i*10+k,m.position.x+R*cos(A)*1.2,m.position.y+R*sin(A)+.01*q,m.position.z+.02*sin(k*5),(.075+.05*(k%3)*.6)*g+.05*q,.85*o,k*1.7+q*.3)}if(q<.12)api.set(i,m.position.x,m.position.y,m.position.z+.05,5*(1-q/.12))});
 {const q=pop(t,tMs-.12);ling.forEach(m=>{m.visible=q>0&&t<5.9;m.scale.setScalar(max(.001,q*(1+.05*sin(t*9))));});lingM.color.set('#ff7a1c').multiplyScalar(1.6);lingM.opacity=1-prog(t,5.3,5.9)}
 Wd(t,{...tepiW,ke:p,mulut:MUL.ragu});Pw(t,{ke:p,aL:[.45,-.05,-.55],aR:[.45,-.05,-.55]})
},t=>{const p=jalur(min(t,5)),A={p:[p[0]+.34,p[1]+1.0,p[2]+1.72],l:[p[0],p[1]-.03,p[2]+.02],f:30,fok:[p[0],p[1],p[2]],ap:.35},B={p:[0,2.35,7.1],l:[0,1.18,.4],f:42,fok:[0,1.1,.9],ap:.16},q=u01(t,4.62,7.35),m=(a,b)=>Array.isArray(a)?a.map((x,i)=>lerp(x,b[i],q)):lerp(a,b,q),o={roll:0,gy:0,ao:1.2,bloom:.28};for(const k of['p','l','f','fok','ap'])o[k]=m(A[k],B[k]);return o});
// ---------- 2. mendarat satu per satu di landasan
const MD=[[P2,0,c2-1.2],[P1,1,w('perang','badannya')-.95],[P3,2,w('perang','bolong')-.35]];
const darat=(t,p,i,a)=>{const[sx,sz]=SLOT[i],z0=sz-2.1,u=clamp((t-a)/2.0),z=lerp(z0,sz,1-(1-u)**1.9),q=prog(u,0,.42),y=YP+.42*(1-q)**2;terbang(p,t,sx,y,z,{p:u<.42?.08*(1-q)-.07*sin(PI*q):0,r:u>=.42?-.05*sin(t*1.05+sx*7):0});if(u>=.42){p.position.y=YP+.010*exp(-(u-.42)*14)*abs(sin((u-.42)*60));p.rotation.x=-.02*exp(-(u-.42)*9)}if(u>=1)parkir(p,i);putarBal(p,t,34*(1-prog(t,a+2,a+3)));return a+.84};
sh(c2,c3,t=>{bersih();cahaya(t,{muka:[.3,2.0,4.6]});peta.set(t*1.2,.8);latar(t);
 MD.forEach(([p,i,a],n)=>{const td=darat(t,p,i,a);for(let k=0;k<8;k++){const q=(t-td-k*.03)/.7,sz=SLOT[i][1];if(q>0&&q<1)putih.set(n*8+k,SLOT[i][0]+(k%2?.1:-.1)+.03*sin(k*3),YM+.02+.06*q,sz-.95+k*.05,.05+.16*q,.5*(1-q),k)}});
 Wd(t,{...tepiW,ke:[0,1,1.4]});Pw(t,{ke:[0,1,1.4],aL:[.45,-.05,-.55],aR:[.45,-.05,-.55],mulut:MUL.senyum})
},K([c2,{p:[.02,1.52,4.75],l:[0,1.03,1.35],f:31,fok:[0,1,1.75],ap:.32,roll:0,gy:0,ao:1.2,bloom:.28}],[c3,{p:[.02,1.44,4.35],l:[0,1.01,1.35],f:31,fok:[0,1,1.75],ap:.32,roll:0,gy:0},'halus']));
const tiga=()=>{parkir(P1,1);parkir(P2,0);parkir(P3,2)},nW=LUB.filter(q=>q[5]===0&&abs(q[0])>.85&&q[3]===0).length,merah=()=>P1.titik(()=>1);
// ---------- 3. tegak dari atas: paku merah, mesin mulus
sh(c3,c4,t=>{bersih();cahaya(t,{muka:[.6,2.5,2.6],km:5,z:1.3,utama:17});lampu[1].visible=false;peta.set(t,.6);tiga();P2.visible=P3.visible=true;
 P1.titik(i=>{const a=i<nW?tSy-.1+i*.026:tBd-.05+(i-nW)*.04;return pop(t,a)});
 {const q=pop(t,tMm-.1);ling.forEach((m,i)=>{m.visible=q>0;m.scale.setScalar(max(.001,q*(1+.04*sin(t*7+i))))});lingM.color.set('#46e08a').multiplyScalar(1.25);lingM.opacity=1}
 {const a=tMm-.45,b=w('tebak','jadi')-.1,q=u01(t,a,a+.45)-u01(t,b,b+.4);if(q>.01){const s=u01(t,tMm+.28,tMm+.62),X0=lerp(.28-1.75*SK,.28+1.75*SK,s);taruh(jariW,[lerp(-.35,X0,q)-.012,YM+.155+.05*sin(PI*s)+.1*(1-q),1.45+2.1*SK+.06*(1-q)],[-.72,.60,.42],.4,'tunjuk',.92)}}
 bajaS.forEach((g,i)=>{const q=pop(t,tBs-.25+i*.12);g.visible=q>0;g.scale.setScalar(max(.001,q));g.position.set((i?1:-1)*(1.75+.45*sin(t*2.6)),2.0+.2*sin(t*3+i),-2.55);g.rotation.set(0,.12*sin(t*2.2+i),0)});
},K([c3,{p:[.28,2.72,1.28],l:[.28,.98,1.36],f:29,fok:[.28,1.0,1.36],ap:.25,roll:0,gy:0,ao:1.3,bloom:.25}],[c4,{p:[.28,2.92,1.27],l:[.28,.98,1.36],f:29,fok:[.28,1.0,1.36],ap:.25,roll:0,gy:0},'halus']));
// ---------- 4. perwira yakin: lapis sayapnya
const PS=[w('logis','sayapnya')+.28,w('logis','kelihatannya')+.1];                         // kapan tiap baja menempel
const bajaTurun=(t)=>{const o=[1,0].map((j,n)=>{const g=bajaS[j],a=PS[n],q=u01(t,a-.5,a),k=t>a?.0:1;g.visible=t>a-.55;g.scale.setScalar(1);g.position.set(g.tempat[0]+(1-q)*4.2,(1-q)*4.4,g.tempat[2]-(1-q)*1.0);g.rotation.set(0,0,-(1-q)*.35*k);return q});P1.updateMatrixWorld(true);return o};
sh(c4,c5,t=>{bersih();cahaya(t,{muka:[-1.3,2.1,3.0],km:9,x:.4,z:1.1});peta.set(t,.6);tiga();merah();latar(t);const o=bajaTurun(t),n=t<PS[0]+.22?1:0,g=bajaS[n];v.set(...g.position.toArray());P1.localToWorld(v);const ha=[min(v.x+.02,.78),v.y+.055,v.z+.03],lp=u01(t,PS[1]+.12,PS[1]+.5);
 const nd=t>PS[1]+.3?.10*sin((t-PS[1])*7.5)*exp(-(t-PS[1]-.3)*1.2):0;
 Pw(t,{lean:.26-.10*lp,x:1.02,keR:lp<1?[lerp(ha[0],.80,lp),lerp(ha[1],1.42,lp),lerp(ha[2],1.72,lp)]:[.80,1.42,1.72],ikR:1-lp,aR:[-.85,.95,-1.75],tanganR:lp>.4?'tunjuk':'pegang',aL:[.25,.75,-1.55],tanganL:'rileks',ke:t<PS[1]+.25?[.35,1.0,1.4]:[-1.0,1.65,1.6],kuatKe:.9,hx:nd,mulut:t<PS[0]?MUL.datar:MUL.grin,alis:t>PS[1]+.1?.8:.1,mata:t>PS[1]+.2?.86:1});
},K([c4,{p:[-1.02,1.86,3.35],l:[.60,1.13,1.32],f:33,fok:[.85,1.45,1.35],ap:.35,roll:0,gy:0,ao:1.2,bloom:.28}],[c5,{p:[-.92,1.82,3.2],l:[.62,1.14,1.32],f:33,fok:[.85,1.45,1.35],ap:.35,roll:0,gy:0},'halus']));
// ---------- 5. Wald menggeleng, lalu menunjuk pesawat yang ada
sh(c5,c6,t=>{bersih();cahaya(t,{muka:[1.2,2.1,3.2],km:9,x:-.3,z:1.2});peta.set(t,.6);tiga();merah();bajaS.forEach(g=>{g.visible=true});latar(t);
 const km=u01(t,c5+.05,c5+.45)-u01(t,c5+1.0,c5+1.4),tb=w('wald','ngitungnya'),tj=u01(t,tb-.25,tb+.15)-u01(t,tLh-.35,tLh),sp=u01(t,tLh-.3,tLh+.2),ge=t>tb&&t<tb+1?.16*sin((t-tb)*13)*(1-prog(t,tb+.5,tb+1)):0;
 const sx=lerp(-.45,-.36,.5+.5*sin((t-tLh)*2.4)),sz=lerp(1.05,1.95,u01(t,tLh,tPl));let ar=[-.45,.1,-1.0];
 Wd(t,{lean:.08+.14*sp,mulut:t<tb?MUL.ragu:t<tLh?MUL.senyum:MUL.datar,omong:t>tb&&t<tPl+.8?.5:0,alis:t>tb?.6:.1,hy:ge,ke:t<c5+1.2?[.9,1.6,1.4]:t<tLh-.1?[1.2,1.72,3.0]:t<w('wald','pesawat')?[lerp(-.3,.2,sp),1,sz]:[1.0,1.72,2.9],
  aL:tj>.5?[-1.0,.95,-1.75]:ar,keL:km>.01?[-.80,1.585,1.45]:[sx,1.22,sz],ikL:max(km,sp),tanganL:km>.2?'jepit':tj>.3?'tunjuk':'buka',keR:tepiW.keR,ikR:1});
},K([c5,{p:[1.02,1.86,3.4],l:[-.62,1.30,1.34],f:33,fok:[-.92,1.5,1.35],ap:.35,roll:0,gy:0,ao:1.2,bloom:.28}],[tLh-.35,{p:[.95,1.84,3.3],l:[-.62,1.30,1.34],f:33,fok:[-.92,1.5,1.35],ap:.35,roll:0,gy:0},'halus'],[tPl-.2,{p:[.85,1.95,4.15],l:[-.44,1.14,1.42],f:35,fok:[-.2,1.1,1.6],ap:.22,roll:0,gy:0},'halus'],[c6,{p:[.82,1.95,4.1],l:[-.43,1.14,1.42],f:35,fok:[-.2,1.1,1.6],ap:.22,roll:0,gy:0},'halus']));
// ---------- 6. tempat kosong, lalu laut: yang kena mesin jatuh
const JT=[[J1,-.20,-.35,w('hilang','mereka')+.75],[J2,.24,-.85,w('hilang','pernah')+.05]];
sh(c6,c7,t=>{bersih();const g=u01(t,w('hilang','karena')-.75,w('hilang','karena')+.55);cahaya(t,{muka:[0,2.5,lerp(4.2,1.8,g)],km:7,z:lerp(1.3,-.3,g)});peta.set(t*1.3,.8,JT.map(q=>[q[1],q[2],q[3]]));tiga();latar(t);awan[4].visible=awan[2].visible=awan[3].visible=false;
 kosong.forEach((m,i)=>{const q=pop(t,w('hilang','mesin')+.25+i*.16);m.visible=q>0;m.scale.set(max(.001,q),max(.001,q),1);m.material.opacity=.75+.25*sin(t*7+i)});
 JT.forEach(([p,x,z,s],n)=>{const T0=1.9,u=(t-s+T0)/T0;if(u<0)return;const y=u<1?lerp(YM+.62,YM-.01,u**1.7):YM-.01-.16*clamp((t-s)/.9),zz=u<1?lerp(z-.75,z,u):z+.03*clamp((t-s)/.9);if(t<s+.9){terbang(p,t,x,y,zz,{p:lerp(.05,.42,u>1?1:u),r:(n?1:-1)*.32*min(1,u)});p.visible=true}
  const ex=x+(n?1.75:-1.75)*SK;for(let k=0;k<26;k++){const a=k*.055,ts=t-a,uu=(ts-s+T0)/T0;if(uu<0||uu>1)continue;const yy=lerp(YM+.62,YM-.01,uu**1.7),z2=lerp(z-.75,z,uu)+1.6*SK;asap.set(n*30+k,ex+.015*sin(k*2.3),yy+.02+.10*a,z2-.02,.055+.17*a,.9*(1-a/1.45),k)}
  if(u<1)for(let k=0;k<6;k++)api.set(n*8+k,ex+.012*sin(t*31+k*2),y+.012+.012*cos(t*27+k),zz+2.3*SK-.018*k,2.2-.25*k);
  for(let k=0;k<12;k++){const q=(t-s)/.75;if(q>0&&q<1)putih.set(n*12+k,x+.16*cos(k*.52)*q*1.3,YM+.03+.30*q-.32*q*q,z+.16*sin(k*.52)*q*1.3,.06+.08*q,.75*(1-q),k)}});
},K([c6,{p:[0,2.35,4.15],l:[0,.98,1.62],f:33,fok:[0,.95,1.5],ap:.25,roll:0,gy:0,ao:1.2,bloom:.3}],[w('hilang','karena')-.75,{p:[0,2.33,4.0],l:[0,.98,1.55],f:33,fok:[0,.95,1.5],ap:.25,roll:0,gy:0},'halus'],[w('hilang','karena')+.55,{p:[0,2.0,1.95],l:[0,1.0,-.62],f:33,fok:[0,1,-.5],ap:.25,roll:0,gy:0},'halus'],[c7,{p:[0,1.98,1.85],l:[0,1.0,-.62],f:33,fok:[0,1,-.5],ap:.25,roll:0,gy:0},'halus']));
// ---------- 7. dua-duanya sadar: berdiri berdampingan, baja pindah ke mesin
const bw=(p,x,z)=>{p.visible=true;p.position.set(x,YP,z);p.rotation.set(0,PI,0);p.scale.setScalar(SK)};
sh(c7,AKHIR,t=>{bersih();cahaya(t,{muka:[.2,2.2,.9],km:10,x:0,z:1.9,utama:20});sorot.position.set(.3,3.35,1.2);L2.position.set(0,2.9,3.7);L2.intensity=4;L3.position.set(-2.2,2.6,4.2);L3.intensity=8;depan.visible=true;lampu[0].visible=false;peta.set(t,.6);bw(P1,0,2.12);P1.position.y+=.115;buku.visible=true;bw(P2,-.56,1.05);bw(P3,.56,1.05);merah();
 const a=w('istilah','selamat'),nm=w('istilah','namanya'),ms=[nm+.35,nm+.6];
 bajaS.forEach((g,i)=>{const q=u01(t,nm-.55+i*.12,nm+.05+i*.12);g.visible=q<1;g.position.set(g.tempat[0]*(1+.25*q),4.2*q,g.tempat[2]);g.rotation.z=(i?-1:1)*.4*q;g.scale.setScalar(max(.001,1-q**3))});
 bajaM.forEach((g,i)=>{const s=ms[i],q=u01(t,s-.5,s);g.visible=t>s-.52;g.position.z=g.tempat[2]+(1-q)*3.4;g.scale.setScalar(max(.001,min(1,prog(t,s-.52,s-.3))))});
 const tp=u01(t,a+.02,a+.36)-u01(t,nm+.55,nm+.95),tj=u01(t,nm-.75,nm-.35)-u01(t,nm+1.0,nm+1.4),sd=t>a-.05,ag=q=>t>q?exp(-(t-q)*1.6)*sin((t-q)*8):0;
 // berhadapan dengan kamera (ry=PI): tangan kiri tokoh ada di x positif
 wald.set({x:.36,z:2.92,ry:PI+.12,lean:.16,ke:t<a-.1?[-.4,1.7,2.7]:t<nm+.7?[0,1,2.0]:t<tSb+.5?[-.4,1.7,2.7]:[0,1.6,-1.6],mulut:t<nm?MUL.datar:t>tSb+.3?MUL.grin:MUL.senyum,omong:t<w('istilah','doang')+.4||(t>nm-.3&&t<end('istilah'))?.5:0,alis:.45,
  keR:[.14,1.20,2.36],ikR:tj,aR:[-.7,.1,-1.0],tanganR:tj>.4?'tunjuk':'rileks',keL:[.56,YM+.05,2.55],ikL:1,tanganL:'rileks'},t);
 perwira.set({x:-.36,z:2.92,ry:PI-.12,lean:.14-.10*tp,ke:t<a-.05?[0,1,2.0]:t<nm-.1?[.4,1.62,2.75]:t<tSb+.3?[0,1,2.0]:[.4,1.62,2.75],mulut:!sd?MUL.ragu:t<nm+.7?MUL.o:MUL.senyum,mata:sd&&t<nm+.5?1.3:1,alis:sd?1:-.3,bob:sd?-.025*exp(-(t-a)*7)*cos((t-a)*20):0,hx:.13*ag(tSb+.35),
  keR:[-.45,1.76,2.60],ikR:tp,aR:[-.6,.1,-1.0],tanganR:'buka',keL:[-.16,YM+.05,2.52],ikL:1},t);
},K([c7,{p:[0,1.86,-.55],l:[0,1.20,2.7],f:36,fok:[0,1.4,2.8],ap:.25,roll:0,gy:0,ao:1.2,bloom:.25}],[AKHIR,{p:[0,1.82,-.25],l:[0,1.20,2.7],f:36,fok:[0,1.35,2.6],ap:.25,roll:0,gy:0},'halus']));
// ================= BAGIAN 2: peta jalan, warung mini, orang hidup setinggi 33 cm
const c8=AKHIR,c9=at('kumis')-.08,c10=at('iya')-.08,c11=at('diam')-.1,c11b=w('diam','dan')-.08,c12=at('cara')-.1,c13=at('tanya')-.1,c14=at('turun')-.1,c15=at('rating')-.1,c15b=w('rating','kalau')-.08,c16=w('paket','paket')-.1,c17=at('akhir')-.1,c18=at('cta')-.1;
const piM=BG.map((x,i)=>{const p=piring[i%6].clone();p.scale.setScalar(MK);p.position.set(...kd(WK,x,.77,.72));S.add(p);return p}),piS=[0,1].map(i=>{const p=piM[i].clone();p.position.set(...kd(WS,BG[1+i*2],.77,.72));S.add(p);return p});
const sembunyi0=bersih,mini=[kumis,tini,...tamu];
const bersih2=()=>{sembunyi0();for(const g of[jalan,warK,warS,papan,hpX,krup,...krupK,...hilang,...piring,...ring,...mi,...piM,...piS])g.visible=false;for(const p of mini)p.root.visible=false;peta.visible=true};
F.forEach(f=>{const g=f.isi;f.isi=t=>{bersih2();g(t)}});                              // adegan bagian 1 juga menyembunyikan isi bagian 2
const kota=(t,{warung=9,isi=1}={})=>{bersih2();peta.visible=false;jalan.visible=true;jalan.buka(1);warK.visible=warS.visible=true;warK.berdiri(()=>1);warS.berdiri(()=>1);penanda.forEach(g=>g.visible=false);awan.forEach((g,i)=>{g.position.y=g.d[1]+.008*sin(t+i)});if(isi){piM.forEach(p=>p.visible=true);piS.forEach(p=>p.visible=true)}};
const penandaOn=()=>penanda.forEach(g=>g.visible=true);F.forEach(f=>{const g=f.isi;f.isi=t=>{penandaOn();g(t)}});
const M=(p,t,W,x,z,o={})=>p.set({x:W[0]+x*MK,y:YM+.004+(z<1.4?.05*MK:0),z:W[1]+z*MK,s:MK,mulut:MUL.senyum,...o},t);
const DK={...DUDUK,bob:-.36,aL:[-.75,.12,-1.1]};
const makan=(t,i)=>({aR:[-1.0-.28*max(0,sin(t*2.6+i*2)),.02,-1.35-.55*max(0,sin(t*2.6+i*2))],tanganR:'jepit',hx:.12+.06*sin(t*2.6+i*2)});
const kursi=(p,t,i,o={},W=WK)=>M(p,t,W,BG[i],.12,{...DK,...makan(t,i),...o});
const tiga2=(t,o=()=>({}))=>[[0,0],[1,2],[2,4]].forEach(([n,i])=>kursi(tamu[n],t,i,o(n)));
const orangLatar=(t)=>{latar(t);tongkat.visible=false;operator.set({x:.1,z:-3.05,ry:.0,lean:.12,ke:[0,1.1,1.1],aL:[-.5,.0,-1.5],aR:[-.5,.0,-1.5],mulut:MUL.senyum,mata:1.1},t)};
const jalanK=(t,sp=9,b=.7)=>langkah(t*sp,b);
// balon kata yang menempel di atas kepala orang mini
const pj=new V(),balon=(t,a,b,titik,s,z=58,c='#fff',ti=INK)=>{if(t<a||t>b)return;pj.set(...titik).project(cam);const x=(pj.x+1)/2*W,y=(1-pj.y)/2*H,k=pop(t,a)*(1-prog(t,b-.12,b));if(k<.02)return;X.save();X.font=`800 ${z}px "Plus Jakarta Sans"`;const lb=X.measureText(s).width/2+36,x1=clamp(x,lb+42,W-lb-42),ek=clamp(x-x1,-lb+50,lb-50);X.translate(x1,max(y,300+z*1.75));X.scale(k,k);X.font=`800 ${z}px "Plus Jakarta Sans"`;const l=X.measureText(s).width/2+36;X.shadowColor='rgba(0,0,0,.35)';X.shadowBlur=18;X.shadowOffsetY=6;X.fillStyle=c;X.beginPath();X.roundRect(-l,-z*1.75-18,l*2,z*1.75,z*.6);X.fill();X.shadowColor='transparent';X.beginPath();X.moveTo(ek-18,-22);X.lineTo(ek,4);X.lineTo(ek+20,-22);X.fill();tulis(s,0,-z*.87-15,z,ti,{al:'center'});X.restore()};
// ---------- 8. peta laut tertutup peta jalan, dua warung berdiri
const tW=w('warung','warung')-.35;
sh(c8,c9,t=>{const f=u01(t,c8,c8+1.25);bersih2();jalan.visible=true;jalan.buka(f);peta.visible=f<1;cahaya(t,{muka:[0,2.4,4.2],km:7,z:1.0,utama:22});peta.set(t,.0);
 awan.forEach(g=>{g.visible=g.d[2]<-.5});penanda.forEach(g=>g.visible=f<.05);orangLatar(t);
 [[P2,0],[P1,1],[P3,2]].forEach(([p,i])=>{const q=prog(t,c8+.05+i*.08,c8+1.25+i*.08);if(q>=1)return;parkir(p,i);p.position.y+=1.9*q*q;p.position.z+=2.6*q**2.4;p.rotation.x=-.5*q;putarBal(p,t,34)});
 warK.visible=t>tW-.05;warK.berdiri(i=>i===0?u01(t,tW,tW+.32):i===1?u01(t,tW+.16,tW+.46):i===2?u01(t,tW+.32,tW+.62):pop(t,tW+(i===4?.4:.55)));warS.visible=t>tW+.15;warS.berdiri(i=>i===0?u01(t,tW+.2,tW+.52):i===1?u01(t,tW+.36,tW+.66):i===2?u01(t,tW+.5,tW+.8):pop(t,tW+(i===4?.6:.72)));
 const h=u01(t,c8+.2,c8+.5);Wd(t,{...tepiW,z:1.7,lean:.16,ke:[0,1.1,1.1],mulut:MUL.senyum,alis:.4});Pw(t,{z:1.7,lean:.10,ke:t<tW?[-1,1.7,1.7]:[.2,1.1,1.1],mulut:t<tW?MUL.ragu:MUL.o,omong:t<w('warung','warung')+.4?.5:0,alis:.7,aL:[-.5,.4+.3*h,-1.5],aR:[-.5,.4+.3*h,-1.5],tanganL:'buka',tanganR:'buka'});
},K([c8,{p:[0,2.35,5.35],l:[0,1.06,1.0],f:41,fok:[0,1.1,1.3],ap:.16,roll:0,gy:0,ao:1.2,bloom:.28}],[tW,{p:[0,2.15,5.0],l:[0,1.08,1.05],f:40,fok:[0,1.1,1.3],ap:.16,roll:0,gy:0},'halus'],[c9,{p:[-.04,1.9,4.3],l:[-.02,1.12,1.1],f:38,fok:[0,1.1,1.3],ap:.18,roll:0,gy:0},'halus']));
// ---------- 9. setinggi mata orang mini: Pak Kumis nanya, semua bilang enak
const dalam=W0=>{L3.color.set('#ffd79a');L3.position.set(...kd(W0,.1,2.0,.75));L3.intensity=.34};
const tEn=w('kumis','enak')-.1,tJw=w('kumis','jawab')+.15,terang=(t,o={})=>{cahaya(t,{muka:[-.1,1.75,3.0],km:4.6,x:-.35,z:1.5,utama:17,...o});dalam((o.x??-.35)>.1?WS:WK)};
sh(c9,c10,t=>{kota(t);terang(t);orangLatar(t);const q=u01(t,tEn-.3,tEn+.1),j=t>tJw;
 M(kumis,t,WK,-1.62+.12*q,1.12,{ry:lerp(.35,1.0,u01(t,c9+1.0,c9+1.5)),lean:.06+.24*q-.2*u01(t,tJw,tJw+.4),mulut:t<c9+1.2?MUL.grin:q>.5&&!j?MUL.o:MUL.grin,omong:t>tEn-.1&&t<tEn+.75?1:0,alis:.6,mata:1.1,ke:t<c9+1.1?[-.3,1.3,3]:kd(WK,.25,1.2,.12),aL:[-.35-.5*q,.25,-1.3],aR:t<c9+1.1?[-2.5,.35,-.5+.35*sin(t*9)]:[-.35-.5*q,.25,-1.3],tanganR:'buka',tanganL:'buka'});
 tiga2(t,n=>j?{ke:kd(WK,-1.5,1.5,1.1),aR:[-1.55,-.05,-1.35],tanganR:'genggam',mulut:MUL.tawa,hx:.10*sin((t-tJw)*11+n)*exp(-(t-tJw)*1.4),hidup:1}:{ke:t>tEn-.2?kd(WK,-1.5,1.5,1.1):undefined})
},K([c9,{p:[-.50,1.36,3.05],l:[-.52,1.17,1.1],f:32,fok:kd(WK,0,1.1,.5),ap:.30,roll:0,gy:0,ao:1.3,bloom:.25}],[tJw-.1,{p:[-.52,1.29,2.75],l:[-.52,1.16,1.1],f:32,fok:kd(WK,0,1.1,.5),ap:.30,roll:0,gy:0},'halus'],[c10,{p:[-.42,1.28,2.78],l:[-.42,1.16,1.1],f:33,fok:kd(WK,0,1.1,.5),ap:.30,roll:0,gy:0},'halus']));
// ---------- 10. bangku yang kosong, ditunjuk jari raksasa
const tKs=w('iya','situ')-.45;
const siluetK=(t,a,i,x,y,z)=>{const m=hilang[i],q=pop(t,a);m.visible=q>0;m.position.set(...kd(WK,x,y,z));m.rotation.set(0,0,0);m.scale.setScalar(MK*max(.001,q));m.material.opacity=.8+.2*sin(t*7+i)};
sh(c10,c11,t=>{kota(t);terang(t);orangLatar(t);L3.position.set(...kd(WK,.1,1.9,-.75));L3.intensity=.3;piM[1].visible=piM[3].visible=false;tiga2(t);siluetK(t,w('iya','bilang'),0,BG[1],.92,.14);siluetK(t,w('iya','bilang')+.18,1,BG[3],.92,.14);
 M(kumis,t,WK,-1.55,1.12,{ry:.35,mulut:MUL.grin,alis:.4,ke:[-.2,1.35,3],aL:[.25,.75,-1.55],aR:[.25,.75,-1.55],hy:.1*sin(t*3)});
 const q=u01(t,tKs-.35,tKs)*(1-u01(t,c11-.2,c11+.1)*.0),s=u01(t,tKs+.35,tKs+.65),T1=kd(WK,lerp(BG[1],.66,s),1.46,.3);if(q>.01)taruh(jariW,[T1[0]+.25*(1-q),T1[1]+.02+.05*sin(PI*s)+.35*(1-q),T1[2]],[.55,.80,.30],.4,'tunjuk',.8)
},K([c10,{p:[-.12,1.25,2.35],l:[-.34,1.16,1.15],f:30,fok:kd(WK,.2,1.0,.4),ap:.30,roll:0,gy:0,ao:1.3,bloom:.25}],[c11,{p:[-.30,1.24,2.35],l:[-.34,1.16,1.15],f:30,fok:kd(WK,.2,1.0,.4),ap:.30,roll:0,gy:0},'halus']));
// ---------- 11. dua orang pindah diam-diam, kamera ikut jalan ke samping
const tPi=w('diam','cuma')-.05,tSb2=w('diam','sebelah')+.35;
sh(c11,c11b,t=>{kota(t);const g=u01(t,tPi,tSb2);terang(t,{x:lerp(-.35,.4,g),muka:[lerp(-.1,.4,g),1.75,3.0]});orangLatar(t);tiga2(t);
 M(kumis,t,WK,-1.0,1.55,{ry:lerp(1.1,.1,u01(t,tPi+.1,tPi+.5)),mulut:MUL.grin,ke:t<tPi+.2?kd(WK,.6,1.4,1.7):[-.4,1.2,3],aR:t<tPi+.3?[-1.35,.1,-1.3]:[.1,.2,-.4],tanganR:'genggam',alis:.6});
 [[3,.20,0],[4,.88,.14]].forEach(([n,x0,d],i)=>{const q=u01(t,tPi+d,tSb2+d),v=q>.02&&q<.98,x=lerp(x0,4.1+.05+i*.72,q),se=t-c11;M(tamu[n],t,WK,x,1.75+.12*i,{...(v?{...langkah(t*13+i,.75),jinjit:.35}:{aL:[-.1,.25+.25*sin(PI*prog(se,1.0,1.7)),-.5],aR:[-.1,.25+.25*sin(PI*prog(se,1.0,1.7)),-.5]}),ry:q<.02?-.5+.35*i:q<.9?1.35:lerp(1.35,-.45,prog(q,.9,1)),mulut:q>.9?MUL.senyum:MUL.datar,miring:.3,ke:q<.02?(se<.9?kd(WK,-1.0,1.5,1.55):se<1.5?kd(WK,i?.3:1.1,1.5,1.8):kd(WK,3.5,1.3,1.5)):v?undefined:kd(WS,-.9,1.45,1.5),hx:q<.02?.10*sin(se*5)*(se<.9):0})});
 M(tini,t,WS,-.95,1.5,{ry:.35,mulut:MUL.tawa,ke:g<.95?kd(WK,3.2,1.4,1.75):[.4,1.2,3],aR:[-2.6,.3,-.5+.4*sin(t*11)],tanganR:'buka',aL:[-.3,.15,-1.0],alis:.6});kursi(tamu[0],t,0)
},K([c11,{p:[-.40,1.27,2.84],l:[-.42,1.15,1.3],f:32,fok:kd(WK,.5,1,1.7),ap:.30,roll:0,gy:0,ao:1.3,bloom:.25}],[tPi-.05,{p:[-.37,1.27,2.80],l:[-.39,1.15,1.3],f:32,fok:kd(WK,.7,1,1.7),ap:.30,roll:0,gy:0},'halus'],[tSb2,{p:[.44,1.25,2.72],l:[.44,1.15,1.3],f:31,fok:kd(WS,.2,1,1.7),ap:.30,roll:0,gy:0},'halus'],[c11b,{p:[.45,1.25,2.70],l:[.45,1.15,1.3],f:31,fok:kd(WS,.2,1,1.7),ap:.30,roll:0,gy:0},'halus']));
// Pak Kumis bingung sendirian, dilihat dari ketinggian orang raksasa
sh(c11b,c12,t=>{kota(t);cahaya(t,{muka:[-.9,2.0,2.7],km:5,x:-.3,z:1.4,utama:18});dalam(WK);orangLatar(t);tiga2(t);const s=t-c11b,g=u01(s,.5,.9);
 siluetK(t,c11b+.3,0,.45,.62,1.75);siluetK(t,c11b+.45,1,1.25,.62,1.8);hilang.forEach(m=>m.rotation.y=-.45);
 M(kumis,t,WK,-.45,1.75,{ry:lerp(1.2,-.55,g)+.25*sin(max(0,s-1)*2.6)*(s>1),mulut:s<.5?MUL.senyum:MUL.ragu,miring:.7,alis:.7,mata:1.15,keR:kd(WK,-.74,1.86,1.66),ikR:g,aR:[-1.6,.3,-1.8],tanganR:'rileks',aL:[-.2,.3,-1.1],hz:.14*g,ke:s<.6?kd(WK,1,1,1.8):s<1.5?[-.95,1.9,2.6]:kd(WK,1,1.1,1.8)});
},K([c11b,{p:[-1.02,1.98,2.75],l:[-.36,1.06,1.42],f:30,fok:kd(WK,-.2,1,1.7),ap:.28,roll:0,gy:0,ao:1.3,bloom:.25}],[c12,{p:[-.92,1.86,2.62],l:[-.37,1.08,1.44],f:29,fok:kd(WK,-.2,1,1.7),ap:.28,roll:0,gy:0},'halus']));
// ---------- 12. tegak dari atas: lubang di mesin, lalu piring sisa mendarat seperti pesawat
const tM2=w('cara','mesinnya'),tS1=w('cara','satu'),tPr=i=>w('cara','lihat')-.85+i*.24,tSe=w('cara','selalu');
sh(c12,c13,t=>{bersih2();cahaya(t,{muka:[.5,3.0,2.8],km:4,z:1.3,utama:20});sorot.position.set(-1.9,3.1,3.4);L1.position.set(1.9,2.6,-1.2);lampu.forEach(g=>g.visible=false);awan.forEach(g=>g.visible=false);peta.set(t,.7);
 const q=u01(t,tS1-.1,tS1+.75);if(q<1){parkir(P1,1);P1.position.set(0,YP+.5*q,1.2+2.6*q*q);P1.rotation.y=0;merah();P1.scale.setScalar(SK*1.25);putarBal(P1,t,34*q);ling.forEach((m,i)=>{const a=pop(t,tM2-.12+i*.1);m.visible=a>0&&q<.05;m.scale.setScalar(max(.001,a*(1+.06*sin(t*9))))});lingM.color.set('#ff7a1c').multiplyScalar(1.6);lingM.opacity=1}
 piring.slice(0,4).forEach((g,i)=>{const[x,z]=SLOT[[2,5,4,1][i]],a=tPr(i),u=clamp((t-a)/.95);if(t<a)return;const e=1-(1-u)**2.2;g.visible=true;g.scale.setScalar(1.32);g.position.set(x+.16*(1-e)*sin((1-e)*5+i),YM+.004+.5*(1-e)**1.5,lerp(z-2.1,z,e));g.rotation.set(.35*(1-e)*(u<1),i*.9+(1-e)*4,.25*(1-e)*sin(i*3));
  const p=pop(t,tSe-.1+i*.09),r=ring[i];r.visible=p>0;const an=i*.9;r.position.set(x+1.32*(.049*cos(an)-.040*sin(an)),YM+.075,z+1.32*(-.049*sin(an)-.040*cos(an)));r.scale.setScalar(max(.001,1.12*p*(1+.05*sin(t*8+i))))})
},K([c12,{p:[0,3.25,1.28],l:[0,.98,1.21],f:31,fok:[0,1,1.3],ap:.2,roll:0,gy:0,ao:1.3,bloom:.25}],[tS1+.5,{p:[0,3.42,1.28],l:[0,.98,1.21],f:37,fok:[0,1,1.5],ap:.2,roll:0,gy:0},'halus'],[c13,{p:[0,3.34,1.28],l:[0,.98,1.21],f:37,fok:[0,1,1.5],ap:.2,roll:0,gy:0},'halus']));
// ---------- 13. dua orang raksasa membalik papan pertanyaan
const tJg=w('tanya','jangan'),tTp=w('tanya','tapi');
sh(c13,c14,t=>{bersih2();peta.visible=false;jalan.visible=true;jalan.buka(1);penanda.forEach(g=>g.visible=false);cahaya(t,{muka:[.2,2.1,.4],km:10,x:0,z:1.9,utama:13});sorot.position.set(.3,3.35,1.0);L2.position.set(0,2.9,3.7);L2.intensity=4;L3.position.set(-2.2,2.6,4.2);L3.intensity=8;depan.visible=true;lampu[0].visible=false;
 const na=u01(t,c13-.1,c13+.55),b=u01(t,tTp-.05,tTp+.55),py=lerp(.75,1.225,na),pz=2.36;papan.visible=true;papan.position.set(0,py+.05*sin(PI*b),pz-.18*sin(PI*b));papan.rotation.set(PI*b*-1,PI,0);papan.rotation.order='YXZ';papan.coret(clamp((t-tJg+.02)/.35)*(t>tJg-.05?1:0));
 const lk=t>tTp+.6?[0,1.6,-.6]:t>tJg-.1&&t<tTp?[0,1.2,2.2]:null,gl=t>tJg&&t<tTp-.1?.16*sin((t-tJg)*9):0,ang=t>tTp+.7?.12*sin((t-tTp-.7)*8)*exp(-(t-tTp-.7)*1.3):0;
 const pg=s=>[s*.50,papan.position.y+(b>.02&&b<.98?.0:.262),papan.position.z+.03];
 wald.set({x:.40,z:2.94,ry:PI+.12,lean:.16,ke:lk||[-.4,1.65,2.6],hy:gl,hx:ang,mulut:t>tTp+.5?MUL.grin:t>tJg?MUL.ragu:MUL.senyum,omong:t<tJg||t>tTp+.2?.45:0,alis:.5,keL:pg(1),ikL:1,tanganL:'genggam',keR:[.16,YM+.05,2.54],ikR:1},t);
 perwira.set({x:-.40,z:2.94,ry:PI-.12,lean:.16,ke:lk||[.4,1.6,2.6],hy:-gl*.7,hx:ang,mulut:t>tTp+.5?MUL.senyum:t>tJg?MUL.o:MUL.datar,alis:t>tTp?.9:.2,mata:t>tTp?1.15:1,keR:pg(-1),ikR:1,tanganR:'genggam',keL:[-.16,YM+.05,2.54],ikL:1},t);
 const lp=t>tTp+.45?abs(sin((t-tTp-.45)*8))*exp(-(t-tTp-.45)*2.4):0;kumis.set({x:.0,y:YM+.004+.07*lp,z:1.02,s:MK,ry:t<tTp+.7?.35:lerp(.35,PI-.3,u01(t,tTp+.7,tTp+1.05)),ke:t<tTp+.7?[0,1.3,2.4]:[0,1.4,-.3],mulut:MUL.senyum,aL:[-.4-1.9*u01(t,tTp+.4,tTp+.6),.3,-.6],aR:[-.4-1.9*u01(t,tTp+.4,tTp+.6),.3,-.6],tanganL:'buka',tanganR:'buka',alis:.6},t)
},K([c13,{p:[.10,1.76,-.50],l:[0,1.22,2.6],f:37,fok:[0,1.3,2.4],ap:.22,roll:0,gy:0,ao:1.2,bloom:.25}],[c14,{p:[-.08,1.74,-.32],l:[0,1.23,2.6],f:36,fok:[0,1.3,2.4],ap:.22,roll:0,gy:0},'halus']));
// ---------- 14. dari samping: mi rebus bersayap terbang di depan muka Wald, lalu jatuh satu-satu
const tJr=w('turun','sekarang'),JM=[tJr+.35,w('turun','jarang')+.35,w('turun','dipesan')+.25,w('turun','pulang')+.1],XM=[-.16,-.02,-.20,-.10];
const miZ=(i,t)=>.20-i*.36+.22*(t-c14-1.4),miY=(i,t)=>YM+.25+.05*(i%2)+.018*sin(t*2+i*2);
sh(c14,c15,t=>{bersih2();cahaya(t,{muka:[1.3,2.0,.9],km:8,x:-.2,z:-.3,utama:22});L2.position.set(.9,1.9,-1.6);peta.set(t*1.3,.9,JM.map((s,i)=>[XM[i],miZ(i,s),s]));awan.forEach((g,i)=>{g.visible=i===0||i===4;g.position.set(g.d[0]-.1,g.d[1]+.02*sin(t+i),g.d[2]-.35)});
 let liat=[XM[3],1.25,0];mi.forEach((g,i)=>{const s=JM[i],T0=.95,u=(t-s+T0)/T0,z=miZ(i,min(t,s));if(t>s+.8)return;const y=u<0?miY(i,t):u<1?lerp(miY(i,s-T0),YM,clamp(u)**1.8):YM-.18*(t-s);g.visible=true;g.scale.setScalar(1.35);g.position.set(XM[i],y,z);const f=clamp(u);g.rotation.set(.55*f+.05*sin(t*3+i),0,(i%2?1:-1)*.7*f*f+.10*sin(t*2.2+i));g.bal.rotation.z=t*(u>0?9:34);
   if(u>0&&u<1.4)liat=[XM[i],y,z];if(u>0)for(let k=0;k<16;k++){const a=k*.045,tt=t-a,uu=(tt-s+T0)/T0;if(uu<0||uu>1)continue;asap.set((i*16+k)%70,XM[i],lerp(miY(i,s-T0),YM,uu**1.8)+.10+.10*a,miZ(i,tt)-.02,.05+.14*a,.6*(1-a/.8),k)}
   for(let k=0;k<10;k++){const q=(t-s)/.7;if(q>0&&q<1)putih.set((i*10+k)%40,XM[i]+.17*cos(k*.63)*q*1.3,YM+.03+.32*q-.34*q*q,z+.17*sin(k*.63)*q*1.3,.06+.08*q,.75*(1-q),k)}});
 for(let k=0;k<4;k++)JM.forEach((s,i)=>{const q=(t-s)/.7;if(q>0&&q<1)putih.set(i*10+k,XM[i]+.14*cos(k*1.6)*q,YM+.03+.36*q-.38*q*q,miZ(i,s)+.14*sin(k*1.6)*q,.07+.09*q,.8*(1-q),k)});
 const ak=t>JM[3];Wd(t,{x:-1.08,z:.02,lean:.20,ke:ak?(t>JM[3]+.45?[1.2,1.62,.6]:[XM[3],.95,miZ(3,JM[3])]):liat,kuatKe:.9,mulut:t<tJr?MUL.senyum:ak?MUL.sedih:MUL.o,alis:t<tJr?.4:.9,mata:t>tJr?1.15:1,keL:[-.80,YM+.05,.30],keR:[-.80,YM+.05,-.24],ikL:1,ikR:1})
},K([c14,{p:[1.62,1.66,.62],l:[-.55,1.37,-.10],f:37,fok:[-.2,1.3,-.1],ap:.2,roll:0,gy:0,ao:1.2,bloom:.28}],[c15,{p:[1.50,1.60,.10],l:[-.55,1.35,-.02],f:36,fok:[-.4,1.3,0],ap:.2,roll:0,gy:0},'halus']));
// ---------- 15. ngomong langsung itu canggung, di HP lebih santai
sh(c15,c15b,t=>{kota(t);terang(t,{x:-.3,z:1.7,muka:[-.2,1.6,3.0],km:2.6});orangLatar(t);kursi(tamu[1],t,2);kursi(tamu[2],t,4);const s=t-c15,q=u01(s,.05,.5);
 M(kumis,t,WK,-.42+.12*q,1.85,{ry:1.05,lean:.10+.26*q,mulut:MUL.grin,mata:1.3,alis:.9,ke:kd(WK,.5,1.5,1.85),aL:[-.4,.3,-1.4],aR:[-.4,.3,-1.4],tanganL:'buka',tanganR:'buka'});
 M(tamu[0],t,WK,.52,1.85,{ry:-.75,lean:-.10-.10*q,mulut:s<.6?MUL.senyum:MUL.ragu,ke:s<.5?kd(WK,-.3,1.6,1.85):s<1.05?[.1,1.25,2.9]:kd(WK,-.3,1.6,1.85),alis:.8,miring:-.6,aR:[-1.2,-.15,-1.9],aL:[-.1,.05,-1.2],tanganR:'rileks',hy:.10*sin(s*9)})
},K([c15,{p:[-.36,1.25,2.75],l:[-.385,1.17,1.5],f:24,fok:kd(WK,0,1.3,1.85),ap:.35,roll:0,gy:0,ao:1.3,bloom:.25}],[c15b,{p:[-.37,1.25,2.60],l:[-.385,1.175,1.5],f:24,fok:kd(WK,0,1.3,1.85),ap:.35,roll:0,gy:0},'halus']));
const kot=(x,a,b,c,d,r,f)=>{x.fillStyle=f;x.beginPath();x.roundRect(a,b,c,d,r);x.fill()},bintang=(x,a,b,r,f)=>{x.fillStyle=f;x.beginPath();for(let i=0;i<10;i++){const q=i%2?r*.45:r,k=-PI/2+i*PI/5;x.lineTo(a+q*cos(k),b+q*sin(k))}x.fill()};
const KOM='Enak, tapi ada yang kurang...',layarN=(n,h,ok)=>x=>{x.fillStyle='#fff';x.fillRect(0,0,780,1640);x.fillStyle='#e9f7ee';x.fillRect(0,0,780,430);T(x,'19.42',110,60,38,INK);x.fillStyle=HJ;x.beginPath();x.arc(390,205,78,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=18;x.lineCap='round';x.beginPath();x.moveTo(352,208);x.lineTo(380,236);x.lineTo(432,178);x.stroke();T(x,'Pesanan selesai',390,350,66,INK);T(x,'Kasih nilai, yuk',390,520,50,'#5a6070',{w:700});for(let i=0;i<5;i++)bintang(x,120+i*135,665,66,i<n?'#ffb21f':'#dcdfe6');T(x,'Komentar',60,815,46,'#7a8090',{al:'left',w:700});kot(x,50,860,680,330,28,'#f3f4f7');const s=KOM.slice(0,h),c=s.length>10?[s.slice(0,10),s.slice(10)]:[s];c.forEach((q,i)=>T(x,q.trim(),90,955+i*96,66,INK,{al:'left'}));kot(x,50,1250,680,160,36,ok?HJ:n?OR:'#d5d8df');T(x,ok?'Terkirim':'Kirim',390,1334,70,'#fff')};
const tNi=w('rating','nilai')-.25,tKo=w('rating','komentar')-.15,tKr=w('paket','selesai')-.55,HPs=2.75;
sh(c15b,c16,t=>{kota(t);terang(t,{x:-.05,z:1.9,muka:[-.1,1.7,3.4],km:4.5,utama:15});orangLatar(t);kursi(tamu[1],t,2);kursi(tamu[2],t,4);
 const e=pop(t,c15b+.12),n=t<tNi?0:min(4,1+Math.floor((t-tNi)/.13)),h=clamp(Math.floor((t-tKo)*24),0,KOM.length),ok=t>tKr;hpX.visible=true;hpX.scale.setScalar(HPs*max(.001,e));hpX.position.set(.06,YM+.012+.104*HPs*max(.001,e),1.78);hpX.rotation.set(-.06,-.10,0);hpX.layar(n+'_'+h+ok,layarN(n,h,ok));
 const px=-.155,my=t<tNi?.40:t<tKo?lerp(.30,.35,n/4):t<tKr-.2?.22+.012*sin(t*20):.13,mx=t<tNi?-.02:t<tKo?lerp(-.03,.0,n/4):-.03,ar=u01(t,tNi-.35,tNi-.05)*(1-u01(t,tKr+.35,tKr+.7));
 tamu[0].set({x:px,y:YM+.004+.02*abs(sin((t-tNi)*12))*(t>tNi&&t<tNi+.6),z:1.84,s:MK*1.12,ry:t<tKr+.4?.75:.15,mulut:ok?MUL.tawa:MUL.senyum,alis:.4,ke:t<c15b+.9?[-.1,1.35,3]:ok&&t>tKr+.5?[-.1,1.35,3]:[.05,YM+my,1.86],keL:[mx,YM+my,1.87],ikL:ar,tanganL:'tunjuk',aL:[-.4,.1,-.8],aR:ok?[-2.7,.25,-.4]:[.1,.15,-.5],tanganR:ok?'genggam':'rileks'},t);
 const pk=u01(t,tKr+.15,tKr+.6);kumis.set({x:lerp(.36,.262,pk),y:YM+.004,z:1.72,s:MK*1.05,ry:-.55,lean:.1,hz:.15,ke:[.06,1.3,2.1],mulut:MUL.o,mata:1.25,alis:.9,aL:[-.5,.1,-1.4],aR:[-.5,.1,-1.4],vis:pk>.01},t)
},K([c15b,{p:[-.05,1.36,3.42],l:[-.01,1.24,1.8],f:32,fok:[.05,1.3,1.8],ap:.22,roll:0,gy:0,ao:1.2,bloom:.22}],[tNi,{p:[.0,1.33,3.12],l:[.02,1.24,1.8],f:31,fok:[.05,1.3,1.8],ap:.22,roll:0,gy:0},'halus'],[c16,{p:[.04,1.31,3.02],l:[.04,1.24,1.8],f:31,fok:[.05,1.3,1.8],ap:.22,roll:0,gy:0},'halus']));
// ---------- 16. kartu gratis, warungnya penuh lagi, dari atas
const penuh=(t,o=()=>({}))=>[0,3,1,4,2].forEach((n,i)=>kursi(tamu[n],t,i,o(i)));
sh(c16,c17,t=>{kota(t);cahaya(t,{muka:[-.2,2.1,3.2],km:5,x:-.3,z:1.4,utama:17});dalam(WK);orangLatar(t);penuh(t);M(kumis,t,WK,-1.55,1.15,{ry:.6,mulut:MUL.senyum,ke:kd(WK,.3,1.1,.3),aL:[-.7,.1,-1.2],aR:[-.7,.1,-1.2]});M(tini,t,WS,-1.45,1.1,{ry:.2})
},K([c16,{p:[.05,2.05,3.05],l:[-.30,1.26,1.2],f:33,fok:kd(WK,0,1,.5),ap:.25,roll:0,gy:0,ao:1.2,bloom:.22}],[c17,{p:[-.45,1.95,2.95],l:[-.38,1.26,1.2],f:33,fok:kd(WK,0,1,.5),ap:.25,roll:0,gy:0},'halus']));
// ---------- 17. pertanyaan yang benar, jawaban kompak, kerupuk raksasa
const tAp=w('akhir','apa')-.1,tKm=w('akhir','semua')-.05,tKe=w('akhir','kerupuknya')-.08,tJt=w('akhir','pak',1)>w('akhir','kerupuknya')?w('akhir','pak',1)+.2:end('akhir')-.12;
const hentak=(t,i=0)=>t>tJt?.20*abs(sin((t-tJt)*11-i*.4))*exp(-(t-tJt)*4.5):0;
sh(c17,c18,t=>{kota(t);terang(t,{km:3.6});orangLatar(t);const k=t>tKe,j=t>tKm;
 penuh(t,i=>({ke:j||t>tAp?(t>tJt-.35?kd(WK,.05,.9,1.9):kd(WK,-1.3,1.55,1.25)):undefined,...(j?{aR:[k?-1.75:-1.35,-.35,-.35],tanganR:'tunjuk',mulut:k?MUL.tawa:MUL.o,omong:k&&t<end('akhir')?1:0,alis:.6,hx:0}:{}),bob:-.36+hentak(t,i)}));
 const q=u01(t,tAp-.35,tAp);M(kumis,t,WK,-1.6+.1*q,1.2,{ry:lerp(.45,.95,q),lean:.05+.18*q-.32*u01(t,tKe,tKe+.25),mulut:j?MUL.kaget:q>.5?MUL.o:MUL.ragu,omong:t>tAp&&t<tKm-.3?.8:0,mata:k?1.4:1.1,alis:k?1:.5,ke:t>tJt-.35?kd(WK,.05,.9,1.9):kd(WK,.3,1.3,.12),bob:hentak(t,2),aL:[-.4-.5*q,.2+.4*(k?1:0),-1.3],aR:[-.4-.5*q,.2+.4*(k?1:0),-1.3],tanganL:'buka',tanganR:'buka'});
 const T0=[WK[0]+.05*MK,YM+.06,WK[1]+2.0*MK],tu=u01(t,tKe+.05,tJt-.22),na=u01(t,tJt+.12,tJt+.6),y=t<tJt-.2?lerp(YM+.95,YM+.34,tu):max(YM+.018,YM+.34-4.9*(t-tJt+.2)**2*1.7);if(t>tKe){krup.visible=true;krup.scale.setScalar(2.5);krup.position.set(T0[0],t<tJt-.2?y:y+.03*abs(sin((t-tJt)*14))*exp(-max(0,t-tJt)*6)*(t>tJt),T0[2]);krup.rotation.set(t<tJt-.2?1.25:lerp(1.25,.0,prog(t,tJt-.2,tJt+.1)),.4,0);if(na<1)taruh(jariW,[T0[0],(t<tJt-.2?y:YM+.34)+.075+.8*na,T0[2]+.0],[.30,.90,.25],.5,'jepit',.85)}
},K([c17,{p:[-.40,1.31,2.95],l:[-.44,1.16,1.15],f:34,fok:kd(WK,0,1.1,.5),ap:.28,roll:0,gy:0,ao:1.3,bloom:.25}],[c18,{p:[-.44,1.28,2.78],l:[-.44,1.15,1.15],f:34,fok:kd(WK,0,1.1,.7),ap:.24,roll:0,gy:0},'halus']));
// ---------- 18. semua dapat kerupuk, kamera mundur: kembali ke ruang peta
sh(c18,99,t=>{kota(t);const g=u01(t,c18+1.2,c18+4.2);cahaya(t,{muka:[0,lerp(1.8,2.2,g),lerp(3.0,4.6,g)],km:lerp(3.6,8,g),x:lerp(-.3,0,g),z:lerp(1.5,1.1,g),utama:lerp(17,22,g)});dalam(WK);orangLatar(t);
 penuh(t,i=>({aR:[-1.35-.35*max(0,sin(t*3+i*1.7)),-.02,-1.5-.45*max(0,sin(t*3+i*1.7))],mulut:MUL.senyum,ke:i%2?kd(WK,-1.5,1.5,1.1):undefined}));BG.forEach((x,i)=>{const m=krupK[i];m.visible=true;m.scale.setScalar(MK*2.0);m.position.set(...kd(WK,x+.2,.80,.80));m.rotation.set(.2,i,.1)});for(let i=5;i<10;i++){const m=krupK[i];m.visible=true;m.scale.setScalar(.9);m.position.set(WK[0]+.1+.05*sin(i*2.4),YM+.012+(i-5)*.011,WK[1]+.52+.05*cos(i*2.4));m.rotation.set(.1*sin(i),i,.1*cos(i))}
 krup.visible=true;krup.scale.setScalar(2.5);krup.position.set(WK[0]+.05*MK,YM+.018,WK[1]+2.0*MK);krup.rotation.set(0,.4,0);
 M(kumis,t,WK,-1.5,1.25,{ry:.55,mulut:MUL.tawa,ke:g<.4?kd(WK,.4,1.1,.3):[0,1.5,4],aR:[-2.5,.3,-.5+.35*sin(t*8)],tanganR:'buka',alis:.5});M(tini,t,WS,-1.45,1.1,{ry:.2});kursi(tamu[0],t,0);
 Wd(t,{...tepiW,z:1.75,ke:g<.8?[-.3,1.1,1.2]:[0,1.6,5],mulut:MUL.grin,alis:.4});Pw(t,{z:1.75,ke:g<.9?[-.3,1.1,1.2]:[0,1.6,5],mulut:MUL.senyum,aL:[.45,-.05,-.55],aR:[.45,-.05,-.55]})
},K([c18,{p:[-.43,1.30,2.80],l:[-.43,1.13,1.2],f:34,fok:kd(WK,0,1,.8),ap:.26,roll:0,gy:0,ao:1.2,bloom:.25}],[c18+1.2,{p:[-.42,1.32,2.88],l:[-.42,1.13,1.2],f:34,fok:kd(WK,0,1,.8),ap:.26,roll:0,gy:0},'halus'],[c18+4.2,{p:[0,2.35,6.3],l:[0,1.36,.6],f:46,fok:[0,1.1,1.2],ap:.14,roll:0,gy:0},'halus'],[D.duration,{p:[0,2.38,6.6],l:[0,1.38,.6],f:46,fok:[0,1.1,1.2],ap:.14,roll:0,gy:0},'halus']));
// ---------- tulisan
jd('Yang bolong SAYAPNYA',-.3,w('hook','tapi')-.05,{z:80,r:0});jd('Yang dilapis MESINNYA?!',w('hook','harus'),4.75,{z:76,r:0,w:OR});
jd('Kisah nyata, 1943',w('perang','perang')-.1,c2-.05,{z:80,r:0,w:'#1f6b4c'});
jd('Yang dilapis yang mana?',w('tebak','jadi'),c4-.05,{z:76,r:0});
const atas=t=>{judul(t);
 muncul(t,W/2,360,w('wald','abraham'),w('wald','ngitungnya')+.6,()=>{kartu(-370,-92,740,184,34);tulis('Abraham Wald',0,-30,72,INK,{al:'center'});tulis('ahli statistik',0,44,48,OR,{al:'center',w:700})});
 muncul(t,W/2,360,tPl-.1,c6-.05,()=>{kartu(-400,-70,800,140,34);tulis('Ini semua yang selamat',0,3,62,INK,{al:'center'})});
 muncul(t,W/2,360,w('hilang','mesin')+.1,w('hilang','karena')+.1,()=>{kartu(-400,-70,800,140,34);tulis('Kena mesin: 0 di sini',0,3,64,MR,{al:'center'})});
 muncul(t,W/2,340,tSb-.08,AKHIR-.02,()=>{X.fillStyle=MR;X.beginPath();X.roundRect(-450,-104,900,208,30);X.fill();tulis('SURVIVORSHIP BIAS',0,-28,82,'#fff',{al:'center'});tulis('ketipu sama yang selamat',0,52,46,'#ffe3b0',{al:'center',w:700})});
 balon(t,tEn,tJw+.05,kd(WK,-1.25,2.25,1.15),'Enak nggak?',62);[[0,'Enak!'],[2,'Enak!'],[4,'Enaaak!']].forEach(([i,s],n)=>balon(t,tJw+.1+n*.16,c10-.02,kd(WK,BG[i],n===2?2.02:1.72,.12),s,48,'#e4f6e8'));
 balon(t,w('diam','sebelah')+.1,c11b-.02,kd(WS,-.75,2.05,1.5),'Mampir, Kak!',52);balon(t,c11b+.75,c12-.02,kd(WK,-.45,2.25,1.75),'Lho, ke mana?',56);
 muncul(t,W/2,350,tSe+.15,c13-.03,()=>{kartu(-400,-70,800,140,34);tulis('Timunnya disisain terus',0,3,60,MR,{al:'center'})});
 muncul(t,W/2,430,w('turun','menu')-.05,c15-.05,()=>{kartu(-400,-140,800,290,34);tulis('Mi rebus per minggu (contoh)',0,-92,42,'#6b7080',{al:'center',w:700});[24,17,9,2].forEach((v,i)=>{const a=i?JM[i-1]-.1:c14,q=pop(t,a);if(q<=0)return;const x=-285+i*190;X.fillStyle=i===3?MR:i===0?HJ:'#f0a02a';X.beginPath();X.roundRect(x-70,-50,140,170,22);X.fill();tulis(''+v,x,38,96*min(1.1,q),'#fff',{al:'center'})})});
 balon(t,c15+.1,c15b-.02,kd(WK,-.32,2.25,1.85),'Enak kan? KAN?',56);balon(t,c15+.75,c15b-.02,kd(WK,.62,2.02,1.85),'Hehe... iya',46,'#eef1f6');
 muncul(t,W/2,360,w('paket','habis')-.05,c16-.05,()=>{kartu(-430,-70,860,140,34);tulis('Muncul habis pesanan selesai',0,3,56,INK,{al:'center'})});
 gratis(t,c16+.0,w('paket','gratis')-.12,w('paket','starter')+.1,c17-.05,{judul:'Paket Free',kaki:'sampai 25 menu, 1 akun staf'});
 balon(t,tAp,tKe-.1,kd(WK,-1.25,2.3,1.2),'Apa yang kurang?',60);balon(t,tKe,c18-.02,kd(WK,.35,2.05,.12),'KERUPUKNYA, PAK!',72,OR,'#fff');
 penutup(t,w('cta','punya')-.1,w('cta','order')-.05)};
{const C=cue,l=(n,a,m,q,g)=>{for(let i=0;i<m;i++)C(n,a+i*q,g)};
C('baling',.0,.5);C('baling',1.5,.4);C('baling',3.0,.35);C('ledakanS',.55,.45);C('ledakanS',1.02,.4);C('ledakanS',1.72,.35);C('ledakanS',2.67,.3);C('ting',tMs-.05,.7);C('berkilau',tMs,.4);C('wusPanjang',4.7,.6);C('dumFilm',5.0,.45);C('saklarLampu',6.6,.5);
MD.forEach(([p,i,a],n)=>{if(n)C('baling',a+.1,.3);C('remCicit',a+.86,.22);C('mendarat',a+.84,.5)});
for(let i=0;i<7;i++)C('ketukKertas',tSy-.08+i*.085,.35);for(let i=0;i<5;i++)C('ketukKertas',tBd+i*.085,.35);C('ting',tMm-.05,.6);C('geser3',tMm+.28,.4);C('besiP',tBs-.2,.6);C('mikir',w('tebak','mana'),.5);
PS.forEach(s=>C('besi',s-.03,.9));C('sukses1',PS[1]+.3,.35);C('gesekS',c5+.1,.2);C('ideMuncul',w('wald','ngitungnya')-.15,.6);C('wus',tLh-.3,.5);
kosong.forEach((_,i)=>C('pop',w('hilang','mesin')+.25+i*.16,.35));C('wusPanjang',w('hilang','karena')-.6,.5);JT.forEach(q=>{C('siulTurun',q[3]-1.1,.45);C('byur',q[3]-.05,.75);C('uap',q[3]+.15,.4)});
C('kaget',w('istilah','selamat')-.05,.5);C('wusGanda',w('istilah','namanya')-.5,.4);C('besi',w('istilah','namanya')+.33,.9);C('besi',w('istilah','namanya')+.58,.9);C('cap',tSb-.06,.9);
C('baling',c8+.05,.35);C('gulungS',c8+.05,.8);C('kertas',c8+.7,.5);[0,.16,.32,.55].forEach((d,i)=>C(i===3?'papan':'kayuPutar',tW+d,.5));[.2,.36,.5].forEach(d=>C('papan',tW+d,.35));
C('kafe',c9,.25);C('sapa',c9+.35,.3);C('pop',tEn-.12,.25);l('pop',tJw+.1,3,.16,.45);C('piring',c9+1.1,.3);C('ting',w('iya','bilang'),.4);C('ting',w('iya','bilang')+.18,.4);C('wus',tKs-.35,.4);C('ketukKertas',tKs,.4);
l('langkah3',tPi+.05,9,.17,.35);C('belPintu',tSb2-.15,.5);C('pop',w('diam','sebelah')+.1,.45);C('krik',c11b+.7,.5);C('mikir',c11b+1.3,.4);
C('ting',tM2-.1,.6);C('wusPanjang',tS1-.05,.45);piring.slice(0,4).forEach((_,i)=>C('piring',tPr(i)+.82,.42));piring.slice(0,4).forEach((_,i)=>C('ketukKertas',tSe-.1+i*.09,.35));
C('papan',c13+.4,.45);C('gesekPena',tJg-.03,.8);C('salah',tJg+.28,.35);C('wusGanda',tTp-.05,.6);C('papan',tTp+.5,.6);C('sukses1',tTp+.6,.4);
C('baling',c14,.35);C('baling',c14+1.5,.3);JM.forEach((s,i)=>{C('siulTurun',s-.85,i<3?.32:.5);C('byur',s-.03,i<3?.5:.8)});C('sedih',JM[3]+.25,.35);
C('kaget',c15+.08,.3);C('pop',c15+.1,.4);C('jatuhBas',c15b+.14,.4);l('sentuh1',tNi,4,.13,.5);C('ketikCepat',tKo,.4);C('kirim',tKr,.6);C('sukses2',tKr+.12,.4);
C('cap',w('paket','gratis')-.12,.6);C('koinUp',w('paket','gratis')+.1,.4);C('gesekPena',c17+.3,.25);C('pop',tAp,.5);C('kaget',tKm,.4);C('popBanyak',tKe,.5);C('wusPendek',tKe+.05,.35);C('kriuk',tJt-.02,.65);C('hantam',tJt,.3);C('badumTss',tJt+.25,.45);
C('kunyah',c18+.1,.4);C('kriuk',c18+.5,.4);C('wusPanjang',c18+1.3,.45);C('pop',w('cta','punya')-.05,.4);C('ketik',w('cta','order')-.05,.4)}
putar({c:{perang:at('perang')-.1,pulang:c2,tebak:c3,logis:c4,wald:c5,hilang:c6,istilah:c7,warung:c8,kumis:c9,iya:c10,diam:c11,bingung:c11b,cara:c12,tanya:c13,turun:c14,rating:c15,hp:c15b,paket:c16,akhir:c17,cta:c18},film:F,atas,bpm:96,kunci:/^(lubang|mesinnya|pulang|bolong|sayap|besi|mana|wald|berhasil|mesin|pernah|selamat|survivorship|bias|warung|enak|sebelah|alasannya|piring|disisain|kurang|jarang|hp|nilai|komentar|gratis|kerupuknya|order\.genfity\.com)$/i,mute:[],suasanaBunyi:[],musik:[['epik','0','perang'],['detektif','perang','hilang'],['senar','hilang','istilah'],['ayunan','istilah','cara'],['detektif','cara','rating'],['bossa','rating','akhir'],['ayunan','akhir','D']]});
