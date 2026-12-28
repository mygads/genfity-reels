// REEL 11b: dokumenter satwa di savana. Bahasa kamera: lensa panjang dari jauh, mengintip lewat rumput, menggeser pelan mengikuti kawanan, dan drone tegak dari atas. Tidak pernah miring atau berputar.
import {S,THREE,cam,D,X,W,H,PI,sin,cos,at,wd,end,cue,putar,clamp,lerp,prog,out,INK,OR,kartu,tulis,muncul,kitar} from '/film/sinema.js';
import {F,sh,jd,judul,pop,jatuh,ukurT} from '/film/bantu.js';import {MR,HJ} from '/film/benda.js';import {MUL,DUDUK} from '/film/manusia.js';import {mj} from '/film/anim.js';
import {OX,WX,acak,intip,kO,kW,pintu,jauh,ayam,mangkok,batang,debu,jln,matahari,bersih as bersih1,layarDi,terserah,ngikut,sari,nisa,dedi,lala,hendra,putri,magang,rini,heroes,hpN,rumput,rumputA,jerapah} from './dunia.js';
import {sembunyi2} from './dunia2.js';import {mulai2,atas2,T2} from './bagian2.js';
const bersih=t=>{jerapah[0].position.set(-3.5,0,-13);bersih1(t);sembunyi2()};
const {abs,max,min,exp,floor}=Math,w=wd,u01=(t,a,b)=>mj(prog(t,a,b)),deg=PI/180;
export const AKHIR=at('kenapa')-.12;
const tKw=w('hook','kawanan'),tKl=w('hook','keluar'),tAl=at('alam')-.12,tPi=w('alam','pindah'),tDr=w('alam','dari')-.14,tAc=w('alam','ber'),tMn=w('alam','menuju'),tWr=w('alam','warung');
const tTd=at('tanda')-.12,tLh=w('tanda','leher'),tPr=w('tanda','perutnya'),tBn=w('tanda','bunyi'),tMr=w('tanda','mereka')-.12,tNg=w('tanda','nggak'),tTa=w('tanda','tahu'),tMk=w('tanda','makan');
const tPm=at('pimpin')-.12,tDp=w('pimpin','depan'),tTs=w('pimpin','terserah'),tBl=w('pimpin','belakang'),tNk=w('pimpin','ngikut');
const tWg=at('warung')-.12,tRn=w('warung','rini'),tSd=w('warung','sendirian'),tAy=w('warung','ayamnya'),tDb=w('warung','dua'),tPo=w('warung','potong'),tYd=w('warung','yang')-.12,tDt=w('warung','datang'),tTg=w('warung','tiga');
const tMg=at('magang')-.12,tAm=w('magang','magang'),tJl=w('magang','jalannya'),tPl=w('magang','pelan'),tDi=w('magang','dia')-.12,tKu=w('magang','kuahnya');
// lensa panjang: titik yang dilihat, arah, tinggi, tinggi bidang pandang h, jarak d
const TL=({ke,az=0,el=.02,h=3,d=14,ap=.34,fok,...r})=>({p:kitar(ke,d,az,el),l:ke,f:2*Math.atan(h/2/d)/deg/1.14,fok:fok||ke,ap,roll:0,gy:.0035,ao:1.15,bloom:.12,...r});
const KT=(t,K)=>{let i=0;while(i<K.length-2&&t>=K[i+1][0])i++;const[a,A]=K[i],[b,B]=K[i+1]||K[i],q=mj(clamp((t-a)/((b-a)||1))),o={};for(const k of new Set([...Object.keys(A),...Object.keys(B)])){const u=A[k]??B[k],v=B[k]??A[k];o[k]=Array.isArray(u)?u.map((z,j)=>lerp(z,v[j],q)):lerp(u,v,q)}return TL(o)};
const debuDi=(t,P,o=.16)=>{debu.a.forEach((_,i)=>{const p=P[i%P.length],u=(t*.8+acak(i,7))%1;debu.set(i,p[0]-.9*u+.3*(acak(i,8)-.5),.10+.42*u,p[2]+.5*(acak(i,9)-.5),lerp(.25,1.1,u),o*sin(PI*u),i+t*.2)})};
// susunan kawanan: jarak ke pemimpin [mundur, samping]
const FM=new Map([[terserah,[0,0]],[sari,[-1.0,.62]],[dedi,[-1.25,-.55]],[nisa,[-2.15,.30]],[hendra,[-2.5,-.75]],[lala,[-3.3,.75]],[putri,[-3.6,-.25]],[ngikut,[-4.6,.35]]]);
const EK=new Map([[terserah,{mulut:MUL.grin,alis:.4,lean:.02,hx:-.10}],[sari,{mulut:MUL.o,alis:.5}],[dedi,{mulut:MUL.datar,alis:-.1}],[nisa,{mulut:MUL.senyum}],[hendra,{mulut:MUL.sedih,alis:.5}],[lala,{mulut:MUL.ragu}],[putri,{mulut:MUL.senyum,alis:.3}],[ngikut,{mulut:MUL.datar,mata:.7}]]);
const kawanan=(t,x0,z0=0,{lebar=1,b=.85,ke,kec=1}={})=>{const P=[];for(const p of heroes){const[a,c]=FM.get(p),x=x0+a,z=z0+c*lebar;P.push([x,0,z]);jln(p,t,{x,z,b,...EK.get(p),...(ke?{ke:ke(p,x,z)}:{hy:.35*sin(t*.9+p.o.seed)}),...(p===ngikut?hpPose(x,z):{})})}return P};
const hpPose=(x,z)=>{hpN.visible=true;hpN.position.set(x+.40,1.16,z+.02);hpN.rotation.set(0,-PI/2,0);hpN.rotateX(-.55);hpN.scale.setScalar(1);return{keR:[x+.36,1.09,z+.05],ikR:1,tanganR:'pegang',hx:.42,hy:0,ke:null}};
// ================= 1. mengintip pintu kantor dari balik rumput
const aP=tKl-.25;
const K1=t=>KT(t,[[0,{ke:[OX+.4,1.55,0],h:3.75,d:16,az:PI/2,el:.012}],[tKl,{ke:[OX+.6,1.52,0],h:3.55,d:16,az:PI/2,el:.012}],[tAl,{ke:[OX+1.6,1.42,0],h:3.45,d:15,az:PI/2,el:.012}]]);
sh(0,tAl,t=>{bersih(t);matahari(OX+2,0,8);const q=u01(t,.05,.5)*.22+.78*u01(t,aP,aP+.55);pintu(q);const kk=K1(t);intip(kk,{buka:lerp(.45,1,out(prog(t,-.1,.75)))});
 const kl=max(0,t-aP-.15),P=[];
 // pemimpin menyembul duluan, menengok kiri kanan
 {const sb=u01(t,.12,.6)*(1-u01(t,1.05,1.4)),tk=u01(t,tKw+.05,tKw+.5),hyy=t<.95?0:t<tKw?0:.75*sin((t-tKw)*3.6)*(1-u01(t,aP-.2,aP+.2)),x=OX-.55+.55*max(sb,tk)+1.45*max(0,kl-.05);
  if(kl<=.05)terserah.set({x,z:.02-.0*sb,ry:PI/2,lean:.10+.12*sb,hy:hyy,hx:.02,mulut:t<1.2?MUL.o:MUL.ragu,mata:1.25,alis:.6,keR:t<1.3?[x+.24,1.50*1,-.0]:[x+.30,1.02,-.34],ikR:1,tanganR:t<1.3?'tunjuk':'buka',keL:[OX-.12,1.18,.30],ikL:1-tk*.6,tanganL:'buka'},t);
  else jln(terserah,t,{x,z:.02,...EK.get(terserah),mata:1.15});P.push([x,0,0])}
 // yang lain menempel di kaca, lalu tumpah keluar
 heroes.slice(1).forEach((p,i)=>{const kiri=i%2?1:-1,z0=kiri*(.62+.42*floor(i/2)*.9),mul=aP+.30+i*.20,g=max(0,t-mul),x0=OX-.52-.28*floor(i/2),x=x0+1.5*g,z=lerp(z0,z0*.55+.1*kiri,u01(t,mul-.2,mul+.6));
  if(g<=0){const nm=t*2.2+i*1.7;p.set({x:x0+.10*sin(nm)*.3,z:g>-.2?z:z0,ry:PI/2,lean:.10,hz:.10*sin(nm),mulut:[MUL.o,MUL.kaget,MUL.ragu][i%3],mata:1.2,alis:.6,keL:[OX-.20,1.32+.05*sin(nm),z0-.20],keR:[OX-.20,1.28+.05*cos(nm),z0+.20],ikL:1,ikR:1,tanganL:'buka',tanganR:'buka'},t)}
  else jln(p,t,{x,z,...EK.get(p),mata:1.1});P.push([x,0,z])});
 if(kl>0)debuDi(t,P.filter(q=>q[0]>OX+.6).concat([[OX+.6,0,0]]),.12);
},K1);
// ================= 2. migrasi: kamera menggeser mengikuti kawanan
const x2=t=>-9+1.62*(t-tAl);
const K2=t=>{const x=x2(t);return KT(t,[[tAl,{ke:[x-1.0,1.20,0],h:3.55,d:17,az:.86,el:.03,ap:.30}],[tDr,{ke:[x-1.5,1.25,0],h:3.95,d:17,az:.80,el:.03,ap:.30}]])};
sh(tAl,tDr,t=>{bersih(t);const x=x2(t);matahari(x-2,0,10);const P=kawanan(t,x,0,{lebar:1.15});intip(K2(t),{n:12});jauh(i=>i<16?{x:x-5.6-.62*floor(i/2)-.3*acak(i,3),z:(i%2?.75:-.75)+.7*(acak(i,4)-.5),f:(x-i*.4)/.255}:null);debuDi(t,P.concat([[x-6,0,.4],[x-7.5,0,-.4]]),.20)},K2);
// ================= 3. drone tegak dari atas: dari ruang ber-AC menuju warung
const pjk=(t,i)=>{const v=OX+2.2+(t-tDr)*7.6;return v-1.15*i-.35*acak(i,21)};
const jalurZ=x=>.9*sin(x*.22)*clamp((x-OX-2)/6)*clamp((WX-3-x)/6);
sh(tDr,tTd,t=>{bersih(t);rumputA.visible=true;matahari(0,0,24);jauh(i=>{const x=pjk(t,i*.55);return x>OX+.6?{x:min(x,WX-1.6-.35*(i%5)),z:jalurZ(x)+(i%3-1)*.95+.4*(acak(i,22)-.5),f:t*11+i*1.3,s:1.75}:null});
 rini.set({...(([x,y,z])=>({x,z}))(kW(-.5,0,-.35)),ry:-PI/2,mulut:MUL.senyum},t)},t=>{const q=u01(t,tDr,tTd-.3),x=lerp(-3.6,2.2,q),h=lerp(35,33,q),d=70;return{p:[x-.02,d,0],l:[x,0,0],f:2*Math.atan(h/2/d)/deg/1.14,fok:d,ap:.02,roll:PI/2,gy:0,ao:.9,bloom:.08}});
