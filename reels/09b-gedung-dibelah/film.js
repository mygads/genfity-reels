// REEL 09b: gedung dibelah dari samping. Bahasa kamera: SELALU lurus dari depan, simetris, pindah tempat dengan menembus dinding, mundur lurus, atau ikut lift. Tidak pernah miring, tidak pernah menyudut.
import {S,THREE,cam,D,X,W,H,PI,sin,cos,at,wd,end,cue,suasana,putar,genangan,surya,sorot,isi,langit,clamp,lerp,prog,io,out,inn,INK,OR,kartu,tulis,muncul,L1,L2,L3} from '/film/sinema.js';
import {F,sh,jd,judul,pop,taruh,jatuh,lengkung,ukurT} from '/film/bantu.js';import {MR,HJ} from '/film/benda.js';import {MUL,DUDUK,langkah} from '/film/manusia.js';import {kabut} from '/film/efek.js';import {mj} from '/film/anim.js';
import {XB,XG,XW,XM,Y1,Y2,YR,label,mobil,LB,lift,luar,awan,kelopak,SEL,NG,YPG,goban,POLA,mangkuk,XP,YP,kubus,laser,panahB,papanH,jam,alat,sinar,SD,YD,kotakS,antre,tLB,WR,standQR,hpS,slamet,hara,kawan,kenji,yuki,mekanik,ahli,krA,krB,hutan,tgH,tgK,batuJ,GD,mejaW} from './dunia.js';import {mulai2,atas2,sembunyi2,T2} from './bagian2.js';import {koki,pemilik,pbA,pbB,XS} from './dunia2.js';
const {abs,max,min,exp,floor}=Math,w=wd,u01=(t,a,b)=>mj(prog(t,a,b)),deg=PI/180;
export const AKHIR=at('masalah')-.1;
const tTp=w('hook','tapi'),tOn=w('hook','onderdil'),tMb=w('hook','mobil'),tJp=at('pabrik'),tPb=w('pabrik','pabrik'),tTm=w('pabrik','ditempelin'),tSc=at('satu'),tSk=w('satu','sekali'),tDu=w('satu','dua'),tSp=w('satu','sepuluh'),tLm=w('satu','lama'),tMu=at('muat'),tDk=w('muat','dikit'),tGr=w('muat','garis'),tDb=w('muat','dibaca'),tAr=w('muat','arah');
const tHr=at('hara'),tNm=w('hara','namanya'),tMs=w('hara','masahiro'),tSu=w('hara','suka'),tGo=w('hara','go'),tBt=at('batu'),tPt=w('batu','putih'),tLi=w('batu','lihat'),tLah=w('batu','lah'),tNy=w('batu','nyimpan'),tKr=at('arah'),tSm=w('arah','samping'),tBw=w('arah','bawah'),tMt=w('arah','muatnya'),tJh=w('arah','jauh');
// kamera depan: titik tengah x,y dan tinggi bidang pandang h (di bidang belah z=1)
const FV=20,KD=(x,y,h,z=1)=>{const d=h/2/Math.tan(FV*1.14/2*deg);return{x,y,h,p:[x,y,z+d],l:[x,y,z],f:FV,fok:[x,y,z-.95],ap:.22,roll:0,gy:0,ao:1.25,bloom:.16}};
const KL=(t,K)=>{let i=0;while(i<K.length-2&&t>=K[i+1][0])i++;const[a,A]=K[i],[b,B]=K[i+1]||K[i],q=mj(clamp((t-a)/((b-a)||1)));return KD(lerp(A[0],B[0],q),lerp(A[1],B[1],q),exp(lerp(Math.log(A[2]),Math.log(B[2]),q)))};
const semuaT=[slamet,hara,kawan,kenji,yuki,mekanik,ahli,krA,krB];
const bersih=t=>{sembunyi2();GD.visible=lift.visible=true;luar.position.x=hutan.position.x=0;mejaW.position.z=.12;mejaW.rotation.y=0;standQR.position.set(XW+.40,.77,.42);standQR.rotation.y=0;suasana('siang');genangan(0,0);kabut('#cfe3ee',.0022);S.environmentIntensity=.5;isi.intensity=.62;isi.color.set('#fff3e2');isi.groundColor.set('#d8b48c');langit.visible=true;
 for(const p of semuaT)p.root.visible=false;for(const g of[mobil,WR,standQR,hpS,kotakS,alat,sinar,laser,tgH,tgK,...panahB,...kubus,...antre,...label,...batuJ,...mobil.bagian])g.visible=false;luar.visible=hutan.visible=true;kelopak.hilang();awan(t);lift.position.y=Y1;goban.position.set(XM,YPG+.081,.02);goban.rotation.set(0,0,0);goban.scale.setScalar(1);goban.traverse(o=>{if(o.isMesh)o.castShadow=true});papanH.tulis(t>tLm?10:0);jam.a.rotation.z=-.8;jam.b.rotation.z=.4};
