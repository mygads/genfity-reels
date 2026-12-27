// Contoh pembuka saja. Berakhir di jeda sebelum "Jadi, kamu cari orang".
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
 const makan=t>=eko&&t<gang,ramai=t>=gang&&t<masak;
 toko.g.visible=t<eko||ramai;bar.visible=t>=malam&&t<gang;saji.visible=makan;
 tumpuk.forEach(x=>x.visible=false);salinan.forEach(x=>x.visible=false);
 mas.root.visible=false;pak.root.visible=false;antri.forEach(x=>x.root.visible=false);
 kerja.g.visible=t>=masak;uap.a.forEach(x=>x.visible=false);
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
putar({c:{},film:F,atas:judul,bpm:116,musik:[['keroncong','0','D']],mute:[[datang-.23,hujan+.31]],
 suasanaBunyi:[['malam',0,akhir,.34],['orang',gang,masak+.16,.74]]});
