// REEL 09b bagian 2 (baris 'masalah' sampai 'cta'). Kamera tetap SELALU lurus dari depan. Dipanggil dari film.js: bagian2(alat) lalu atas2(t).
import {THREE,X,W,PI,sin,cos,at,wd as w,cue as C,suasana,surya,clamp,lerp,prog,out,INK,OR,kartu,tulis,muncul} from '/film/sinema.js';
import {sh,jd,pop,taruh,jatuh,lengkung,gratis,penutup} from '/film/bantu.js';import {T,MR,HJ} from '/film/benda.js';import {MUL,DUDUK} from '/film/manusia.js';import {mj} from '/film/anim.js';
import {XB,XG,XW,XM,Y1,Y2,YR,GD,luar,hutan,awan,label,alat,sinar,kotakS,YD,lift,WR,mejaW,standQR,hpS,papanH,jam,slamet,hara,kawan,kenji,yuki,krA,krB,ahli} from './dunia.js';
import {PAy,papanA,SAS,bidik,lembar,tumpuk,dusK,lup,YB,alas,balok,NQ,LQ,QRG,stiker,XS,Z1,Z2,ZR,xL,xR,WS,berdiri,baru,mejaT,nomorB,tiketB,baki,hpB,catur,tgS,koki,pemilik,pbA,pbB,sembunyi2} from './dunia2.js';
export {sembunyi2};
const {abs,max,min,exp,floor}=Math,u01=(t,a,b)=>mj(prog(t,a,b));
const tMs=at('masalah'),tBg=w('masalah','bingung'),tMK=w('masalah','kode'),tMT=w('masalah','tulisan'),tKo=at('koran'),tKr=w('koran','koran'),tMj=w('koran','majalah'),tKd=w('koran','kardus'),tTg=w('koran','tiga'),tNy=w('koran','nyari'),tJr=w('koran','jarang');
const tKt=at('ketemu'),kt=i=>[49.592,50.512,51.372,52.232,53.052][i],tPj=at('pojok'),t3=w('pojok','tiga'),tBl=w('pojok','bilang'),tHe=w('pojok','hei'),tSn=w('pojok','sini'),tPu=at('putar'),tSa=w('putar','samping'),tKb=w('putar','kebalik'),tTe=w('putar','tetap');
const tSl=at('slamet'),tTi=w('slamet','tiap'),tSo=w('slamet','soto'),tPt=w('slamet','putar'),tMe=at('meja'),tKn=w('meja','dikenalin'),tNp=w('meja','nyampe'),tNo=at('nomor'),tBd=w('nomor','beda'),tSc=w('nomor','discan'),tNm=w('nomor','nomor'),tIk=w('nomor','ikut'),tAn=at('antar'),tPi=w('antar','pilih'),tMa=w('antar','masuk'),tKa=w('antar','kamu'),tIn=w('antar','ini'),tSi=w('antar','siapa');
const tPk=at('paket'),tBi=w('paket','bikin'),tPa=w('paket','paket'),tGr=w('paket','gratis'),tSt=w('paket','starter'),tAk=at('akhir'),tSk=w('akhir','sekarang'),tNg=w('akhir','nge-scan'),tCa=w('akhir','catur'),tKy=w('akhir','katanya'),tKe=w('akhir','keluar'),tCt=at('cta'),t3k=w('cta','tiga'),tBk=w('cta','bikin'),tOr=w('cta','order');
export const T2={masalah:tMs-.1,koran:tKo-.12,ketemu:tKt-.12,pojok:tPj-.10,putar:tPu-.05,slamet:tSl-.12,meja:tMe-.12,nomor:tNo-.12,antar:tMa,paket:tPk-.1,akhir:tAk-.12,catur:tNg-.05,catur2:tKy-.06,cta:tCt-.12};
// ---------- layar HP besar
const kot=(x,a,b,c,d,r,f)=>{x.fillStyle=f;x.beginPath();x.roundRect(a,b,c,d,r);x.fill()},MN=[['Soto ayam','15rb','#e2a53a'],['Soto daging','20rb','#c4553a'],['Es teh','5rb','#b5742f']];
const lyMenu=(chip,a,b,kirim)=>x=>{x.fillStyle='#fff';x.fillRect(0,0,780,1640);T(x,'12.30',110,60,38,INK);T(x,'Warung Soto',50,180,74,INK,{al:'left'});kot(x,50,250,680,170,34,chip?OR:'#e8eaf0');T(x,chip?'MEJA 7':'Meja ...',390,338,chip?112:76,chip?'#fff':'#9aa0ad');
 MN.forEach(([n,h,c],i)=>{const y=480+i*250,q=[a,0,b][i];kot(x,50,y,680,220,30,q?'#fff1e8':'#f5f6f9');x.fillStyle='#fff';x.beginPath();x.arc(165,y+110,82,0,7);x.fill();x.fillStyle=c;x.beginPath();x.arc(165,y+110,62,0,7);x.fill();T(x,n,280,y+78,54,INK,{al:'left'});T(x,h,280,y+148,46,'#7a8090',{al:'left',w:700});kot(x,590,y+62,110,96,26,q?OR:'#dfe2ea');T(x,q?String(q):'+',645,y+113,66,q?'#fff':INK)});
 kot(x,50,1330,680,180,40,kirim?HJ:a?OR:'#d5d8df');T(x,kirim?'Terkirim':'Pesan',390,1423,82,'#fff')};
const lyKode=(n,tk)=>x=>{x.fillStyle='#fff';x.fillRect(0,0,780,1640);T(x,'08.15',110,60,38,INK);T(x,'Kode Meja',50,190,86,INK,{al:'left'});for(let i=0;i<6;i++){const a=50+(i%2)*350,b=290+floor(i/2)*330,ada=i<3+n;kot(x,a,b,330,300,30,ada?'#fff1e8':'#f3f4f7');if(ada){T(x,'Meja '+(7+i),a+165,b+56,52,OR);const u=9;for(let j=0;j<21;j++)for(let k=0;k<21;k++){const p=(k<7&&j<7)||(k>13&&j<7)||(k<7&&j>13);const z=p?(()=>{const q=k%14,r=j%14;return q===0||q===6||r===0||r===6||(q>1&&q<5&&r>1&&r<5)})():(k*7+j*13+i*5+k*j)%3===0;if(z){x.fillStyle=INK;x.fillRect(a+70+k*u,b+92+j*u,u+.5,u+.5)}}}}
 kot(x,50,1330,680,180,40,tk?HJ:OR);T(x,'+ Tambah meja',390,1423,76,'#fff')};