// matahari dari depan kiri supaya masuk ke ruang yang terbelah
const terang=(x,y,{k=3.0,lp=1.6,wrn='#fff0d8'}={})=>{surya.target.position.set(x,y,-.3);surya.position.set(x-5.5,y+5.6,12);surya.color.set(wrn);surya.intensity=k;surya.target.updateMatrixWorld();L1.color.set('#ffd9a6');L1.position.set(x,y+.9,.75);L1.intensity=lp;L2.color.set('#ffe6c4');L2.position.set(x-1.4,y+1.0,.3);L2.intensity=lp*.6;L3.color.set('#ffe6c4');L3.position.set(x+1.4,y+1.0,.3);L3.intensity=lp*.6;sorot.intensity=0};
const mejaB=(x,y,z)=>({ikL:1,ikR:1,keL:[x-.2,y,z],keR:[x+.2,y,z]});
// penghuni gedung yang selalu ada
const penghuni=(t,{hr=false}={})=>{
 krA.set({x:XB-.92,y:Y1,z:-.42,...DUDUK,lean:.14,hx:.12,mulut:MUL.datar,ikL:1,ikR:1,keL:[XB-1.1,Y1+.80,-.10+.02*sin(t*9)],keR:[XB-.8,Y1+.80,-.10+.02*sin(t*9+2)]},t);
 krB.set({x:XB+.92,y:Y1,z:-.42,...DUDUK,lean:.1,hy:-.3*sin(t*.7),mulut:MUL.senyum,ikL:1,ikR:1,keL:[XB+.72,Y1+.80,-.08],keR:[XB+1.02,Y1+.80,-.10+.03*sin(t*7)]},t);
 kawan.set({x:XM+.98,y:YR+.04,z:.02,ry:-PI/2,...DUDUK,lean:.12,hx:.2,mulut:MUL.datar,...mejaB(XM+.5,YPG+.03,0),keL:[XM+.52,YPG+.03,.2],keR:[XM+.52,YPG+.03,-.2]},t);
 if(hr)hara.set({x:XM,y:YR+.04,z:-.78,...DUDUK,lean:.14,hx:.2,...mejaB(XM,YPG+.03,-.32)},t)};
const kelopakJ=(t,n=46)=>{for(let i=0;i<n;i++){const u=(t*.11+i*.137)%1,a=i*2.4;kelopak.set(i,[XB-1.7+((i*.71)%3.6)+.35*u+.12*sin(t*1.1+a),YR+3.0*(1-u)+.03,-.9+((i*.37)%1.7)],[t*1.3+a,a,t*.9+a],1)}};
// ---------- mobil: bagian melayang lalu terpasang
const mobilRakit=(t,a,b)=>{mobil.visible=true;const s=.72;mobil.scale.setScalar(s);mobil.position.set(XB-.18,.05,-.35);const q=u01(t,a,b),n=1-q,ay=.05*n*sin(t*2.2),kk=t>b?.03*exp(-(t-b)*7)*sin((t-b)*30):0;mobil.position.y+=kk;mobil.badan.position.set(0,1.12*n+ay,0);mobil.badan.rotation.set(0,0,.04*n*sin(t*1.7));
 mobil.roda.forEach((r,i)=>{const[x,y,z]=r.pos;r.position.set(x*(1+.62*n),y+(.16+.9*(i%2))*n*(i<2?.35:1.2)+.05*n*sin(t*2+i),z+.35*n*(i<2?1:-.3));r.rotation.set(0,0,-5*n)});{const m=mobil.mesin;m.position.set(m.pos[0]*(1-.9*n),m.pos[1]+.42*n+ay,m.pos[2]+.55*n);m.rotation.set(0,.9*n*sin(t*1.1),0)}
 mobil.bagian.forEach((g,i)=>{const p=u01(t,a+.02*i,b-.25+.012*i);g.visible=p<.98;const A=i*2.4,R=.55+.95*((i*.618)%1),x0=XM+1.45*cos(A)*(.35+.65*R),y0=1.35+1.05*sin(A)*R*.8+.05*sin(t*2+i);g.position.set(lerp(x0,XM+.5*cos(A),p),lerp(max(.3,min(2.6,y0)),.6,p),lerp(.45+.2*sin(i),-.3,p));g.rotation.set(t*.8+i,t*.6+i*2,0);g.scale.setScalar(1.25*(1-.8*p))})};
