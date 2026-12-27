// Gerobak Jadi Sepuluh. Warna toska menghubungkan gerobak, resep dan peralatan.
import {S,at,end,wd,cue,putar,PI,sin,cos,prog,lerp,suasana,L1,L2,L3,isi,Asap,genangan} from '/film/sinema.js';
import {F,sh,jd,judul} from '/film/bantu.js';
import {langkah,MUL} from '/film/manusia.js';
import {orang,gerobak,jalan,grup,piring,taruh,nasi,bawang,meja,dapur} from './dunia.js';
const peta=wd('hook','kamu',1),malam=at('mulai')-.15,eko=wd('mulai','pembeli')-.1,
 pesan=wd('mulai','pesannya'),datang=at('bawang')-.12,hujan=wd('bawang','bawang')-.35,
 gang=at('rame')-.13,masak=wd('rame','kamu'),tulis=wd('rame','kamu',1),cuci=wd('rame','kamu',2),akhir=at('orang')-.12;
const halus=(t,a,b)=>{const u=prog(t,a,b);return u*u*(3-2*u)};
const kamera=(p,l,ap=.2)=>({p,l,f:30,gy:0,roll:0,ap,ao:1.25});
jalan();suasana('malam');isi.intensity=1.65;genangan(.58,.24);
const toko=gerobak(),salinan=Array.from({length:9},()=>taruh(S,toko.g.clone(),0,0,0));
const mas=orang({baju:'#ff803c',seed:8}),pak=orang({baju:'#13a49d',kumis:true,kacamata:true,gemuk:1.12,seed:3});
const bar=grup();
bar.add(meja());
const plat=piring(),tumpuk=Array.from({length:15},()=>taruh(bar,plat.clone(),0,0,0));
const saji=grup(bar);saji.add(plat,nasi());
const iris=bawang(),irisan=Array.from({length:75},(_,i)=>{
 const u=i/75,r=(1-u)*.13*Math.sqrt(((i*43)%75)/75),q=2.4*i;
 return {obj:taruh(saji,iris.clone(),r*cos(q),0,r*sin(q)),y:.124+u*.203,awal:hujan+.93*u};
});
const antri=['#dc4734','#ffbe33','#4772c8','#934785','#e0dfd2','#239c7b','#ff783d','#637da0'].map((baju,i)=>orang({baju,seed:13+i,tinggi:.9+.04*(i%4),kacamata:i===2}));
const uap=new Asap(12),kerja=dapur();
function reset(t){
 tanah.visible=true;
 properti.forEach(x=>x.visible=false);
 kerja.tumis.forEach(v=>v.visible=true);
 suasana('malam');isi.intensity=1.65;
 const makan=t>=eko&&t<gang,ramai=t>=gang&&t<masak;
 toko.g.visible=t<eko||ramai;bar.visible=t>=malam&&t<gang;saji.visible=makan;
 tumpuk.forEach(x=>x.visible=false);salinan.forEach(x=>x.visible=false);
 mas.root.visible=false;pak.root.visible=false;antri.forEach(x=>x.root.visible=false);
 kerja.g.visible=t>=masak;
 if(t>=masak&&t<akhir)tanah.visible=false;uap.a.forEach(x=>x.visible=false);
 L1.position.set(-1.3,2.9,2);L1.intensity=16;
 L2.position.set(1.5,2,-1);L2.intensity=t>=masak?0:4;
 L3.position.set(0,1.43,.23);L3.intensity=1.1;
}
function asap(t,x,y,z,k){
 uap.a.forEach((_,i)=>{
  const w=(t*1.05+i/12)%1;
  uap.set(i,x+k*(.07*sin(i*7)+.085*w*sin(i+t*3)),y+k*w*.46,z,k*(.11+w*.32),.14*sin(PI*w),t+i);
 });
}
function posisi(x,z){
 toko.g.position.set(x,0,z);toko.roda.rotation.z=-x/.355;
 toko.belakang.rotation.z=toko.roda.rotation.z;
 L3.position.set(x,1.4,z+.13);
}
sh(0,peta,t=>{
 reset(t);
 const u=prog(t,0,peta),x=-.5+1.02*(1-(1-u)**1.6);
 posisi(x,0);
 mas.set({...langkah(x*5.4,1-u**3),x:x-1.66,ry:1.45,lean:.12,hy:-.35,
  ikL:1,ikR:1,keL:[x-1.19,.98,.186],keR:[x-1.19,.98,-.186],tanganL:'pegang',tanganR:'pegang'},t);
 asap(t,x,1.17,.04,.8);
},t=>kamera([1.2,2.02,9.68],[-.79+.85*(1-(1-prog(t,0,peta))**1.6),.98,0]));
sh(peta,malam,t=>{
 reset(t);posisi(0,1.32);
 L1.position.set(-3.4,5,3);L1.intensity=33;
 salinan.forEach((v,i)=>{
  const u=halus(t,peta+.12+i*.139,peta+.49+i*.139);
  v.visible=u>0;v.scale.setScalar(.83*u);
  v.position.set(1.83*(i%3-1),0,-.57-Math.floor(i/3)*1.7);
 });
},t=>kamera([0,14.7,11.2],[0,.5,-1.38],.04));
sh(malam,eko,t=>{
 reset(t);posisi(0,-1.46);L1.position.set(-.7,2,1.65);L1.intensity=6;
 tumpuk.forEach((v,i)=>{
  const d=t-(malam+.31+i*.122);
  v.visible=d>=0;v.position.set(0,1+.024*i+.84*(1-prog(d,0,.34)**2),.68);
  v.rotation.z=.12*(1-prog(d,0,.34));
 });
},t=>kamera([.29,1.69,2.63],[0,1.21,.68],.55));
sh(eko,gang,t=>{
 reset(t);L1.position.set(-.66,2.19,1.21);L1.intensity=5.2;L3.intensity=0;
 const masuk=halus(t,eko,eko+.93),tolak=halus(t,pesan,pesan+.4)-halus(t,datang-.48,datang);
 const kaget=halus(t,hujan+.26,hujan+.58),diam=halus(t,hujan+.92,hujan+1.28);
 pak.set({...langkah(8*masuk,1-masuk),x:-1.17*(1-masuk)-.087,z:0,ry:1.2*(1-masuk),
  lean:.08-.22*kaget,hy:tolak*.29*sin((t-pesan)*10),hx:.38*halus(t,datang,datang+.48)-.29*diam,
  mata:1+.37*kaget-.48*diam,alis:kaget,hz:diam*.09,
  ikR:tolak,keR:[.22,1.46,.246],tanganR:'buka',
  omong:tolak,mulut:diam>.53?MUL.sedih:kaget>.5?MUL.kaget:MUL.senyum},t);
 saji.position.set(.124,1,1.76-1.26*halus(t,datang,datang+.64));
 for(const {obj,y,awal} of irisan){
  const u=prog(t,awal,awal+.37);
  obj.visible=u>0;obj.position.y=y+1.05*(1-u*u);
  obj.rotation.set((1-u)*6+.18*sin(awal*47),awal*6,.22*cos(awal*135));
 }
 asap(t,.124,1.12,saji.position.z,.7);
},t=>{
 const u=halus(t,datang-.25,hujan);
 return kamera([.08,1.68+.06*u,2.58+.46*u],[0,1.42-.21*u,.23],.38);
});
sh(gang,masak,t=>{
 reset(t);posisi(-.95,0);
 L1.position.set(1,3,3.7);L1.intensity=25;
 [pak,...antri].forEach((v,i)=>{
  const d=1-halus(t,gang+i*.145,gang+.98+i*.145);
  v.set({...langkah(-11*d,d*.75),x:.31+i*.215+d*1.96,z:.22+i*.45,ry:-1.95,hy:-.31},t);
 });
 asap(t,-.95,1.17,0,1);
},t=>kamera([-1.97,6.8,13.2],[.38,.79,1.88],.045));
sh(masak,akhir,t=>{
 reset(t);L3.intensity=0;L1.position.set(-.54,1.82,.47);L1.intensity=6;
 const {wajan,tumis,pena,garis,spons}=kerja;
 const u=prog(t,masak,tulis),f=Math.min(4.999,prog(t,tulis,cuci)*5);
 wajan.rotation.x=-.21*sin(4*PI*u);
 tumis.forEach((v,i)=>v.position.y=.023+(.13+.003*i)*Math.abs(sin(2*PI*u)));
 garis.forEach((v,i)=>v.scale.x=Math.max(.001,prog(f,i,i+1)));
 pena.position.set(-.135+.23*(f%1),.076,(Math.floor(f)*.071-.127));
 spons.position.set(.81+.086*sin((t-cuci)*14),.154,.055*cos((t-cuci)*14));
 asap(t,-.81,.15,0,.8);
},t=>{
 const x=.81*(halus(t,tulis-.16,tulis+.15)+halus(t,cuci-.16,cuci+.15)-1);
 return kamera([x,1.94,.62],[x,0,0],.09);
});
const titre={w:'#00665e',y:384,z:76,r:0};
jd('1 jadi 10 gerobak?',.04,peta,titre);
jd('10 cabang',wd('hook','sepuluh'),malam,titre);
jd('Malam pertama',malam,wd('mulai','laku'),titre);
jd('15 piring',wd('mulai','laku'),eko,titre);
jd('Pak Eko',wd('mulai','pak')-.29,pesan,titre);
jd('Tanpa bawang, ya!',pesan,datang,{...titre,w:'#b9361a'});
jd('Bulan ketiga',gang,masak,titre);
for(const [a,b,s] of [[masak,tulis,'Masak'],[tulis,cuci,'Catat'],[cuci,akhir,'Cuci']])jd(s,a,b,titre);
cue('roda',.02,.68);cue('belSepeda',wd('hook','gerobak'),.53);
for(let i=0;i<9;i++)cue('pop1',peta+.21+i*.139,.29);
for(let i=0;i<15;i++)cue('piring',malam+.65+i*.122,.17);
cue('langkah3',eko,.46);cue('geser3',datang,.52);cue('piringB',datang+.6,.63);
cue('tumpah',hujan+.18,.65);cue('jatuhBas',hujan+1.26,.49);
cue('langkah',gang+.23,.55);cue('wajan3',masak,.52);cue('gorengMasuk',masak+.15,.5);
cue('gesekPena',tulis,.67);cue('keran',cuci,.65);cue('piring',cuci+.61,.38);


