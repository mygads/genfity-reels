// Gang Seroja • kuningan, enamel hijau dan lampu pasar malam
import {THREE as T,S,PI} from '/film/sinema.js';
import {Susun,B,nyala,acak} from '/film/bahan.js';
import {manusia} from '/film/manusia.js';
const hijau='#008777',gelap='#113044',merah='#e44322',gading='#fff3d0',emas='#ffb031';
const jendela=nyala('#ffb468',.88),pijar=nyala('#ffce70',2.3),rand=acak(164),sumbu=[PI/2,0,0];
export function grup(p=S,x=0,y=0,z=0){
 const g=new T.Group();p.add(g);g.position.set(x,y,z);return g;
}
export function taruh(p,obj,x,y,z){
 p.add(obj);obj.position.set(x,y,z);return obj;
}
export function orang(o){
 const a=manusia({pendek:true,...o});S.add(a.root);return a;
}
function papan(p){
 const c=document.createElement('canvas');c.width=1024;c.height=192;
 const x=c.getContext('2d');
 x.fillStyle='#053c39';x.fillRect(0,0,c.width,c.height);
 x.strokeStyle=emas;x.lineWidth=7;x.strokeRect(9,9,1006,174);
 x.fillStyle=gading;x.font='900 119px Arial';x.textAlign='center';
 x.fillText('NASI GORENG',512,139);
 for(const i of [73,951]){x.fillStyle=emas;x.fillText('✦',i,135)}
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
 taruh(p,new T.Mesh(new T.PlaneGeometry(1.66,.31),new T.MeshBasicMaterial({map})),0,1.72,.48);
}
export function gerobak(){
 const g=grup(),a=new Susun(),ban=new Susun();
 a.kotak(B.cat,1.54,.68,.79,[0,.64,0],undefined,{c:hijau,e:.025});
 for(const y of [.33,.91])a.kotak(B.cat,1.56,.047,.81,[0,y,0],undefined,{c:emas});
 for(let i=-6;i<=6;i++)a.kotak(B.cat,.01,.5,.01,[i*.114,.62,.396],undefined,{c:'#075a56'});
 a.kotak(B.kayuHalus,1.74,.073,.94,[0,.996,0]);
 for(const s of [-1,1]){
  for(const z of [-.35,.35])a.kotak(B.cat,.058,.89,.058,[s*.733,1.427,z],undefined,{c:emas});
  a.kotak(B.kayu,.55,.05,.048,[-.996,.978,s*.186]);
  a.pipa(B.cat,.021,.021,.24,[s*.55,1.16,-.05],undefined,{c:merah});
  a.kotak(B.kaca,.48,.47,.008,[s*.477,1.27,.37]);
  for(let i=0;i<4;i++)a.pipa(B.keramik,.115,.073,.04,[s*.56,1.05+.029*i,.18],undefined,{c:gading});
  for(let i=0;i<3;i++){
   const x=s*(.185+i*.104);
   a.putar(B.keramik,[[0,0],[.046,0],[.046,.165],[.02,.199],[.016,.25],[0,.25]],[x,1.03,.265],undefined,{c:[merah,'#462418',emas][i]});
   a.pipa(B.cat,.021,.021,.03,[x,1.29,.265],undefined,{c:gading});
  }
  a.cincin(B.besi,.095,.013,[s*.54,.615,.409],undefined,{c:emas});
 }
 a.kotak(B.logam,.04,.32,.04,[-.655,.16,0]);
 a.kotak(B.cat,1.68,.325,.93,[0,1.72,0],undefined,{c:hijau});
 for(let i=-5;i<=5;i++){
  const c=i%2?merah:gading;
  a.kotak(B.cat,.17,.065,1.14,[i*.17,1.922,0],[.09,0,0],{c});
  a.bola(B.cat,.085,[i*.17,1.865,.552],[1,1,.18],{c});
 }
 a.bola(pijar,.055,[0,1.52,.1]);
 a.putar(B.besi,[[0,0],[.09,.003],[.145,.045],[.19,.122],[.175,.117],[.14,.057],[0,.022]],[0,1.035,0]);
 g.add(a.jadi());papan(g);
 ban.cincin(B.cat,.317,.039,[0,0,0],undefined,{c:'#101621'});
 ban.cincin(B.logam,.28,.014);
 for(let i=0;i<12;i++)ban.kotak(B.logam,.009,.56,.009,[0,0,0],[0,0,i*PI/12],{e:0});
 ban.pipa(B.cat,.064,.064,.12,[0,0,0],sumbu,{c:emas});
 const roda=ban.jadi();
 taruh(g,roda,.14,.355,.48);taruh(g,roda.clone(),.14,.355,-.48);
 return {g,roda,belakang:g.children.at(-1)};
}
export function jalan(){
 const a=new Susun();
 for(let i=-6;i<=6;i++){
  const x=i*2.52,z=-5-rand(),h=4+rand()*4;
  a.kotak(B.tembok,2.51,h,2,[x,h/2,z],undefined,{c:['#215174','#52475a','#883f39','#23716c'][Math.abs(i)%4]});
  a.kotak(B.cat,1.94,2,.1,[x,1,z+1],undefined,{c:gelap});
  for(let j=0;j<18;j++)a.kotak(B.besi,1.9,.02,.03,[x,.11*j,z+1.06]);
  a.kotak(B.cat,2.5,.1,.95,[x,2.3,z+1.34],[.22,0,0],{c:i%2?merah:hijau});
  for(let y=3;y<h-.5;y+=1.6)for(const s of [-1,1]){
   a.kotak(B.kayuTua,.95,1.11,.1,[x+s*.58,y,z+1]);
   for(const k of [-1,1])a.kotak(rand()<.52?jendela:B.cat,.38,.92,.02,[x+s*.58+k*.214,y,z+1.061],undefined,{c:gelap});
  }
 }
 for(const z of [-1.6,-3.6]){
  const titik=[];
  for(let i=-20;i<=20;i++){
   const x=i*.43,y=2.72+.45*Math.cos(x*1.1+z);
   titik.push([x,y,z]);a.pipa(B.besi,.022,.022,.1,[x,y-.04,z]);a.bola(pijar,.051,[x,y-.13,z],[1,1.28,1]);
  }
  a.selang(B.besi,titik,.011,{n:90});
 }
 S.add(a.jadi());
}
export function piring(){
 const a=new Susun();
 a.putar(B.keramik,[[0,0],[.091,0],[.105,.009],[.179,.038],[.18,.044],[.17,.046],[.1,.022],[0,.02]],[0,0,0],undefined,{c:'#fff7e3',n:56});
 for(const r of [.16,.173])a.cincin(B.keramik,r,.0028,[0,.044,0],sumbu,{c:hijau,n:64});
 return a.jadi();
}
export function meja(){
 const a=new Susun();
 for(let i=-3;i<=3;i++)a.kotak(B.kayuHalus,3.2,.075,.137,[0,.961,.68+i*.14]);
 for(const s of [-1,1])a.kotak(B.kayuTua,.13,.95,.79,[s*1.27,.47,.68]);
 return a.jadi();
}
export function nasi(){
 const a=new Susun();
 a.bola(B.makanan,.112,[0,.021,0],[1,.77,1],{c:'#ad4819'});
 for(let i=0;i<480;i++){
  const t=rand()*6.28,u=rand(),r=.112*Math.sqrt(1-u*u);
  a.bola(B.makanan,.005,[r*Math.cos(t),.022+.086*u,r*Math.sin(t)],[1,1,2],{n:6,m:4,r:[rand(),rand()*3,rand()],c:['#eb9239','#f5b445','#ae431b','#f7671f','#56ad39','#ffd480'][i%6]});
 }
 a.bola(B.makanan,.064,[-.024,.104,.008],[1,.12,.87],{c:'#fff4c8'});
 a.bola(B.makanan,.029,[-.023,.112,.009],[1,.64,1],{c:'#ff9200'});
 for(let i=0;i<3;i++){
  const p=[.08+.023*i,.064,.076-.023*i],r=[1.25,0,-.25];
  a.pipa(B.makanan,.037,.037,.012,p,r,{c:'#d8f889'});a.cincin(B.makanan,.038,.004,p,[r[0]-PI/2,0,0],{c:'#408233'});
 }
 return a.jadi();
}
// Irisan bawang merah dengan lapisan dalam dan luar.
export function bawang(){
 const a=new Susun();
 for(const [r,c] of [[.037,'#b5215c'],[.033,'#fff0e2'],[.024,'#e56b93'],[.02,'#fff1df']])
  a.cincin(B.makanan,r,.0039,[0,0,0],sumbu,{c,n:20,m:6});
 return a.jadi();
}