// ---------- gudang
const TJ=LB.map((_,i)=>tTm-.42+i*.158),SCN=[tSk+.08,tDu+.22,...Array.from({length:8},(_,i)=>tSp-.18+i*.135)];
const gudang=(t)=>{kotakS.visible=true;const kb=t>tLm?0:0;kotakS.position.y=YD;
 // antrean kardus: datang terus, lalu menumpuk
 antre.forEach((g,i)=>{g.visible=true;const s=.82;g.scale.setScalar(s);if(i<5){const tb=XG+1.55-i*.62,d=tPb+.1+i*.30,x=lerp(XG-2.9-i*.2,tb,1-(1-prog(t,d-.9,d+1.0))**2);g.position.set(x,.725+.48*s/2,-1.0);g.rotation.set(0,0,0);g.visible=x>XG-1.62}else{const j=i-5,a=tDu+.55+j*.42,y=.725+.48*s*(1.5+j);g.visible=t>a&&j<2;g.position.set(XG+1.30,y+jatuh(t-a,1.1),-1.0);g.rotation.set(0,(j%2-.5)*.16,(j%2-.5)*.03)}});
 // label ditempel
 label.forEach((m,i)=>{const a=TJ[i],q=prog(t,a-.26,a);m.visible=q>0;const B=tLB(i),A=[XG-.62,1.32,.55],p=lengkung(A,B,.12,q*q*(3-2*q));m.position.set(...p);m.position.z+=.12*sin(PI*q);const k=t>a?1+.18*exp(-(t-a)*12)*cos((t-a)*30):.8+.2*q;m.scale.setScalar(SD*k);m.rotation.set(0,0,LB[i][2]+(1-q)*1.4);const g=t-SCN[i];m.material.emissiveIntensity=g>0?1.5*exp(-g*5)+.0:0;m.material.color.set(g>.05?'#cfeecb':'#ffffff')});
 const nT=TJ.findIndex(a=>t<a+.02),nS=SCN.filter(a=>t>=a).length;papanH.tulis(nS);
 const cp=u01(t,tLm-.15,tLm+.25);
 // Yuki menempel label
 {const i=nT<0?9:nT,q=nT<0?0:prog(t,TJ[i]-.16,TJ[i])*(1-prog(t,TJ[i],TJ[i]+.02)),ak=t>TJ[0]-.5&&t<TJ[9]+.15?1:0,B=tLB(i),kb=[XG-.60,1.30,.42],tu=[max(XG-.52,min(B[0],XG-.38)),lerp(1.05,1.3,.5+.5*sin(t*19)),.44],sl=t>TJ[9]+.2;
  const ht=sl?[XG-.96,1.02,.24]:[lerp(kb[0],tu[0],ak*(.5+.5*sin(t*20))),lerp(kb[1],tu[1],ak),.44];
  yuki.set({x:XG-.98,z:.12,ry:PI/2-.62,lean:.12+.05*ak*sin(t*20)-.02*cp,ke:t<tSc-.1?[XG,1.1,.5]:t<tSk?[XG+.9,1.5,.2]:cp>.5?[XG-.3,1.62,3]:[XG+.1,1.05,.5],hx:.05,hz:.10*cp,mulut:cp>.5?MUL.ragu:t<tSc?MUL.senyum:MUL.datar,mata:cp>.5?.55:1,alis:t<tSc?.3:-.1,keR:ht,ikR:sl?.0:1,tanganR:sl?'rileks':'jepit',aR:[-.35,.12,-1.3],keL:[XG-.72,1.12,.36],ikL:sl?1-cp:1,tanganL:sl?'rileks':'genggam',aL:[-.3,.1,-1.2]},t)}
 // Kenji memindai satu-satu
 {const j=SCN.filter(a=>t>=a-.1).length,i=min(9,max(0,j-1)),k=min(9,i+1),B=tLB(i),C=tLB(k),m=u01(t,SCN[i]+.12,max(SCN[i]+.14,(SCN[k]||0)-.03)),mulai=u01(t,tSc-.1,tSc+.35),L=j===0?tLB(0):[0,1,2].map(q=>lerp(B[q],C[q],i===k?0:m)),lem=cp;
  const hp0=[XG+.58,lerp(1.06,1.17,.5)+(L[1]-YD)*.45,.66],istir=[XG+.80,.98,.46],hnd=hp0.map((v,q)=>lerp(istir[q],v,mulai*(1-lem)));hnd[1]-=.0*lem;
  const getar=t>tSp-.3&&t<tLm-.1?.012*sin(t*60):0;alat.visible=true;alat.position.set(hnd[0]+getar,hnd[1]+.05,hnd[2]+.02);alat.lookAt(...(mulai>.5&&lem<.5?L:[hnd[0]-.5,hnd[1]-.45*lem,hnd[2]+.1]));
  const g=SCN.reduce((a,s)=>max(a,t>=s-.05&&t<s+.10?1:0),0);sinar.visible=!!g;if(g){const v=new THREE.Vector3(0,0,.15).applyMatrix4((alat.updateMatrixWorld(),alat.matrixWorld));sinar.ke(v.toArray(),L)}
  const sek=t>tLm+.1;kenji.set({x:XG+1.02,z:.14,ry:-(PI/2-.62),lean:.12+.16*cp,ke:cp>.5?[XG+.75,1.05,3]:mulai<.5?[XG,1.2,1.2]:L,hx:.10*cp,hz:-.12*cp,mulut:t<tSc?MUL.senyum:t<tSp-.2?MUL.datar:cp>.5?MUL.sedih:MUL.ngeyel,mata:cp>.4?.5:t>tSp-.2?1.08:1,alis:cp>.5?.55:t>tSp-.2?-.35:.1,miring:cp>.5?.7:0,keL:hnd,ikL:1,tanganL:'genggam',keR:[lerp(XG+.72,XG+.92,sek?1:0),lerp(1.05,1.60,u01(t,tLm+.12,tLm+.42)),lerp(.34,.44,cp)],ikR:sek?1:mulai,tanganR:'rileks',bob:-.05*cp},t)}
 {const c=t<tSc?0:(t-tSc)*.6+9*u01(t,tDu,tLm+.7);jam.b.rotation.z=.4-c*2.2;jam.a.rotation.z=-.8-c*.45}};