// ================= 4. ciri-ciri: kartu nama di leher, perut bunyi
const K4=t=>KT(t,[[tTd,{ke:[-2,1.20,.6],h:1.80,d:13,az:.22,el:.02,ap:.5}],[tPr-.15,{ke:[-2,1.21,.6],h:1.72,d:13,az:.22,el:.02,ap:.5}],[tPr+.4,{ke:[-2,1.18,.6],h:1.46,d:13,az:.22,el:.02,ap:.5}],[tMr,{ke:[-2,1.18,.6],h:1.40,d:13,az:.22,el:.02,ap:.5}]]);
const krk=t=>t>tBn-.08?exp(-(t-tBn+.08)*2.2)*sin((t-tBn)*42):0;
sh(tTd,tMr,t=>{bersih(t);matahari(-2,.6,6);const pr=u01(t,tPr-.05,tPr+.3),kg=t>tBn-.05;
 sari.set({x:-2+.012*krk(t),z:.6,ry:.12,lean:-.05,ke:t<tPr-.1?[-2+3*sin((t-tTd)*1.3),1.5,9]:kg&&t>tBn+.35?[-1.7,1.55,8]:[-2,.9,2.2],mulut:kg?(t>tBn+.35?MUL.ngeyel:MUL.o):t<tPr?MUL.datar:MUL.ragu,mata:kg?1.25:1,alis:kg?.8:.1,keL:[lerp(-2.24,-2.10,pr),lerp(.86,1.02,pr),lerp(.64,.80,pr)],ikL:1,tanganL:'rileks',keR:[lerp(-1.76,-1.90,pr),lerp(.86,1.04,pr),lerp(.64,.80,pr)],ikR:1,tanganR:'rileks'},t);
 sari.kartu.rotation.z=.20*sin((t-tTd)*4.2)*exp(-(t-tTd)*.5);
 hendra.set({x:-3.15,z:-2.6,ry:.5,...EK.get(hendra),ke:[4,1.5,5]},t);nisa.set({x:-.75,z:-3.4,ry:-.3,mulut:MUL.senyum,ke:[-6,1.5,4]},t);intip(K4(t),{n:10,tinggi:-.1})},K4);
