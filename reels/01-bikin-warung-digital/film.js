// Reel 01: bikin warung digital. Semua waktu diambil dari timing.json (kata yang diucapkan): ganti suara = adegan ikut menyesuaikan.
import {end,C,clamp,lerp,prog,out,inn,ease,spring,rr,txt,acts,path,live,sm,mj,T,POT,TAB,setClock,order,stock,rowCard,report,kasir,W,PI,sin,cos,P,D,QR,at,wd,X,w,cam,phone,pad,gen,cast,A,B,LOGO,meal,seat,eat,crowd,NONE,steam,tables,qrShow,food,scr,shot,place,gone,ticket,bubble,jatuh,tulisHook,cue,mainkan} from '/film/stage.js';
import {kartuBantah,kartuGratis,kartuPenutup} from '/film/kartu.js';
// ---------- babak v4: "Kalau kamu ... Tapi ... Jadi kamu pasang ... Ini namanya ..."
const c={rb:at('rebus')-P,tg:at('tunggu')-P,pl:wd('tunggu','terus')-P,q1:at('qr1')-P,ps:at('pesan')-P,ks:at('kasir2')-P,rt:at('rebut')-P,st:at('stok')-P,ml:at('malam')-P,kr:at('kira')-P,en:at('enggak')-P,gr:at('gratis')-P,bl:at('balik')-P,nm:at('selamat')-P};
const CK=[0,c.rb,c.tg,c.q1,c.ps,c.ks,c.rt,c.st,c.ml,c.kr,c.gr,c.bl,c.nm,D+1];
const TREL=wd('rebus','kertas')-.2,TS=wd('rebus','kecemplung')+.2,SG=wd('hook','warung')-.2;
const ORD={menu:wd('pesan','scan')-c.ps+.3,pick:wd('pesan','pilih')-c.ps+.14,pick2:wd('pesan','menu')-c.ps+.16,cart:wd('pesan','terus')-c.ps-.04,send:wd('pesan','pesan')-c.ps+.12};
const K1=c.ks-.5,KD=wd('kasir2','masuk')+.08,KP=KD+.5;
const STK=[-9,wd('stok','nol')+.04];STK.f=c.st+.7;STK.meja='Meja 1';
const ZZ=wd('malam','ketiduran'),NF=at('lapor')-.05,LP=NF+.5,RP={omzet:LP+.35,full:wd('lapor','sendiri')+.15,top:wd('lapor','hp')};
const SRV=wd('balik','nggak')-.1,ARR=SRV-.42;
const A2=cast[0],B2=cast[9];                                                   // tamu Meja 3 setelah A & B pulang; A & B balik lagi di akhir
const paper=(t,r0,ts)=>{const q=t-ts,p=clamp((t-r0)/(ts-r0));if(q<0){w.slip.visible=true;const n=p*PI*3.1,sw=sin(n)*(1-p*.45),h=t<r0?sin(t*9)*.08:0;w.slip.scale.setScalar(.95+.25*p);w.slip.position.set(lerp(1.86,POT[0]+.02,p)+sw*.24,lerp(2.57,POT[1],p*.6+p*p*p*.4)+Math.abs(cos(n))*.06*Math.min(1,p*5),lerp(-1.95,POT[2]+.32,Math.min(1,p*1.25)));w.slip.rotation.set(lerp(0,-1.1,p*p*p)+cos(n)*.24*p,sw*.3,h-sw*.6)}
  else{const g=q*.95;w.slipWet.visible=true;w.slipWet.scale.setScalar(1.18);w.slipWet.position.set(POT[0]+.02,POT[1]-.01+sin(q*7)*.018*Math.exp(-q*1.8),POT[2]+.2);w.slipWet.rotation.set(-1.4+sin(q*7+1)*.05*Math.exp(-q*1.5),0,.08+q*.03);
    w.rings.forEach((r,i)=>{const p=prog(q,i*.16,i*.16+1);r.visible=p>0&&p<1;r.scale.set(.1+out(p)*.26,.1+out(p)*.26,1);r.material.opacity=(1-p)*.7});w.drops.forEach((d,i)=>{const u=d.userData,y=.56+u.u*.98*g-4.9*g*g;d.visible=i%2===0&&y>.5;d.position.set(cos(u.a)*(.14+u.v*g*.55),y,.14+sin(u.a)*(.12+u.v*g*.45));d.scale.setScalar(1)})}};