// ================= 1. warung hari ini -> tembus dinding -> bengkel -> mundur: gedungnya kelihatan -> masuk gudang (satu ambilan)
const a1=tTp-.20,b1=tTp+1.0,cJ=tJp-.28,cJ2=tJp+1.15,cG=tPb-.30,cG2=tPb+.95;
sh(0,tMu-.12,t=>{bersih(t);const dw=t<b1+.1,cx=t<b1?lerp(XW,XB,u01(t,a1,b1)):t<cG?lerp(XB,0,u01(t,cJ,cJ2)):lerp(0,XG,u01(t,cG,cG2)),lb=u01(t,cJ,cJ2)*(1-u01(t,cG,cG2));terang(cx,lerp(1.2,5.2,lb),{k:3.0});awan(t);
 if(dw){WR.visible=standQR.visible=true;hutan.visible=false;const sc=u01(t,.55,1.0),ok=t>1.25;
  hpS.visible=true;const P=[XW+.12,lerp(.86,.95,sc),lerp(.18,.28,sc)];hpS.position.set(P[0]+.006*sin(t*2),P[1],P[2]);hpS.rotation.set(.30,PI-.18,0);hpS.scale.setScalar(1.05);
  slamet.set({x:XW,z:-.52,...DUDUK,lean:.14+.04*sc,ke:t<1.3?[XW+.16,1.0,.45]:[XW+.15,1.6,4],mulut:t<.5?MUL.datar:t<1.35?MUL.ragu:MUL.grin,alis:t<1.35?.1:.7,mata:t<1.35?.9:1.12,hz:.08*sin(t*1.6),keR:[P[0]+.03,P[1]-.06,P[2]-.03],ikR:1,tanganR:'pegang',keL:[XW-.36,.86,.16],ikL:1,tanganL:'rileks'},t)}
 if(t<cG2+.2){mobilRakit(t,tOn-.05,tMb+.30);const jb=u01(t,tMb+.1,tMb+.45);mekanik.set({x:XB+1.30,z:.42,ry:-.75,lean:.05,ke:t<tMb+.2?[XM,1.4,0]:[XB,1.5,8],mulut:jb>.4?MUL.grin:MUL.o,alis:.5,keR:[lerp(XB+1.0,XB+1.50+.05*sin(t*13),jb),lerp(1.25,1.86,jb),lerp(.72,.66,jb)],ikR:1,tanganR:jb>.4?'buka':'tunjuk',aL:[.05,.55,-1.5]},t)}
 if(t>a1){penghuni(t,{hr:true});kelopakJ(t)}
 if(t>tJp-.3)gudang(t);
},t=>t<tSc?KL(t,[[0,[XW+.14,1.16,2.15]],[1.15,[XW+.10,1.30,2.75]],[a1,[XW+.10,1.32,2.85]],[b1,[XB,1.75,5.7]],[cJ,[XB,1.75,5.55]],[cJ2,[0,5.55,18.6]],[cG,[0,5.55,18.2]],[cG2,[XG,1.26,4.75]],[tSc,[XG,1.26,4.6]]]):KL(t,[[tSc,[XG,1.26,4.6]],[tLm-.2,[XG,1.26,4.3]],[tMu-.12,[XG,1.26,4.3]]]));
// ================= 2. naik satu lantai: barcode cuma garis, dibaca satu arah
const c2=tMu-.12,c3=tHr-.12;
sh(c2,c3,t=>{bersih(t);const nk=u01(t,c2,c2+.75);terang(XG,lerp(1.2,Y1+1.4,nk),{lp:lerp(1.6,.5,nk),k:2.7});penghuni(t);if(nk<1)gudang(t);
 const ln=18+2,tK=i=>w('muat','muatnya')-.15+i*.062;kubus.forEach((m,i)=>{const a=tK(i),x=XP-.70+(i%10)*.0815+(i>9?.0:0),b=Math.floor(i/10);m.visible=t>a;const y=Y1+1.08+b*.072;m.position.set(XP-.62+(i%10)*.138,Y1+1.082+b*.0705+jatuh(t-a,.55),-1.29);m.rotation.set(0,(i*1.7%1-.5)*.35,0);if(b)m.position.x+=.03});
 const s1=prog(t,tGr-.15,tGr+.75),s2=prog(t,tDb-.02,tAr+.15),sw=t<tDb-.1?s1:s2;laser.visible=(t>tGr-.15&&t<tGr+.78)||(t>tDb-.05&&t<tAr+.2);laser.position.set(XP-.72+1.44*sw,YP,-1.375);
 {const q=out(prog(t,tDb+.0,tAr+.12));const p=panahB[0];p.visible=q>.01;p.position.set(XP-.66,YP+.55,-1.38);p.scale.set(max(.01,q)*1.03,1.15,1)}
 const tj=t>tGr-.3,hx=laser.visible?clamp(laser.position.x+.1,XP+.32,XG+.62):XP+.72,gl=t>tDk-.1&&t<tGr-.35,ge=gl?.16*sin((t-tDk)*12):0;
 ahli.set({x:XG+.88,y:Y1,z:-.62,ry:-.55,ke:gl?[XG+.2,Y1+1.5,6]:tj?[XP+(laser.visible?laser.position.x-XP:.3),YP,-1.3]:[XP,Y1+1.1,-1.2],hy:ge,mulut:gl?MUL.sedih:t>tAr+.1?MUL.ragu:MUL.o,omong:gl?0:.5,alis:gl?.6:.2,keR:[tj?hx:XG+.58,tj?YP-.12:Y1+1.24,-1.15],ikR:1,tanganR:'tunjuk',keL:gl||t>tAr+.15?[XG+1.32,Y1+1.32,-.15]:[XG+1.12,Y1+1.0,-.36],ikL:1,tanganL:gl||t>tAr+.15?'buka':'rileks'},t);
},t=>KL(t,[[c2,[XG,1.26,4.3]],[c2+.75,[XG+.06,Y1+1.32,4.05]],[c3,[XG+.06,Y1+1.34,3.85]]]));
// ================= 3. Hara di lift, naik ke atap, duduk main Go (kamera ikut lift, lalu geser ke kiri)
const tN0=tNm-.12,tN1=tSu-.05,tW1=tN1+.12,tW2=tW1+1.35,c4=tBt-.10,yL=t=>lerp(Y1,YR,u01(t,tN0,tN1));
const jalanH=t=>{const q=prog(t,tW1,tW2),x=lerp(0,XM,q),z=lerp(-.15,-.78,hal2(q));return[x,z,q]},hal2=q=>q*q*(3-2*q);
sh(c3,c4,t=>{bersih(t);const y=yL(t),[hx,hz,q]=jalanH(t),kx=t<tW1?0:lerp(0,XM+.3,u01(t,tW1,tW2+.1));terang(t<tN0?lerp(XG,0,u01(t,c3,c3+.8)):kx,y+1.2);lift.position.y=y;penghuni(t);kelopakJ(t);
 if(t<c3+.9){ahli.set({x:XG+.88,y:Y1,z:-.62,ry:-.75,ke:[0,Y1+1.5,-.2],mulut:MUL.senyum,alis:.4,aR:[-.3,.2,-1.4]},t);kubus.forEach((m,i)=>{m.visible=true;const b=floor(i/10);m.position.set(XP-.62+(i%10)*.138+(b?.03:0),Y1+1.082+b*.0705,-1.29);m.rotation.set(0,(i*1.7%1-.5)*.35,0)})}
 const yy=max(y+.012,0),dd=u01(t,tW2-.05,tW2+.40),gy=u01(t,tMs-.1,tMs+.25)-u01(t,tMs+.95,tMs+1.3);
 if(q<=0)hara.set({x:0,y:yy,z:-.15,ke:t<tMs-.2?[0,y+1.5,5]:[0,y+1.52,6],mulut:t>tMs-.1?MUL.grin:MUL.senyum,alis:.35*gy,hx:.12*gy,lean:.10*gy,aL:[-.55,.05,-1.45],tanganL:'genggam',keR:[.36,y+lerp(1.05,1.72,gy),.18],ikR:gy,tanganR:'buka',bob:t>tN0&&t<tN0+.3?-.03*sin(prog(t,tN0,tN0+.3)*PI):0},t);
 else if(q<1)hara.set({x:hx,y:lerp(yy,YR+.04,min(1,q*3)),z:hz,ry:-PI/2+.45*(1-q)*0+.55*u01(t,tW2-.4,tW2),...langkah((t-tW1)*10.5,.8),ke:[XM+.98,YR+1.2,0],mulut:MUL.senyum},t);
 else{const E={lean:.14,hx:.12};hara.set({x:XM,y:YR+.04,z:-.78,ry:lerp(-PI/2+.55,0,u01(t,tW2,tW2+.35)),bob:DUDUK.bob*dd,lL:DUDUK.lL.map(v=>v*dd),lR:DUDUK.lR.map(v=>v*dd),datar:1,lean:.14*dd+.12*sin(PI*dd),ke:[XM+.6,YR+1.25,.2],mulut:MUL.grin,alis:.3,...mejaB(XM,YPG+.03,-.30),ikL:dd,ikR:dd},t)}
 kawan.set({x:XM+.98,y:YR+.04,z:.02,ry:-PI/2+.25,...DUDUK,lean:.08,ke:t<tW1-.2?[XM,YPG,0]:q<1?[hx,YR+1.55,hz]:[XM,YR+1.2,-.7],mulut:t>tW1?MUL.senyum:MUL.datar,alis:.3,keL:[XM+.52,YPG+.03,.2],ikL:1,keR:[XM+.55,lerp(YPG+.03,YR+1.62,u01(t,tW1,tW1+.3)-u01(t,tW2-.3,tW2)),-.15],ikR:1,tanganR:'buka'},t);
},t=>{const A=KL(t,[[c3,[XG+.06,Y1+1.34,3.85]],[c3+.85,[0,Y1+1.32,3.3]],[tN0,[0,Y1+1.32,3.2]]]);if(t<tN0)return A;const y=yL(t),q=u01(t,tW1-.02,tW2+.15);return KD(lerp(0,XM+.34,q),y+lerp(1.32,1.22,q),lerp(3.2,3.75,q))});
// ================= 4. papan Go tegak lurus dari atas: batu hitam, batu putih
const urutan=(()=>{const a=[...Array(361).keys()].map(i=>[abs(sin(i*127.1+31.7)*43758.5453)%1,i]).sort((p,q)=>p[0]-q[0]).map(q=>q[1]);return a})(),AW=54,rk=new Array(361);urutan.forEach((i,k)=>rk[i]=k);
const pH=urutan.slice(0,AW).find(i=>POLA[i]&&i%19>4&&i%19<14&&floor(i/19)>5&&floor(i/19)<13),pP=urutan.slice(0,AW).find(i=>!POLA[i]&&i%19>6&&i%19<15&&floor(i/19)>5&&floor(i/19)<14&&i!==pH);
const xz=i=>[(i%19-9)*SEL,(floor(i/19)-9)*SEL];
const batuan=(t,isi2=0,ubin=0,gl=null)=>{for(let i=0;i<361;i++){const[x,z]=xz(i),k=rk[i];let a=i===pH?tBt+.24:i===pP?tPt+.12:k<AW?tPt+.42+(k/AW)*1.15:tKr+.30+1.15*((i%19)/19*.6+((i*37)%100)/100*.4);const q=t<a?0:1,d=t-a,y=SEL*.2+(k<AW?jatuh(d,.10)*(i===pH||i===pP?0:1):jatuh(d,.16)),g=gl?gl(i%19,floor(i/19)):0,u=ubin>0?clamp(ubin*1.6-((i%19)+floor(i/19))/36*.6):0,s=q*(1+.0*g),B=POLA[i];
  goban.atur(goban.h,i,x,y+.02*g,z,B?s*(1-u)*(1+.22*g):0);goban.atur(goban.p,i,x,y+.02*g,z,B?0:s*(1-u)*(1+.22*g));goban.atur(goban.kh,i,x,SEL*.15+.014*g,z,B?s*u:0);goban.atur(goban.kp,i,x,SEL*.15+.014*g,z,B?0:s*u)}};
