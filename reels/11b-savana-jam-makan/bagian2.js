// REEL 11b bagian 2 (baris 'kenapa' sampai 'cta'). Bahasa kamera tetap: lensa panjang, mengintip, menggeser pelan, drone tegak. Dipanggil dari film.js.
import {THREE,X,W,PI,sin,cos,at,wd as w,cue as C,suasana,isi,surya,clamp,lerp,prog,out,INK,OR,kartu,tulis,muncul} from '/film/sinema.js';
import {sh,pop,ukurT,gratis,penutup,jatuh} from '/film/bantu.js';import {T,MR,HJ} from '/film/benda.js';import {MUL,DUDUK} from '/film/manusia.js';import {mj} from '/film/anim.js';import {kabut} from '/film/efek.js';
import {WX,acak,intip,kW,jauh,ayam,mangkok,batang,jln,matahari,layarDi,terserah,ngikut,sari,nisa,dedi,lala,hendra,putri,magang,rini,heroes,hpN,jerapah} from './dunia.js';
import {teropong,buku,bukuT,pensil,papan,mejaP,tungku,uapT,jamT,pincang,hpR,piringM,balon,ayah,ibu,anak} from './dunia2.js';
const {abs,max,min,exp,floor}=Math,u01=(t,a,b)=>mj(prog(t,a,b));
const n=i=>at(i)-.12;
const tKe=n('kenapa'),d1=w('kenapa','datangnya')-.1,d2=w('kenapa','kok')-.12,tRs=n('rasa'),tPk=w('rasa','perasaan'),tKm=w('rasa','kemarin')-.14,tSp=w('rasa','sepi'),tHi=w('rasa','hari')-.05,tDk=w('rasa','dikit');
const tIs=n('istilah'),tPe=w('istilah','peak'),tNb=w('istilah','nebak'),tFo=w('istilah','forecasting'),tCa=n('cara'),tCt=w('cara','catat')-.14,tSm=w('cara','seminggu'),tJm=w('cara','jam'),tPo=w('cara','porsi');
const tSe=n('senin'),tSb=w('senin','sabtu'),tBd=w('senin','beda'),tCo=n('contoh'),tEm=w('contoh','empat'),tRt=w('contoh','rata-rata'),tYa=w('contoh','ya')-.14,tSi=w('contoh','siapin'),tTm=w('contoh','tambah'),tCd=w('contoh','cadangan');
const tWk=n('waktu'),tSl=w('waktu','sebelum'),tBu=w('waktu','bukan')-.1,tPi=w('waktu','pintu'),tCc=n('catat'),tDu=w('catat','dua'),tKg=w('catat','ketiga'),tBk=w('catat','bukunya')-.14,tGj=w('catat','ganjal');
const tLa=n('laporan'),tKc=w('laporan','jamnya'),tLh=w('laporan','lihat'),tRj=w('laporan','ramenya')+.40,tPa=n('paket'),tGf=w('paket','genfity'),tGr=w('paket','gratis'),tNg=w('paket','nggak');
const tBe=n('besok'),tKl=w('besok','kali')-.14,tAy=w('besok','ayamnya'),tSa=w('besok','siap'),tAk=n('akhir'),tKb=w('akhir','kebagian'),tTa=w('akhir','tapi')-.14,tTs=w('akhir','terserah'),tCta=n('cta'),tCk=w('cta','cek'),tOr=w('cta','order');
export const T2={kenapa:tKe,rasa:tRs,kemarin:tKm,istilah:tIs,cara:tCa,catatan:tCt,senin:tSe,contoh:tCo,siapin:tYa,waktu:tWk,telat:tBu,catat:tCc,ganjal:tBk,laporan:tLa,paket:tPa,besok:tBe,siap:tKl,akhir:tAk,terserah:tTa,cta:tCta};
export const mulai2=({TL,KT,EK,FM,kawanan,debuDi,bersih,jenis})=>{
const taruhB=(g,x,y,z,ry=0,rx=0,s=1)=>{g.visible=true;g.position.set(x,y,z);g.rotation.set(rx,ry,0);g.scale.setScalar(s)};
const [rx,,rz]=kW(-.42,0,-.36),DP=-PI/2+.10;
// 11. tiga hari berturut-turut, kagetnya sama persis. Kamera diam
const HR=[tKe,d1,d2,tRs];
const K11=t=>TL({ke:[WX-.15,1.42,0],h:3.2,d:16,az:DP,el:.03,ap:.22});
sh(tKe,tRs,t=>{bersih(t);matahari(WX-1,0,7);const i=t>=d2?2:t>=d1?1:0,q=t-HR[i],kg=q>.42,e=q-.42,gt=kg?exp(-e*5)*abs(sin(e*19)):0,o=[[sari,hendra],[lala,dedi],[terserah,putri]][i];
 rini.set({x:rx,z:rz,ry:kg?-PI/2:-PI/2+1.5-.3*q,lean:kg?-.06:.10,bob:.07*gt,ke:kg?[WX-9,1.6,.3]:null,hx:kg?0:.25,mulut:kg?[MUL.o,MUL.kaget,MUL.teriak][i]:MUL.senyum,mata:kg?1.3+.08*i:1,alis:kg?1:.2,keL:kg?[rx-.16,1.52,rz+.27]:kW(-.60,1.0,.10),keR:kg?[rx-.16,1.52,rz-.27]:kW(-.25+.10*sin(t*9),1.0,.10),ikL:1,ikR:1,tanganL:kg?'buka':'rileks',tanganR:kg?'buka':'genggam'},t);
 o.forEach((p,j)=>{const m=u01(q,.02,.50);p.set({x:lerp(WX-3.6,WX-1.75,m),z:j?.92:-1.0,ry:PI/2,ke:[WX,1.5,0],bob:.03*abs(sin(q*11))*(1-m)},t)})},K11);
// 12a. masak pakai perasaan: jari dibasahi, diangkat, mengukur angin
const XR=6;
const K12=t=>KT(t,[[tRs,{ke:[XR,1.30,0],h:2.75,d:14,az:.30,el:.0,ap:.32}],[tKm,{ke:[XR,1.40,0],h:2.45,d:14,az:.30,el:.0,ap:.32}]]);
sh(tRs,tKm,t=>{bersih(t);matahari(XR,0,7);const a=u01(t,tRs+.15,tRs+.5),b=u01(t,tRs+.95,tRs+1.35);rini.set({x:XR,z:0,ry:.18,lean:-.04*b,hz:.10*b*sin(t*1.7),ke:[XR+1.4*b,1.6+1.3*b,6],hx:0,mulut:b>.5?MUL.ragu:MUL.o,mata:b>.5?.42:1,alis:.6*b,keR:[lerp(lerp(XR-.25,XR-.07,a),XR-.44,b),lerp(lerp(.95,1.42,a),1.74,b),lerp(lerp(.15,.26,a),.12,b)],ikR:1,tanganR:'tunjuk',keL:[XR+.27,.98,.10],ikL:1,tanganL:'rileks'},t);intip(K12(t),{n:12,tinggi:-.05})},K12);
// 12b. kemarin sepi, hari ini masak dikit
const K13=t=>KT(t,[[tKm,{ke:[WX-.2,1.40,0],h:3.1,d:16,az:DP,el:.05,ap:.26}],[tHi,{ke:[WX-.2,1.40,0],h:3.1,d:16,az:DP,el:.05,ap:.26}],[tIs,{ke:[WX-.2,1.40,.04],h:3.02,d:16,az:DP,el:.05,ap:.3}]]);
sh(tKm,tIs,t=>{bersih(t);matahari(WX-1,0,7);const b=u01(t,tHi,tHi+.35);ayam.forEach((m,i)=>{const q=t-(tDk-.28+(i-5)*.12);m.visible=i>=5&&i<=7&&q>0;m.position.y=m.dasar[1]+jatuh(q,.35)});
 rini.set({x:rx,z:rz,ry:-PI/2,lean:.20*(1-b)+.08,bob:-.05*(1-b),hz:.20*(1-b),ke:b<.5?[WX-6,1.0+.1*sin(t),1.5]:kW(.4,1.1,.24),mulut:b<.5?MUL.datar:t>tDk?MUL.senyum:MUL.ngeyel,mata:b<.5?.55:1,alis:b<.5?.1:.4,keL:b<.5?[rx-.30,1.28,rz+.10]:kW(-.72,1.0,.02),keR:b<.5?[rx-.34,1.0,rz-.10]:kW(.05,1.28,.12),ikL:1,ikR:1,tanganL:b<.5?'genggam':'rileks',tanganR:b<.5?'rileks':'jepit'},t)},K13);
// 13. drone: kawanan berbaris jadi grafik batang
const JB=[2,4,6,11,5,3,2],J0=JB.map((_,i)=>JB.slice(0,i).reduce((a,b)=>a+b,0)),kol=i=>{let c=6;while(J0[c]>i)c--;return[c,i-J0[c]]},XB=c=>7.2-c*2,ZB=k=>-5.6+1.12*k;
sh(tIs,tCa,t=>{bersih(t);matahari(0,0,20);jauh(i=>{if(i>32)return null;const[c,k]=kol(i),a=tIs-.5+acak(i,51)*.5,q=u01(t,a,a+1.35),g=u01(t,tNb+.05+acak(i,52)*.4,tNb+1.75+acak(i,52)*.4),x0=XB(c)+(acak(i,53)-.5)*13,z0=(acak(i,54)-.5)*16,x=lerp(x0,XB(c),q)+17*g,z=lerp(z0,ZB(k),q);return{x,z,f:t*11+i,g:(q>0&&q<1)||(g>0&&g<1)?1:0,ry:PI/2,s:1.85}})},t=>{const h=lerp(33,31.5,u01(t,tIs,tCa)),d=70;return{p:[-.02,d,0],l:[0,0,0],f:2*Math.atan(h/2/d)*180/PI/1.14,fok:d,ap:.02,roll:PI/2,gy:0,ao:.9,bloom:.08}});
// 14a. Mbak Rini jadi peneliti: mengintip pakai teropong
const XT=5;
const K14=t=>KT(t,[[tCa,{ke:[XT,1.20,0],h:2.6,d:14,az:-.22,el:.0,ap:.36}],[tCt,{ke:[XT,1.22,0],h:2.4,d:14,az:-.22,el:.0,ap:.36}]]);
sh(tCa,tCt,t=>{bersih(t);matahari(XT,0,7);const g=.35*sin((t-tCa)*2.4),y=1.43,s=u01(t,tCa-.2,tCa+.3);rini.set({x:XT,z:0,ry:g,bob:-.16*(1-s)-.02,lean:.10,ke:null,hx:.02,mulut:MUL.o,alis:.5,keL:[XT+.125*cos(g)+.17*sin(g),y+.07,.17*cos(g)-.125*sin(g)],keR:[XT-.125*cos(g)+.17*sin(g),y+.07,.17*cos(g)+.125*sin(g)],ikL:1,ikR:1,tanganL:'pegang',tanganR:'pegang'},t);
 rini.kep.getWorldPosition(vP);teropong.visible=true;teropong.rotation.set(0,g,0);teropong.position.set(vP.x+.17*sin(g),vP.y+.19,vP.z+.17*cos(g));teropong.scale.setScalar(1.15);intip(K14(t),{n:16,tinggi:.16,buka:.85})},K14);
// 14b dan 18a. buku lapangan dihadapkan ke penonton
const HARI=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'],PR=[30,24,26,25,28,12,9],TI=(x,s,a,b,z,c,al='left')=>T(x,s,a,b,z,c,{al});
const pegangB=(t,a,o)=>{const y=1.10+.008*sin(t*2),z=.40,m=u01(t,a-.1,a+.3);taruhB(buku,XT,y-.25*(1-m),z,0,-.06,1.12);rini.set({x:XT,z:0,ry:0,ke:[XT,1.0,1.2],mulut:MUL.senyum,keL:[XT+.345,y-.06,z+.01],keR:[XT-.345,y-.06,z+.01],ikL:1,ikR:1,tanganL:'pegang',tanganR:'pegang',...o},t)};
const K15=t=>KT(t,[[tCt,{ke:[XT,1.24,.2],h:1.75,d:12,az:0,el:.03,ap:.34}],[tSe,{ke:[XT,1.22,.2],h:1.60,d:12,az:0,el:.03,ap:.34}]]);
const nul=(t,a,j,d)=>clamp(floor((t-a)/d)+1,0,j);
sh(tCt,tSe,t=>{bersih(t);matahari(XT,.3,5);const h=nul(t,tSm-.10,7,.07),j=nul(t,tJm-.02,7,.05),p=nul(t,tPo-.30,7,.06);buku.gambar('a'+h+'_'+j+'_'+p,x=>{TI(x,'Hari',90,62,66,'#c4553a');TI(x,'Jam rame',820,62,56,'#c4553a');TI(x,'Porsi',1210,62,56,'#c4553a');for(let i=0;i<7;i++){const y=180+i*118;if(i<h)TI(x,HARI[i],90,y,76,INK);if(i<j)TI(x,i<5?'12.00':'10.00',820,y,72,INK);if(i<p)TI(x,String(PR[i]),1240,y,84,OR)}});
 pegangB(t,tCt,{hz:.06*sin(t*2.2),mulut:t>tPo?MUL.grin:MUL.senyum,ke:t>tPo?[XT,1.45,8]:[XT+.12,1.1,1.0],alis:.4})},K15);
// 15. Senin lawan Senin, bukan lawan Sabtu
const XS=2,K16=t=>KT(t,[[tSe,{ke:[XS,1.45,0],h:4.35,d:18,az:0,el:.035,ap:.18}],[tCo,{ke:[XS,1.42,0],h:4.1,d:18,az:0,el:.035,ap:.18}]]);
const tulisP=(p,s,c)=>p.isi(s,x=>{x.fillStyle=c;x.beginPath();x.roundRect(14,14,872,150,[40,40,0,0]);x.fill();T(x,'HARI',450,94,84,'#fff');T(x,s,450,350,190,INK)});
sh(tSe,tCo,t=>{bersih(t);matahari(XS,0,8);const f=prog(t,tSb-.28,tSb+.14),sb=f>=.5,ry=PI*(f<.5?f:f-1);tulisP(papan[0],'Senin','#3a7bd5');taruhB(papan[0],XS-.62,-.42,.95);tulisP(papan[1],sb?'Sabtu':'Senin',sb?OR:'#3a7bd5');taruhB(papan[1],XS+.62,-.42,.95,ry);
 const an=(i)=>.018*abs(sin(t*3+i));[[terserah,-1.0,0],[sari,-.52,-.15],[dedi,-.75,-1.1]].forEach(([p,x,z],i)=>p.set({x:XS+x,z,...EK.get(p),bob:an(i),ke:t>tSb?[XS+1.2,1.3,.4]:[XS,1.6,12],mulut:t>tSb+.2?MUL.o:EK.get(p).mulut},t));
 const k=u01(t,tSb-.30,tSb+.10);if(k<1)[[hendra,.95,0],[nisa,.46,-.15],[lala,.72,-1.1]].forEach(([p,x,z],i)=>jln(p,t,{x:XS+x+2.6*k,z,b:k>0&&k<1?.8:.02,ry:k>0?PI/2:0,...EK.get(p),bob:an(i+3)}));
 const m=u01(t,tSb-.12,tSb+.42),dx=2.8*(1-m);if(m>0){ayah.set({x:XS+1.05+dx,z:-.10,ry:-.1,mulut:MUL.tawa,ke:[XS,1.6,12],bob:.03*abs(sin(t*9))*(1-m),keR:[XS+.82+dx,1.62+.07*sin(t*9),.18],ikR:1,tanganR:'buka'},t);ibu.set({x:XS+.44+dx,z:-.75,mulut:MUL.senyum,ke:[XS,1.6,12]},t);const lo=.10*abs(sin((t-tSb)*6)),ax=XS+.60+dx;anak.set({x:ax,z:.30,s:.70,py:0,y:lo,mulut:MUL.tawa,ke:[XS,1.4,12],keL:[ax+.20,1.30+lo,.42],ikL:1,tanganL:'genggam'},t);taruhB(balon,ax+.24+.03*sin(t*2),2.12+lo,.42)}},K16);
// 16a. empat Senin terakhir
const SN=[28,31,29,32],XC=-4,PS=[[-.55,-.34,1.0],[.55,-.34,1.0],[-.55,.34,.2],[.55,.34,.2]];
const K17=t=>KT(t,[[tCo,{ke:[XC,1.36,0],h:3.95,d:17,az:0,el:.02,ap:.2}],[tYa,{ke:[XC,1.36,0],h:3.7,d:17,az:0,el:.02,ap:.2}]]);
sh(tCo,tYa,t=>{bersih(t);matahari(XC,0,8);[2,3,0,1].forEach((j,i)=>{const a=tCo+.40+i*.30,q=t-a;if(q<0)return;const[x,y,z]=PS[j];papan[i].isi('s'+i,c=>{T(c,'Senin ke-'+(i+1),450,120,96,'#c4553a');T(c,String(SN[i]),450,350,270,INK)});taruhB(papan[i],XC+x,y+jatuh(q,.7),z)});
 hendra.set({x:XC-1.0,z:-1.6,...EK.get(hendra),mulut:MUL.o,ke:[XC,2,1]},t);nisa.set({x:XC+1.0,z:-1.6,...EK.get(nisa),ke:[XC,2,1]},t);intip(K17(t),{n:10,tinggi:-.12})},K17);
// 16b. siapin tiga puluh, tambah cadangan
const K18=t=>KT(t,[[tYa,{ke:[XC,1.42,0],h:3.95,d:15,az:.0,el:.40,ap:.2}],[tTm,{ke:[XC,1.42,.05],h:3.85,d:15,az:0,el:.40,ap:.2}],[tWk,{ke:[XC,1.38,.10],h:3.7,d:15,az:0,el:.42,ap:.22}]]);
const TS=i=>i<30?tSi-.10+i*.036:tCd-.12+(i-30)*.13;
sh(tYa,tWk,t=>{bersih(t);matahari(XC,0,6);taruhB(mejaP,XC,0,0);mejaP.susun(i=>{const q=t-TS(i);return q<0?-1:jatuh(q,.55,12)});const c=t>tTm-.1;rini.set({x:XC,z:-.98,ry:0,ke:c?[XC,.9,.6]:[XC,.9,0],lean:c?.16:.05,mulut:t>tCd+.5?MUL.grin:MUL.o,alis:.5,keL:[XC+lerp(.52,.30,u01(t,tTm-.2,tTm+.2)),1.22,-.60],keR:[XC-lerp(.52,.30,u01(t,tTm-.2,tTm+.2)),1.22,-.60],ikL:1,ikR:1,tanganL:'buka',tanganR:'buka'},t)},K18);
// 17a. masak sebelum jam dua belas
const XM=6.5,K19=t=>KT(t,[[tWk,{ke:[XM+.05,1.28,0],h:3.5,d:15,az:.12,el:.05,ap:.26}],[tBu,{ke:[XM+.05,1.28,0],h:3.35,d:15,az:.12,el:.05,ap:.26}]]);
const uapDi=(t,x,y,z,o=.30)=>uapT.a.forEach((_,i)=>{const u=(t*.55+i/14)%1;uapT.set(i,x+.22*(acak(i,7)-.5)+.25*u*u,y+1.1*u,z+.15*(acak(i,9)-.5),lerp(.18,.70,u),o*sin(PI*u),i+t*.2)});
sh(tWk,tBu,t=>{bersih(t);matahari(XM,0,7);taruhB(tungku,XM-.20,0,.45);taruhB(jamT,XM+.46,-.06,-.55,-.05);jamT.jam(lerp(9.2,10.5,u01(t,tWk+.05,tSl+.35)));const a=t*7,hx=XM-.20+.13*cos(a),hz=.42+.10*sin(a);rini.set({x:XM-.30,z:-.30,ry:.10,lean:.14,ke:[XM-.2,.8,.5],mulut:MUL.senyum,alis:.4,keR:[hx-.26,1.04,hz-.08],ikR:1,tanganR:'genggam',keL:[XM+.08,.96,.20],ikL:1,tanganL:'pegang'},t);uapDi(t,XM+.02,.80,.50,.16)},K19);
// 17b. bukan pas mereka udah di depan pintu
const K20=t=>KT(t,[[tBu,{ke:[WX+.3,1.50,0],h:2.75,d:12,az:PI/2-.02,el:.02,ap:.12}],[tCc,{ke:[WX+.3,1.50,0],h:2.35,d:12,az:PI/2-.02,el:.02,ap:.12}]]);
const DM=[[terserah,0,.05],[sari,0,-.52],[hendra,0,.60],[nisa,-.55,-.22],[dedi,-.55,.33],[putri,-.55,-.80],[lala,-.55,.88],[ngikut,-1.05,.08]];
sh(tBu,tCc,t=>{bersih(t);ayam.forEach(m=>m.visible=false);matahari(WX-2,0,8);DM.forEach(([p,x,z],i)=>{const d=u01(t,tBu-.35+i*.05,tBu+.40+i*.05),k=t>tPi-.1+i*.03;p.set({x:WX-1.05+x-1.6*(1-d),z,ry:PI/2,lean:.10+.05*d,bob:.03*abs(sin(t*10+i))*(1-d)+(x<-.5?.06:0),ke:[WX+3,1.5,0],mulut:k?MUL.datar:MUL.o,mata:k?1.35:1.1,alis:k?-.2:.4},t)});
 jauh(i=>i<16?{x:WX-3.4-.6*floor(i/4),z:(i%4-1.5)*.8+.4*(acak(i,4)-.5),f:0,g:0}:null)},K20);
// 18a. dicatat dua hari saja
const K21=t=>KT(t,[[tCc,{ke:[XT,1.24,.2],h:1.75,d:12,az:0,el:.03,ap:.34}],[tBk,{ke:[XT,1.22,.2],h:1.62,d:12,az:0,el:.03,ap:.34}]]);
sh(tCc,tBk,t=>{bersih(t);matahari(XT,.3,5);const j=t>tDu+.18?2:t>tDu-.14?1:0,k=t>tKg-.05;buku.gambar('b'+j+k,x=>{TI(x,'Catatan',90,62,70,'#c4553a');TI(x,'Porsi',1100,62,70,'#c4553a');for(let i=0;i<7;i++){const y=180+i*118;if(i<3)TI(x,'Hari '+(i+1),90,y,86,i===2?(k?MR:'#c9bfa5'):INK);if(i<j)TI(x,String([31,27][i]),1130,y,92,OR);else if(i===2&&k)TI(x,'... lupa',1010,y,86,MR)}});
 pegangB(t,tCc-.6,k?{mulut:MUL.o,mata:.45,alis:.8,hz:.16,hx:-.12,ke:null}:{mulut:MUL.grin,alis:.5,ke:[XT,1.45,8]})},K21);
// 18b. bukunya jadi ganjal meja. Kamera rebah di tanah, diam
const XJ=WX-1.9,GJ=tGj+.02,K22=t=>TL({ke:[XJ-.2,.47,.42],h:1.55,d:11,az:-PI/2,el:.05,ap:.36});
sh(tBk,tLa,t=>{bersih(t);matahari(XJ,0,5);const ok=t>GJ,g=ok?.012*exp(-(t-GJ)*7)*sin((t-GJ)*40):.045+.045*sin((t-tBk)*11);pincang.visible=true;pincang.position.set(XJ,0,0);pincang.rotation.order='YXZ';pincang.rotation.set(0,-PI/2,-g*.75);pincang.position.y=.40*g;
 const s=u01(t,tBk+.12,GJ);taruhB(bukuT,XJ-.32,0,lerp(1.30,.58,s),-PI/2+lerp(.9,.15,s));rini.set({x:XJ+.15,z:lerp(1.05,.86,s),ry:-PI/2-.5,lR:[lerp(0,-.38,s)*(1-u01(t,GJ,GJ+.3)),.12,.03],lean:.1},t)},K22);
// 19. HP raksasa di tengah savana, jam rame kecatat sendiri
const XH=0,ZH=-1.7,SH=23,JM=['10','11','12','13','14'],BJ=[4,11,30,13,5];
const K23=t=>KT(t,[[tLa,{ke:[XH,2.72,0],h:6.7,d:20,az:.10,el:.0,ap:.16}],[tLh,{ke:[XH,2.80,0],h:6.3,d:20,az:.10,el:.0,ap:.16}],[tPa,{ke:[XH,2.95,0],h:5.6,d:20,az:.06,el:.0,ap:.16}]]);
const hasil=t=>BJ.map((v,i)=>Math.round(v*u01(t,tLa+.75+i*.42,tLa+1.45+i*.42+(i===2?.5:0))));
const layarL=t=>{const b=hasil(t),s=t>tRj-.12,k=b.join('_')+s;hpR.layar(k,x=>{x.fillStyle='#fff';x.fillRect(0,0,780,1640);x.fillStyle=OR;x.fillRect(0,0,780,220);T(x,'Laporan',60,100,76,'#fff',{al:'left'});T(x,'Pesanan per jam',60,175,44,'#ffe3d3',{al:'left'});const n=b.reduce((a,c)=>a+c,0);T(x,'Hari ini',60,275,48,'#7b8092',{al:'left'});T(x,n+' pesanan',60,358,88,INK,{al:'left'});b.forEach((v,i)=>{const X0=62+i*136,h=v/30*470,p=s&&i===2;x.fillStyle='#f0ede6';x.beginPath();x.roundRect(X0,480,112,470,18);x.fill();if(h>4){x.fillStyle=p||i===2?OR:'#f4b592';x.beginPath();x.roundRect(X0,950-h,112,h,18);x.fill()}if(v)T(x,String(v),X0+56,950-h-(i===2&&v>26?-46:34),54,i===2&&v>26?'#fff':INK);T(x,JM[i]+'.00',X0+56,990,40,p?OR:'#7b8092')});if(s){x.fillStyle=INK;x.beginPath();x.roundRect(60,1022,660,92,26);x.fill();T(x,'Paling rame: 12.00',390,1070,54,'#fff')}})};
const LH=[[terserah,-.95,1.0],[sari,-.38,1.5],[hendra,.40,1.35],[nisa,.98,.95],[rini,.02,2.0]];
sh(tLa,tPa,t=>{bersih(t);matahari(XH,0,9);const nk=u01(t,tLa-.10,tLa+.60);hpR.visible=true;hpR.scale.setScalar(SH);hpR.rotation.set(-.03,0,0);hpR.position.set(XH,lerp(-2.6,2.46,nk),ZH);layarL(t);LH.forEach(([p,x,z],i)=>{const k=pop(t,tLa+.55+i*.1);p.set({x:XH+x,z,ry:PI+.12*x,hx:-.28,bob:.05*exp(-max(0,t-tRj)*3)*abs(sin((t-tRj)*12+i))*(t>tRj),ke:null,...(p===rini&&t>tLh-.1?{keR:[XH+.22,1.78,1.55],ikR:1,tanganR:'tunjuk'}:{})},t)});jerapah[0].position.set(-2.4,0,-6.5);if(nk<1)debuDi(t,[[XH-.8,0,ZH+.4],[XH,0,ZH+.4],[XH+.9,0,ZH+.4]],.30)},K23);
// 20. paket: Mbak Rini pegang HP di depan warung
const K24=t=>TL({ke:[WX-1.7,1.72,0],h:3.7-.12*u01(t,tPa,tBe),d:16,az:-PI/2+.06,el:.02,ap:.36});
sh(tPa,tBe,t=>{bersih(t);matahari(WX-1.7,0,7);const x=WX-1.7,z=0;hpN.visible=true;hpN.position.set(x-.33,1.16,z-.16);hpN.rotation.set(0,PI/2,0);hpN.rotateX(-.5);hpN.scale.setScalar(1);const g=t>tGr-.1;rini.set({x,z,ry:-PI/2,hz:.05*sin(t*2),ke:g?[WX-12,1.6,0]:[x-.33,1.16,z-.16],mulut:g?MUL.grin:MUL.senyum,alis:g?.7:.3,bob:g?.03*exp(-(t-tGr)*3)*abs(sin((t-tGr)*12)):0,keR:[x-.29,1.09,z-.16],ikR:1,tanganR:'pegang',keL:g?[x-.20,1.42,z+.34]:[x-.12,.98,z+.27],ikL:1,tanganL:g?'buka':'rileks'},t)},K24);
// 21a. besoknya: kawanan datang lagi, dilihat dari depan lewat rumput
const xB=t=>-1+1.5*(t-tBe),K25=t=>{const x=xB(t);return KT(t,[[tBe,{ke:[x-1.2,1.30,.1],h:3.5,d:19,az:PI/2-.16,el:.01,ap:.26}],[tKl,{ke:[x-1.2,1.30,.1],h:3.2,d:19,az:PI/2-.16,el:.01,ap:.26}]])};
sh(tBe,tKl,t=>{bersih(t);const x=xB(t);matahari(x-2,0,10);const P=kawanan(t,x,0,{lebar:1.35,b:.95});jauh(i=>i<20?{x:x-5.4-.6*floor(i/3),z:(i%3-1)*.95+.6*(acak(i,4)-.5),f:(x-i*.4)/.255}:null);debuDi(t,P,.20);intip(K25(t),{buka:lerp(.6,1,out(prog(t,tBe-.1,tBe+.6))),n:14})},K25);
// 21b. ayamnya udah siap
const XQ=WX-1.55,K26=t=>KT(t,[[tKl,{ke:[XQ+.2,1.36,0],h:3.35,d:16,az:-PI/2,el:.20,ap:.2}],[tAk,{ke:[XQ+.15,1.32,0],h:3.25,d:16,az:-PI/2,el:.24,ap:.2}]]);
sh(tKl,tAk,t=>{bersih(t);matahari(XQ,0,7);taruhB(mejaP,XQ,0,0,-PI/2);ayam.forEach(m=>m.visible=false);mejaP.susun(i=>{const q=t-(tAy-.1)-(i%6)*.05;return q>0&&q<.3?.09*sin(PI*q/.3):0});const s=t>tSa-.15,x=XQ+.86;rini.set({x,z:0,ry:-PI/2,lean:-.04,bob:s?.04*exp(-(t-tSa+.15)*4)*abs(sin((t-tSa)*14)):0,ke:[WX-12,1.6,0],mulut:s?MUL.grin:MUL.senyum,mata:s?.85:1,alis:.5,keL:s?[x-.30,1.28,.50]:[x-.02,1.02,.24],keR:s?[x-.30,1.28,-.50]:[x-.02,1.02,-.24],ikL:1,ikR:1,tanganL:s?'buka':'genggam',tanganR:s?'buka':'genggam'},t)},K26);
// 22a. anak magang akhirnya kebagian
const XK=8.4,K27=t=>KT(t,[[tAk,{ke:[XK+.14,1.14,.30],h:2.5,d:11,az:.10,el:.16,ap:.3}],[tTa,{ke:[XK,1.08,.30],h:1.8,d:11,az:.10,el:.20,ap:.3}]]);
sh(tAk,tTa,t=>{bersih(t);matahari(XK,.4,6);batang.visible=true;batang.position.set(XK,0,-.02);const m=u01(t,tKb-.55,tKb-.05),s=t>tKb,y=lerp(1.02,.80,m),z=lerp(.42,.40,m),px=XK+lerp(.40,0,m),bk=u01(t,tKb-.02,tKb+.35);taruhB(piringM,px,y,z,0,.22,1.25);rini.set({x:XK+.80,z:.30,ry:-1.15,lean:.10*(1-bk),ke:s?[XK,1.2,.2]:[px,y,z],mulut:MUL.grin,alis:.5,keR:[lerp(px+.17,XK+.62,bk),y+.01,z+.05],ikR:1,tanganR:bk>.4?'buka':'pegang',keL:[XK+.72,1.0,.55],ikL:.6,tanganL:'rileks'},t);magang.set({x:XK,z:0,ry:0,...DUDUK,bob:-.36+(s?.035*abs(sin((t-tKb)*9))*exp(-(t-tKb)*1.6):0),lean:.08,ke:s&&t<tKb+.45?[XK,1.4,9]:[px,y,z],mulut:s?MUL.tawa:MUL.o,mata:s?1.1:1.3,alis:.8,keL:[XK-.17*-1,y+.01,z-.02],keR:[XK-.17,y+.01,z-.02],ikL:m,ikR:m,tanganL:'pegang',tanganR:'pegang'},t);
},K27);
// 22b. "terserah": calon pemimpin berikutnya
const XZ=2,PZ=[[terserah,-.62,-.55],[sari,.60,-.50],[nisa,-.98,-1.25],[hendra,.98,-1.30],[dedi,.0,-1.35],[ngikut,-.42,-2.0],[putri,.48,-2.05]];
const K28=t=>KT(t,[[tTa,{ke:[XZ,1.26,0],h:3.1,d:16,az:.04,el:.05,ap:.2}],[tTs,{ke:[XZ,1.26,0],h:2.75,d:16,az:.04,el:.05,ap:.2}]]);
sh(tTa,tCta,t=>{bersih(t);matahari(XZ,0,8);const s=u01(t,tTs-.08,tTs+.16),k=t>tTs-.02;magang.set({x:XZ,z:.35,ry:0,ke:[XZ,1.5,14],bob:.03*s,hz:.16*s,mulut:s>.5?MUL.senyum:t>tTs-.55?MUL.o:MUL.datar,alis:.9*s,keL:[XZ+lerp(.26,.40,s),lerp(.85,1.10,s),.60],keR:[XZ-lerp(.26,.40,s),lerp(.85,1.10,s),.60],ikL:1,ikR:1,tanganL:'buka',tanganR:'buka'},t);
 PZ.forEach(([p,x,z],i)=>{const e=u01(t,tTs-.02+i*.02,tTs+.20+i*.02),h=i%2===0;p.set({x:XZ+x,z,ry:-.15*x,ke:[XZ,1.35,.35],lean:k?(h?.10:-.06)*e:.08,hx:h?.12*e:0,mulut:k?(p===terserah?MUL.grin:h?MUL.sedih:MUL.kaget):MUL.ragu,mata:k?1.2:1.05,alis:k?.9:.3,keL:[XZ+x+.13,1.62,z+.12],keR:[XZ+x-.13,1.62,z+.12],ikL:p===terserah?0:e,ikR:p===terserah?0:e,tanganL:'buka',tanganR:'buka'},t)})},K28);
// 23. sore: kawanan kenyang
const XE=-2.5,PE=[[terserah,-.72,.1],[magang,0,.45],[ngikut,.74,.05],[sari,-1.15,-.95],[hendra,1.15,-.95],[rini,.02,-1.05]];
const K29=t=>TL({ke:[XE,1.40,0],h:lerp(4.3,4.9,u01(t,tCta,tCta+5)),d:18,az:0,el:.05,ap:.16});
sh(tCta,999,t=>{bersih(t);suasana('sore');kabut('#f4bd84',.010);isi.intensity=.8;surya.target.position.set(XE,0,0);surya.position.set(XE-9,5.5,4.5);surya.intensity=3.6;surya.color.set('#ffb877');surya.target.updateMatrixWorld();jerapah[0].position.set(-4.6,0,-9);
 PE.forEach(([p,x,z],i)=>{const r=p===rini;p.set({x:XE+x,z,ry:-.15*x,...(r?{}:DUDUK),...(r?{}:{bob:-.60+.008*sin(t*1.8+i),lean:-.16}),ke:r?[XE+2*sin(t*.8),1.0,2]:[XE,1.6,12],mata:r?1:.55,mulut:r?MUL.grin:MUL.senyum,alis:.3,...(r?{keL:[XE+x+.26,1.02,z+.05],keR:[XE+x-.26,1.02,z+.05],ikL:1,ikR:1,tanganL:'genggam',tanganR:'genggam'}:{keL:[XE+x+.09,.52+.02*sin(t*2+i),z+.24],keR:[XE+x-.09,.50+.02*sin(t*2+i),z+.24],ikL:1,ikR:1,tanganL:'rileks',tanganR:'rileks'})},t)});intip(K29(t),{n:10,tinggi:-.14})},K29);
// ================= bunyi
[tKe,d1,d2].forEach((a,i)=>{C('flip',a+.02,.45);for(let j=0;j<3;j++)C('tapak8',a+.05+j*.13,.35);C('kagetan',a+.40,.40+.12*i)});
C('wusPanjang',tRs,.3);C('slurp',tRs+.42,.35);C('anginS',tRs+1.0,.6);C('mikir',tPk+.1,.4);C('jangkrik',tSp-.1,.35);C('wajan3',tHi+.1,.3);for(let i=0;i<3;i++)C('pop1',tDk-.05+i*.12,.45);
C('wusDalam',tIs,.5);for(let i=0;i<10;i++)C('langkah3',tIs+.15+i*.12,.28,(i%3-1)*.4);C('cap',tPe-.03,.6);C('taiko3',tPe-.02,.5);for(let i=0;i<9;i++)C('langkah',tNb+.2+i*.15,.28,.3);C('gesekPena',tNb+.7,.4);C('cap',tFo-.03,.6);C('sukses2',tFo+.1,.4);
C('geser3',tCa+.02,.4);C('servo',tCa+.35,.2);C('kertasBalik',tCt,.55);C('gesekPena',tSm-.1,.5);C('gesekPena',tJm,.5);C('gesekPena',tPo-.3,.5);C('ding',tPo+.15,.4);
C('papan',tSe+.05,.6);C('wusPendek',tSb-.28,.5);C('papan',tSb+.12,.6);C('boing1',tSb+.25,.35);C('no',tBd-.05,.4);for(let i=0;i<4;i++)C('papan',tCo+.40+i*.30+.38,.6,(i%2-.5)*.4);C('sukses2',tRt-.04,.45);
C('piringB',tYa+.05,.4);for(let i=0;i<30;i+=2)C('pop1',TS(i)+.28,.34,(i%6-2.5)*.1);for(let i=30;i<34;i++)C('ting',TS(i)+.28,.4);
C('sizzle',tWk,.45);C('jamPutar',tWk+.1,.4);C('ding',tSl+.35,.4);for(let i=0;i<7;i++)C('tapak8',tBu-.02+i*.09,.4,(i%3-1)*.3);C('hantam',tPi-.08,.5);C('krik',tPi+.28,.4);
C('kertasBalik',tCc,.4);C('gesekPena',tDu-.14,.5);C('gesekPena',tDu+.18,.5);C('hela',tKg+.1,.6);C('womp',tKg-.02,.35);for(let i=0;i<2;i++)C('derit',tBk+.05+i*.3,.35);C('geser3',tBk+.2,.5);C('bruk',GJ-.02,.6);C('badumTss',GJ+.18,.35);
C('gedung',tLa,.5);C('tanahB',tLa+.02,.4);for(let i=0;i<5;i++)C('pesananMasuk',tLa+.8+i*.42,.24,(i-2)*.15);C('berkilau',tRj-.12,.45);C('cap',tRj-.10,.5);
C('wusPendek',tPa,.35);C('pop',tGf-.02,.4);C('cap',tGr-.12,.7);C('sorak3',tGr+.05,.3);for(let i=0;i<3;i++)C('tick',tNg+.1+i*.1,.4);
C('geser3',tBe+.02,.4);C('angin',tBe,.4);for(let i=0;i<8;i++)C('tapak8',tBe+.15+i*.24,.32,(i%3-1)*.4);C('tutupPanci',tKl+.05,.4);C('ding',tAy-.05,.4);C('sukses2',tSa-.1,.5);
C('wusPendek',tKb-.55,.35);C('piring',tKb-.08,.5);C('tepukTangan',tKb+.05,.35);C('jepret',tTs-.06,.45);C('kaget',tTs+.12,.5);C('badumTss',tTs+.40,.35);
C('wusPanjang',tCta,.35);C('jangkrik',tCta+.2,.25);C('pop',tCk,.4);C('ketik',tOr-.05,.4)};
const vP=new THREE.Vector3();
// ================= tulisan
export const atas2=(t,jenis)=>{
 [['SENIN',tKe,d1],['SELASA',d1,d2],['RABU',d2,tRs]].forEach(([s,a,b])=>muncul(t,W/2,680,a-(a===tKe?0:.02),b-.02,()=>{kartu(-330,-98,660,196,30);tulis(s,0,-36,52,'#c4553a',{al:'center',ls:8});tulis('Jam 12.00',0,38,88,INK,{al:'center'})}));
 jenis(t,tPk-.08,tKm-.02,'Pakai perasaan','Kira-kirakus sajakus');
 muncul(t,W/2,685,tSp-.08,tIs-.02,()=>{const q=t>tDk-.15;kartu(-390,-100,780,q?200:110,30);tulis('Kemarin',-335,-43,58,INK);tulis('sepi',335,-43,66,'#7b8092',{al:'right'});if(q){tulis('Hari ini masak',-335,48,54,INK);tulis('3',335,48,88,OR,{al:'right'})}});
 if(t>tIs&&t<tCa){const x0=c=>layarDi([7.2-c*2,.05,-7.0]),pd=u01(t,tNb+.55,tNb+1.35),e=out(prog(t,tPe-.05,tPe+.25));
  X.save();[9,10,11,12,13,14,15].forEach((h,c)=>{const q=x0(c);X.setLineDash([]);tulis(String(h),q[0],q[1],58,c===3?'#fff':INK,{al:'center',st:c===3?OR:'#fff',sw:16});if(pd>0){const N=[2,4,6,11,5,3,2][c],a=layarDi([7.2-c*2+.62,.05,-6.2]),b=layarDi([7.2-c*2-.62,.05,-6.2+1.12*N]),bw=(b[0]-a[0])*pd;X.fillStyle=c===3?'rgba(239,90,18,.42)':'rgba(255,255,255,.34)';X.strokeStyle=c===3?OR:'#fff';X.lineWidth=7;X.setLineDash([20,14]);X.beginPath();X.roundRect(a[0],a[1],bw,b[1]-a[1],14);X.fill();X.stroke()}});X.restore();
  if(e>0&&pd<=0){const a=layarDi([1.2-.85,.05,-6.3]),b=layarDi([1.2+.85,.05,-5.6+1.12*10.7]);X.save();X.globalAlpha=e;X.strokeStyle=OR;X.lineWidth=11;X.beginPath();X.roundRect(a[0],b[1],b[0]-a[0],a[1]-b[1],30);X.stroke();X.restore()}
  muncul(t,W/2,330,tPe-.06,tNb-.05,()=>{X.fillStyle=OR;X.beginPath();X.roundRect(-400,-96,800,192,34);X.fill();tulis('PEAK HOUR',0,-24,104,'#fff',{al:'center'});tulis('jam paling padat',0,56,50,'#ffe9dc',{al:'center',w:700})});
  muncul(t,W/2,330,tFo-.06,tCa,()=>{kartu(-440,-96,880,192,34);tulis('FORECASTING',0,-24,100,OR,{al:'center'});tulis('nebak jumlah dari catatan',0,56,50,INK,{al:'center',w:700})})}
 jenis(t,tCa+.12,tCt-.02,'Peneliti lapangan','Rinius warungensis');
 muncul(t,W/2,352,tCt+.1,tSe-.02,()=>{kartu(-420,-84,840,168,34);tulis('Catat seminggu',0,4,98,INK,{al:'center'})});
 {const sb=t>tSb-.05;if(t>tSe+.3&&t<tCo)muncul(t,W/2,352,sb?tSb-.05:tSe+.30,sb?tCo-.02:tSb-.06,()=>{const c=sb?MR:HJ;X.fillStyle=c;X.beginPath();X.roundRect(-430,-84,860,168,34);X.fill();tulis(sb?'Jangan dicampur':'Senin = Senin',0,4,96,'#fff',{al:'center'})})}
 muncul(t,W/2,340,tRt-.06,tYa-.02,()=>{kartu(-430,-96,860,192,34);tulis('Rata-rata, contoh',-375,4,54,INK);tulis('30',375,6,140,OR,{al:'right'})});
 muncul(t,W/2,340,tSi-.08,tWk-.02,()=>{const c=clamp(floor((t-tSi-.15)/.036)+1,0,30),q=t>tTm-.05;kartu(-420,-90,840,q?290:180,34);tulis('Siapin',-365,4,72,INK);tulis(String(c),365,6,128,OR,{al:'right'});if(q){tulis('Cadangan',-365,126,62,'#7b8092');tulis('+4',365,128,92,HJ,{al:'right'})}});
 muncul(t,W/2,352,tSl-.05,tBu-.02,()=>{X.fillStyle=HJ;X.beginPath();X.roundRect(-430,-84,860,168,34);X.fill();tulis('Masak jam 10.30',0,4,96,'#fff',{al:'center'})});
 muncul(t,W/2,352,tPi-.30,tCc-.02,()=>{X.fillStyle=MR;X.beginPath();X.roundRect(-430,-84,860,168,34);X.fill();tulis('12.00: telat',0,4,104,'#fff',{al:'center'})});
 muncul(t,W/2,352,tKc-.05,tRj-.15,()=>{kartu(-440,-80,880,160,34);tulis('Jamnya kecatat sendiri',0,4,74,INK,{al:'center'})});
 gratis(t,tGf-.02,tGr-.12,tNg+.05,tBe-.05,{judul:'Paket Free',kaki:'sampai 25 menu, 1 akun staf'});
 muncul(t,W/2,352,tBe+.25,tKl-.02,()=>{kartu(-400,-98,800,196,30);tulis('BESOKNYA',0,-34,50,'#c4553a',{al:'center',ls:8});tulis('Jam 12.00 siang',0,38,78,INK,{al:'center'})});
 muncul(t,W/2,548,tAy-.06,tAk-.02,()=>{X.fillStyle=HJ;X.beginPath();X.roundRect(-430,-90,860,180,34);X.fill();tulis('Ayam siap',-375,4,76,'#fff');tulis('34',375,6,132,'#fff',{al:'right'})});
 jenis(t,tKb-.05,tTa-.02,'Anak magang','Kenyangus akhirnyus');
 jenis(t,tTs-.06,tCta-.02,'Terserah','calon pemimpin kawanan');
 muncul(t,W/2,410,tCta+.1,tCk-.08,()=>{kartu(-440,-110,880,220,36);tulis('Warungmu paling rame',0,-40,72,INK,{al:'center'});tulis('jam berapa?',0,48,96,OR,{al:'center'})});
 penutup(t,tCk-.05,tOr-.05)};