const lyKosong=x=>{x.fillStyle='#fff';x.fillRect(0,0,780,1640);T(x,'12.31',110,60,38,INK);x.fillStyle='#fde4dc';x.beginPath();x.arc(390,560,190,0,7);x.fill();T(x,'?',390,580,280,MR);T(x,'Menu tidak',390,900,96,INK);T(x,'ditemukan',390,1010,96,INK);kot(x,50,1200,680,180,40,OR);T(x,'Coba lagi',390,1293,82,'#fff')};
const lyScan=(k)=>x=>{x.fillStyle='#22252f';x.fillRect(0,0,780,1640);x.strokeStyle='#fff';x.lineWidth=22;for(const[a,b,c,d]of[[90,420,1,1],[690,420,-1,1],[90,1020,1,-1],[690,1020,-1,-1]]){x.beginPath();x.moveTo(a+c*130,b);x.lineTo(a,b);x.lineTo(a,b+d*130);x.stroke()}x.fillStyle=OR;x.fillRect(110,470+k*60,560,12);T(x,'Mencari kode...',390,1240,76,'#fff')};
export const bagian2=({goban,YPG,KD,KL,bersih,terang,penghuni,kelopakJ,mobilRakit})=>{
const meja2=(x,y,z)=>({ikL:1,ikR:1,keL:[x-.2,y,z],keR:[x+.2,y,z]});
// ================= A. turun dari atap ke kantor: alat scan bingung
const cA=tMs-.1,cB=tKo-.12,HOP=i=>cA+1.7+i*.36;
sh(cA,cB,t=>{bersih(t);const q=u01(t,cA,cA+1.15);terang(XB,lerp(YR+1.3,Y1+1.5,q));penghuni(t,{hr:0});kelopakJ(t);krA.root.visible=krB.root.visible=false;papanA.visible=true;
 let n=floor((t-HOP(0))/.36),i=((n*5)%6+6)%6;if(t>tMK-.12)i=[0,2,0,2][floor((t-tMK+.12)/.3)%4];if(t>tMT-.1)i=[1,3,4,5][floor((t-tMT+.1)/.24)%4];const S1=SAS[i],on=t>HOP(0),nt=t>tMK-.12?0:prog(t,HOP(n),HOP(n)+.1);
 bidik.visible=on;bidik.position.set(XB+S1[0]+.012*sin(t*40),PAy+S1[1],-1.30);bidik.scale.setScalar(S1[2]*(1+.10*sin(t*22)));
 const L=[XB+S1[0],PAy+S1[1],-1.34],hd=[XB-.70,Y1+1.18,-.20],nyerah=u01(t,w('masalah','biasa')-.1,w('masalah','biasa')+.3);alat.visible=true;alat.position.set(hd[0],hd[1]+.05-.12*nyerah,hd[2]);alat.lookAt(...(nyerah>.5?[XB-.2,Y1+.7,.8]:on?L:[XB,PAy,-1.3]));sinar.visible=on&&nyerah<.3&&sin(t*38)>-.3;if(sinar.visible){alat.updateMatrixWorld();sinar.ke(new THREE.Vector3(0,0,.15).applyMatrix4(alat.matrixWorld).toArray(),L)}
 kenji.set({x:XB-1.02,y:Y1,z:-.42,ry:.75-.5*nyerah,ke:nyerah>.5?[XB-.2,Y1+1.4,5]:on?L:[XB,PAy,-1.2],mulut:nyerah>.5?MUL.ragu:t>tBg?MUL.ngeyel:MUL.o,alis:nyerah>.5?.6:-.2,keR:[hd[0],hd[1],hd[2]],ikR:1,tanganR:'genggam',keL:[XB-1.36,Y1+1.25,.05],ikL:nyerah,tanganL:'buka'},t);
 const gr=u01(t,tBg-.1,tBg+.25);hara.set({x:XB+1.0,y:Y1,z:-.42,ry:-.55,ke:t>tMT+.1?[XB,Y1+1.35,5]:[XB+S1[0]*.4,PAy,-1.2],hz:.14*gr,mulut:gr>.4?MUL.ragu:MUL.datar,alis:.4*gr,keR:[lerp(XB+.72,XB+1.14,gr),lerp(Y1+1.0,Y1+1.70,gr)+.012*sin(t*14)*gr,lerp(-.2,-.28,gr)],ikR:1,tanganR:'rileks',keL:[XB+1.28,Y1+1.02,-.2],ikL:1},t);
 if(t<cA+.55){const k=1-u01(t,cA,cA+.5);goban.position.set(XM,lerp(YPG+.081,YR+2.18,k),lerp(.02,.45,k));goban.rotation.x=PI/2*k;goban.scale.setScalar(lerp(1,2.02,k));goban.traverse(o=>{if(o.isMesh)o.castShadow=k<.02});hara.set({x:XM,y:YR+.04,z:-.78,...DUDUK,lean:.12,ke:[XM+.3,YR+1.35,5],mulut:MUL.o,alis:.6,ikL:1,ikR:1,keL:[XM-.52,YR+1.02,-.25],keR:[XM+.52,YR+1.02,-.25],tanganL:'buka',tanganR:'buka'},t)}
},t=>KL(t,[[cA,[XM+.12,YR+1.86,3.85]],[cA+1.25,[XB,Y1+1.40,4.55]],[cB,[XB,Y1+1.46,4.2]]]));
// ================= B. naik satu lantai: kantin penuh koran, tiga bulan lewat
const XK=XB-.62,cC=tKt-.38,TK=[-.80,-.40,0,.40,.80],tinggi=t=>[0,1,2,3,4].map(i=>max(0,min(26,floor((t-tKr+.2-i*.13)*[7.5,6,8.5,6.6,7.2][i]))));
const bulan=t=>clamp((t-tTg+.25)/.45,0,2.99);
sh(cB,cC,t=>{bersih(t);const nk=u01(t,cB,cB+.7);papanA.visible=nk<1;const hr=t>tTg-.3&&t<tNy+.1?.5+.5*cos((t-tTg+.25)/.45*PI*2):1;terang(XB,lerp(Y1+1.5,Y2+1.5,nk),{k:.7+2.3*hr,wrn:hr>.6?'#fff0d8':'#ffb488'});krA.root.visible=krB.root.visible=false;
 if(nk<1){kenji.root.visible=false}
 const H1=tinggi(t);tumpuk.forEach(s=>{s.m.visible=true;s.hilang()});const isi=[0,0,0,0];TK.forEach((x,i)=>{for(let j=0;j<H1[i];j++){const c=(j*7+i*3)%9<6?j%2:2+(j+i)%2;if(isi[c]<70)tumpuk[c].set(isi[c]++,[XK+x+.03*sin(j*3.7+i),Y2+.765+j*.0215,.0+.02*cos(j*2.9)],[0,.22*sin(j*5.1+i*2),0])}});
 lembar.forEach((s,k)=>{s.m.visible=true;s.hilang();for(let i=0;i<16;i++){const a=(k?tMj:tKr)-.2+i*.16+k*.06,u=(t-a)/.62;if(u<0||u>1)continue;const x=TK[(i*3+k)%5];s.set(i,[XK+lerp(x*1.6+(i%2?-.7:.7),x,u),Y2+lerp(2.75,.8+H1[(i*3+k)%5]*.0215,u*u),lerp(.55,0,u)],[-PI/2*u+.7*sin(u*9+i),.6*sin(u*7+i),(1-u)*3*sin(i)])}});
 dusK.forEach((g,i)=>{const a=tKd-.10+i*.16;g.visible=t>a;g.scale.setScalar(.78);g.position.set(XB+.42+(i===2?.08:0)+(i===1?.0:0),Y2+.19+(i<2?0:.375)+jatuh(t-a,1.2),.62);if(i===1)g.position.x=XB-1.42;g.rotation.y=(i-1)*.16});
 const cr=t>tNy-.1,sw=XK+.62*sin((t-tNy)*2.6);lup.visible=true;const lp=cr?[sw,Y2+1.42,.18]:[XK+.18,Y2+1.36,-.18];lup.position.set(...lp);lup.rotation.set(0,0,cr?.25*cos((t-tNy)*2.6):-.3);
 const lelah=u01(t,tTg,tTg+1.0)-u01(t,tJr-.2,tJr+.1);
 hara.set({x:XK,y:Y2,z:-.62,lean:.16,ke:cr?[sw,Y2+1.35,.25]:[XK+.4*sin(t*3),Y2+.95,.1],mulut:cr?MUL.o:MUL.datar,mata:cr?1.2:1-.3*lelah,alis:cr?.4:-.1,keR:[lp[0],lp[1]-.02,lp[2]-.01],ikR:1,tanganR:'genggam',keL:[XK-.34,Y2+1.25,-.18],ikL:1},t);
 yuki.set({x:XK+.80,y:Y2,z:-.62,ry:-.25,lean:.12+.06*lelah,ke:[XK+.5,Y2+.95+.2*sin(t*2),.1],hx:.12*lelah,mulut:lelah>.4?MUL.sedih:MUL.o,mata:1-.45*lelah,keL:[XK+.55,Y2+1.30+.10*sin(t*11),-.1],keR:[XK+.98,Y2+1.30+.10*sin(t*11+2),-.1],ikL:1,ikR:1},t);
 kenji.set({x:XK-.80,y:Y2,z:-.62,ry:.25,lean:.12+.10*lelah,ke:[XK-.5,Y2+.95,.1],hx:.25*lelah,mulut:lelah>.4?MUL.sedih:MUL.datar,mata:1-.6*lelah,keL:[XK-1.0,Y2+1.30+.10*sin(t*10+1),-.1],keR:[XK-.55,Y2+1.30+.10*sin(t*10+3),-.1],ikL:1,ikR:1},t);
},t=>KL(t,[[cB,[XB,Y1+1.46,4.2]],[cB+.8,[XK,Y2+1.36,4.45]],[cC,[XK,Y2+1.40,4.0]]]));
// ================= C. geser ke arsip: hitam 1, putih 1, hitam 3, putih 1, hitam 1
const cD=tPj-.10;
const susunB=(t,z=1)=>balok.forEach((g,i)=>{const a=kt(i)-.05,q=t-a+.40;g.visible=q>0;g.position.set(g.x,YB+(q<.45?1.5*(1-min(1,q/.40))**2*0+max(0,1.35-4.9*1.72*q*q):0),.36);const h=t-a;g.scale.set(1+.05*(h>0?exp(-h*9)*sin(h*36):0),1-(h>0?.16*exp(-h*8)*cos(h*30):0),1)});
sh(cC,cD,t=>{bersih(t);const nk=u01(t,cC,cC+.75);terang(lerp(XK,XG,nk),Y2+1.4,{k:2.8});krA.root.visible=krB.root.visible=false;alas.visible=true;susunB(t);
 if(nk<1){tumpuk.forEach(s=>s.m.visible=true);yuki.set({x:XK+.80,y:Y2,z:-.62,ke:[XG,Y2+1.5,0],mulut:MUL.o,alis:.5},t);kenji.set({x:XK-.80,y:Y2,z:-.62,ke:[XG,Y2+1.5,0],mulut:MUL.o,alis:.5},t)}
 const sk=t<kt(0)-.45,ak=u01(t,tKt-.12,tKt+.18)*(1-u01(t,kt(0)-.6,kt(0)-.3)),k=max(0,[0,1,2,3,4].filter(i=>t>kt(i)-.5).length-1),bx=balok[k].x,last=u01(t,kt(4)+.1,kt(4)+.4);
 lup.visible=ak>.05;lup.position.set(XG+.42,Y2+lerp(1.2,2.0,ak),-.15);lup.rotation.set(0,0,-.2+.1*sin(t*12));
 const tk=1-exp(-9*max(0,t-kt(k)+.05))*0-u01(t,kt(k)-.02,kt(k)+.3),px=clamp(bx,XG-.52,XG+.52);
 hara.set({x:XG+(bx-XG)*.25,y:Y2+.20,z:-.52,ke:sk?[XG,Y2+1.5,6]:last>.5?[XG,Y2+1.5,6]:[bx,YB+.4,.4],mulut:sk||last>.3?MUL.tawa:MUL.o,alis:.6,mata:1.12,bob:sk?.05*abs(sin(t*11)):0,keR:sk?[XG+.42,Y2+lerp(1.2,1.98,ak),-.15]:last>.02?[XG+.40,Y2+lerp(1.3,1.92,last),-.2]:[px+.12,YB+.62+.18*tk,.05],ikR:1,tanganR:sk?'genggam':'buka',keL:sk?[XG-.40,Y2+lerp(1.2,1.92,ak),-.2]:last>.02?[XG-.40,Y2+lerp(1.3,1.92,last),-.2]:[px-.12,YB+.62+.18*tk,.05],ikL:1,tanganL:'buka'},t);
 if(t<cC+.34){const y=Y2+1.45+.25*u01(t,cC,cC+.2);lup.visible=true;lup.position.set(XK+.34,y,-.15);lup.rotation.set(0,0,-.2);hara.set({x:XK,y:Y2,z:-.62,ke:[XK+.2,Y2+1.5,5],mulut:MUL.tawa,alis:.8,mata:1.2,keR:[XK+.34,y-.02,-.16],ikR:1,tanganR:'genggam',keL:[XK-.34,y,-.2],ikL:1,tanganL:'buka'},t)}
},t=>KL(t,[[cC,[XK,Y2+1.40,4.0]],[cC+.8,[XG,Y2+1.32,3.9]],[cD,[XG,Y2+1.34,3.7]]]));
// ================= D. gedungnya jadi kode QR raksasa: tiga kotak di tiga pojok
const cE=tPu-.05,cF=tSl-.12,Yq=4.66,TM=[t3-.02,w('pojok','kotak')+.12,w('pojok','pojoknya')-.05],isiT=t=>(i,j)=>{const d=min(Math.hypot(i-3,j-3),Math.hypot(i-17,j-3),Math.hypot(i-3,j-17));return out(prog(t,TM[2]+.15+d*.085,TM[2]+.5+d*.085))};
const mataA=(t,lompat)=>QRG.mata.forEach((e,i)=>{const a=TM[i],q=prog(t,a-.32,a),h=t-a;e.visible=q>0;const tt=tHe-.04+i*.2,lp=lompat?max(0,sin(prog(t,tt,tt+.42)*PI)):0,kd=t>tBl-.2&&t<tSn+.6?1:0,ked=[tBl+.15,tHe+1.0+i*.05,tTe+.5].some(b=>t>b&&t<b+.13)?.12:1;e.position.set(e.d[0],e.d[1]+.28*lp,(1-q*q)*7+.35*lp);e.rotation.z=0;const s=1+(h>0?.10*exp(-h*7)*cos(h*26):0)+.05*lp;e.scale.setScalar(s);e.q.scale.set(1,ked,1);e.bj.position.set(kd*.36*sin(t*3.2+i*.4),kd*.25*cos(t*2.6+i),0)});
const penuh=t=>{terang(0,5.2);penghuni(t,{hr:true});kelopakJ(t);mobilRakit(t,1,2)};
sh(cD,cE,t=>{bersih(t);penuh(t);alas.visible=t<TM[2]+1;susunB(t);QRG.visible=true;QRG.position.set(0,Yq,1.2);QRG.rotation.z=0;QRG.scale.setScalar(1.01);QRG.atur(isiT(t));mataA(t,true);if(t<cD+.32)hara.set({x:XG,y:Y2+.20,z:-.52,ke:[XG,Y2+1.5,6],mulut:MUL.tawa,alis:.6,mata:1.12,keR:[XG+.40,Y2+1.92,-.2],keL:[XG-.40,Y2+1.92,-.2],ikL:1,ikR:1,tanganL:'buka',tanganR:'buka'},t)},
 t=>KL(t,[[cD,[XG,Y2+1.34,3.7]],[cD+.85,[0,5.55,18.6]],[cE,[0,5.55,18.0]]]));
// ================= E. kodenya diputar, tetap kebaca
sh(cE,cF,t=>{bersih(t);penuh(t);const k=u01(t,cE,cE+.45),r=out(prog(t,tSa-.14,tSa+.34))+out(prog(t,tKb-.14,tKb+.38));QRG.visible=true;QRG.position.set(0,lerp(Yq,4.5,k)+.06*sin(t*2),lerp(1.2,2.6,k));QRG.rotation.z=-r*PI/2;QRG.scale.setScalar(lerp(1.01,.66,k));QRG.atur(()=>1);mataA(t,false)},
 t=>KL(t,[[cE,[0,5.55,18.0]],[cF,[0,5.55,17.2]]]));
// ================= F. Pak Slamet memutar mejanya
const cG=tMe-.12,PUT=[tTi+.10,tSo-.05,tPt-.42],putM=t=>PUT.reduce((s,a)=>s+PI*mj(prog(t,a,a+.62)),0);
sh(cF,cG,t=>{bersih(t);terang(XW,1.4);WR.visible=standQR.visible=true;hutan.visible=false;GD.visible=false;lift.visible=false;const r=putM(t),kerja=PUT.some(a=>t>a-.1&&t<a+.62),sls=t>PUT[2]+.6,Zm=.22;mejaW.position.z=Zm;mejaW.rotation.y=r;
 {const a=.40,b=.16;standQR.position.set(XW+a*cos(r)+b*sin(r),.77,Zm-a*sin(r)+b*cos(r));standQR.rotation.y=r}
 const f=t<tTi-.2,ay=.16*sin(t*13);hpS.visible=true;const P=kerja?[XW+.42,1.22,-.62]:[XW+.12,1.30,-.52];hpS.position.set(...P);hpS.rotation.set(.35,PI-.1,f?PI*u01(t,cF+.5,cF+1.0):sls?0:PI);hpS.scale.setScalar(1.05);
 slamet.set({x:XW,z:-.98,ry:0,lean:.10+(kerja?.10:0),hz:f?.22*sin(t*3):kerja?.10*sin(r*2):0,ke:f?P:sls?[XW,1.55,6]:[standQR.position.x,1.0,standQR.position.z],mulut:sls?MUL.grin:f?MUL.ragu:kerja?MUL.ngeyel:MUL.datar,alis:sls?.7:f?.5:-.25,mata:sls?1.15:1,keR:[P[0]+.03,P[1]-.07,P[2]-.03],ikR:1,tanganR:'pegang',keL:kerja?[XW-.34+.30*sin(r),.86,-.50]:[XW-.36,1.05,-.62],ikL:1,tanganL:kerja?'buka':'rileks'},t);
 pbB.set({x:XW+1.02,z:-1.02,ry:-.35,ke:sls?[XW+.6,1.5,6]:kerja?[standQR.position.x,.9,standQR.position.z]:[XW,1.5,-.6],hz:.16*u01(t,tSo,tSo+.4),mulut:t<tTi?MUL.datar:sls?MUL.ragu:MUL.kaget,alis:.6*u01(t,tTi,tTi+.4),mata:t>tTi&&!sls?1.25:1,keR:[XW+1.12,lerp(1.05,1.66,u01(t,tSo,tSo+.4)),-.78],ikR:1,keL:[XW+1.30,1.0,-.82],ikL:1},t);
},t=>KL(t,[[cF,[XW+.22,1.28,3.75]],[cG,[XW+.22,1.26,3.45]]]));
// ================= G. 1994: satu kode cukup. Lalu geser menembus gedung sampai warung hari ini
const cH=tNo-.12,g0=tKn+.80,g1=tNp+.25;
sh(cG,cH,t=>{bersih(t);const q=u01(t,g0,g1),x=lerp(XG,XW,q),hr=q>0&&q<1?.5+.5*cos(q*PI*8):1;terang(x,1.35,{k:.8+2.2*hr,wrn:hr>.5?'#fff0d8':'#ffb890'});hutan.visible=false;WR.visible=standQR.visible=true;penghuni(t);mobilRakit(t,1,2);
 kotakS.visible=true;const a=tKn-.42,ok=t>a+.1,g=t-a;stiker.visible=true;const mk=u01(t,cG+.1,cG+.55);stiker.position.set(XG,YD+.02+.0*mk,.385+(1-mk)*.5);stiker.scale.setScalar(1.25+.5*(1-mk)+(g>0?.12*exp(-g*8)*sin(g*30):0));stiker.material.emissiveIntensity=g>0?1.1*exp(-g*3):0;papanH.tulis(ok?1:0);
 alat.visible=true;const hd=[XG+.60,1.22,.62],sj=u01(t,a+.25,a+.6);hd[1]+=.62*sj;hd[0]+=.12*sj;alat.position.set(hd[0],hd[1]+.05,hd[2]);alat.lookAt(...(sj>.4?[XG+.4,3,1]:[XG,YD,.38]));sinar.visible=t>a-.12&&t<a+.14;if(sinar.visible){alat.updateMatrixWorld();sinar.ke(new THREE.Vector3(0,0,.15).applyMatrix4(alat.matrixWorld).toArray(),[XG,YD,.39])}
 kenji.set({x:XG+1.02,z:.14,ry:-(PI/2-.62),ke:ok?[XG,1.5,3]:[XG,YD,.4],mulut:ok?MUL.tawa:MUL.o,alis:ok?.7:.1,keL:hd,ikL:1,tanganL:'genggam',keR:[lerp(XG+.95,XG+1.20,sj),lerp(1.05,1.80,sj),.30],ikR:1,tanganR:sj>.4?'genggam':'rileks',bob:.05*sj*abs(sin(t*10))},t);
 yuki.set({x:XG-.98,z:.12,ry:PI/2-.62,ke:ok?[XG,1.5,3]:[XG,YD,.4],mulut:ok?MUL.tawa:MUL.datar,alis:ok?.7:0,keL:[lerp(XG-1.06,XG-1.20,sj),lerp(1.05,1.82,sj),.28],keR:[XG-.70,lerp(1.05,1.84,sj),.42],ikL:1,ikR:1,tanganL:'buka',tanganR:'buka',bob:.05*sj*abs(sin(t*10+1))},t);
 const s=t-g1;hpS.visible=true;const P=[XW+.12,.95,.28];hpS.position.set(...P);hpS.rotation.set(.30,PI-.18,0);hpS.scale.setScalar(1.05);slamet.set({x:XW,z:-.52,...DUDUK,lean:.14,ke:s>-.1?[XW+.40,1.05,.45]:[XW+.1,1.0,.4],mulut:s>-.1?MUL.senyum:MUL.datar,alis:.4,keR:[P[0]+.03,P[1]-.06,P[2]-.03],ikR:1,tanganR:'pegang',keL:s>.1?[XW+.0,1.02,.34]:[XW-.36,.86,.16],ikL:1,tanganL:'rileks'},t);
},t=>KL(t,[[cG,[XG,1.26,4.65]],[g0,[XG,1.26,4.4]],[g1,[XW+.10,1.32,2.85]],[cH,[XW+.12,1.30,2.6]]]));
// ================= H. warung susun: tiap meja kodenya beda, nomor mejanya ikut, pesanan turun ke dapur
const xV=xL+.52,cI=tPk-.1,cJ=tAk-.12,h0=tSc-.75,h1=tSc+.05,k0=tMa+.18,k1=k0+.62,n0=tKa+.95,n1=n0+.75,TKJ=xL+.90;
const isiWS=(t,hor=0)=>{WS.visible=true;GD.visible=lift.visible=false;luar.position.x=hutan.position.x=XS;awan(t,XS);hutan.visible=true;berdiri.forEach(g=>g.visible=true)};
const orangWS=(t,makan)=>{const mk=(p,x,y,i)=>p.set({x:x-(x<XS?.06:-.06),y,z:-.34,...DUDUK,lean:.10,ke:[x+(x<XS?.42:-.42),y+.95,.4],hy:.12*sin(t*.9+i),mulut:i%2?MUL.senyum:MUL.datar,...meja2(x,y+.80,.08)},t);mk(krA,xR,Z2,1);mk(pbB,xL,Z1,2);mk(krB,xR,Z1,3)};
const tiketP=t=>{const q=prog(t,tMa-.06,k0),x=lerp(TKJ,XS,mj(q));if(t<k0)return[x,Z2+lerp(1.15,1.05,q)+.25*sin(PI*q),lerp(1.0,.12,q)];const u=prog(t,k0,k1);return[XS,lerp(Z2+1.05,1.42,u*u*(1.6-.6*u)),lerp(.12,.62,max(0,u*2-1))]};
const naikB=t=>u01(t,n0,n1),geserB=t=>u01(t,n1-.02,n1+.30);
sh(cH,cI,t=>{bersih(t);isiWS(t);const kc=t<k0?null:1,yC=t<h0?4.4:t<k0?Z2+1.3:t<n0?lerp(Z2+1.3,1.4,u01(t,k0,k1+.1)):lerp(1.4,Z2+1.3,naikB(t));terang(t<h0?XS:xV,yC);orangWS(t);
 nomorB.forEach((m,i)=>{const a=tNo+.30+i*.20,e=pop(t,a)*(1-u01(t,h0,h0+.4)),h=t-tBd+.05-i*.05;m.visible=e>.01;m.position.set(m.d[0],m.d[1]+.10*max(0,sin(prog(t,tBd-.05+i*.08,tBd+.35+i*.08)*PI)),m.d[2]);m.scale.setScalar(max(.001,e))});
 // HP sebesar perabot
 const mu=pop(t,tSc+.16)*(1-u01(t,tMa+.15,tMa+.55)),cp=t>tNm-.05,a=t>tPi-.02?1:0,b=t>w('antar','pesanannya')+.05?1:0,kr=t>tMa-.2;if(mu>.01){hpB.visible=true;hpB.scale.setScalar(7.3*mu);hpB.position.set(TKJ,Z2+.55+.76*mu,1.10);hpB.rotation.set(0,0,0);hpB.layar('m'+cp+a+b+kr,lyMenu(cp,a,b,kr))}
 // pembeli meja 7
 const sc=t<tSc+.35,trm=geserB(t),x=xL-.10,P=[x+.20,Z2+1.12,.18];hpS.visible=trm<.05;hpS.position.set(...P);hpS.rotation.set(.25,PI-.25,0);hpS.scale.setScalar(1.05);const tp=[tPi,w('antar','pesanannya')+.07,tMa-.18].reduce((s,q)=>max(s,exp(-(((t-q)/.09)**2))),0);
 pbA.set({x,y:Z2,z:-.34,...DUDUK,lean:.12,ry:.15,ke:trm>.1?(t>n1+.25?[x+.1,Z2+1.35,5]:[xL+.7,Z2+.9,.3]):sc?[xL+.42,Z2+.98,.44]:P,mulut:trm>.1?MUL.tawa:kr?MUL.grin:sc?MUL.datar:MUL.senyum,alis:trm>.1?.8:kr?.6:.15,mata:trm>.1?1.15:1,keR:trm>.05?[x+.26,Z2+lerp(1.05,1.62,trm),.12]:[P[0]+.03,P[1]-.07,P[2]-.03],ikR:1,tanganR:trm>.05?'buka':'pegang',keL:trm>.05?[x-.24,Z2+lerp(.85,1.60,trm),.12]:[P[0]-.10+.05*tp,P[1]-.02,P[2]+.06+.05*tp],ikL:1,tanganL:trm>.05?'buka':'tunjuk'},t);
 // tiket dan dapur
 if(t>tMa-.06&&t<n0+.5){tiketB.visible=true;tiketB.position.set(...tiketP(t));const h=t-k1;tiketB.position.x+=.52*u01(t,k1+.25,k1+.55);tiketB.rotation.set(0,t<k0?PI*2*prog(t,tMa-.06,k0):0,h>0?.12*exp(-h*5)*sin(h*24):0);tiketB.scale.setScalar(t<k0?lerp(.4,1,prog(t,tMa-.06,k0)):1.12)}
 const nb=naikB(t),gb=trm,sj=u01(t,k1+.10,n0-.12),yb=lerp(.90,Z2+.79,nb);baki.visible=true;baki.position.set(XS,t<k0?.90:yb,.18);baki.soto.visible=t>k1-.1;const S0=[XS-.62,.90,.40],S1=[XS,yb+.03,.18],S2=[xL+.72,Z2+.765,.34];baki.soto.position.set(...(gb>0?lengkung(S1,S2,.10,gb):lengkung(S0,S1,.16,sj)));baki.soto.scale.setScalar(1.12);
 const tr=t<k1?0:1,sp=baki.soto.position;koki.set({x:XS-.60,z:-.30,ry:.25,lean:.08+.06*sj,ke:t<k0?[XS,1.2,.4]:t<k1+.3?[XS+.1,1.45,.6]:nb>.05?[XS,3.2,.4]:[XS,1.0,.2],mulut:tr?(nb>.02?MUL.tawa:MUL.o):MUL.datar,alis:tr?.5:0,keR:sj>0&&nb<.02?[sp.x-.10,sp.y+.02,sp.z-.16]:[XS-.36,1.02,.02],keL:sj>0&&nb<.02?[sp.x-.22,sp.y+.04,sp.z-.10]:[XS-.86,1.02+(t<k1?.05*sin(t*9):0),.02],ikL:1,ikR:1,tanganR:'buka'},t);
},t=>t<h1?KL(t,[[cH,[XS,4.62,12.0]],[h0,[XS,4.62,11.4]],[h1,[xV,Z2+1.26,3.55]]]):t<k0?KL(t,[[h1,[xV,Z2+1.26,3.55]],[k0,[xV+.04,Z2+1.26,3.4]]]):t<n0?KL(t,[[k0,[xV+.04,Z2+1.26,3.4]],[k1+.12,[XS,1.36,3.7]],[n0,[XS,1.36,3.5]]]):KL(t,[[n0,[XS,1.36,3.5]],[n1+.05,[xV+.14,Z2+1.26,3.4]],[cI,[xV+.14,Z2+1.26,3.3]]]));
// ================= I. kode meja dibuat sendiri di teras, lalu kartu gratis
const cT=tPa-.12;
const jaga=(t,o={})=>pemilik.set({x:XS-.44,y:ZR+.02,z:-.32,ry:.12,...o},t);
sh(cI,cJ,t=>{bersih(t);isiWS(t);const q=u01(t,cT,cT+.8);terang(XS,ZR+lerp(1.4,.2,q));orangWS(t);mejaT.visible=true;pbA.set({x:xL-.10,y:Z2,z:-.34,...DUDUK,lean:.16,ke:[xL+.5,Z2+.9,.3],mulut:MUL.senyum,keR:[xL+.36,Z2+.95+.10*abs(sin(t*5)),.20],ikR:1,tanganR:'jepit',keL:[xL+.0,Z2+.80,.1],ikL:1},t);baki.soto.visible=true;baki.soto.position.set(xL+.60,Z2+.765,.34);
 const TB=[tBi-.30,tBi+.12,tBi+.55],n=TB.filter(a=>t>a).length,tk=TB.some(a=>t>a-.08&&t<a+.08),mu=pop(t,cI+.50)*(1-u01(t,cT+.05,cT+.5));if(mu>.01){hpB.visible=true;hpB.scale.setScalar(7.4*mu);hpB.position.set(XS+.66,ZR+.60+.77*mu,.95);hpB.rotation.set(0,0,0);hpB.layar('k'+n+tk,lyKode(n,tk))}
 baru.forEach((g,i)=>{const a=TB[i]+.02,u=prog(t,a,a+.34),B=[XS-.92+i*.46,ZR+.85,.42];g.visible=t>a;g.position.set(...lengkung([XS+.40,ZR+1.0,1.0],B,.10,u));g.rotation.set(0,(1-u)*5,0);const h=t-a-.34;g.scale.setScalar(.86*lerp(.3,1,u)*(1+(h>0?.10*exp(-h*8)*sin(h*30):0)))});
 const bg=u01(t,cT,cT+.4),tpk=[...TB].reduce((s,a)=>max(s,exp(-(((t-a)/.1)**2))),0);jaga(t,{ke:bg>.4?[XS,ZR+1.5,6]:[XS+.4,ZR+1.3,.7],mulut:bg>.3?MUL.tawa:n?MUL.grin:MUL.senyum,alis:.4,keL:[XS-.02-.34*bg,ZR+lerp(1.05+.05*tpk,1.86,bg),lerp(.30+.14*tpk,-.05,bg)],ikL:1,tanganL:bg>.4?'buka':'tunjuk',keR:[XS-.80,ZR+lerp(.98,1.86,bg),lerp(.05,-.05,bg)],ikR:1,tanganR:'buka',bob:.03*bg*abs(sin(t*6))});
},t=>KL(t,[[cI,[xV+.14,Z2+1.26,3.3]],[cI+.75,[XS+.02,ZR+1.30,3.75]],[cT,[XS+.02,ZR+1.30,3.6]],[cT+.95,[XS,ZR+3.15,12.4]],[cJ,[XS,ZR+3.05,11.9]]]));
// ================= J. Pak Slamet nge-scan papan catur
const cK=tNg-.05,cL=tKy-.06,cM=tCt-.12,BC=[XW-.02,.775,.22];
const slmt=(t,o)=>slamet.set({x:XW,z:-.52,...DUDUK,lean:.12,...o},t),warung=t=>{bersih(t);terang(XW,1.4);WR.visible=standQR.visible=true;GD.visible=lift.visible=false;hutan.visible=false;catur.visible=true;catur.position.set(...BC)};
const temanS=(t,o)=>pbB.set({x:XW+1.02,z:-.70,ry:-.40,...o},t);
sh(cJ,cK,t=>{warung(t);const pd=u01(t,w('akhir','muter')-.1,w('akhir','muter')+.3)-u01(t,tSk-.2,tSk+.1),am=u01(t,tSk,tSk+.45);hpS.visible=am>.05;const P=[XW+.10,lerp(.90,1.16,am),lerp(.1,.22,am)];hpS.position.set(...P);hpS.rotation.set(lerp(.3,1.0,am),PI,0);hpS.scale.setScalar(1.05);
 slmt(t,{ke:am>.3?BC:[XW+.1,1.5,6],mulut:am>.3?MUL.datar:pd>.3?MUL.grin:MUL.senyum,alis:am>.3?-.15:.6,hx:.12*sin(t*7)*pd,lean:.10+.12*am,keL:[XW-.42-.10*pd,lerp(.86,1.30,pd),lerp(.12,.20,pd)],ikL:1,tanganL:pd>.3?'buka':'rileks',keR:am>.02?[P[0]+.03,P[1]-.05,P[2]-.05]:[XW+.42+.08*pd,lerp(.86,1.30,pd),lerp(.05,.12,pd)],ikR:1,tanganR:am>.05?'pegang':pd>.3?'buka':'rileks'});
 temanS(t,{ke:am>.4?BC:[XW,1.45,-.4],mulut:am>.5?MUL.ragu:MUL.senyum,alis:am>.5?.6:.2,keR:[XW+.80,.98,-.3],ikR:1,keL:[XW+1.2,.98,-.4],ikL:1})},
 t=>KL(t,[[cJ,[XW+.26,1.24,3.4]],[cK,[XW+.22,1.22,3.05]]]));
sh(cK,cL,t=>{warung(t);standQR.visible=false;WR.traverse(o=>0);const u=u01(t,cK,cK+.45),e=t>tCa+.05;hpB.visible=true;hpB.scale.setScalar(1.75);const P=[BC[0]+.015*sin(t*3)+lerp(.12,.0,u),1.0,BC[2]+lerp(.16,.045,u)];hpB.position.set(...P);hpB.rotation.set(-PI/2,0,.05*sin(t*2));hpB.layar(e?'x':'s'+floor(((t*2.4)%1)*8),e?lyKosong:lyScan(floor(((t*2.4)%1)*8)));tgS.visible=true;taruh(tgS,[P[0]+.088,P[1]-.002,P[2]+.02],[.85,.3,.55],-.5,'jepit',.85)},
 t=>{const h=lerp(.90,.84,prog(t,cK,cL)),d=h/2/Math.tan(20*1.14/2*PI/180);return{p:[BC[0],BC[1]+.12+d,BC[2]+.03],l:[BC[0],BC[1]+.12,BC[2]+.025],f:20,fok:[BC[0],1.0,BC[2]],ap:.12,roll:0,gy:0,ao:1.2,bloom:.1}});
sh(cL,cM,t=>{warung(t);const g=u01(t,tKe-.5,tKe-.1);hpS.visible=true;const P=[XW-.30,1.38,-.10];hpS.position.set(...P);hpS.rotation.set(0,.12+.06*sin(t*5),0);hpS.scale.setScalar(1.5);hpS.layar('x',lyKosong);
 slmt(t,{ke:[XW+.1,1.45,6],mulut:MUL.sedih,omong:.8,alis:.85,mata:1.12,hz:.12*sin(t*3.4),keL:[P[0]-.02,P[1]-.13,P[2]-.05],ikL:1,tanganL:'pegang',keR:[XW+.40,lerp(1.0,1.30,u01(t,cL,cL+.4)),.12],ikR:1,tanganR:'buka'});
 temanS(t,{ke:g>.4?[XW+.9,.9,1.2]:[XW,1.5,-.2],hx:.22*g,hy:g<.4?.0:.14*sin(t*11),mulut:g>.3?MUL.grin:MUL.kaget,alis:g>.3?.2:.7,mata:g>.4?.35:1.2,keR:[lerp(XW+.80,XW+.92,g),lerp(.98,1.58,g),lerp(-.3,-.44,g)],ikR:1,keL:[XW+1.2,.98,-.4],ikL:1})},
 t=>KL(t,[[cL,[XW+.24,1.24,2.95]],[cM,[XW+.22,1.26,2.75]]]));
// ================= K. penutup di teras: papan kode menyala, tiga kotaknya melirik
sh(cM,999,t=>{bersih(t);isiWS(t);suasana('siang');terang(XS,ZR+1.6,{wrn:'#ffe2b8'});orangWS(t);const e=pop(t,cM+.05);QRG.visible=true;QRG.position.set(XS,ZR+1.98,-1.05);QRG.rotation.z=0;QRG.scale.setScalar(2.35/LQ*max(.01,e));QRG.atur(()=>1);
 QRG.mata.forEach((m,i)=>{m.visible=true;const a=t3k-.12+i*.16,h=t-a,b=[a+.45,a+2.6,a+4.1].some(z=>t>z&&t<z+.13);m.position.set(...m.d);m.scale.setScalar(1+(h>0?.16*exp(-h*4)*abs(sin(h*9)):0));m.q.scale.set(1,b?.12:1,1);m.bj.position.set(.40*sin(t*2.2),h>0?-.2:.1,0)});
 const l=u01(t,tBk-.1,tBk+.3),ay=.10*sin(t*8);slamet.set({x:XS-1.34,y:ZR+.02,z:-.20,ry:.22,ke:t<tBk-.1?[XS,ZR+2.0,-1]:[XS,ZR+1.5,7],mulut:t<tBk-.1?MUL.o:MUL.grin,alis:.5,keR:[XS-1.06,ZR+lerp(1.45,1.55,l),.12],ikR:1,tanganR:'tunjuk',keL:[XS-1.62-.05*sin(t*8)*l,ZR+lerp(1.0,1.88,l),lerp(0,-.05,l)],ikL:1,tanganL:'buka'},t);
 pemilik.set({x:XS+1.34,y:ZR+.02,z:-.20,ry:-.22,ke:t<tBk-.1?[XS,ZR+2.0,-1]:[XS,ZR+1.5,7],mulut:l>.4?MUL.tawa:MUL.senyum,alis:.4,keL:[XS+1.06,ZR+1.5,.12],ikL:1,tanganL:'tunjuk',keR:[XS+1.62+.05*sin(t*8+1)*l,ZR+lerp(1.0,1.88,l),lerp(0,-.05,l)],ikR:1,tanganR:'buka'},t);
},t=>KL(t,[[cM,[XS,ZR+2.42,7.6]],[cM+5.6,[XS,ZR+2.42,7.05]]]));
// ================= tulisan
jd('Alatnya bingung!',tBg-.05,cB-.25,{w:MR,z:88,r:-.02});jd('Paling JARANG muncul',tJr-.45,cC-.02,{w:OR,z:78,r:-.02});
jd('"Hei! Kodenya di sini!"',tHe-.05,cE-.1,{w:OR,z:78,r:.0,y:350});jd('Mejanya yang diputar!',tPt-.5,cG-.05,{w:MR,z:80,r:-.02});
jd('Tiap meja beda kode',tNo+.25,h0+.05,{w:OR,z:80,r:.0,y:330});jd('Bikin sendiri kodenya',cI+.55,cT-.0,{w:OR,z:80,r:0,y:330});
// ================= bunyi
C('wusPanjang',cA,.5);C('wusPendek',cA+.5,.3);for(let i=0;i<8;i++)C(i%3===2?'bipRendah':'bip',HOP(i),.4);C('gagal2',tBg,.5);C('bipRendah',tMK,.5);C('bipRendah',tMT,.5);C('salah',w('masalah','biasa')+.05,.5);
C('wusPendek',cB,.4);for(let i=0;i<9;i++)C(i%2?'kertasBalik':'kertas',tKr-.15+i*.26,.45,(i%3-1)*.3);C('kertasBanyak',tMj-.1,.5);dusK.forEach((g,i)=>C('bruk',tKd-.1+i*.16+.42,.5));for(let i=0;i<3;i++)C('sobek',tTg-.2+i*.45,.35);C('jamCepat',tTg-.2,.3);C('mikir',tNy,.3);
C('wusDalam',cC,.45);C('ideMuncul',tKt-.02,.6);for(let i=0;i<5;i++){C('papan',kt(i)-.05,i===2?.95:.7,(i-2)*.12);if(i===2)C('hantam',kt(i)-.05,.35)}C('sukses2',kt(4)+.15,.45);
C('wusPanjang',cD,.55);TM.forEach((a,i)=>C('hantam',a,.55,(i===1?.3:-.3)));for(let i=0;i<14;i++)C('ketukKertas',TM[2]+.25+i*.09,.3,(i%5-2)*.12);for(let i=0;i<3;i++)C('boing'+(i+1),tHe-.04+i*.2,.4);C('mengedip',tHe+1.0,.4);
C('wusPendek',cE,.3);C('wusTajam',tSa-.14,.5);C('bip',tSa+.38,.6);C('wusTajam',tKb-.14,.5);C('bip',tKb+.42,.6);C('sukses1',tTe+.05,.6);
C('hela',cF+.5,.4);PUT.forEach((a,i)=>{C('geser3',a,.6);C('derit',a+.1,.4)});C('sukses2',PUT[2]+.65,.35);
C('tempel',cG+.5,.6);C('bip',tKn-.42,.9);C('tepukTangan',tKn-.1,.4);C('wusPanjang',g0+.2,.6);C('jamCepat',g0+.4,.4);C('kafe',g1-.2,.3);C('ding',g1+.1,.4);
for(let i=0;i<4;i++)C('pop',tNo+.30+i*.2,.55,i%2?.25:-.25);C('wusDalam',h0,.45);C('scan',tSc,.7);C('pop',tSc+.16,.5);C('sukses1',tNm-.02,.5);C('sentuh1',tPi-.02,.6);C('sentuh2',w('antar','pesanannya')+.05,.6);C('kirim',tMa-.2,.6);C('wusDalam',k0,.5);C('pesananMasuk',k1,.75);C('ketukKertas',k1+.02,.5);C('piring',n0-.12,.45);C('lift',n0,.45);C('ding',n1,.6);C('piringB',n1+.28,.45);
C('wusPendek',cI,.35);[tBi-.30,tBi+.12,tBi+.55].forEach((a,i)=>{C('tombol8',a,.5);C('papan',a+.36,.6,-.2+.1*i)});C('wusPanjang',cT,.45);C('cap',tGr-.12,.6);C('koinUp',tGr+.1,.4);C('konfeti',tGr,.4);
C('kafe',cJ,.25);C('wusPendek',cK-.05,.4);C('scan',cK+.35,.6);C('gagal1',tCa+.05,.7);C('mental',tKy+.0,.25);C('badumTss',tKe+.30,.5);
C('wusPanjang',cM,.4);[0,1,2].forEach(i=>C('note'+i,t3k-.12+i*.16,.5));C('mengedip',t3k+.33,.4);C('pop',tBk-.05,.4);C('ketik',tOr-.05,.4);
return{cT,cI,cJ,cM,g0,g1,TM,cE,cF,tSa,tKb,tTe,n0,k1}};
let R=null;export const mulai2=a=>R=bagian2(a);
const centang=(x,y,s,c=HJ)=>{X.fillStyle=c;X.beginPath();X.arc(x,y,s,0,7);X.fill();X.strokeStyle='#fff';X.lineWidth=s*.24;X.lineCap='round';X.lineJoin='round';X.beginPath();X.moveTo(x-s*.42,y+s*.02);X.lineTo(x-s*.1,y+s*.34);X.lineTo(x+s*.45,y-s*.32);X.stroke()};
export const atas2=t=>{
 // tiga bulan
 {const b=floor(clamp((t-tTg+.25)/.45,0,2.99))+1;muncul(t,W/2,340,tTg-.25,tJr-.5,()=>{kartu(-300,-84,600,168,34);tulis('Bulan ke-',-250,4,62,INK);tulis(String(b),215,6,130,OR,{al:'center'})})}
 // 1 : 1 : 3 : 1 : 1
 if(t>kt(0)-.1&&t<tPj)muncul(t,W/2,360,kt(0)-.1,tPj-.1,()=>{kartu(-440,-96,880,192,36);['1','1','3','1','1'].forEach((s,i)=>{const q=t-kt(i)+.02,x=-344+i*172;if(i)tulis(':',x-86,-2,76,'#9aa0ad',{al:'center'});if(q>0){const k=1+.6*exp(-q*9);X.save();X.translate(x,0);X.scale(k,k);X.fillStyle=i%2?'#e9e6dd':INK;X.beginPath();X.roundRect(-56,-64,112,128,22);X.fill();tulis(s,0,5,96,i%2?INK:'#fff',{al:'center'});X.restore()}})});
 // kebaca dari segala arah
 [[tSa+.36,tKb-.2,'Dari samping: kebaca'],[tKb+.40,tTe-.08,'Kebalik: kebaca'],[tTe-.04,R.cF-.05,'Tetap kebaca!']].forEach(([a,b,s])=>muncul(t,W/2,350,a,b,()=>{kartu(-430,-72,860,144,36);centang(-352,0,44);tulis(s,-280,5,64,INK)}));
 if(t>R.cE+.3&&t<R.cF){const k=[tSa+.36,tKb+.40,tTe].some(a=>t>a&&t<a+.35),s=k?338:366;X.save();X.translate(W/2,1130);X.strokeStyle=k?HJ:'#fff';X.lineWidth=16;X.lineCap='round';X.lineJoin='round';for(const a of[-1,1])for(const b of[-1,1]){X.beginPath();X.moveTo(a*s,b*(s-96));X.lineTo(a*s,b*s);X.lineTo(a*(s-96),b*s);X.stroke()}X.restore()}
 // tahun berjalan
 {const th=Math.round(lerp(1994,2027,mj(prog(t,R.g0+.1,R.g1)))),sl=t>R.g1;muncul(t,W/2,350,w('meja','sembilan')-.1,tNo-.15,()=>{kartu(-330,-104,660,208,36);tulis(sl?'SEKARANG':'TAHUN',0,-52,46,'#c4553a',{al:'center',ls:8});tulis(sl?'di meja warung':String(th),0,34,sl?74:116,INK,{al:'center'})})}
 // "ini soto siapa?" dicoret
 muncul(t,W/2,350,tIn-.10,tPk-.12,()=>{kartu(-400,-78,800,156,40);tulis('"Ini soto siapa?!"',0,5,82,'#8a8f9c',{al:'center'});const q=out(prog(t,tSi+.05,tSi+.3));if(q>0){X.strokeStyle=MR;X.lineWidth=16;X.lineCap='round';X.beginPath();X.moveTo(-350,14);X.lineTo(lerp(-350,350,q),lerp(14,-14,q));X.stroke()}});
 gratis(t,tPa-.02,tGr-.12,tSt+.1,R.cJ-.05,{judul:'Paket Free',kaki:'sampai 25 menu, 1 akun staf'});penutup(t,tBk-.1,tOr-.05)};
