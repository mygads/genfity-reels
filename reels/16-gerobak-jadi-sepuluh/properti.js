// Peralatan resep, cabang, dan kemitraan. Semua ukuran dalam meter.
import {PI} from '/film/sinema.js';
import {B,Susun,nyala,acak} from '/film/bahan.js';
import {grup,taruh,piring,nasi} from './dunia.js';
const biru='#122c45',toska='#038777',krem='#ffeec8',jingga='#ff8129',rand=acak(39);
const cat=(c,e=.005)=>({c,e});
const box=(a,d,p,c,r)=>a.kotak(B.cat,...d,p,r,cat(c));
const bulat=(a,d,p,c,r)=>a.pipa(B.keramik,...d,p,r,{c});
export function alat(){
 const meja=grup(),alat=grup(),telur=grup(),uang=grup(),cobek=grup(),mitra=grup();
 const a=new Susun();
 for(let i=-10;i<=10;i++)a.kotak(B.kayuHalus,4,.05,.148,[0,-.025,i*.15]);
 meja.add(a.jadi());
 const tim=new Susun();
 box(tim,[.43,.078,.37],[0,.039,0],toska);
 box(tim,[.22,.042,.032],[0,.043,.186],biru);
 for(const x of [-1,1])bulat(tim,[.015,.015,.016],[x*.16,.04,.19],jingga,[PI/2,0,0]);
 bulat(tim,[.167,.167,.028],[0,.093,-.023],'#ced0ca');
 alat.add(tim.jadi());
 const isi=grup(alat,0,.109,-.023);isi.add(piring());
 const nasiPutih=new Susun();
 nasiPutih.bola(B.makanan,.115,[0,.023,0],[1,.91,1],{c:'#ffedcd'});
 for(let i=0;i<245;i++){
  const q=rand(),r=.114*Math.sqrt(1-q*q),t=rand()*6.28;
  nasiPutih.bola(B.makanan,.004,[r*Math.sin(t),.025+q*.104,r*Math.cos(t)],[1,1,2],{n:6,m:4,r:[q,3*t,t],c:'#fffbe3'});
 }
 const beras=nasiPutih.jadi();isi.add(beras);
 const kriuk=new Susun();
 kriuk.putar(B.keramik,[[0,0],[.047,0],[.048,.022],[.046,.169],[.022,.205],[.022,.257],[0,.257]],undefined,undefined,{c:'#391a16'});
 bulat(kriuk,[.049,.049,.085],[0,.096,0],jingga);
 bulat(kriuk,[.023,.023,.042],[0,.246,0],merah());
 bulat(kriuk,[.01,.019,.029],[0,.28,0],krem);
 const kecap=taruh(alat,kriuk.jadi(),.295,0,0);
 const sendok=new Susun();
 sendok.bola(B.logam,.035,[0,0,0],[1.36,.29,1]);
 sendok.bola(B.makanan,.032,[0,.004,0],[1.25,.28,.9],{c:'#431202'});
 sendok.kotak(B.logam,.18,.006,.017,[.125,.002,0]);
 const takar=taruh(alat,sendok.jadi(),.14,.22,0);
 const wadah=new Susun();
 for(const s of [-1,1]){
  box(wadah,[.39,.021,.34],[s*.22,.011,0],krem);
  for(let z=-1;z<=1;z++)for(let i=-1;i<=1;i++)bulat(wadah,[.048,.036,.027],[s*.22+i*.117,.03,z*.102],'#bd713c');
 }
 telur.add(wadah.jadi());
 const butir=new Susun();butir.bola(B.keramik,.043,[0,0,0],[1,1.34,1],{c:'#ffce8e'});
 const egg=butir.jadi(),eggs=Array.from({length:10},(_,i)=>taruh(telur,egg.clone(),i===9?-.22:.22+(i%3-1)*.117,.088,i===9?0:(Math.floor(i/3)-1)*.102));
 const koin=new Susun();
 koin.pipa(B.emas,.052,.052,.013,[0,0,0],undefined,{c:'#ffb421',n:48});
 koin.cincin(B.emas,.044,.003,[0,.007,0],[PI/2,0,0],{c:'#ffda51'});
 for(const x of [-1,1])box(koin,[.006,.002,.034],[x*.008,.0075,0],'#985011');
 const emas=koin.jadi(),keping=Array.from({length:18},()=>taruh(uang,emas.clone(),0,0,0));
 const ulekan=new Susun();
 ulekan.putar(B.beton,[[0,0],[.11,0],[.149,.049],[.153,.088],[.129,.098],[.096,.048],[0,.042]],[0,0,0],undefined,{c:'#394355'});
 const penumbuk=new Susun();
 penumbuk.putar(B.kayuTua,[[0,0],[.043,.003],[.047,.027],[.026,.112],[.03,.219],[.035,.248],[0,.253]]);
 const batu=ulekan.jadi(),kayu=penumbuk.jadi();
 const racik=['#e73812','#ff9e1b','#a42d1a','#80b532','#fb5b04','#e44715'].map((c,i)=>{
  const g=grup(cobek),b=new Susun();
  for(let j=0;j<52;j++){
   const t=j*2.4,r=.107*Math.sqrt(j/52);
   b.bola(B.makanan,.016+.01*rand(),[r*Math.sin(t),.068+rand()*.013,r*Math.cos(t)],[1,.84,1.2],{c:j%8?c:krem,n:7,m:5});
  }
  g.add(batu.clone(),b.jadi());return {g,tongkat:taruh(g,kayu.clone(),0,.07,0)};
 });
 const kotak=new Susun();
 box(kotak,[.138,.086,.115],[0,.047,0],krem);box(kotak,[.146,.016,.123],[0,.096,0],toska);
 box(kotak,[.024,.108,.126],[0,.055,0],jingga);
 const paket=kotak.jadi(),kiriman=Array.from({length:5},()=>taruh(cobek,paket.clone(),0,0,0));
 const buku=new Susun();
 box(buku,[.305,.036,.39],[0,.018,0],toska);
 buku.kotak(B.kertas,.283,.033,.366,[.006,.038,0]);
 box(buku,[.305,.009,.39],[0,.059,0],toska);
 box(buku,[.014,.006,.39],[-.122,.065,0],krem);
 box(buku,[.171,.004,.078],[.012,.065,-.055],krem);
 for(let i=-1;i<=1;i++)box(buku,[.11-i*.017,.003,.006],[.012,.069,-.055+i*.016],biru);
 const resep=taruh(mitra,buku.jadi(),0,0,0);
 const nota=new Susun();
 nota.kotak(B.kertas,.32,.005,.435,[0,.006,0]);
 for(let i=0;i<9;i++)box(nota,[i%3?.232:.155,.002,.006],[i%3?0:-.04,.01,i*.031-.16],biru);
 const kontrak=taruh(mitra,nota.jadi(),0,0,0);
 const stempel=new Susun();
 bulat(stempel,[.059,.059,.024],[0,.016,0],merah());
 stempel.putar(B.kayu,[[0,.021],[.054,.025],[.052,.042],[.025,.057],[.034,.122],[.029,.139],[0,.14]]);
 const cap=taruh(mitra,stempel.jadi(),0,0,0);
 const tinta=new Susun();
 tinta.cincin(B.cat,.047,.004,[0,.015,0],[PI/2,0,0],{c:merah()});
 const cetak=taruh(mitra,tinta.jadi(),.091,0,.116);
 const sajian=Array.from({length:3},()=>{const g=grup();g.add(piring(),nasi());return g});
 return {meja,alat,isi,beras,kecap,takar,telur,eggs,uang,keping,cobek,racik,kiriman,mitra,resep,kontrak,cap,cetak,sajian};
}
function merah(){return '#da3721'}
export function telepon(){
 const a=new Susun();
 a.kotak(B.plastik,.087,.172,.015,[0,0,0],undefined,cat(biru,.007));
 a.kotak(B.cat,.075,.16,.003,[0,0,.008],undefined,cat(toska));
 for(let i=-1;i<=1;i++)a.bola(B.keramik,.009,[-.026,.05+i*.02,-.009], [1,1,.4],{c:'#181823'});
 return a.jadi();
}