const c5=w('batu','dia')-.10;
sh(c4,c5,t=>{bersih(t);terang(XM,YR+1.2,{k:2.6});batuan(t);const G0=[XM,YPG+.081,.02];
 [[tgH,pH,tBt+.24,[-.35,.62,.75],.5,0],[tgK,pP,tPt+.12,[.95,.60,.12],-.6,1]].forEach(([g,i,a,ar,pt,n])=>{const q=u01(t,a-.42,a)-u01(t,a+.10,a+.55);if(t<a-.42||t>a+.55)return;const[x,z]=xz(i),jx=ar[0]*.8*(1-q),jz=ar[2]*.8*(1-q),tip=[G0[0]+x+jx,G0[1]+SEL*.4+.12*(1-q),G0[2]+z+jz];taruh(g,tip,ar,pt,'jepit',.78);if(t<a){const b=batuJ[n];b.visible=true;b.position.set(tip[0],tip[1]-SEL*.15,tip[2])}});
},t=>{const q=prog(t,c4,c5),h=lerp(1.32,1.16,q),d=h/2/Math.tan(FV*1.14/2*deg),y=YPG+.1;return{p:[XM,y+d,.075+d*.02],l:[XM,y,.075],f:FV,fok:[XM,y,.02],ap:.25,roll:0,gy:0,ao:1.3,bloom:.12}});
// ================= 5. "Lah. Ini bisa nyimpan data." lalu papannya berdiri: ke samping, ke bawah
const cN=tKr-.12,cE=AKHIR;
sh(c5,AKHIR,t=>{bersih(t);const nk=u01(t,cN,cN+.85);terang(XM+.2,YR+1.3,{k:lerp(3,2.3,nk),lp:1.6*(1-nk)});kelopakJ(t);penghuni(t);
 const gs=(i,j)=>{let g=0;const a=(t-tSm+.12)/.62*19-i;if(a>0&&a<9)g=max(g,exp(-a*.55));const b=(t-tBw+.12)/.62*19-j;if(b>0&&b<9)g=max(g,exp(-b*.55));return g};
 batuan(t,0,prog(t,tMt+.1,tMt+.95),t>cN?gs:null);
 goban.position.set(XM+.0,lerp(YPG+.081,YR+2.18,nk),lerp(.02,.45,nk));goban.rotation.x=PI/2*nk;goban.scale.setScalar(lerp(1,2.02,nk));goban.traverse(o=>{if(o.isMesh)o.castShadow=nk<.02});goban.position.y+=nk*.012*sin(t*1.6);
 {const p=panahB[1],q=out(prog(t,tSm-.12,tSm+.38)),r=panahB[2],s=out(prog(t,tBw-.12,tBw+.38)),h=Lb2;p.visible=q>.01&&t<tMt-.05;p.position.set(XM-h,YR+2.18+h+.12,.45);p.scale.set(max(.01,q)*h*2/1.28,1.2,1);r.visible=s>.01;r.position.set(XM+h+.12,YR+2.18+h,.45);r.rotation.z=-PI/2;r.scale.set(max(.01,s)*h*2/1.28,1.2,1)}
 const kg=t>tLah-.06,nn=u01(t,tLah-.06,tLah+.12),tn=t>tLah+.75&&t<cN-.1,sn=t>tJh-.1;
 const PG=[XM,YPG+.1,0],ATS=[XM,YR+2.0,.5];
 hara.set({x:XM,y:YR+.04,z:-.78,...DUDUK,bob:DUDUK.bob+.05*nn*(1-nk),lean:kg?lerp(.30,.12,nn):lerp(.14,.32,u01(t,tLi-.3,tLi+.3)),ke:t>cN+.2?(sn?[XM+.3,YR+1.35,5]:ATS):tn?[XM+.95,YR+1.35,.1]:kg&&t<tLah+.7?[XM,YR+1.33,6]:PG,mulut:sn?MUL.tawa:t>cN?MUL.o:tn?MUL.grin:kg?MUL.kaget:MUL.datar,omong:tn?.7:0,mata:kg&&t<tNy+.6?1.32:sn?1:1.05,alis:kg?1:-.15,miring:kg?0:-.25,
  keL:nk>.4?[XM-.52,YR+1.02,-.25]:kg?[XM-.30,YR+1.20,-.28]:[XM-.10,YR+1.00,-.42],ikL:1,tanganL:kg?'buka':'tunjuk',keR:tn?[XM+.16+.02*sin(t*9),YPG+.16+.02*sin(t*11),-.22]:nk>.4?[XM+.52,YR+1.02,-.25]:kg?[XM+.30,YR+1.20,-.28]:[XM+.22,YPG+.04,-.32],ikR:1,tanganR:tn?'tunjuk':kg?'buka':'rileks'},t);
 kawan.set({x:XM+.98,y:YR+.04,z:.02,ry:-PI/2+.30,...DUDUK,lean:.10-.10*nk,ke:t>cN+.3?ATS:t>tLah?[XM,YR+1.35,-.6]:PG,mulut:t>cN+.3?MUL.kaget:t>tLah+.2?MUL.ragu:MUL.datar,mata:t>cN+.3?1.25:1,alis:t>tLah?.7:0,hz:t>tLah+.2&&t<cN?.16:0,keL:[XM+.60,YR+lerp(.68,.95,nk),.28],ikL:1,keR:t>tLah+.4&&t<cN+.2?[XM+.86,YR+1.52,-.12]:[XM+.58,YR+.68,-.2],ikR:1,tanganR:'rileks'},t);
},t=>{const q=u01(t,cN,cN+.9),s=prog(t,c5,cN);return KD(lerp(XM+.36,XM+.18,q),YR+lerp(lerp(1.10,1.13,s),1.86,q),lerp(lerp(3.15,2.85,s),3.95,q)-.10*prog(t,cN+.9,cE))});
const Lb2=SEL*19.7/2*2.02;
mulai2({goban,YPG,KD,KL,bersih,terang,penghuni,kelopakJ,mobilRakit});
// ================= tulisan
jd('Awalnya BUKAN buat menu!',.02,tTp-.05,{w:OR,z:64,r:-.02,y:350});
const atas=t=>{judul(t);atas2(t);
 muncul(t,W/2,352,tJp-.02,tPb-.12,()=>{kartu(-440,-100,880,200,34);tulis('JEPANG',0,-34,54,'#c4553a',{al:'center',ls:14});tulis('awal 1990-an',0,40,72,INK,{al:'center'})});
 muncul(t,W/2,352,tMs-.08,tSu+.1,()=>{kartu(-440,-100,880,200,34);tulis('Masahiro Hara',0,-28,80,INK,{al:'center'});tulis('insinyur, penemu kode QR',0,48,44,'#c4553a',{al:'center',w:700})});
 muncul(t,W/2,352,tDk-.10,tGr-.2,()=>{kartu(-330,-66,660,132,34);tulis('± 20 angka saja',0,3,66,MR,{al:'center'})});
 [['Barcode','± 20 angka',INK,tMt-.05],['QR','± 7.000 angka',OR,tJh-.08]].forEach(([l,v,c,s],i)=>muncul(t,W/2,300+i*132,s,AKHIR+.35,()=>{kartu(-430,-54,860,i?146:108,26);tulis(l,-392,3,50,c);tulis(v,392,3,56,i?OR:INK,{al:'right'});if(i)tulis('sumber: qrcode.com',392,60,28,'#7b8092',{al:'right',w:700})}));
};
{const C=cue;C('kafe',0,.25);C('sentuh1',.95,.4);C('scan',1.22,.8);C('sukses1',1.35,.4);C('wusPanjang',a1,.6);C('wusPendek',tOn,.5);for(let i=0;i<8;i++)C(i%2?'besi':'papan',tOn+.12+i*.09,.35);C('hantam',tMb+.26,.55);C('klaksonMobil',tMb+.42,.35);
C('wusDalam',cJ,.55);C('sukses2',tJp+.1,.25);C('wusPanjang',cG,.5);C('roda',tPb+.6,.3);TJ.forEach((a,i)=>C('tempel',a,.75,-.2+.04*i));
SCN.forEach((a,i)=>C('bip',a,i<2?.9:.65,.25));SCN.slice(0,2).forEach(a=>C('scan',a-.05,.4));for(let j=0;j<4;j++)C('bruk',tDu+.55+j*.42+.42,.28);C('jamCepat',tDu+.4,.35);C('hela',tLm+.15,.8);C('womp',tLm+.35,.35);
C('wusPanjang',c2,.45);for(let i=0;i<20;i+=2)C('ketukKertas',w('muat','muatnya')+.18+i*.062,.3);C('gagal1',tDk+.05,.4);C('scan',tGr-.1,.5);C('geser3',tGr,.4);C('scan',tDb,.5);C('wusPendek',tAr-.2,.4);
C('wusPendek',c3,.4);C('belPintu',c3+.75,.35);C('lift',tN0,.8);C('ding',tN1,.7);C('pagiBurung',tN1-.3,.6);for(let i=0;i<6;i++)C('langkah3',tW1+.1+i*.21,.4);C('derit',tW2+.3,.4);
C('papan',tBt+.22,.9,-.15);C('papan',tPt+.10,.9,.15);for(let i=0;i<13;i++)C('papan',tPt+.55+i*.088,.35,(i%5-2)*.12);
C('mikir',tLi-.1,.35);C('kaget',tLah-.06,.6);C('ideMuncul',tNy-.1,.6);C('naikPendek',cN-.1,.45);C('wusDalam',cN,.45);for(let i=0;i<14;i++)C('papan',tKr+.5+i*.08,.25,(i%5-2)*.12);C('wusPendek',tSm-.1,.5);C('berkilau',tSm,.4);C('wusPendek',tBw-.1,.5);C('berkilau',tBw,.4);C('pop',tMt-.05,.5);C('kayuPutar',tMt+.3,.5);C('cap',tJh-.05,.6);C('sukses2',tJh+.15,.45)}
putar({c:{gudang:tPb,muat:c2,hara:c3,batu:c4,lah:c5,arah:cN,...T2},film:F,atas,bpm:96,kunci:/^(kotak|bukan|onderdil|mobil|jepang|barcode|satu-satu|sepuluh|lama|dikit|garis|satu|arah|masahiro|hara|go|hitam|putih|lah|data|samping|bawah|banyak|masalah|bingung|koran|majalah|kardus|bulan|jarang|ketemu|tiga|pojoknya|hei|kebalik|kebaca|slamet|putar|dikenalin|warung|beda|nomor|mejanya|masuk|teriak|genfity|gratis|rupiah|catur|keluar|order\.genfity\.com)$/i,mute:[[tLah-.35,tLah-.04]],suasanaBunyi:[],musik:[['mainan','0','muat'],['tip','muat','hara',['Am','F']],['koto','hara','arah'],['akustik','arah','masalah'],['detektif','masalah','ketemu'],['mainan','ketemu','slamet'],['keroncong','slamet','meja'],['akustik','meja','nomor'],['santai','nomor','akhir'],['keroncong','akhir','cta'],['santai','cta','D']]});
