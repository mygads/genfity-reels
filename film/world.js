import {THREE,C,mat,mesh,ball,caps,rbox,cyl,grp,tex,rr,txt,rnd,lerp,clamp} from './util.js';
export const T=[[-2.95,.45],[0,.35],[1.9,2.35],[-1.55,2.45],[3.35,.35]];   // 5 meja
export const POT=[1.75,1.52,-2.05], TAB=[-.78,1.28,-1.55], ETA=[-2.35,1.02,-1.75];
const basic=(o)=>new THREE.MeshBasicMaterial(o);
export function qrTex(qr,cap='SCAN MENU',no=''){return tex(512,680,(x,w,h)=>{x.fillStyle='#fff';rr(x,0,0,w,h,36);x.fill();x.fillStyle=C.orange;rr(x,0,0,w,130,[36,36,0,0]);x.fill();txt(x,cap,w/2,88,64,'#fff',{al:'center',f:'Lilita',w:400});const n=qr.length,s=400/n;x.fillStyle=C.navy;qr.forEach((r,i)=>r.forEach((v,j)=>{if(v)x.fillRect(56+j*s,152+i*s,s+.6,s+.6)}));txt(x,no,w/2,636,68,C.navy,{al:'center',f:'Lilita',w:400})})}
export function buildWorld(qr){
  const S=new THREE.Scene(),W={S};
  // langit gradasi
  W.sky=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{a:{value:new THREE.Color()},b:{value:new THREE.Color()}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a;uniform vec3 b;varying vec3 p;void main(){float k=smoothstep(-.08,.55,p.y);gl_FragColor=vec4(mix(b,a,k),1.);}'});
  const sk=new THREE.Mesh(new THREE.SphereGeometry(60,32,20),W.sky);S.add(sk);
  W.hemi=new THREE.HemisphereLight('#fff6e6','#c9a98c',1);S.add(W.hemi);
  const sun=W.sun=new THREE.DirectionalLight('#fff',3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const c=sun.shadow.camera;c.left=-7;c.right=7;c.top=7;c.bottom=-7;c.near=1;c.far=30;sun.shadow.bias=-.0004;sun.shadow.normalBias=.025;sun.shadow.radius=5;S.add(sun,sun.target);
  W.lamp=new THREE.PointLight('#ffb45e',0,9,1.6);W.lamp.position.set(-1.2,2.3,-.6);S.add(W.lamp);
  // tanah + jalan
  const gr=mesh(new THREE.CircleGeometry(58,48),mat('#8ccf73',{roughness:1}),[0,-.34,0],[-Math.PI/2,0,0]);S.add(gr);
  S.add(rbox(60,.06,3.4,mat('#6b7080',{roughness:1}),[0,-.32,8.6],.02));for(let i=-9;i<10;i++)S.add(rbox(1.3,.02,.12,'#fff',[i*3,-.28,8.6],.01));
  const R=rnd(5);for(let i=0;i<16;i++){const a=-2.7+i*.36+R()*.2,d=12+R()*9,x=Math.sin(a)*d*1.1,z=-Math.abs(Math.cos(a)*d)-3;const h=1.2+R();const g=grp(cyl(.14,.2,h,'#8a5a3a',[0,h/2,0]),ball(.95,mat('#58b05c',{roughness:.95}),[0,h+.5,0],[1,1.05,1]),ball(.65,mat('#6cc26a',{roughness:.95}),[.55,h+.15,.25]));g.position.set(x,-.34,z);g.scale.setScalar(1+R()*.7);S.add(g)}
  for(const[x,z,k,col]of[[-9.5,-7,1,'#ffd9a0'],[9.8,-7.5,1.15,'#bfe3ff'],[-13,-3,1.05,'#ffc4b3']]){const h=grp(rbox(3.4,2.4,3,col,[0,1.2,0]),mesh(new THREE.ConeGeometry(2.95,1.4,4),'#c9543a',[0,3.05,0],[0,Math.PI/4,0]),rbox(.8,1.4,.1,'#8a5a3a',[-.7,.7,1.52]),rbox(.9,.8,.1,'#fff',[.8,1.4,1.52]));h.position.set(x,-.34,z);h.scale.setScalar(k);S.add(h)}
  // lantai warung
  const ft=tex(1024,1024,(x)=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=(i+j)%2?'#f6e3c8':'#fff6e8';x.fillRect(i*128,j*128,128,128)}x.strokeStyle='rgba(150,110,80,.22)';x.lineWidth=3;for(let i=0;i<=8;i++){x.beginPath();x.moveTo(i*128,0);x.lineTo(i*128,1024);x.moveTo(0,i*128);x.lineTo(1024,i*128);x.stroke()}});ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(2,1.5);
  S.add(rbox(10.4,.34,7.9,C.navy,[0,-.171,.35],.06));const fl=mesh(new THREE.PlaneGeometry(10.1,7.6),new THREE.MeshStandardMaterial({map:ft,roughness:.42}),[0,.002,.35],[-Math.PI/2,0,0]);S.add(fl);
  // dinding
  const cream=mat('#fff1dd',{roughness:.9});
  S.add(rbox(10.4,3.9,.2,cream,[0,1.95,-3.5],.03),rbox(10.2,1.05,.06,C.navy,[0,.55,-3.38],.02),rbox(10.3,.07,.1,C.orange,[0,1.1,-3.37],.02));
  S.add(rbox(.2,3.9,3.6,cream,[-5.1,1.95,-1.7],.03),rbox(.06,1.05,3.5,C.navy,[-4.98,.55,-1.7],.02),rbox(.1,.07,3.5,C.orange,[-4.97,1.1,-1.7],.02));
  S.add(rbox(.2,3.9,3.6,cream,[5.1,1.95,-1.7],.03),rbox(.06,1.05,3.5,C.navy,[4.98,.55,-1.7],.02));
  for(const x of[-5.05,5.05])S.add(cyl(.09,.09,3.9,C.orange,[x,1.95,.25]));
  // atap genteng (hanya setengah belakang: rumah boneka)
  const rg=new THREE.Group();rg.position.set(0,4.42,-1.9);rg.rotation.x=.3;rg.add(rbox(11.4,.14,4.7,'#b9472c',[0,0,0],.04));const tg=new THREE.CapsuleGeometry(.13,.5,4,10),im=new THREE.InstancedMesh(tg,mat('#e0633d',{roughness:.7}),36*8),m4=new THREE.Matrix4(),q=new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI/2+.08,0,0)),one=new THREE.Vector3(1,1,1);let n=0;const cc=new THREE.Color(),rr2=rnd(9);
  for(let i=0;i<36;i++)for(let j=0;j<8;j++){m4.compose(new THREE.Vector3(-5.6+i*.32,.09,-2.1+j*.6),q,one);im.setMatrixAt(n,m4);im.setColorAt(n,cc.setHSL(.035+rr2()*.012,.68,.5+rr2()*.09));n++}im.castShadow=im.receiveShadow=true;im.material=new THREE.MeshStandardMaterial({color:'#fff',roughness:.7});rg.add(im);S.add(rg);
  // papan nama + tirai garis
  const st=tex(1600,300,(x,w,h)=>{x.fillStyle=C.navy;x.fillRect(0,0,w,h);x.strokeStyle=C.yellow;x.lineWidth=12;rr(x,22,22,w-44,h-44,30);x.stroke();txt(x,'WARUNG GENFI',w/2,212,190,'#fff',{al:'center',f:'Lilita',w:400,st:C.orange,sw:26})});
  W.front=new THREE.Group();S.add(W.front);W.front.add(rbox(6.4,1.22,.16,C.navy,[0,3.72,.52],.06),mesh(new THREE.PlaneGeometry(6.3,1.16),new THREE.MeshStandardMaterial({map:st,roughness:.6}),[0,3.72,.605]));
  for(let i=0;i<26;i++){const g=mesh(new THREE.CapsuleGeometry(.198,.32,4,14),i%2?C.orange:'#fff',[-4.96+i*.397,3.0,.42]);g.scale.z=.16;W.front.add(g)}
  // lampu gantung
  W.bulbs=[];for(const[x,z]of[[-3,-.2],[0,-.2],[3,-.2]]){S.add(cyl(.012,.012,1.2,'#222',[x,3.2,z],[0,0,0],8),mesh(new THREE.ConeGeometry(.24,.2,28,1,true),mat(C.orange,{side:2}),[x,2.62,z]));const b=ball(.1,new THREE.MeshStandardMaterial({color:'#fff3d0',emissive:'#ffc36b',emissiveIntensity:1}),[x,2.52,z]);b.castShadow=false;W.bulbs.push(b);S.add(b)}
  // papan menu, kalender, jam
  const mt=tex(900,620,(x,w,h)=>{x.fillStyle='#2c3d37';x.fillRect(0,0,w,h);txt(x,'MENU',w/2,110,96,C.yellow,{al:'center',f:'Lilita',w:400});[['Soto Ayam','18.000'],['Ayam Bakar','25.000'],['Nasi Goreng','20.000'],['Es Teh','5.000']].forEach(([a,b],i)=>{txt(x,a,60,215+i*105,62,'#fff');txt(x,b,w-60,215+i*105,62,'#ffd9a8',{al:'right'})})});
  S.add(rbox(2.3,1.6,.08,'#a8683c',[-2.6,2.2,-3.36],.04),mesh(new THREE.PlaneGeometry(2.16,1.46),new THREE.MeshStandardMaterial({map:mt,roughness:.9}),[-2.6,2.2,-3.31]));
  W.clock=grp(cyl(.34,.34,.08,'#fff',[0,0,0],[Math.PI/2,0,0]),mesh(new THREE.TorusGeometry(.34,.04,10,40),C.orange,[0,0,.03]));W.clock.position.set(-.35,2.55,-3.33);W.hm=rbox(.03,.17,.02,C.navy,[0,0,0],.01);W.mm=rbox(.022,.25,.02,C.navy,[0,0,0],.01);W.clock.add(W.hm,W.mm);S.add(W.clock);
  // rak botol
  S.add(rbox(3.2,.08,.4,'#a8683c',[2.6,2.95,-3.2],.02));const bc=['#7a1f1f','#e23b2e','#3f8f4f','#f2b632','#5a2d16'];for(let i=0;i<11;i++){const b=grp(cyl(.075,.085,.3,mat(bc[i%5],{roughness:.2}),[0,.15,0]),cyl(.03,.045,.12,mat(bc[i%5],{roughness:.2}),[0,.36,0]),cyl(.036,.036,.05,'#fff',[0,.44,0]),cyl(.087,.087,.12,'#fff4dd',[0,.14,0]));b.position.set(1.2+i*.28,2.99,-3.2);S.add(b)}
  // meja kasir + etalase
  S.add(rbox(3.7,.92,.75,C.navy,[-1.9,.46,-1.75],.04),rbox(3.86,.09,.92,mat('#c98a52',{roughness:.45}),[-1.9,.965,-1.75],.03),rbox(3.72,.1,.02,C.orange,[-1.9,.2,-1.365],.005));
  for(let i=0;i<9;i++)S.add(rbox(.3,.3,.02,i%2?C.orange:"#f0dfc4",[-3.42+i*.38,.62,-1.375],.01,[0,0,Math.PI/4]));
  const glass=new THREE.MeshStandardMaterial({color:'#dff4ff',transparent:true,opacity:.13,roughness:.05,depthWrite:false});
  const et=new THREE.Group();et.position.set(...ETA);const gb=mesh(new THREE.BoxGeometry(1.5,.62,.6),glass,[0,.33,0]);gb.castShadow=false;et.add(gb,rbox(1.56,.05,.66,C.orange,[0,.66,0],.015),rbox(1.56,.04,.66,'#fff',[0,.01,0],.01));for(const[a,b]of[[-.76,.31],[.76,.31],[-.76,-.31],[.76,-.31]])et.add(cyl(.018,.018,.64,'#eee',[a,.33,b],[0,0,0],8));
  // baki: ayam bakar, telur, tempe
  const steel=mat('#d8dde4',{metalness:.75,roughness:.28});const tray=x=>rbox(.44,.06,.48,steel,[x,.06,0],.02);et.add(tray(-.49),tray(0),tray(.49));
  W.chick=[];const chick=()=>{const b=mat('#b8541f',{roughness:.35});return grp(ball(.1,b,[0,0,0],[1.25,.75,1]),caps(.032,.1,mat('#f3d9b5'),[.13,.0,.03],[0,.3,Math.PI/2]),ball(.028,mat('#f3d9b5'),[.21,.0,.05]),rbox(.13,.012,.02,'#5a2410',[-.02,.074,.03],.004,[0,.5,0]),rbox(.13,.012,.02,'#5a2410',[-.02,.074,-.03],.004,[0,.5,0]))};W.mkChick=chick;
  [[-.08,-.1],[.04,.03],[-.07,.13]].forEach(([a,b],i)=>{const g=chick();g.position.set(a,.13,b);g.rotation.y=i*.7;et.add(g);W.chick.push(g)});
  for(const[a,b]of[[-.1,-.12],[.09,-.1],[-.1,.08],[.1,.1]])et.add(ball(.07,mat('#fff7e6'),[a-.49,.13,b],[1,.85,1.2]),ball(.035,'#ffb52e',[a-.49,.18,b],[1,.5,1]));for(let i=0;i<5;i++)et.add(rbox(.16,.045,.3,'#d9a05b',[.35+i*.07,.13,0],.015,[0,0,.5]));
  S.add(et);W.et=et;for(const g of W.chick)g.position.x+=0;
  // tablet kasir
  W.tabTex=tex(1400,980);W.tab=grp(rbox(.92,.68,.05,'#15172a',[0,0,0],.035));const ts=mesh(new THREE.PlaneGeometry(.85,.605),basic({map:W.tabTex,toneMapped:false}),[0,0,.0275]);ts.castShadow=false;W.tab.add(ts,rbox(.14,.3,.06,steel,[0,-.2,-.1],.02,[.5,0,0]));W.tab.position.set(...TAB);W.tab.position.y=1.37;W.tab.rotation.x=-.22;S.add(W.tab);
  // kaleng kerupuk
  for(const[x,z,col]of[[-4.35,-2.6,'#e23b2e'],[4.4,-2.7,'#2f7fd6']]){const g=grp(cyl(.33,.33,.8,mat(col,{roughness:.35}),[0,.4,0]),cyl(.34,.34,.08,steel,[0,.84,0]),rbox(.36,.42,.06,'#fff6df',[0,.42,.31],.05));for(let i=0;i<6;i++)g.add(mesh(new THREE.TorusGeometry(.055,.022,6,14),'#ffdf9c',[-.1+(i%3)*.1,.3+(i>>1)*.1,.35],[0,.2*i,0]));g.position.set(x,0,z);S.add(g)}
  // kompor + panci soto
  S.add(rbox(2.5,.86,.95,mat('#cfd5dd',{metalness:.5,roughness:.35}),[2.35,.43,-2.15],.04),rbox(2.6,.07,1.05,steel,[2.35,.9,-2.15],.02));for(let i=0;i<3;i++)S.add(cyl(.055,.055,.05,C.orange,[1.7+i*.5,.6,-1.66],[Math.PI/2,0,0]));
  const pot=new THREE.Group();pot.position.set(POT[0],.95,POT[2]);const pm=mat('#e4e8ee',{metalness:.85,roughness:.22,side:2});pot.add(mesh(new THREE.CylinderGeometry(.6,.57,.6,48,1,true),pm,[0,.32,0]),mesh(new THREE.TorusGeometry(.6,.028,12,60),pm,[0,.62,0],[Math.PI/2,0,0]),cyl(.57,.57,.02,pm,[0,.02,0]));for(const s of[-1,1])pot.add(mesh(new THREE.TorusGeometry(.12,.028,10,20,Math.PI),pm,[s*.6,.46,0],[0,0,-s*Math.PI/2]));
  W.soup=mesh(new THREE.CircleGeometry(.585,64),new THREE.MeshStandardMaterial({color:'#f0a81c',roughness:.12,metalness:0,emissive:'#7a3c00',emissiveIntensity:.25}),[0,.555,0],[-Math.PI/2,0,0]);pot.add(W.soup);
  const r3=rnd(3);for(let i=0;i<26;i++){const a=r3()*6.28,d=.12+r3()*.41,x=Math.cos(a)*d,z=Math.sin(a)*d;pot.add(i%3?mesh(new THREE.TorusGeometry(.022+r3()*.012,.008,6,14),'#5fb548',[x,.56,z],[Math.PI/2,0,0]):i%2?ball(.05,mat('#f7e2bd'),[x,.545,z],[1.5,.5,.8]):mesh(new THREE.CircleGeometry(.03+r3()*.03,20),mat('#ffd35c',{roughness:.05}),[x,.558,z],[-Math.PI/2,0,0]))}
  W.rings=[0,1,2].map(()=>{const m=mesh(new THREE.TorusGeometry(1,.02,8,60),new THREE.MeshStandardMaterial({color:'#ffd66b',transparent:true,roughness:.1}),[0,.565,.12],[Math.PI/2,0,0]);m.castShadow=false;pot.add(m);return m});
  W.drops=[];const r4=rnd(8);for(let i=0;i<84;i++){const m=ball(.012+r4()*r4()*.045,mat('#f7b52c',{roughness:.1}),[0,0,0]);m.userData={a:r4()*6.28,v:.5+r4()*1.1,u:1.7+r4()*2.0};pot.add(m);W.drops.push(m)}
  S.add(pot);W.pot=pot;const pot2=grp(cyl(.4,.38,.42,mat('#3c4258',{roughness:.4}),[0,.2,0]),cyl(.41,.41,.04,steel,[0,.42,0]),ball(.05,C.orange,[0,.48,0]));pot2.position.set(3.05,.95,-2.15);S.add(pot2);
  // uap
  const pt=tex(128,128,x=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128)});W.steam=[];for(let i=0;i<10;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:pt,transparent:true,depthWrite:false,opacity:.3}));S.add(s);W.steam.push(s)}
  // kertas pesanan
  W.slipTex=(wet,no='MEJA 3',it=['1 Ayam Bakar','1 Es Teh','','Nggak pedes'])=>tex(420,560,(x,w,h)=>{x.fillStyle=wet?'#f3cf83':'#f6f1e2';x.fillRect(0,0,w,h);x.strokeStyle=wet?'rgba(140,90,20,.25)':'rgba(70,120,200,.28)';x.lineWidth=3;for(let i=1;i<8;i++){x.beginPath();x.moveTo(0,90+i*58);x.lineTo(w,90+i*58);x.stroke()}
    const ink=wet?'rgba(35,40,78,.75)':C.navy;if(wet)x.filter='blur(1.6px)';txt(x,no,w/2,92,84,wet?'rgba(200,60,20,.8)':C.orange,{al:'center',f:'Lilita',w:400});it.forEach((s,i)=>txt(x,s,34,192+i*92,56,ink,{w:700}));if(wet){x.filter='blur(14px)';x.fillStyle='rgba(35,40,78,.22)';for(let i=0;i<7;i++){x.beginPath();x.ellipse(60+i*52,200+(i*137)%300,46,24,i,0,7);x.fill()}x.filter='none';x.fillStyle='rgba(190,110,10,.35)';x.beginPath();x.arc(300,430,110,0,7);x.fill()}});
  const sg=()=>{const g=new THREE.PlaneGeometry(.42,.56,10,14),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getY(i)*7+p.getX(i)*3)*.022);g.computeVertexNormals();return g};
  const dry=new THREE.MeshStandardMaterial({map:W.slipTex(false),side:2,roughness:.9}),wetm=new THREE.MeshStandardMaterial({map:W.slipTex(true),side:2,roughness:.35});
  W.slip=mesh(sg(),dry);W.slipWet=mesh(sg(),wetm);S.add(W.slip,W.slipWet);W.rail=new THREE.Group();W.rail.add(cyl(.012,.012,2.6,mat('#8a5a3a'),[1.8,2.86,-1.95],[0,0,Math.PI/2],8));for(const[x,r,n,it]of[[1.02,.04,'MEJA 1',['2 Nasi Goreng']],[2.62,-.05,'MEJA 5',['1 Soto Ayam','1 Es Teh']]]){const m=mesh(sg(),new THREE.MeshStandardMaterial({map:W.slipTex(false,n,it),side:2,roughness:.9}),[x,2.58,-1.95],[0,0,r]);m.scale.setScalar(.95);W.rail.add(m)}for(const x of[1.02,1.86,2.62])W.rail.add(rbox(.06,.13,.05,'#e23b2e',[x,2.86,-1.94],.012));S.add(W.rail);W.fly=[];for(let i=0;i<14;i++){const m=mesh(sg(),dry);S.add(m);W.fly.push(m)}
  // tumpukan nota malam
  const NT=tex(180,240,x=>{x.fillStyle='#efe7d6';x.fillRect(0,0,180,240);x.fillStyle=C.orange;x.fillRect(16,18,90,22);x.fillStyle='#5a6080';for(let i=0;i<6;i++)x.fillRect(16,62+i*27,90+(i*37)%50,9);x.fillRect(120,214,46,14)}),NM=new THREE.MeshStandardMaterial({map:NT,roughness:.9});W.pile=new THREE.Group();const rp=rnd(21);for(let i=0;i<70;i++){const m=mesh(new THREE.BoxGeometry(.3,.008,.4),NM,[(rp()-.5)*.14+(i%3-1)*.36,.01+Math.floor(i/3)*.0135,(rp()-.5)*.1],[0,(rp()-.5)*.9,0]);m.userData.h=m.position.clone();m.userData.r=[rp(),rp(),rp()];W.pile.add(m)}W.pile.position.set(-2.0,1.02,-1.45);S.add(W.pile);
  // meja, kursi, QR
  W.tables=T.map(([x,z],i)=>{const g=new THREE.Group();g.position.set(x,0,z);const ct=tex(512,512,(c)=>{for(let a=0;a<12;a++)for(let b=0;b<12;b++){c.fillStyle=(a+b)%2?'#fff':(i%2?'#ffc27d':'#ff9d5c');c.fillRect(a*43,b*43,43,43)}});
    g.add(cyl(.6,.6,.05,'#b9773f',[0,.66,0],[0,0,0],48),mesh(new THREE.CircleGeometry(.56,48),new THREE.MeshStandardMaterial({map:ct,roughness:.8}),[0,.687,0],[-Math.PI/2,0,0]),cyl(.055,.075,.62,C.navy,[0,.33,0]),cyl(.3,.33,.04,C.navy,[0,.03,0]));
    for(const s of[-1,1]){const k=grp(cyl(.23,.23,.07,s>0?C.orange:'#ffb03b',[0,.4,0]),cyl(.19,.25,.36,C.navy,[0,.19,0]));k.position.set(s*.92,0,.05);g.add(k)}
    const bot=(col,a,b)=>grp(cyl(.045,.05,.2,mat(col,{roughness:.25}),[a,.79,b]),mesh(new THREE.ConeGeometry(.035,.09,12),mat(col,{roughness:.25}),[a,.93,b]));g.add(bot('#e23b2e',-.12,-.33),bot('#4a1d10',.02,-.38));
    const st=new THREE.Group(),qt=qrTex(qr,'SCAN MENU','MEJA '+(i+1));const pl=mesh(new THREE.PlaneGeometry(.36,.478),new THREE.MeshStandardMaterial({map:qt,transparent:true,roughness:.4}),[0,.28,.016]);st.add(rbox(.38,.5,.024,'#fff',[0,.28,0],.03),pl,rbox(.4,.04,.18,C.navy,[0,.02,0],.015));st.position.set(.27,.69,-.02);st.rotation.x=0;g.add(st);
    const bowl=grp(mesh(new THREE.SphereGeometry(.2,30,14,0,6.3,Math.PI/2,Math.PI/2),mat('#fff',{side:2,roughness:.2}),[0,.2,0]),mesh(new THREE.CircleGeometry(.185,30),mat('#f0a81c',{roughness:.15}),[0,.17,0],[-Math.PI/2,0,0]),ball(.06,mat('#fff7e6'),[.05,.18,.03],[1,.6,1]),mesh(new THREE.TorusGeometry(.198,.012,8,40),C.orange,[0,.2,0],[Math.PI/2,0,0]),ball(.03,'#5fb548',[-.06,.18,.05],[1,.4,1]));bowl.position.set(-.27,.67,.18);g.add(bowl);
    const gl=grp(cyl(.065,.05,.2,mat('#c4681c',{transparent:true,opacity:.85,roughness:.05}),[0,.1,0]),rbox(.05,.05,.05,'#fff',[.01,.19,0],.01));gl.position.set(-.02,.69,.3);g.add(gl);S.add(g);return{g,st,bowl,gl}});
  // paket data terang (pesanan terbang)
  W.packet=grp(rbox(.34,.24,.05,new THREE.MeshBasicMaterial({color:'#fff'}),[0,0,0],.04));const pk=mesh(new THREE.PlaneGeometry(.32,.22),basic({map:tex(320,220,(x,w,h)=>{x.fillStyle=C.orange;x.fillRect(0,0,w,h);txt(x,'MEJA 3',w/2,140,84,'#fff',{al:'center',f:'Lilita',w:400})})}),[0,0,.027]);W.packet.add(pk);S.add(W.packet);W.trail=[];for(let i=0;i<22;i++){const b=ball(.06,new THREE.MeshBasicMaterial({color:i%2?'#ffb45e':'#ff7a26',transparent:true}),[0,0,0]);b.castShadow=false;S.add(b);W.trail.push(b)}
  // gedung restoran besar
  const bt=tex(512,1536,(x,w,h)=>{x.fillStyle='#39406f';x.fillRect(0,0,w,h);for(let j=0;j<18;j++)for(let i=0;i<5;i++){x.fillStyle=(i*7+j*3)%5?'#ffe7a3':'#6a74ad';rr(x,38+i*92,220+j*72,66,46,6);x.fill()}x.fillStyle=C.orange;x.fillRect(0,0,w,170);txt(x,'RESTO',w/2,82,84,'#fff',{al:'center',f:'Lilita',w:400});txt(x,'BESAR',w/2,154,78,C.yellow,{al:'center',f:'Lilita',w:400})});
  W.tower=grp(rbox(4,12,3,'#39406f',[0,6,0],.08),mesh(new THREE.PlaneGeometry(3.95,11.9),new THREE.MeshStandardMaterial({map:bt,roughness:.6}),[0,6,1.52]),rbox(4.4,.3,3.4,C.orange,[0,12.1,0],.08),rbox(2.2,.2,1,C.orange,[0,1.5,1.9],.05));W.tower.position.set(8.6,-.34,-1.2);S.add(W.tower);
  W.puff=[];for(let i=0;i<14;i++){const m=ball(.5,mat('#f3e8d6',{roughness:1}),[0,0,0]);S.add(m);W.puff.push(m)}
  const A=(a,b,p)=>new THREE.Color(a).lerp(new THREE.Color(b),p);
  W.mood=(night=0,gold=0)=>{W.sky.uniforms.a.value.copy(A('#4fb4f5','#0e1230',night)).lerp(new THREE.Color('#f79a5b'),gold);W.sky.uniforms.b.value.copy(A('#dff3ff','#2b2f63',night)).lerp(new THREE.Color('#ffe3b0'),gold);
    sun.color.copy(A('#fff3df','#7f93ff',night)).lerp(new THREE.Color('#ffb469'),gold);sun.intensity=lerp(lerp(2.7,.45,night),2.75,gold);sun.position.set(lerp(-4,-6.5,gold),lerp(9,5,gold),lerp(7.5,6,gold));W.hemi.intensity=lerp(lerp(1.0,.6,night),.8,gold);W.hemi.color.copy(A('#fff6e6','#6f7fd8',night));S.environmentIntensity=lerp(.3,.14,night);W.lamp.intensity=lerp(gold*2,5.5,night);W.bulbs.forEach(b=>b.material.emissiveIntensity=lerp(.6+gold*.6,2.2,night))};
  return W}