import {X,LOGO,D,tanah,tulis as huruf,kartu} from '/film/sinema.js';
import {penutup} from '/film/bantu.js';
import {makeTablet,kasir} from '/film/ui.js';
import {alat,telepon} from './properti.js';
const A=alat(),pad=makeTablet(),hp=telepon(),koki=antri[2],mitra=antri[0];
S.add(pad.g,hp);
const properti=[A.meja,A.alat,A.telur,A.uang,A.cobek,A.mitra,...A.sajian,hp,pad.g];
const cut=id=>at(id)-.08;
const komplain=wd('orang','pembeli')-.24,tidur=wd('libur','pertama'),stok=wd('badan','yang'),
 pesanan=wd('catat','semua')-.16,free=wd('paket','genfity')-.3,ulek=wd('lima','tapi'),
 balik=wd('akhir','pembeli')-.1,kejutan=wd('datang','nasinya'),logo=wd('cta','mulai')-.12;
properti.forEach(x=>x.visible=false);
function bersih(t){
 reset(t);
 kerja.g.visible=false;bar.visible=false;saji.visible=false;toko.g.visible=false;
 L3.intensity=0;
 if(t>=cut('kira')&&t<cut('dua')||t>=ulek&&t<cut('tetangga')){
  suasana(t<cut('dua')?'pagi':'subuh');L1.intensity=4;L2.intensity=1;
 }
}
const pasang=(o,x=0,y=0,z=0,s=1,ry=0)=>{
 o.visible=true;o.position.set(x,y,z);o.scale.setScalar(s);o.rotation.set(0,ry,0);return o;
};
const shot=(a,b,isi,kam)=>sh(a,b,t=>{bersih(t);isi(t,halus(t,a,b))},t=>kam(halus(t,a,b),t));
function mejaAtas(){
 tanah.visible=false;A.meja.visible=true;L1.position.set(-.62,1.8,.62);L1.intensity=5.7;L2.intensity=.7;
}
function etalase(t){
 bar.visible=true;L1.position.set(-.66,2.19,1.21);L1.intensity=5.2;
}
const mejaKam=u=>kamera([.08,1.79,3.47-.13*u],[0,1.24,.25],.32);
const duaOrang=u=>kamera([0,1.59,4.82-.36*u],[0,1.27,.1],.26);
const atasMeja=u=>kamera([0,2.37-.16*u,1.58],[0,.04,0],.08);
const tinggi=u=>kamera([0,2.76-.15*u,.63],[0,.03,0],.065);