// ================= 5. berkelompok, dan nggak ada yang tahu mau makan apa
const P5=[[terserah,.02,.75],[nisa,-.62,.35],[dedi,.62,.30],[sari,-.30,-.42],[hendra,.36,-.50],[lala,-.92,-.75],[putri,.95,-.80],[ngikut,.02,-1.25]],X5=2;
const K5=t=>KT(t,[[tMr,{ke:[X5,1.22,0],h:3.0,d:16,az:.04,el:.055,ap:.22}],[tPm,{ke:[X5,1.20,0],h:2.72,d:16,az:.04,el:.055,ap:.22}]]);
sh(tMr,tPm,t=>{bersih(t);matahari(X5,0,8);intip(K5(t),{n:10,tinggi:-.12});
 P5.forEach(([p,x,z],i)=>{const X0=X5+x,tb=tMr+.02+i*.03,ms=u01(t,tMr-.3,tMr+.75),rp=floor((t-tMr)*1.55+acak(i,31)),aw=(t-tMr)*1.55+acak(i,31)-rp,ar=k=>[[-7,1.6,3],[7,1.6,3],[X5+(acak(k*7+i,32)-.5)*2.4,1.55,1.2],[0,2.4,8]][floor(acak(k*3+i,33)*4)],A=ar(rp-1),B=ar(rp),q=mj(clamp(aw/.28)),ke=A.map((v,j)=>lerp(v,B[j],q)),an=t>tTa-.12+i*.045?1:0,ag=u01(t,tTa-.12+i*.045,tTa+.18+i*.045)*(1-u01(t,tPm-.35,tPm-.05));
  const zz=z-1.5*(1-ms),jj=ms<.98;if(jj){jln(p,t,{x:X0,z:zz,ry:0,b:.8*(1-ms)+.05,...EK.get(p),fs:zz/.255,ke:[X0,1.5,9]});return}
  p.set({x:X0,z,ry:-.12*x,ke:an?[X5,1.5,14]:ke,bob:.022*ag,lean:-.03*ag,hz:.16*ag*(i%2?1:-1),mulut:an?MUL.ragu:[MUL.datar,MUL.o,MUL.ragu][rp%3<0?0:(rp+i)%3],alis:an?.9:.25,mata:an?1.12:1.05,keL:[X0-.40,1.14,z+.24],keR:[X0+.40,1.14,z+.24],ikL:ag,ikR:ag,tanganL:an?'buka':'rileks',tanganR:an?'buka':'rileks'},t)})},K5);