// Tiga pekerjaan di meja yang sama, dilihat dari atas.
export function dapur(){
 const g=grup(),a=new Susun(),wajan=grup(g,-.81,.07,0);
 for(let i=-8;i<=8;i++)a.kotak(B.kayuHalus,4,.06,.17,[0,-.03,i*.171]);
 a.pipa(B.besi,.247,.26,.06,[-.81,.03,0]);
 a.cincin(nyala('#399dff',3),.166,.013,[-.81,.067,0],sumbu);
 const w=new Susun();
 w.putar(B.besi,[[0,0],[.12,0],[.208,.045],[.266,.146],[.258,.15],[.197,.063],[.11,.013],[0,.013]]);
 w.kotak(B.kayuTua,.044,.044,.31,[0,.132,.399]);
 wajan.add(w.jadi());
 const tumis=[];
 for(let i=0;i<18;i++){
  const b=new Susun();
  for(let j=0;j<12;j++)b.bola(B.makanan,.011,[rand()*.058,rand()*.044,rand()*.058],[1,.85,1.6],{n:6,m:4,c:['#d45619','#ffd669','#db8c2b','#80a313'][j%4]});
  tumis.push(taruh(wajan,b.jadi(),.23*(rand()-.5),.022,.21*(rand()-.5)));
 }
 a.kotak(B.cat,.42,.044,.53,[0,.022,0],undefined,{c:hijau});
 a.kotak(B.kertas,.38,.026,.48,[0,.055,0]);
 a.kotak(B.logam,.2,.032,.048,[0,.076,-.23]);
 const garis=[];
 for(let i=0;i<5;i++){
  a.kotak(B.cat,.31,.002,.002,[0,.069,i*.071-.11],undefined,{c:'#84aab1'});
  const b=new Susun();b.kotak(B.cat,.23,.003,.009,[.115,0,0],undefined,{c:gelap});
  garis.push(taruh(g,b.jadi(),-.135,.071,i*.071-.127));
 }
 const b=new Susun();
 b.pipa(B.cat,.012,.012,.215,[0,.147,0],undefined,{c:emas});
 b.pipa(B.kayu,.012,.001,.04,[0,.02,0]);b.pipa(B.cat,.012,.012,.03,[0,.27,0],undefined,{c:merah});
 const pena=taruh(g,b.jadi(),0,.07,0);pena.rotation.set(.65,0,-.73);
 a.pipa(B.logam,.304,.26,.105,[.81,.054,0]);a.pipa(B.keramik,.292,.29,.004,[.81,.108,0],undefined,{c:'#4ca3b7'});
 a.selang(B.logam,[[.81,0,-.34],[.81,.31,-.34],[.81,.363,-.25],[.81,.32,-.09]],.018);
 a.pipa(nyala('#a4eaff'),.011,.014,.17,[.81,.235,-.09]);
 taruh(g,piring(),.81,.11,0);
 const busa=new Susun();
 busa.kotak(B.cat,.126,.046,.082,[0,.026,0],undefined,{c:emas,e:.014});
 for(let i=0;i<50;i++)busa.bola(B.keramik,.009+.013*rand(),[.155*(rand()-.5),.01*rand(),.113*(rand()-.5)],1,{c:'#ecffff',n:8,m:6});
 const spons=taruh(g,busa.jadi(),.81,.16,0);
 g.add(a.jadi());return {g,wajan,tumis,garis,pena,spons};
}