const angkat=(x,y,z)=>({ikR:1,keR:[x,y,z],tanganR:'buka'});
function ekspresi(t,awal){
 const r=halus(t,awal,awal+.28),a=halus(t,awal+.36,awal+.86);
 return {mata:1+.42*r-.61*a,alis:1.3*r-1.7*a,miring:.65*a,lean:.09-.19*r+.13*a,hz:.12*a,
  mulut:a>.54?MUL.ragu:r>.4?MUL.o:MUL.senyum};
}
// Pelanggan tetap yang pertama menyadari perubahan rasa.
shot(akhir,komplain,t=>{
 etalase(t);
 const d=halus(t,akhir+.25,akhir+1.61),s=halus(t,akhir+.65,akhir+1.07);
 mas.set({x:-.36,ry:.42,hy:.38,omong:1,...angkat(-.13,1.11+.12*s,.27)},t);
 koki.set({...langkah(d*9,1-d),x:1.68-1.32*d,ry:-1.54+.99*d,hy:-.26,hx:.17*Math.sin(7*t)*s,mulut:MUL.grin},t);
 pasang(A.sajian[0],0,1,.51);
},duaOrang);
shot(komplain,cut('kira'),t=>{
 etalase(t);pasang(A.sajian[0],0,1,.49);asap(t,0,1.14,.49,.63);
 const a=halus(t,komplain+.25,komplain+.66);
 pak.set({...ekspresi(t,komplain+.05),hx:.42*(1-a),hy:a*.2*sin(8*t),omong:a,
  ikR:a,keR:[.23,1.22,.26],tanganR:'tunjuk',mulut:a>.6?MUL.ngeyel:MUL.o},t);
},mejaKam);
// Buku resep tadinya tidak memiliki ukuran. Timbangan dan takaran menggantikannya.
shot(cut('kira'),cut('gram'),(t,u)=>{
 mejaAtas();A.mitra.visible=true;
 pasang(A.resep,-.24,0,0,1.18,-.22);pasang(A.kontrak,.145,.01,0,1.2,.11);
 A.cap.visible=A.cetak.visible=false;
},tinggi);
shot(cut('gram'),cut('sop'),t=>{
 mejaAtas();A.alat.visible=true;
 const masuk=halus(t,at('gram')+.31,wd('gram','ditimbang')+.18),s=halus(t,wd('gram','kecap')-.35,wd('gram','sendok'));
 A.isi.position.y=.109+.47*(1-masuk);A.isi.rotation.z=.12*(1-masuk);
 A.takar.visible=s>0;A.takar.position.set(.11+.54*(1-s),.21+.018*cos(4*t),.08);
 A.takar.rotation.z=-.27*s;A.kecap.rotation.z=.12*sin(s*PI);
},atasMeja);
shot(cut('sop'),cut('libur'),t=>{
 tanah.visible=false;kerja.g.visible=true;L1.position.set(-1,1.6,.5);L1.intensity=4.9;
 const api=halus(t,wd('sop','wajan'),wd('sop','panas')+.18),b=wd('sop','bumbu'),n=wd('sop','nasi');
 L3.position.set(-.81,.21,.16);L3.intensity=.08*api;
 kerja.wajan.rotation.x=-.09*sin(9*t)*halus(t,n,n+.39);
 kerja.tumis.forEach((v,i)=>{
  const p=prog(t,(i<6?b:n)-.19+i*.008,(i<6?b:n)+.14+i*.008);
  v.visible=p>0;v.position.y=.025+.87*(1-p*p)+.05*Math.abs(sin(t*9))*halus(t,n,n+.33);
 });
 if(api>0)asap(t,-.81,.13,0,api);
},u=>kamera([-.81,2.23-.23*u,.94],[-.81,.05,0],.073));
shot(cut('libur'),tidur,t=>{
 etalase(t);
 for(let i=0;i<2;i++)pasang(A.sajian[i],(i?1:-1)*(.2+.84*(1-halus(t,at('libur')+.62*i,at('libur')+.72+.62*i))),1,.53);
 pak.set({hx:.41-.38*halus(t,at('libur')+1,at('libur')+1.6),hy:.25*sin(4*t),mulut:MUL.grin,
  alis:.6,hz:.07,mata:.92},t);
},mejaKam);
shot(tidur,cut('dua'),t=>{
 etalase(t);
 const a=halus(t,tidur+.12,wd('libur','tidur')+.24);
 mas.set({lean:.12+.57*a+.017*sin(6*t),hx:.11*a,hy:.61*a,hz:.43*a,mata:1-a,mulut:MUL.o,
  ikL:1,ikR:1,keL:[.09,1.056,.46],keR:[-.12,1.068,.39]},t);
},mejaKam);
function cabang(n,t,a){
 const jarak=n===2?2.58:2.08;
 for(let i=0;i<n;i++){
  const v=salinan[i],x=n===2?(i-.5)*jarak:i<3?(i-1)*jarak:(i-3.5)*jarak;
  const u=i?halus(t,a+i*.18,a+i*.18+.66):1;
  pasang(v,x,0,n===2?-.31:i<3?-1.55:.7,Math.max(.001,u));
  v.visible=u>0;v.children.at(-1).rotation.z=v.children.at(-2).rotation.z=(1-u)*2;
 }
}
shot(cut('dua'),stok,t=>{
 cabang(2,t,wd('dua','buka')-.05);
 const bingung=halus(t,wd('dua','tapi'),wd('dua','muncul')+.46);
 mas.set({z:.72,hy:.86*sin((t-at('dua'))*3.05),alis:bingung,hz:.09,mulut:bingung>.6?MUL.ragu:MUL.grin,
  ikR:bingung,keR:[.21,1.55,.04],tanganR:'buka'},t);
},u=>kamera([0,3.18,15.04-1.1*u],[0,1,0],.06));
shot(stok,cut('mana'),t=>{
 mejaAtas();A.telur.visible=true;
 A.eggs.forEach((v,i)=>{
  const u=halus(t,wd('badan','kehabisan'),wd('badan','telur')+.12);
  const q=prog(t,at('mana')-1.63+i*.071,at('mana')-1.31+i*.071);
  v.visible=i===9?u<1:q>0;
  v.position.y=.088+(i===9?u*.8:.74*(1-q*q));v.rotation.z=i===9?u:(1-q)*2;
 });
},tinggi);
shot(cut('mana'),pesanan,t=>{
 etalase(t);const jawab=wd('mana','jawabanmu'),r=halus(t,jawab,jawab+.6)-halus(t,at('catat'),at('catat')+.49);
 const l=halus(t,at('catat')+.44,wd('catat','jangan'));
 mas.set({hy:.5*sin(4*t)*(1-r)-.6*r,hz:-.11,omong:r,miring:.66,alis:.77,
  mulut:MUL.ragu,ikL:r,keL:[-.48,1.43,.1],tanganL:'tunjuk',
  ikR:l,keR:[.19,1.535,.115],tanganR:'tunjuk',mata:.86+.12*cos(7*t)},t);
},u=>kamera([0,1.64,4.27-.57*u],[0,1.35,0],.22));
shot(pesanan,free,t=>{
 etalase(t);const u=halus(t,pesanan,pesanan+.62);
 pasang(pad.g,0,1.32-.32*(1-u),.49,.25,-.09*(1-u));pad.g.rotation.x=-.19;
 pad.t.redraw(x=>kasir(x,t-wd('catat','masuk'),LOGO));
},u=>kamera([0,1.75,3.5-.34*u],[0,1.31,.49],.18));
shot(free,cut('pro'),t=>{
 posisi(0,-.58);toko.g.visible=true;asap(t,0,1.16,-.58,.78);
},u=>kamera([1.23,2,7.35-.47*u],[0,1.35,-.53],.19));
shot(cut('pro'),cut('lima'),t=>{
 cabang(2,t,at('pro')+.1);
 koki.set({x:.14,z:1.07,ry:-.46,hy:.39,hx:.1*sin(6*t),mulut:MUL.grin},t);
},u=>kamera([1.16,3.98,14.1-.7*u],[0,1.41,.2],.09));
shot(cut('lima'),ulek,t=>cabang(5,t,at('lima')-.24),u=>kamera([0,9.56,16.55],[0,.9,-.42],.06));



