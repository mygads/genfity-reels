// REEL 12b: ruang peta. Contoh bagian 1 (detik 0-34,6). Bahasa kameranya beda dari 17c: terbang bareng miniatur, mundur besar, tegak dari atas, dua orang berhadapan, lalu meluncur di atas peta.
import {S,THREE,X,W,H,PI,sin,cos,at,wd,end,cue,suasana,putar,genangan,surya,sorot,isi,langit,clamp,lerp,prog,io,out,inn,INK,OR,kartu,tulis,muncul,L1,L2,L3,tex} from '/film/sinema.js';
import {F,K,sh,jd,judul,pop,taruh,cap} from '/film/bantu.js';import {MR,HJ,bidang} from '/film/benda.js';import {MUL,campur} from '/film/manusia.js';import {kabut} from '/film/efek.js';import {mj} from '/film/anim.js';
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
sh(c7,99,t=>{bersih();cahaya(t,{muka:[.2,2.2,.9],km:10,x:0,z:1.9,utama:20});sorot.position.set(.3,3.35,1.2);L2.position.set(0,2.9,3.7);L2.intensity=4;L3.position.set(-2.2,2.6,4.2);L3.intensity=8;depan.visible=true;lampu[0].visible=false;peta.set(t,.6);bw(P1,0,2.12);P1.position.y+=.115;buku.visible=true;bw(P2,-.56,1.05);bw(P3,.56,1.05);merah();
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
// ---------- tulisan
jd('Yang bolong SAYAPNYA',-.3,w('hook','tapi')-.05,{z:80,r:0});jd('Yang dilapis MESINNYA?!',w('hook','harus'),4.75,{z:76,r:0,w:OR});
jd('Kisah nyata, 1943',w('perang','perang')-.1,c2-.05,{z:80,r:0,w:'#1f6b4c'});
jd('Yang dilapis yang mana?',w('tebak','jadi'),c4-.05,{z:76,r:0});
const atas=t=>{judul(t);
 muncul(t,W/2,360,w('wald','abraham'),w('wald','ngitungnya')+.6,()=>{kartu(-370,-92,740,184,34);tulis('Abraham Wald',0,-30,72,INK,{al:'center'});tulis('ahli statistik',0,44,48,OR,{al:'center',w:700})});
 muncul(t,W/2,360,tPl-.1,c6-.05,()=>{kartu(-400,-70,800,140,34);tulis('Ini semua yang selamat',0,3,62,INK,{al:'center'})});
 muncul(t,W/2,360,w('hilang','mesin')+.1,w('hilang','karena')+.1,()=>{kartu(-400,-70,800,140,34);tulis('Kena mesin: 0 di sini',0,3,64,MR,{al:'center'})});
 muncul(t,W/2,340,tSb-.08,AKHIR+.3,()=>{X.fillStyle=MR;X.beginPath();X.roundRect(-450,-104,900,208,30);X.fill();tulis('SURVIVORSHIP BIAS',0,-28,82,'#fff',{al:'center'});tulis('ketipu sama yang selamat',0,52,46,'#ffe3b0',{al:'center',w:700})})};
{const C=cue,l=(n,a,m,q,g)=>{for(let i=0;i<m;i++)C(n,a+i*q,g)};
C('baling',.0,.5);C('baling',1.5,.4);C('baling',3.0,.35);C('ledakanS',.55,.45);C('ledakanS',1.02,.4);C('ledakanS',1.72,.35);C('ledakanS',2.67,.3);C('ting',tMs-.05,.7);C('berkilau',tMs,.4);C('wusPanjang',4.7,.6);C('dumFilm',5.0,.45);C('saklarLampu',6.6,.5);
MD.forEach(([p,i,a],n)=>{if(n)C('baling',a+.1,.3);C('remCicit',a+.86,.22);C('mendarat',a+.84,.5)});
for(let i=0;i<7;i++)C('ketukKertas',tSy-.08+i*.085,.35);for(let i=0;i<5;i++)C('ketukKertas',tBd+i*.085,.35);C('ting',tMm-.05,.6);C('geser3',tMm+.28,.4);C('besiP',tBs-.2,.6);C('mikir',w('tebak','mana'),.5);
PS.forEach(s=>C('besi',s-.03,.9));C('sukses1',PS[1]+.3,.35);C('gesekS',c5+.1,.2);C('ideMuncul',w('wald','ngitungnya')-.15,.6);C('wus',tLh-.3,.5);
kosong.forEach((_,i)=>C('pop',w('hilang','mesin')+.25+i*.16,.35));C('wusPanjang',w('hilang','karena')-.6,.5);JT.forEach(q=>{C('siulTurun',q[3]-1.1,.45);C('byur',q[3]-.05,.75);C('uap',q[3]+.15,.4)});
C('kaget',w('istilah','selamat')-.05,.5);C('wusGanda',w('istilah','namanya')-.5,.4);C('besi',w('istilah','namanya')+.33,.9);C('besi',w('istilah','namanya')+.58,.9);C('cap',tSb-.06,.9)}
putar({c:{perang:at('perang')-.1,pulang:c2,tebak:c3,logis:c4,wald:c5,hilang:c6,istilah:c7},film:F,atas,bpm:96,kunci:/^(lubang|mesinnya|pulang|bolong|sayap|besi|mana|wald|berhasil|mesin|pernah|selamat|survivorship|bias)$/i,mute:[],suasanaBunyi:[],musik:[['epik','0','perang'],['detektif','perang','hilang'],['senar','hilang','istilah'],['ayunan','istilah','D']]});