// ================= 6. barisan: yang depan Terserah, yang belakang Ngikut. Kamera menggeser dari depan ke belakang
const x6=t=>4+1.05*(t-tPm),UR=[terserah,sari,hendra,nisa,dedi,putri,lala,ngikut],J6=1.02;
const g6=t=>u01(t,tBl-.75,tBl+.65);
const K6=t=>{const x=x6(t)-J6*7*g6(t);return TL({ke:[x+.05,1.10,0],h:2.75+.5*sin(PI*g6(t)),d:15,az:.42,el:.03,ap:.42})};
sh(tPm,tWg,t=>{bersih(t);const x0=x6(t);matahari(x0-J6*7*g6(t),0,8);const P=[];UR.forEach((p,i)=>{const x=x0-J6*i,z=.10*sin(i*2.1);P.push([x,0,z]);const o={x,z,b:.72,...EK.get(p)};
  if(p===terserah){const tn=u01(t,tDp-.2,tDp+.2)*(1-u01(t,tTs+.55,tTs+.9)),ag=u01(t,tTs-.05,tTs+.25)*(1-u01(t,tTs+.9,tTs+1.2));Object.assign(o,{ke:tn>.5&&t<tTs?[x+8,1.7,1]:[x+3,1.6,6],mulut:t>tTs?MUL.tawa:MUL.grin,alis:.6,keR:t<tTs-.05?[x+.52,1.42,z-.08]:[x+.18,1.22,z-.46],ikR:max(tn,ag),tanganR:t<tTs-.05?'tunjuk':'buka',keL:[x+.20,1.20,z+.46],ikL:ag,tanganL:'buka'})}
  else if(p===ngikut)Object.assign(o,hpPose(x,z));else o.hy=.4*sin(t*.8+i*1.9);jln(p,t,o)});debuDi(t,P,.14);intip(K6(t),{n:12,tinggi:-.05})},K6);