// Lima cobek berubah menjadi satu pusat, lima paket berangkat ke lima gerobak.
shot(ulek,cut('tetangga'),t=>{
 mejaAtas();A.cobek.visible=true;
 const satukan=halus(t,at('pusat'),wd('pusat','satu')),kirim=wd('pusat','dikirim');
 A.racik.forEach(({g,tongkat},i)=>{
  const k=i*2*PI/5-PI/2,r=i===5?0:.339*(1-satukan);
  pasang(g,r*cos(k),0,r*sin(k),Math.max(.001,i===5?1.18*satukan:.84*(1-satukan)));
  g.visible=i===5?satukan>0:satukan<1;
  const q=(t-ulek)*(12+i)+i;
  tongkat.position.set(.042*cos(q),.068+.024*Math.abs(sin(q)),.045*sin(q));tongkat.rotation.z=.33*cos(q);
 });
 A.kiriman.forEach((v,i)=>{
  const k=i*2*PI/5-PI/2,u=halus(t,kirim-.4+i*.095,kirim+.46+i*.095);
  pasang(v,.37*cos(k)*u,.013+.71*u*(1-u),.37*sin(k)*u,Math.max(.001,u),.18*sin(k));v.visible=u>0;
 });
},u=>kamera([0,3.49-.16*u,1.14],[0,.06,0],.08));
shot(cut('tetangga'),cut('waralaba'),t=>{
 etalase(t);
 const a=halus(t,at('tetangga')+.04,wd('tetangga','mas')),r=halus(t,wd('tetangga','boleh')-.28,end('tetangga'));
 const x=.28-.079*a,y=1.15+.411*a,z=.23-.163*a;
 pasang(hp,x,y,z);hp.rotation.y=-1.48*a;hp.rotation.z=.15-.32*a+.045*sin(48*t)*(1-a);
 mas.set({ikR:1,keR:[x+.038,y-.047,z],tanganR:'pegang',hx:.38*(1-a),hz:-.115*a,hy:-.12*a,
  mata:1+.27*r,alis:.5*a+.55*r,mulut:r>.38?MUL.o:MUL.senyum},t);
},mejaKam);
function uang(t,a,royalti=false){
 A.uang.visible=true;
 A.keping.forEach((v,i)=>{
  const d=halus(t,a+i*.043,a+.34+i*.043),j=i%3;
  const p=royalti&&i>=14?halus(t,wd('royalti','bayar')+(i-14)*.22,wd('royalti','bayar')+.65+(i-14)*.22):0;
  v.visible=d>0;v.position.set(lerp(-.32+j*.106,.235,p),.009+.015*lerp(Math.floor(i/3),i-14,p)+.45*(1-d)+1.27*p*(1-p),.031);
  v.rotation.z=(1-d)*PI+2*PI*p;
 });
}
shot(cut('waralaba'),cut('royalti'),t=>{
 mejaAtas();uang(t,at('waralaba'));A.mitra.visible=true;
 const u=halus(t,wd('waralaba','kamu'),wd('waralaba','nama')),s=halus(t,wd('waralaba','resep'),wd('waralaba','caranya')+.2);
 pasang(A.resep,.201+.56*(1-u),.002,-.054,.93,-.17);
 pasang(A.kontrak,.078,.084,1.28-1.162*s,.64,.15);
 A.cap.visible=A.cetak.visible=false;
},tinggi);
shot(cut('royalti'),cut('tahan'),t=>{mejaAtas();uang(t,at('royalti')-1,true)},atasMeja);
shot(cut('tahan'),cut('sadar'),t=>{
 mejaAtas();A.mitra.visible=true;A.resep.visible=false;
 pasang(A.kontrak);const d=wd('tahan','untung'),u=halus(t,d-.36,d),p=halus(t,d+.045,d+.45);
 pasang(A.cap,.091+.12*p,.012+.37*(1-u)+.52*p,.116);
 A.cap.visible=p<1;A.cetak.visible=u>=1;
},u=>kamera([0,2.09-.12*u,.69],[0,0,.021],.06));
shot(cut('sadar'),cut('beda'),t=>{
 mejaAtas();pasang(A.sajian[0],0,.46*(1-halus(t,at('sadar')-.1,at('sadar')+.58)),0,1.38,.13);
 asap(t,0,.18,0,.78);
},u=>kamera([.16,1.68-.41*u,1.23],[0,.08,0],.15));
shot(cut('beda'),cut('akhir'),t=>{
 etalase(t);
 for(let i=0;i<3;i++){
  const u=halus(t,at('beda')+.59*i,at('beda')+.59*i+.56);
  pasang(A.sajian[i],(i-1)*.406,1,1.52-u,.91);
 }
 [koki,mitra].forEach((v,i)=>{
  const s=i?1:-1,h=halus(t,wd('beda','orang'),wd('beda','tanpa'));
  v.set({x:s*.347,hx:.49*(1-h),hy:-s*.51*h,ry:-.2*s,mulut:MUL.grin,alis:.46*h,hz:s*.09*h},t);
 });
},duaOrang);
shot(cut('akhir'),balik,t=>{
 posisi(0,1.32);toko.g.visible=true;
 salinan.forEach((v,i)=>pasang(v,1.83*(i%3-1),0,-.57-Math.floor(i/3)*1.7,.83));
 const terang=halus(t,wd('akhir','cabang'),wd('akhir','buka'));
 L3.position.set(0,1.62,1.87);L3.intensity=1.58*terang;
 L1.position.set(-3,5,3);L1.intensity=29;
},u=>kamera([0,14.8-.6*u,11.2-.46*u],[0,.5,-1.12],.04));
// Ulangi komposisi malam pertama. Piring kosong terungkap sesudah Pak Eko memesan.
shot(balik,cut('cta'),t=>{
 etalase(t);const masuk=halus(t,balik,balik+.84),d=halus(t,at('datang'),wd('datang','bener')+.04);
 const pesan=halus(t,wd('akhir','nggak')-.41,wd('akhir','nggak'))-halus(t,end('akhir')-.31,end('akhir')+.13);
 const r=halus(t,kejutan-.15,kejutan+.27),p=halus(t,kejutan+.42,kejutan+.93);
 pak.set({...langkah(8*masuk,1-masuk),x:-1.17*(1-masuk)-.075,ry:1.2*(1-masuk),
  ikR:pesan,keR:[.22,1.46,.246],tanganR:'buka',hy:pesan*.23*sin(10*t),omong:pesan,
  hx:.38*d-.42*r,lean:.11*d-.26*r,hz:.1*p,mata:1+.41*r-.79*p,alis:r-.95*p,
  mulut:p>.45?MUL.sedih:r>.35?MUL.kaget:MUL.grin},t);
 pasang(tumpuk[0],.103,1,1.82-1.33*d);
},(u,t)=>{
 const d=halus(t,at('datang')-.25,wd('datang','bener'));
 return kamera([.08,1.68+.06*d,2.58+.46*d],[0,1.42-.21*d,.23],.35);
});
shot(cut('cta'),D,t=>{
 posisi(0,-.43);toko.g.visible=true;
 const u=halus(t,at('cta'),at('cta')+.76);
 mas.set({x:-1.12,z:.54,ry:.26,hz:.07,hy:-.2,ikL:u,keL:[-1.4,1.5+.066*sin(t*12),.77],tanganL:'buka',mulut:MUL.grin},t);
 asap(t,0,1.17,-.43,.82);
},u=>kamera([.71,1.97,9.38-.32*u],[-.26,1.69,0],.14));