const garnish=()=>w.tables[2].g.children.forEach(o=>{if(o.isGroup&&o.children.length===2&&o.position.x===0&&o.children[0].position.y>.7)o.visible=false});
const mealSteam=t=>w.steam.forEach((s,i)=>{if(i>5)return;const p=(t*.45+i/6)%1;s.position.set(meal.position.x-.05+sin(i*2.7+p*3)*.07,meal.position.y+.16+p*.2,meal.position.z);s.scale.setScalar(.1+p*.12);s.material.opacity=.22*sin(p*PI)});
const RT=[[.2,2.25,14.6],[.2,1.5,2]];
const SC=[
// 0. lima meja jatuh satu-satu di depan rumah, tamu duduk, papan nama turun: jadi warung
t=>{w.front.visible=t>SG-.3;qrShow(false);const s=jatuh(t-SG+.3,4.2);w.front.position.y=s.y;w.front.scale.set(1+.03*s.b,1-.06*s.b,1);
  const o=[2,3,1,0,4],T0=j=>-.16+j*.3;w.tables.forEach((m,i)=>{const d=jatuh(t-T0(o.indexOf(i)),3.4);m.g.visible=d.on;m.g.position.y=d.y;m.g.scale.set(1+.1*d.b,1-.16*d.b,1+.1*d.b)});
  cast.forEach((ch,i)=>{const d=jatuh(t-T0(o.indexOf(ch.o.s[0]))-.34-(i%2)*.09,2.6),q=eat(t,i);ch.set(d.on?{...q,y:q.y+d.y,sq:.16*d.b,aL:d.y>.02?[-2.3,.5,-.3]:q.aL,aR:d.y>.02?[-2.3,.5,-.3]:q.aR,mouth:t<SG+.2?'smile':'grin'}:{vis:false},t)});
  gen.set(acts(t,{x:0,y:-.34,z:6.4},[[-9,{mouth:'grin',aL:[-1.5,.45,-.3],aR:[-1.5,.45,-.3]}],[wd('hook','di'),{mouth:'smile',aL:[-.1,.3,-1.6],aR:[-.1,.3,-1.6]}],[SG-.12,{mouth:'O',browY:.07,hx:-.16}],[SG+.12,{mouth:'grin',browY:.07,aL:[-2.6,.45,-.3],aR:[-2.6,.45,-.3],bob:.05},1.3]],1),t);
  shot(t,0,c.rb,[0,2.2,21.6],[0,2.2,2],[0,2.05,20.3],[0,2.15,2],32)},
// 1. kertas kecemplung
t=>{crowd(t,NONE);steam(t,.045);paper(t,TREL,TS);const u=k=>lerp(TREL,TS,k),a=c.rb;
  gen.set(acts(t,{x:POT[0]-.04,y:.72,z:-2.86,aL:[-.55,.1,-.9],aR:[-.55,.1,-.9]},[[-9,{mouth:'flat',brow:-.25,look:[-.4,.1],hy:-.2,aL:[-1.5,-.1,-.6],sweat:.8}],[a+.55,{mouth:'flat',brow:-.25,look:[.4,.1],hy:.2,aR:[-1.5,-.1,-.6],sweat:.8}],[u(.12),{mouth:'O',browY:.09,brow:-.2,look:[.2,.6],aL:[-2.2,.35,-.5],aR:[-2.2,.35,-.5],wide:1},1.3],[u(.6),{mouth:'O',browY:.05,look:[0,-.2],aL:[-1.8,-.2,-.35],aR:[-1.8,-.2,-.35],lean:.12,wide:1},1.6],[TS+.07,{mouth:'O',ms:1.3,browY:.1,brow:-.35,aL:[-2.55,.5,-.75],aR:[-2.55,.5,-.75],look:[0,-.4],bob:.03,wide:1},1.4]],1),t);
  const z=sm(t,TS+.42,TS+1.15);if(z>0)shot(z,0,1,[POT[0]+.03,2.5,3.3],[POT[0],1.9,-2.1],[POT[0]+.02,3.3,-.05],[POT[0]+.01,1.5,-1.9],32);else shot(t,a,TS+.3,[POT[0]+.05,2.62,3.8],[POT[0]+.03,1.98,-2.1],[POT[0]+.03,2.5,3.3],[POT[0],1.9,-2.1],32)},
// 2. Meja 3 nunggu sejam, pulang
t=>{const a=c.tg,n2=wd('tunggu','sejam')-P,u=c.pl;crowd(t,[4,5,8,9,6,7]);qrShow(false);food(2,false);const ph=t<n2?0:t<u?1:2;
  if(ph<2){const m=[[{mouth:'smile',look:[.5,.2],hy:.2},{mouth:'smile',look:[-.5,.2],hy:-.2}],[{mouth:'flat',brow:-.2,eye:.75,hz:.2,hx:.12,aL:[-1.35,-.25,-1.7],lean:.12},{mouth:'flat',brow:.35,look:[-.6,.2],hy:-.3,aL:[-1.0,-.35,-1.2],aR:[-1.0,-.35,-1.2]}]][ph];A.set(acts(t,seat(4,{ry:.6}),[[-9,m[0]]],5),t);B.set(acts(t,seat(5,{ry:-.6}),[[-9,m[1]]],6),t);gen.set({vis:false})}
  else{const go=(ch,s,pts,o)=>{const v=u+s;if(t<v){const k=sm(t,v-.24,v);ch.set(live({...seat(cast.indexOf(ch)),lL:-1.5*(1-k),lR:-1.5*(1-k),lean:.2*sin(k*PI),mouth:'flat',brow:.45,red:.4,aL:[-.7*(1-k),.12,-.5],aR:[-.7*(1-k),.12,-.5]},t,3),t)}else ch.set({...path(t,pts.map((p,i)=>[v+p[0],p[1],p[2]]),o),mouth:'flat',brow:.45,browY:-.03,red:.4},t)};
    go(B,.16,[[0,T[2][0]+.92,T[2][1]+.05],[1.35,T[2][0]+3.4,T[2][1]+1.5]],{ry0:-.85});go(A,.2,[[0,T[2][0]-.92,T[2][1]+.05],[.42,T[2][0]-.45,T[2][1]+.95],[1.55,T[2][0]+3.0,T[2][1]+1.3]],{ry0:.85});
    gen.set(acts(t,{x:1.9,z:1.15,ry:.1},[[-9,{mouth:'O',browY:.08,brow:-.4,ry:.5,aR:[-1.5,.3,-.3],look:[.6,0],lean:.08,wide:1}],[u+.95,{mouth:'sad',brow:-.55,browY:.05,ry:.2,hx:.12,look:[0,-.5]}]],1),t)}
  shot(t,ph<2?a:u,ph<2?u:c.q1,[1.95,1.75,ph?11.5:11.7],[1.95,1.15,2.2],[1.95,1.7,ph<2?11.2:10.4],[1.95,1.15,2.2],[30,27.6,30][ph])},
// 3. pasang QR di tiap meja, kamera masuk ke QR
t=>{const a=c.q1,t0=wd('qr1','pasang')-.3,ord=[3,2,4,0,1];crowd(t,[0,4,5,6,7,9]);food(3,true);food(2,false);tables((m,i)=>{const d=jatuh(t-t0-ord.indexOf(i)*.11,1.1);m.st.visible=d.on;m.st.position.y=.69+d.y;m.st.scale.set(.82*(1+d.b*.14),.82*(1-d.b*.2),.82*(1+d.b*.14))});
  A2.set(acts(t,seat(4),[[-9,{}],[t0+.35,{mouth:'grin',browY:.06,look:[.5,-.2]}]],5),t);B2.set(acts(t,seat(5),[[-9,{}],[t0+.42,{mouth:'grin',browY:.06,look:[-.5,-.2]}]],6),t);
  gen.set(acts(t,{x:1.3,z:1.0,ry:.25},[[-9,{mouth:'smile'}],[t0,{mouth:'grin',browY:.05,aR:[-1.45,.35,-.35],look:[.6,-.2]}]],1),t);
  const z=inn(prog(t,c.ps-.56,c.ps+.02)),p=sm(t,a+.1,c.ps-.36),m=(u,v,q)=>u.map((k,i)=>lerp(k,v[i],q)),A0=m([.7,2.6,13.8],[2.0,1.6,10.3],p),L0=m([.9,1.15,1.6],[1.98,1.1,2.4],p);cam.fov=30;cam.position.set(...m(A0,[2.2,1.0,4.3],z));cam.lookAt(...m(L0,[2.17,.93,2.33],z));cam.updateProjectionMatrix();cam.updateMatrixWorld()},
// 4. HP tumbuh dari QR
t=>{const a=c.ps;crowd(t,[0,4,5,6,7,9]);food(2,false);A2.set(acts(t,seat(4,{ry:.35,aR:[-1.12,.02,-1.15]}),[[-9,{}],[a+ORD.send+.35,{mouth:'grin',browY:.06}]],5),t);B2.set(eat(t*.6,5),t);
  {const k=out(prog(t,a,a+1.2)),m=(u,v)=>u.map((q,i)=>lerp(q,v[i],k));cam.fov=30;cam.position.set(...m([2.2,1.0,4.3],[1.75,1.4,7.7]));cam.lookAt(...m([2.17,.93,2.33],[1.75,1.1,2.4]));cam.updateProjectionMatrix();cam.updateMatrixWorld()}phone.t.redraw(x=>order(x,t-a,ORD,QR));place(phone.g,t,a-.06,[575,1000,.3]);
  return{dim:ease(t,a-.05,a+.3),ov:()=>{const e=spring(t-K1,1.25,7.5),f=prog(t,c.ks-.2,c.ks);if(e>.01)ticket(540,lerp(1010,760,clamp(e))-1300*inn(f),Math.max(.05,e)*1.12,.05*sin(t*2.4)-.12*f)}}},
// 5. tiket mendarat di kasir
t=>{const a=c.ks;crowd(t,[0,1,2,3,4,5,6,7,9]);w.tk=t-KD;w.et.visible=false;gen.set(acts(t,{x:-1.62,y:.46,z:-2.62,ry:.12,aL:[-.7,.1,-.7],aR:[-.7,.1,-.7]},[[-9,{hy:-.1,look:[-.2,.2]}],[KD-.42,{mouth:'O',browY:.07,hy:.2,look:[.6,.6],wide:1}],[KD+.08,{mouth:'O',browY:.09,hy:.3,look:[.7,-.2],wide:1}],[KD+.42,{mouth:'grin',browY:.05,hy:.2,look:[.5,-.2],aL:[-1.0,.1,-1.25]}]],1),t);
  shot(t,a,c.rt,[-1.17,1.95,4.9],[-1.17,1.45,-1.9],[-1.17,1.9,4.4],[-1.17,1.45,-1.9]);const s=scr(TAB[0],1.37,TAB[2]);if(t>KP){pad.t.redraw(x=>kasir(x,t-KD,LOGO));place(pad.g,t,KP,s)}
  return{dim:ease(t,KP,KP+.3),ov:()=>{const p=prog(t,KD-.6,KD),q=t-KD;if(p<1&&p>0)ticket(lerp(620,s[0],p),lerp(-220,s[1],p*p*.7+p*.3),lerp(1.05,.2,p*p),.3*sin(p*PI));if(q>0&&q<.4){X.strokeStyle=`rgba(255,201,60,${1-q/.4})`;X.lineWidth=14*(1-q/.4)+2;X.beginPath();X.arc(s[0],s[1],80+out(q/.4)*230,0,7);X.stroke()}}}},
// 6. ayam bakar tinggal satu, tiga meja rebutan
t=>{const a=c.rt,y=wd('rebut','yang')-.05,k=i=>y+i*.27;crowd(t,[0,1,2,3,4,5,6,7,9]);food(1,false);food(2,false);food(3,false);const minta=(ch,i,s,j,sd)=>ch.set(acts(t,seat(i,{ry:sd*.45}),[[-9,{mouth:'smile'}],[k(j)+s*.1,{mouth:'grin',browY:.07,aL:sd>0?[-.7,.1,-.75]:[-2.7,.3,-.2],aR:sd>0?[-2.7,.3,-.2]:[-.7,.1,-.75],bob:.03},1.3]],i),t);
  minta(cast[6],6,0,0,1);minta(cast[7],7,1,0,-1);minta(A2,4,0,1,1);minta(B2,5,1,1,-1);minta(cast[2],2,0,2,1);minta(cast[3],3,1,2,-1);
  const g=acts(t,{x:.17,z:3.3,aL:[-1.5,.02,-.35],aR:[-1.5,.02,-.35]},[[-9,{mouth:'grin'}],[k(0)+.12,{mouth:'O',browY:.08,hy:-.35,look:[-.6,0],wide:1}],[k(1)+.12,{mouth:'O',browY:.08,brow:-.3,hy:.35,look:[.6,0],wide:1}],[k(2)+.2,{mouth:'sad',brow:-.55,browY:.06,look:[0,0],sweat:.9}]],1);gen.set(g,t);meal.visible=true;meal.scale.setScalar(1.35);meal.position.set(.12,.97+g.bob,3.86);mealSteam(t);
  shot(t,a,c.st+3,RT[0],RT[1],[.2,2.15,13.6],[.2,1.45,2]);
  return{ov:()=>{[[-1.62,1.98,2.45,'Ayam bakar!',0],[1.95,1.98,2.35,'Aku juga!',1],[.1,2.62,.35,'Aku duluan!',2]].forEach(([x,q,z,s,i])=>{const o=scr(x,q,z);bubble(s,clamp(o[0],190,890),o[1],t,k(i))})}}},
// 7. stok nol, menu ketulis habis
t=>{const a=c.st;crowd(t,[0,4,5,9]);food(2,false);A2.set(eat(t,4),t);B2.set(eat(t,5),t);gen.set(acts(t,{x:.17,z:3.3},[[-9,{mouth:'smile'}]],1),t);shot(t,a-3,c.ml,RT[0],RT[1],[.2,2.15,13.6],[.2,1.45,2]);phone.t.redraw(x=>stock(x,t,STK));place(phone.g,t,a+.02);
  return{dim:ease(t,a-.05,a+.25),ov:()=>{const p=mj(prog(t,STK.f,STK.f+.4))*(1-mj(prog(t,c.ml-.36,c.ml-.06))),n=t<STK[1]?1:0;if(p>.01){const z=lerp(.62,1.2,p);X.save();X.translate(W/2+4*p,lerp(742,800,p));X.scale(z,z);X.globalAlpha=clamp(p*4);X.shadowColor='rgba(8,10,30,.4)';X.shadowBlur=50*p;X.shadowOffsetY=24*p;X.fillStyle='#fff';rr(X,-374,-126,748,252,34);X.fill();X.shadowColor='transparent';rowCard(X,n,n?-1:t-STK[1]);X.restore()}}}},
// 8. malam: ngitung nota sampai ketiduran, lalu notanya jadi laporan di HP
t=>{const a=c.ml;w.mood(.72,0);crowd(t,NONE);tables(m=>m.bowl.visible=m.gl.visible=false);w.et.visible=false;steam(t,0);w.pile.visible=true;w.pile.children.forEach((m,i)=>{m.visible=i<62;const h=m.userData.h,r=m.userData.r,q=prog(t,NF+(61-i)*.009,NF+(61-i)*.009+.6),e=q*q*(3-2*q);m.position.set(lerp(h.x,.15+(r[0]-.5)*.4,e)+sin(e*PI)*(r[1]-.5)*1.7,lerp(h.y,.62,e)+sin(e*PI)*(.55+r[2]*.7),lerp(h.z,2.5,e));m.rotation.x=e*(3+r[0]*4);m.rotation.z=e*(r[1]-.5)*6;m.scale.setScalar(1-.93*e*e);if(q>=1)m.visible=false});
  const fl=(sin(t*7.5)+1)/2*(1-sm(t,ZZ-.75,ZZ-.4)),pose=acts(t,{x:-2.0,y:.46,z:-2.58,aL:[-1.05,.18,-.6],aR:[-1.05,.18,-.6],hx:.16,look:[0,-.4]},[[-9,{mouth:'flat',eye:.75,brow:-.2}],[ZZ-.72,{mouth:'flat',eye:.5,brow:-.2,hx:.3}],[ZZ-.35,{mouth:'O',ms:.8,eye:.7,brow:-.25,hx:.02}],[ZZ+.08,{mouth:'O',ms:.7,eye:0,hx:.4,hz:.3,lean:.16,aL:[-1.25,.3,-.5],aR:[-1.25,.3,-.5]},1.25],[NF+.12,{mouth:'O',browY:.1,hx:-.08,look:[.2,.5],aL:[-1.9,.5,-.6],aR:[-1.9,.5,-.6],wide:1},1.4],[LP+.2,{mouth:'grin',browY:.06,look:[.3,0],aL:[-.8,.1,-.8],aR:[-.8,.1,-.8]}]],1);pose.aR=[pose.aR[0]-fl*.22,pose.aR[1],pose.aR[2]-fl*.25,0];gen.set(pose,t);
  w.hm.rotation.z=.4;w.hm.position.set(-sin(.4)*.07,cos(.4)*.07,.05);w.mm.rotation.z=PI;w.mm.position.set(0,-.11,.05);shot(t,a,c.kr,[-1.75,2.25,4.9],[-1.85,1.55,-2.2],[-1.9,2.1,4.0],[-1.93,1.5,-2.2]);
  if(t<a+.45){phone.t.redraw(x=>stock(x,t,STK));place(phone.g,t,-9);gone(phone.g,t,a-.02)}else if(t>LP){setClock('21.05');phone.t.redraw(x=>report(x,t,RP,LOGO));place(phone.g,t,LP,[600,1130])}
  return{dim:t<a+.5?1-ease(t,a+.05,a+.45):ease(t,LP,LP+.35),ov:()=>{if(t>ZZ+.35&&t<NF+.1)for(let i=0;i<4;i++){const q=(t-ZZ-.35-i*.3)/1.3;if(q>0&&q<1){const o=scr(-1.62,2.08,-2.3);X.globalAlpha=sin(q*PI);txt(X,'z',o[0]+q*70+sin(q*5)*14,o[1]-q*170,70+q*46,'#fff',{f:'Lilita',w:400,st:C.navy,sw:12});X.globalAlpha=1}}}}},
// 9. "pasti mahal" -> enggak
t=>{const a=c.kr,b=wd('kira','mahal'),e=at('enggak');w.front.visible=true;crowd(t,[3,6,7]);
  gen.set(acts(t,{x:0,y:-.34,z:7.6},[[-9,{mouth:'flat',aR:[-1.5,-.3,-1.75],aL:[-.6,-.25,-1.3],look:[.4,.4],hz:.09}],[b-.05,{mouth:'sad',browY:.05,brow:-.45,look:[0,.3]}],[e-.02,{mouth:'grin',browY:.05,aL:[-1.35,-.45,-1.25],aR:[-1.35,-.45,-1.25]},1.3]],1),t);shot(t,a,c.bl,[0,1.5,20.2],[0,2.15,4],[0,1.45,19.2],[0,2.1,4]);setClock('21.05');phone.t.redraw(x=>report(x,t,RP,LOGO));place(phone.g,t,-9);gone(phone.g,t,a-.14);
  return{ov:()=>kartuBantah(t,{a,e,kutipan:'“Pasti mahal.”'})}},
// 10. GRATIS: dibuat paling besar di seluruh video
t=>{const a=c.gr,g=wd('gratis','gratis'),n=wd('gratis','nggak');w.front.visible=true;crowd(t,[3,6,7]);
  gen.set(acts(t,{x:0,y:-.34,z:7.6},[[-9,{mouth:'grin',aL:[-1.35,-.45,-1.25],aR:[-1.35,-.45,-1.25]}],[g-.04,{mouth:'grin',browY:.08,aL:[-2.6,.45,-.3],aR:[-2.6,.45,-.3],bob:.08,look:[0,.3]},1.3],[n+.1,{mouth:'grin',browY:.05,aL:[-2.0,.3,-.7],aR:[-2.0,.3,-.7],look:[0,.3]}]],1),t);shot(t,c.kr,c.bl,[0,1.5,20.2],[0,2.15,4],[0,1.45,19.2],[0,2.1,4]);
  return{ov:()=>kartuGratis(t,{a,g,n:[n,wd('gratis','bayar'),wd('gratis','sama')]})}},
// 11. A & B balik, kali ini langsung makan
t=>{const a=c.bl,s=a+1.7;w.mood(0,.3);crowd(t,[4,5,6,7,8,9]);food(2,false);garnish();const y=t>SRV+.6;{const k=sm(t,SRV-.35,SRV);w.tables[2].st.position.set(.27+.07*k,.69,-.02-.2*k)}
  const come=(ch,i,pts,sd)=>{const e=pts[pts.length-1][0],k=sm(t,e,e+.36),q=seat(i,{ry:sd?-.6:.6});if(t<e)ch.set({...path(t,pts),mouth:'grin',browY:.04},t);else if(y)ch.set({...eat(t-SRV-.6-i*1.13+(sd?.4:.2),i),mouth:'grin',browY:.05,ry:q.ry},t);else ch.set(acts(t,{...q,y:.04*k,lL:-1.5*k,lR:-1.5*k,ry:lerp(-1.75,q.ry,k),lean:.16*sin(k*PI)},[[-9,{mouth:'grin'}],[SRV+.02+sd*.09,{mouth:'grin',browY:.09,look:[sd?-.4:.4,-.3],aL:[-1.25,.25,-1.1],aR:[-1.25,.25,-1.1],bob:.03},1.3]],5+sd),t)};
  come(A,4,[[a-.6,4.9,3.6],[a+.95,1.75,3.45],[s-.05,T[2][0]-.92,T[2][1]+.05]],0);come(B,5,[[a-.1,5.4,3.3],[s-.1,T[2][0]+.92,T[2][1]+.05]],1);
  const g=path(t,[[ARR-1.5,-1.1,.7],[ARR,1.9,1.25]],{ry1:0}),h=t<SRV-.3?0:sm(t,SRV-.3,SRV),b=t>SRV?Math.exp(-(t-SRV)*10)*cos((t-SRV)*28):0;meal.visible=true;meal.position.set(lerp(g.x+sin(g.ry)*.5,T[2][0]-.13,h),lerp(.98+(g.bob||0),.695,h)+.1*sin(h*PI),lerp(g.z+cos(g.ry)*.5,T[2][1]+.27,h));meal.scale.set(1.4*(1+.1*b),1.4*(1-.16*b),1.4*(1+.1*b));mealSteam(t);
  const cy={aL:[-1.5,.02,-.35],aR:[-1.5,.02,-.35]};gen.set(t<ARR+.04?{...g,...cy,mouth:'grin',browY:.05}:acts(t,{x:1.9,z:1.25,ry:0},[[-9,{mouth:'grin',...cy}],[SRV-.28,{mouth:'grin',aL:[-1.25,.06,-.25],aR:[-1.25,.06,-.25],lean:.16,browY:.04}],[SRV+.4,{mouth:'grin',browY:.07,aL:[-.1,.14,-.3],aR:[-2.45,.35,-.4]}]],1),t);
  const M=[[1.95,1.8,11.4],[1.95,1.18,2.2]],p=sm(t,a,SRV-.1),q=sm(t,SRV-.15,SRV+.9),m=(u,v,k)=>u.map((n,i)=>lerp(n,v[i],k));shot(q,0,1,m(M[0],[1.94,1.72,10.6],p),m(M[1],[1.94,1.13,2.2],p),[1.9,1.78,8.5],[1.9,1.0,2.3]);return{warm:1}},
// 12. selamat + alamat web
t=>{const a=c.nm,b=at('cta')-.05,k=wd('cta','order.');w.mood(0,.3);w.front.visible=true;crowd(t,[3,6,7]);
  gen.set(acts(t,{x:0,y:-.34,z:7.6},[[-9,{mouth:'grin'}],[a+.1,{mouth:'grin',browY:.07,aL:[-2.6,.45,-.3],aR:[-2.6,.45,-.3],bob:.06},1.3],[b,{mouth:'grin',browY:.05,aR:[-1.9,.05,-.9],aL:[-1.9,.05,-.9],look:[0,.4]}]],1),t);shot(t,a,D,[0,1.5,19.8],[0,2.15,4],[0,1.45,19.0],[0,2.1,4]);
  return{warm:1,ov:()=>kartuPenutup(t,{a,b,k})}}];