// ================= 7. warung: Mbak Rini sendirian, ayam dua belas potong
const [rx,,rz]=kW(-.42,0,-.36);
const K7=t=>KT(t,[[tWg,{ke:[WX-.1,1.42,0],h:3.75,d:16,az:-PI/2+.10,el:.03,ap:.20}],[tAy-.25,{ke:[WX-.1,1.40,0],h:3.35,d:16,az:-PI/2+.10,el:.03,ap:.20}],[tDb,{ke:[WX-.25,1.32,.12],h:2.95,d:15,az:-PI/2+.10,el:.055,ap:.34}],[tYd,{ke:[WX-.25,1.32,.12],h:2.88,d:15,az:-PI/2+.10,el:.055,ap:.34}]]);
const TA=i=>tDb-.05+i*.058;
sh(tWg,tYd,t=>{bersih(t);matahari(WX-1,0,7);if(t<tAy)intip(K7(t),{n:12,tinggi:-.10*0-.3*u01(t,tAy-.4,tAy)});else intip(K7(t),{n:0});
 ayam.forEach((m,i)=>{const q=t-TA(i),y=q>0&&q<.30?.10*sin(PI*q/.30):0;m.position.y=m.dasar[1]+y});
 const lp=u01(t,tRn-.1,tRn+.3)*(1-u01(t,tSd+.25,tSd+.6)),hit=t>tAy-.1,j=clamp(floor((t-TA(0))/.058),0,11),mm=ayam[j].dasar,H=kW(mm[0]-.05,mm[1]+.16,mm[2]-.10);
 rini.set({x:rx,z:rz,ry:-PI/2+(hit?.10:0),lean:hit?.20:.05,ke:hit?(t>tPo+.1?[WX-9,1.6,-1]:kW(mm[0],mm[1],mm[2])):[WX-9,1.75,1.2*sin(t*1.1)],mulut:hit?(t>tPo+.1?MUL.ragu:MUL.o):MUL.grin,omong:hit&&t<tPo?.5:0,alis:hit?.2:.4,
  keR:hit?H:[rx-.24,lerp(1.10,1.74,lp)+.0,rz-.34+.10*sin(t*11)*lp],ikR:1,tanganR:hit?'tunjuk':'buka',keL:kW(-.72,1.0,.02),ikL:1,tanganL:'rileks'},t)},K7);
// ================= 8. dari balik warung: tiga puluh orang di cakrawala
const K8=t=>KT(t,[[tYd,{ke:[WX+.55,1.52,-.02],h:2.75,d:11,az:PI/2-.02,el:.015,ap:.13}],[tMg,{ke:[WX+.55,1.52,-.02],h:2.55,d:11,az:PI/2-.02,el:.015,ap:.13}]]);
sh(tYd,tMg,t=>{bersih(t);matahari(WX-3,0,12);const x=WX-8.2+1.55*(t-tYd),P=kawanan(t,x,.42,{lebar:1.75,ke:(p,a,b)=>[WX,1.5,0]});jauh(i=>i<26?{x:x-3.2-.62*floor(i/3),z:(i%3-1)*1.35+.8*(acak(i,41)-.5),f:(x-i*.3)/.255}:null);debuDi(t,P.map(p=>[p[0],0,p[2]*1.3]),.22);
 const br=u01(t,tDt+.12,tDt+.42),kg=t>tTg-.1,[ax,,az]=kW(-.22,0,-.62);rini.set({x:ax,z:az,ry:lerp(-PI/2,PI/2,br),bob:kg?.05*exp(-(t-tTg+.1)*5)*abs(sin((t-tTg)*18)):0,ke:br>.5?[WX+12,1.55,-.2]:[WX-9,1.6,0],mulut:kg?MUL.teriak:MUL.o,mata:kg?1.4:1.15,alis:kg?1:.5,keL:[ax+lerp(-.2,.10,br),lerp(1.0,1.50,br),az-.19],keR:[ax+lerp(-.2,.10,br),lerp(1.0,1.50,br),az+.19],ikL:br,ikR:br,tanganL:'buka',tanganR:'buka'},t)},K8);