const hijau='#006661',oren='#cc461e';
function label(a,b,s,w=hijau,z=73){jd(s,a,b,{...titre,z,w})}
label(akhir,komplain,'Koki baru');
label(wd('orang','komplain'),cut('kira'),'Kok beda?',oren);
label(cut('kira'),cut('gram'),'Resep kira-kira',oren);
label(cut('gram'),wd('gram','standar'),'Timbang dulu');
label(wd('gram','standar'),cut('sop'),'Standar resep');
label(cut('sop'),wd('sop','wajan'),'Urutan masak');
label(wd('sop','wajan'),wd('sop','bumbu'),'1   Panaskan wajan');
label(wd('sop','bumbu'),wd('sop','nasi'),'2   Bumbu');
label(wd('sop','nasi'),wd('sop','sop'),'3   Nasi');
label(wd('sop','sop'),cut('libur'),'SOP');
label(cut('libur'),tidur,'Rasanya sama!');
label(tidur,cut('dua'),'Akhirnya libur');
label(cut('dua'),stok,'Dua gerobak');
label(stok,cut('mana'),'Stok telur',oren);
label(cut('mana'),wd('mana','jawabanmu'),'Mana yang laku?');
label(wd('mana','kayaknya'),cut('catat'),'Kayaknya…',oren);
label(cut('catat'),pesanan,'Jangan dihafal');
label(pesanan,free,'Catat di kasir');
label(cut('lima'),ulek,'5 gerobak');
label(ulek,wd('lima','hasilnya'),'5 cobek');
label(wd('lima','hasilnya'),cut('pusat'),'5 rasa?!',oren);
label(cut('pusat'),wd('pusat','dikirim'),'1 racikan');
label(wd('pusat','dikirim'),cut('tetangga'),'Dapur pusat');
label(cut('tetangga'),wd('tetangga','mas'),'Tetangga menelepon',hijau,65);
label(wd('tetangga','mas'),cut('waralaba'),'“Boleh ikut buka?”',hijau,68);
label(cut('waralaba'),wd('waralaba','nama'),'Modal mitra');
label(wd('waralaba','nama'),wd('waralaba','ini'),'Nama, resep, SOP',hijau,67);
label(wd('waralaba','ini'),cut('royalti'),'Waralaba');
label(cut('royalti'),wd('royalti','itu'),'Sesuai perjanjian',hijau,70);
label(wd('royalti','itu'),cut('tahan'),'Royalti');
label(cut('tahan'),wd('tahan','dan'),'Cek aturannya',oren);
label(wd('tahan','dan'),cut('sadar'),'Sudah untung?');
label(cut('sadar'),cut('beda'),'Satu resep');
label(cut('beda'),cut('akhir'),'Bisa diulang');
label(cut('akhir'),balik,'Cabang ke-10');
label(balik,wd('akhir','nggak'),'Pak Eko kembali');
label(wd('akhir','nggak'),cut('datang'),'Tanpa bawang, ya!',oren);
label(kejutan,cut('cta'),'Nasinya mana?',oren,67);
label(cut('cta'),logo,'Gerobak ke berapa?',hijau,68);
function catatan(t,a,b,y,s,c=hijau,z=52){
 if(t<=a||t>=b)return;
 const u=halus(t,a,a+.19);
 X.save();X.globalAlpha=u*(1-halus(t,b-.13,b));X.translate(540,y+23*(1-u));
 kartu(-327,-51,654,102,24);huruf(s,0,2,z,c,{al:'center'});X.restore();
}
function grafis(t){
 judul(t);
 const garam=wd('kira','garam'),kecap=wd('kira','kecap');
 catatan(t,wd('kira','resepmu'),garam,914,'Resep lama',oren);
 catatan(t,garam,cut('gram'),827,'Garam secukupnya',oren);
 catatan(t,kecap,cut('gram'),971,'Kecap sampai cokelat',oren,49);
 catatan(t,wd('gram','nasi')-.22,wd('gram','kecap'),1182,'Contoh  ·  200 g nasi');
 catatan(t,wd('gram','kecap'),cut('sop'),1182,'Contoh  ·  1 sdm kecap');
 catatan(t,wd('badan','telur'),cut('mana'),1252,t<wd('badan','kebanyakan')?'A    0 butir':'A    0      /      B    9 butir');
 catatan(t,wd('tahan','waralaba'),wd('tahan','dan'),1210,'PP 35 Tahun 2024');
 if(t>=free&&t<cut('pro')){
  const gratis=wd('paket','gratis');
  X.save();X.translate(540,578+30*(1-halus(t,free,free+.22)));
  kartu(-398,-255,796,510,36);
  const w=475;X.drawImage(LOGO,-w/2,-210,w,w*LOGO.height/LOGO.width);
  huruf('Paket Free',0,-28,71,hijau,{al:'center'});
  huruf(t<gratis?'Rp0':'GRATIS',0,91,114,'#e94c0e',{al:'center'});
  huruf('1 toko   •   1 staf   •   25 menu',0,193,43,'#192945',{al:'center'});X.restore();
 }
 if(t>=cut('pro')&&t<cut('lima')){
  catatan(t,at('pro'),wd('pro','pro'),454,'Tambah cabang?');
  catatan(t,wd('pro','pro')-.09,cut('lima'),430,'Pro  ·  Berbayar',oren,64);
  catatan(t,wd('pro','bayar'),cut('lima'),553,'Hingga 3 toko');
 }
 if(t>logo)penutup(t-logo,0,wd('cta','order')-logo);
}
const fx=[
 ['langkah3',akhir+.24],['kaget',komplain+.15,.29],['kertasBalik',cut('kira')],['gesekPena',wd('kira','garam')],
 ['kacaTaruh',wd('gram','ditimbang')+.12,.49],['sendok',wd('gram','sendok')],['bell',wd('gram','standar'),.28],
 ['kompor',wd('sop','panas')],['tumis3',wd('sop','bumbu')],['gorengMasuk',wd('sop','nasi')],['ding',wd('sop','sop')],
 ['piring',at('libur')+.71],['piring',at('libur')+1.34],['dengkur',wd('libur','tidur')-.31,.38],
 ['roda',wd('dua','buka')],['bell',wd('dua','kedua')+.12,.43],['ambil',wd('badan','kehabisan')],
 ['mikir',wd('mana','jawabanmu'),.27],['ketukKeras',wd('catat','kepala'),.24],['geser3',pesanan],
 ['pesananMasuk',wd('catat','masuk')],['bukaMenu',free],['koinUp',free+1.49],['bayar3',wd('paket','gratis')],
 ['roda',at('pro')+.2,.39],['ting',wd('pro','pro')],['koinSatu',wd('pro','bayar')],
 ['popBanyak',at('lima')+.2],['aduk',wd('lima','ngulek')-.35],['salah',wd('lima','rasa'),.34],
 ['tumis',at('pusat')+.56,.39],['kirim',wd('pusat','dikirim')],['bell',wd('pusat','dapur'),.3],
 ['dering',cut('tetangga'),.4],['uangHitung',at('waralaba')],['kertasBalik',wd('waralaba','nama')],
 ['kertas',wd('waralaba','caranya')],['ding',wd('waralaba','waralaba'),.37],['kertasBalik',cut('tahan')],
 ['stamp',wd('tahan','untung')],['piringB',at('sadar')+.54],['saklarLampu',wd('akhir','buka')],
 ['langkah3',balik],['geser3',at('datang')],['piring',wd('datang','bener')],['ting',kejutan,.69],
 ['belSepeda',cut('cta'),.45],['bukaMenu',logo],['ketik3',wd('cta','order')]
];
for(const [n,t,g=.54] of fx)cue(n,t,g);
for(let i=0;i<9;i++)cue('tok',at('mana')-1.31+i*.071,.18);
for(let i=0;i<4;i++)cue('koinMeja',wd('royalti','bayar')+.65+i*.22,.34);
for(let i=0;i<3;i++)cue('piring',at('beda')+.59*i+.56,.37);
const c={resep:cut('kira'),dua:cut('dua'),lima:cut('lima'),mitra:cut('tetangga'),pulang:cut('sadar')};
putar({c,film:F,atas:grafis,bpm:116,
 musik:[['keroncong','0','resep'],['bossa','resep','dua'],['ayunan','dua','lima'],['gamelan','lima','mitra'],['akustik','mitra','pulang'],['keroncong','pulang','D']],
 mute:[[datang-.23,hujan+.31],[tidur+.7,cut('dua')-.19],[kejutan-.82,kejutan+.64]],
 suasanaBunyi:[['malam',0,akhir,.34],['orang',gang,masak+.16,.74],['siang',cut('libur'),cut('dua'),.29],
 ['malam',cut('dua'),cut('lima'),.23],['malam',cut('akhir'),D,.4]]});
