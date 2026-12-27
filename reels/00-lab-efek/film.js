// LAB EFEK: 11 teknik dinyalakan satu per satu di adegan yang sama. Bukan untuk diposting, untuk belajar dan mengecek mesin.
import {S,X,W,H,suasana,surya,L1,L2,putar,cue,genangan,clamp,lerp,out,prog,kitar,tulis,kartu} from '/film/sinema.js';
import {F,sh} from '/film/bantu.js';import {E,timbul,nyalakan,TU,TK} from './dunia.js';
import {Butir} from '/film/gerak.js';
const N=[['Tekstur','batu dan kayu punya serat'],['Timbul','nat batanya jadi dalam'],['Basah kering','sini basah, sana kering'],['Gelap di celah','benda jadi menempel'],['Bayangan','matahari sore dari belakang'],['Tembus cahaya','daunnya menyala'],['Pantulan','genangan memantulkan motor'],['Tepi menyala','bodi menangkap cahaya'],['Kabut','yang jauh jadi samar'],['Lampu menyala','ada cahaya di sekitarnya'],['Warna film','terang dan gelap menyatu']];
const M0=1.6,JD=2.0,ST=i=>M0+i*JD,ef=(t,i)=>{const u=clamp((t-ST(i)-.25)/.55);return u*u*(3-2*u)};
const debu=new Butir('debu',160,{luas:[6,3,4],pusat:[0,.2,-1.2]});
const isi=t=>{suasana('sore');E.tekstur.value=ef(t,0);timbul(ef(t,1));E.kasar.value=E.basah.value=ef(t,2);surya.castShadow=true;surya.shadow.intensity=ef(t,4);TU.value=ef(t,5);genangan(ef(t,2),ef(t,6));TK.value=1.7*ef(t,7);S.fog.density=.042*ef(t,8);nyalakan(ef(t,9));L1.position.set(.7,1.75,-1.2);L1.color.set('#ffc27a');L1.intensity=5*ef(t,9);L2.position.set(-1.25,1.0,.25);L2.color.set('#ffe0b0');L2.intensity=.5*ef(t,9);debu.set(t,ef(t,8))};
const kam=t=>({p:kitar([.05,1.0,0],lerp(7.6,6.8,clamp(t/26)),lerp(-.20,-.08,clamp(t/26)),.13),l:[.05,1.12,0],f:33,fok:[0,.7,.1],ap:.10,roll:0,gy:0,ao:2.1*ef(t,3),bloom:.34*ef(t,9),aces:ef(t,10)});
sh(0,99,isi,kam);
const atas=t=>{const i=Math.min(10,Math.floor((t-M0)/JD));X.save();if(t<M0){tulis('Semua efek mati',W/2,350,84,'#fff',{al:'center',st:'#1d2233',sw:14});X.restore();return}const q=out(prog(t,ST(i),ST(i)+.2));X.globalAlpha=q;X.translate(W/2,372+20*(1-q));kartu(-440,-84,880,196,34);X.fillStyle='#ef5a12';X.beginPath();X.roundRect(-416,-60,148,148,24);X.fill();tulis(String(i+1).padStart(2,'0'),-342,17,78,'#fff',{al:'center'});tulis(N[i][0],-236,-14,64,'#1d2233');tulis(N[i][1],-236,56,40,'#5b6480',{w:700});X.restore()};
N.forEach((_,i)=>cue(['sapu3','papan','byur','umbi','naik3','denting8','plung','ting','angin3','saklar3','denting8'][i],ST(i)+.2,.7));
putar({c:{lampu:ST(9)},film:F,atas,bpm:112,suasanaBunyi:[['siang',0,25.5,.4]],musik:[['senar','0','D']]});