// ================= 9. ujung barisan: anak magang, jalannya paling pelan. Kamera diam
const X9=3,xm=t=>X9-9.6+.62*(t-tMg);
const K9=t=>KT(t,[[tMg,{ke:[X9-8.6,1.18,.1],h:3.1,d:15,az:.62,el:.03,ap:.26}],[tJl,{ke:[X9-8.1,1.10,.1],h:2.75,d:15,az:.62,el:.03,ap:.26}],[tDi,{ke:[X9-7.35,1.08,.1],h:2.5,d:15,az:.62,el:.03,ap:.26}]]);
sh(tMg,tDi,t=>{bersih(t);const x=X9-4.9+2.6*(t-tMg);matahari(X9-8,0,9);const P=kawanan(t,x,.95,{lebar:.8,ke:()=>[X9+20,1.6,1]});heroes.forEach(p=>{if(p.root.position.x>X9+5.4)p.root.visible=false});if(ngikut.root.position.x>X9+5.4)hpN.visible=false;
 const m=xm(t),lap=u01(t,tPl-.25,tPl+.1),f=m/.16;jln(magang,t,{x:m,z:.08,b:.62,fs:m/.42,lean:.20,hx:.16,hz:.10*sin(t*2.6),bob:-.05+.02*abs(cos(f)),mulut:MUL.o,omong:0,mata:.62,alis:.7,miring:.5,ke:t<tJl?[X9+6,1.7,0]:null,keR:[m+.17,1.45,.02+.05*sin(t*7)],ikR:lap,tanganR:'rileks',aL:[.1,.10,-.15]});debuDi(t,P,.24);intip(K9(t),{n:12,tinggi:-.08})},K9);
// ================= 10. kebagian kuahnya doang
const XK=8.4;
const K10=t=>KT(t,[[tDi,{ke:[XK,1.08,.35],h:1.95,d:11,az:.10,el:.20,ap:.34}],[tKu-.1,{ke:[XK,1.05,.40],h:1.72,d:11,az:.10,el:.26,ap:.34}],[AKHIR,{ke:[XK,1.05,.40],h:1.66,d:11,az:.10,el:.26,ap:.34}]]);
sh(tDi,AKHIR,t=>{bersih(t);matahari(XK,.4,6);batang.visible=mangkok.visible=true;batang.position.set(XK,.0,-.02);const tw=u01(t,tKu-.25,tKu+.15),sd=t>tKu+.25;
 const My=lerp(.80,.76,tw),Mz=.40;mangkok.position.set(XK,My,Mz);mangkok.rotation.set(.36*tw,0,.05*sin(t*3)*(1-tw));mangkok.scale.setScalar(1.25);mangkok.kuah.rotation.x=-PI/2;
 magang.set({x:XK,z:0,ry:0,...DUDUK,bob:-.36,lean:.12,ke:sd?[XK+.6,1.4,9]:[XK,.62,.55],mulut:t<tKu-.3?MUL.senyum:sd?MUL.sedih:MUL.o,mata:sd?1.12:1.05,alis:sd?.95:.4,miring:sd?.8:0,hz:sd?.10:0,keL:[XK-.15,My+.02,Mz-.02],keR:[XK+.15,My+.02,Mz-.02],ikL:1,ikR:1,tanganL:'pegang',tanganR:'pegang'},t);
 [[sari,-1.5,-3.2],[hendra,1.35,-3.6],[dedi,.35,-4.4]].forEach(([p,x,z],i)=>p.set({x:XK+x,z,ry:.9-i*.8,mulut:MUL.tawa,omong:.5,ke:[XK+x*.2,1.5,z+.5],keR:[XK+x+.18,1.36+.06*sin(t*5+i),z+.30],ikR:1,tanganR:'jepit'},t))},K10);