const LB=[[c.tg,'12.05'],[wd('tunggu','sejam')-P,'13.05'],[c.q1,''],[at('nm1')-P,'Pesan dari meja',1],[c.rt,''],[at('nm2')-P,'Stok otomatis',1],[c.ml,''],[at('nm3')-P,'Laporan penjualan',1],[c.kr,'']];
const WH=new Set([c.rb,c.rt,c.bl]);
// ---------- bunyi
for(let j=0;j<5;j++){cue('tap',.14+j*.3,1,(j-2)*.2);cue('pop',.48+j*.3,.45,(j-2)*.2)}cue('stamp',SG,.9);cue('joy',SG+.1,.7);
cue('flutterL',TREL,.8);cue('splash',TS,1);cue('drip',TS+.5,.6);cue('clock',c.tg,.8);cue('clock',wd('tunggu','sejam')-P,.9);cue('stool',c.pl+.05,.7,.1);for(let i=0;i<4;i++)cue('step',c.pl+.35+i*.25,.5,.1+i*.16);
[3,2,4,0,1].forEach((i,j)=>cue('tap',wd('qr1','pasang')+j*.11,.75,(j-2)*.2));cue('swish',c.ps-.35,.8);cue('scan',c.ps+ORD.menu-.24,.8);cue('click',c.ps+ORD.pick,1);cue('click',c.ps+ORD.pick2,1);cue('slide',c.ps+ORD.cart,.6);cue('click',c.ps+ORD.send,1);cue('ok',c.ps+ORD.send+.25,.8);
cue('card',K1+.05,.7);cue('swish',c.ks-.25,.8);cue('bell',KD,1,-.1);cue('swish',KP,.6);
for(let i=0;i<3;i++)cue('pop',wd('rebut','yang')-.05+i*.27,.8,[-.4,.4,0][i]);cue('swish',c.st,.8);cue('card',STK.f+.25,.5);cue('no',STK[1],1);
cue('slide',c.ml,.6);for(let i=0;i<5;i++)cue('paper',c.ml+.4+i*.29,.35,-.2);cue('soft',ZZ+.42,.8);cue('papers',NF,.9,-.1);cue('swish',LP-.1,.7);cue('count',RP.omzet,.7);cue('ok',RP.full+.8,.6);for(let i=0;i<3;i++)cue('pop',RP.top+i*.14,.6,(i-1)*.2);
cue('slide',c.kr-.1,.6);cue('sad',wd('kira','mahal'),.7);cue('stamp',at('enggak')+.05,1);cue('swish',c.gr,.5);cue('stamp',wd('gratis','gratis')+.08,.9);cue('joy',wd('gratis','gratis')+.1,1);['nggak','bayar','sama'].forEach((k,i)=>cue('note'+(i*2),wd('gratis',k)-.03,.9));
for(let i=0;i<5;i++)cue('step',c.bl+.1+i*.29,.35,.5-i*.08);cue('plate',SRV,1);cue('joy',SRV+.08,.8);cue('clink',SRV+.9,.5,-.2);
cue('reveal',c.nm+.12,.9);cue('pop',at('cta'),.6);for(let i=0;i<12;i++)cue('key',wd('cta','order.')+i*.1,.55);cue('click',wd('cta','order.')+1.45,1);
for(const k of WH)cue('whip',k,.8);for(const n of['nm1','nm2','nm3'])cue('pop',at(n)-P,.6);
const mute=[[TS-.08,TS+.5],[end('kira')-.02,at('enggak')+.05],[SRV-.3,SRV+.02]];
mainkan({c,CK,SC,LB,WH,mute,
 judul:t=>tulisHook(t,[['BIKIN WARUNG DIGITAL',236,82,'#fff'],['GRATIS',362,168,C.yellow]],c.rb),
 kunci:/^(lima|meja|warung|kecemplung|soto|sejam|pulang|qr|scan|menu|pesan|kasir|satu|tiga|nol|habis|stok|otomatis|nota|ketiduran|hp|laporan|penjualan|mahal|enggak|gratis|bayar|sekali|enak|nunggu|digital|order\.genfity\.com)$/i,
 sebelum:t=>{w.rail.visible=t>=c.rb&&t<c.q1;w.tab.visible=t>=c.q1&&!(t>=c.ml&&t<c.kr)},
 cut:{srv:SRV,lpp:LP},bunyi:{omzet:RP.omzet,full:RP.full,flut:[TS-TREL]},
 musik:[['groove','0','rb',['C','G'],.75,.75,.95],['tip','rb','tg',['Am','F'],1],['tip','tg','q1',['Dm','E'],.85],['groove','q1','ks',['C','G'],.6,.55,.85],['groove','ks','rt',['Am','F'],.7,.7,.9],['tip','rt','st',['Dm','G'],.95],['groove','st','ml',['C','G','Am','F'],.72,.75,.9],
  ['malam','ml','lpp'],['groove','lpp','kr',['F','G','C','Am'],.6,.7,.85],['tip','kr','en',['Dm','E'],.95],['groove','en','bl',['C','F'],.95,.8,1],['theme','gr','bl'],['groove','bl','nm',['Am','F','G','G'],.7,.7,.9],['groove','nm','D',['F','C','G','C'],.9,.8],['theme','nm','D',.9]]});