mulai2({TL,KT,EK,FM,kawanan,debuDi,bersih});
// ================= tulisan
jd('AWAS, KAWANAN LAPAR!',.02,tKl-.1,{w:OR,z:70,r:-.02,y:545});
const jenis=(t,a,b,n,lt,x=W/2,y=352)=>muncul(t,x,y,a,b,()=>{const u=max(ukurT(n,84),ukurT(lt,40)*1)+120;kartu(-u/2,-98,u,196,30);X.fillStyle=OR;X.beginPath();X.roundRect(-u/2+24,-62,12,124,6);X.fill();tulis(n,14,-22,84,INK,{al:'center'});tulis(lt,14,50,40,'#7a6a4a',{al:'center',w:500})});
const vK=new THREE.Vector3(),garis=(t,a,b,p,q,c='#fff')=>{const e=out(prog(t,a,a+.28))*(1-prog(t,b-.12,b));if(e<=0)return;X.save();X.globalAlpha=min(1,e*1.4);X.strokeStyle=c;X.lineWidth=6;X.lineCap='round';X.shadowColor='rgba(20,16,8,.45)';X.shadowBlur=12;X.beginPath();X.moveTo(...q);X.lineTo(lerp(q[0],p[0],e),lerp(q[1],p[1],e));X.stroke();X.restore()};
const lingkar=(t,a,b,p,r,c=OR)=>{const e=out(prog(t,a,a+.32));if(e<=0||t>b)return;X.save();X.globalAlpha=1-prog(t,b-.12,b);X.strokeStyle=c;X.lineWidth=9;X.lineCap='round';X.shadowColor='rgba(20,16,8,.4)';X.shadowBlur=10;X.beginPath();X.ellipse(p[0],p[1],r,r*1.12,-.1,-PI/2,-PI/2+e*6.4);X.stroke();X.restore()};
const atas=t=>{judul(t);atas2(t,jenis);
 muncul(t,W/2,352,tAl+.62,tDr-.05,()=>{kartu(-400,-98,800,196,30);tulis('MIGRASI HARIAN',0,-30,46,'#c4553a',{al:'center',ls:8});tulis('Jam 12.00 siang',0,40,76,INK,{al:'center'})});
 // jalur migrasi di gambar drone
 if(t>tDr&&t<tTd){const e=prog(t,tMn-.35,tWr+.25);X.save();X.strokeStyle='#fff';X.lineWidth=9;X.lineCap='round';X.setLineDash([4,26]);X.shadowColor='rgba(40,25,5,.6)';X.shadowBlur=10;X.beginPath();for(let i=0;i<=60;i++){const u=i/60;if(u>e)break;const x=lerp(OX+2.2,WX-2.6,u),q=layarDi([x,.1,jalurZ(x)-2.1]);i?X.lineTo(...q):X.moveTo(...q)}X.stroke();X.restore();
  const q=layarDi([OX-1.6,8,0]),r=layarDi([WX+.6,3,0]);muncul(t,q[0]+285,min(1240,q[1]),tAc-.12,tTd,()=>{kartu(-215,-54,430,108,26);tulis('Ruang ber-AC',0,3,56,INK,{al:'center'})});muncul(t,r[0],r[1]+150,tWr-.05,tTd,()=>{X.fillStyle=OR;X.beginPath();X.roundRect(-150,-54,300,108,26);X.fill();tulis('Warung',0,3,62,'#fff',{al:'center'})})}
 if(t>tTd&&t<tMr){sari.kartu.getWorldPosition(vK);const p=layarDi([vK.x,vK.y-.07,vK.z]);lingkar(t,tTd+.42,tPr-.08,p,92);garis(t,tTd+.55,tPr-.08,[p[0]+66,p[1]-84],[W/2+270,456]);jenis(t,tTd+.18,tPr-.08,'Kartu nama','tanda pengenal kawanan');
  if(t>tBn-.08){const c=layarDi([-2,.98,.76]);for(let i=0;i<3;i++){const u=(t-tBn+.08)*1.5-i*.28;if(u<=0||u>1)continue;X.save();X.globalAlpha=(1-u)*.9;X.strokeStyle='#fff';X.lineWidth=10*(1-u)+3;X.beginPath();for(let a=0;a<=64;a++){const A=a/64*PI*2,r=80+230*u+12*sin(A*9+t*30)*(1-u);a?X.lineTo(c[0]+r*cos(A),c[1]+r*.8*sin(A)):X.moveTo(c[0]+r*cos(A),c[1]+r*.8*sin(A))}X.stroke();X.restore()}}}
 // tanda tanya
 if(t>tMr&&t<tPm)P5.slice(0,6).forEach(([p,x,z],i)=>{const a=tNg+.1+i*.13,k=pop(t,a)*(1-prog(t,tPm-.2,tPm-.05));if(k<=.01)return;const q=layarDi([X5+x,1.98+.05*sin(t*3+i),z]);X.save();X.translate(q[0],q[1]);X.scale(k,k);X.rotate(.12*sin(t*4+i*2));tulis('?',0,0,104,OR,{al:'center',st:'#fff',sw:16});tulis('?',0,0,104,OR,{al:'center'});X.restore()});
 jenis(t,tTs-.08,tBl-.45,'Terserah','Pemimpinus bingungus');jenis(t,tNk-.08,tWg-.02,'Ngikut','Buntutus setiakus');
 muncul(t,W/2,520,tDb-.05,tYd-.02,()=>{const n=clamp(floor((t-TA(0))/.058)+1,1,12);kartu(-390,-92,780,184,30);tulis('Ayam',-335,4,70,INK);tulis(n+' potong',335,4,82,OR,{al:'right'})});
 muncul(t,W/2,352,tTg-.06,tMg-.02,()=>{X.fillStyle=MR;X.beginPath();X.roundRect(-330,-92,660,184,30);X.fill();tulis('Yang datang',-285,4,54,'#fff');tulis('30',285,4,128,'#fff',{al:'right'})});
 jenis(t,tAm-.08,tDi-.02,'Anak magang','Telatus selalus');
 muncul(t,W/2,352,tKu-.02,AKHIR-.02,()=>{kartu(-330,-98,660,196,30);tulis('Ayam: 0',0,-32,62,MR,{al:'center'});tulis('Kuah: banyak',0,44,58,INK,{al:'center'})})};
{const C=cue;C('angin',0,.5);C('geser3',.05,.4);C('kepakBurung',.3,.35);C('swish',.12,.3);C('pintu',aP,.5);C('wusPendek',aP+.05,.4);for(let i=0;i<9;i++)C('langkah3',aP+.35+i*.19,.4,(i%3-1)*.3);C('ramai',aP+.4,.25);
C('wusPanjang',tAl-.05,.35);for(let i=0;i<12;i++)C('tapak8',tAl+.1+i*.27,.30,(i%3-1)*.4);C('taiko3',tPi-.05,.5);C('pop',tAl+.62,.4);
C('wusDalam',tDr-.05,.55);C('kipas',tAc-.2,.45);C('pop',tAc-.12,.4);for(let i=0;i<6;i++)C('tick',tMn-.3+i*.14,.35);C('ding',tWr-.02,.5);
C('jepret',tTd+.02,.45);C('gesekPena',tTd+.42,.5);C('geram8',tBn-.08,.9);C('boing1',tBn+.28,.3);
C('langkahM',tMr,.35);for(let i=0;i<6;i++)C('pop',tNg+.1+i*.13,.35,(i-2.5)*.16);C('mikir',tMk-.1,.4);C('krik',tPm-.72,.35);
C('jepret',tPm+.02,.4);C('sukses2',tTs-.05,.45);for(let i=0;i<12;i++)C('langkah',tPm+.1+i*.33,.22,(i%2-.5)*.4);C('wusPanjang',tBl-.7,.35);C('womp',tNk-.02,.4);
C('jepret',tWg+.02,.35);C('wajan3',tWg+.2,.2);C('wusPendek',tAy-.2,.35);for(let i=0;i<12;i++)C('pop1',TA(i),.42,-.3+i*.05);C('ding',tPo-.05,.45);
C('taiko3',tYd+.05,.6);C('taiko3',tDt+.1,.6);C('kaget',tTg-.1,.7);C('hantam',tTg-.04,.5);for(let i=0;i<8;i++)C('tapak8',tYd+.1+i*.21,.4,(i%3-1)*.4);
for(let i=0;i<8;i++)C('langkah3',tMg+.05+i*.14,.4,(i%2-.5)*.8);C('wusPanjang',tMg+.6,.35);C('jepret',tAm-.06,.4);for(let i=0;i<5;i++)C('langkah',tJl-.1+i*.42,.35);C('hela',tPl+.05,.7);
C('sendok',tDi+.25,.4);C('plung',tKu-.15,.5);C('womp',tKu+.25,.5)}
putar({c:{alam:tAl,drone:tDr,tanda:tTd,bingung:tMr,pimpin:tPm,warung:tWg,datang:tYd,magang:tMg,kuah:tDi,...T2},film:F,atas,bpm:100,kunci:/^(berisik|kawanan|lapar|pindah|ber-ac|warung|kartu|perutnya|terserah|ngikut|sendirian|dua|belas|tiga|puluh|magang|pelan|kuahnya|ditebak|kaget|perasaan|sepi|dikit|peak|hour|forecasting|catat|seminggu|porsi|senin|sabtu|beda|cadangan|sebelum|lupa|ganjal|sendiri|jam|genfity|gratis|tagihan|siap|kebagian|order\.genfity\.com)$/i,suasanaBunyi:[],musik:[['savana','0','tanda',.8],['tip','tanda','pimpin',['Am','F']],['savana','pimpin','magang'],['tip','magang','istilah',['Am','E']],['savana','istilah','contoh'],['jalan','contoh','telat'],['tegang','telat','ganjal'],['tip','ganjal','laporan',['Am','F']],['akustik','laporan','besok'],['savana','besok','akhir'],['santai','akhir','cta'],['savana','cta','D']]});
