import {THREE,C,mat,mesh,ball,caps,rbox,cyl,grp,tex,lerp,clamp} from './util.js';
const V=THREE.Vector3;
// titik di permukaan kepala (yaw kanan+, pitch atas+)
// arah dihitung terhadap kepala. Jangan pakai o.lookAt(): itu koordinat dunia, mata jadi miring kalau tokohnya jauh dari titik 0
const _m=new THREE.Matrix4(),_p=new V(),_up=new V(0,1,0);
function onHead(o,yaw,pitch,r=1){const R=[.42*r,.39*r,.4*r];const d=new V(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch));o.position.set(d.x*R[0],d.y*R[1],d.z*R[2]);o.quaternion.setFromRotationMatrix(_m.lookAt(_p.copy(d).multiplyScalar(9),o.position,_up));return o}
const prof=[[0,.40],[.2,.40],[.262,.44],[.27,.54],[.25,.68],[.215,.80],[.15,.88],[.06,.915],[0,.92]];
const lathe=(k,m,a=0,l=Math.PI*2,p=prof)=>mesh(new THREE.LatheGeometry(p.map(([x,y])=>new THREE.Vector2(x*k,y)),40,a,l),m);
export function makeChar(o={}){
  const skin=mat(o.skin||'#f1bd92',{roughness:.55}),hair=mat(o.hair||'#2b1d18',{roughness:.45}),top=mat(o.top||C.navy),pants=mat(o.pants||'#33384f'),shoe=mat(o.shoe||'#ffffff');
  let tuft=null;const root=new THREE.Group(),body=new THREE.Group();root.add(body);
  const legs=[-1,1].map(s=>{const g=new THREE.Group();g.position.set(s*.115,.44,0);g.add(caps(.095,.16,pants,[0,-.15,0]),rbox(.17,.11,.27,shoe,[0,-.375,.04],.05));body.add(g);return g});
  const t=lathe(1,top);t.scale.z=.86;body.add(t);
  if(o.apron){const a=lathe(1.055,mat(o.apron),-1.25,2.5,[[.262,.42],[.27,.54],[.25,.68],[.232,.74]]);a.material=mat(o.apron,{side:THREE.DoubleSide});a.scale.z=.9;body.add(a);
    const lt=tex(128,128,(x)=>{x.fillStyle='#fff';for(const[dx,dy]of[[18,58],[52,24]]){x.save();x.translate(dx,dy);x.beginPath();x.moveTo(4,0);x.lineTo(54,0);x.lineTo(54,50);x.lineTo(38,50);x.lineTo(38,16);x.lineTo(4,16);x.closePath();x.fill();x.restore()}});
    const l=mesh(new THREE.PlaneGeometry(.17,.17),new THREE.MeshStandardMaterial({map:lt,transparent:true,roughness:.7}),[0,.63,.245],[-.13,0,0]);l.castShadow=false;body.add(l);
    for(const s of[-1,1])body.add(mesh(new THREE.TorusGeometry(.2,.016,8,20,1.5),o.apron,[s*.02,.74,.02],[0,s>0?-.2:Math.PI+.2,.6]));}
  if(o.stripe)for(const y of[.5,.6,.7])body.add((()=>{const m=mesh(new THREE.TorusGeometry(y>.65?.247:.268,.014,8,40),o.stripe,[0,y,0],[Math.PI/2,0,0]);m.scale.y=.87;return m})());
  const arms=[-1,1].map(s=>{const g=new THREE.Group();g.position.set(s*.235,.83,0);const el=new THREE.Group();el.position.y=-.2;g.add(ball(.088,top,[0,0,0]),caps(.075,.14,o.short?skin:top,[0,-.1,0]),el);
    el.add(caps(.067,.11,o.short||o.half?skin:top,[0,-.08,0]),ball(.085,skin,[0,-.19,0],[1,1.05,.9]),ball(.036,skin,[-s*.06,-.17,.045]));const hand=new THREE.Group();hand.position.y=-.21;el.add(hand);body.add(g);return{g,el,hand}});
  const head=new THREE.Group();head.position.y=.9;body.add(head);const H=new THREE.Group();H.position.y=.35;head.add(H);
  H.add(ball(1,skin,[0,0,0],[.42,.39,.4]));
  const dark=mat('#17131c',{roughness:.18}),white=new THREE.MeshBasicMaterial({color:'#ffffff'});
  const eyes=[-1,1].map(s=>{const g=new THREE.Group();const e=ball(1,dark,[0,0,0],[.054,.078,.026]);const h=ball(.02,white,[s*.0+.014,.03,.022]),h2=ball(.009,white,[-.018,-.03,.022]);const lid=mesh(new THREE.TorusGeometry(.05,.0115,8,20,2.3),dark,[0,.03,.012],[0,0,Math.PI+.42]);[e,h,h2,lid].forEach(m=>m.castShadow=false);g.add(e,h,h2,lid);g.userData={e,h,h2,lid};onHead(g,s*.37,-.04);H.add(g);return g});
  const brows=[-1,1].map(s=>{const g=new THREE.Group();const b=caps(.017,.085,o.hijab||o.grey?'#4a342b':hair,[0,0,0],[0,0,Math.PI/2]);b.castShadow=false;g.add(b);onHead(g,s*.37,.27,1.0);H.add(g);return g});
  const cheeks=[-1,1].map(s=>{const m=mesh(new THREE.CircleGeometry(.058,24),new THREE.MeshBasicMaterial({color:'#ff6f61',transparent:true,opacity:.35,depthWrite:false}));m.castShadow=m.receiveShadow=false;onHead(m,s*.62,-.27,1.012);H.add(m);return m});
  H.add(onHead(ball(.026,skin,[0,0,0]),0,-.14,1.02));
  for(const s of[-1,1])if(!o.hijab)H.add(ball(.075,skin,[s*.41,-.03,-.01],[.6,1,.8]));
  const mm=mat('#5b1a1f',{roughness:.5}),M={};
  M.smile=mesh(new THREE.TorusGeometry(.062,.0125,8,20,2.2),mm,[0,.05,0],[0,0,Math.PI+.47]);
  M.sad=mesh(new THREE.TorusGeometry(.05,.0125,8,20,2.1),mm,[0,-.05,0],[0,0,.52]);
  M.flat=caps(.0125,.07,mm,[0,0,0],[0,0,Math.PI/2]);
  M.O=ball(1,mm,[0,-.01,0],[.042,.055,.018]);
  M.grin=grp(mesh((()=>{const g=new THREE.CircleGeometry(.082,28,Math.PI,Math.PI);return g})(),new THREE.MeshBasicMaterial({color:'#5b1a1f'}),[0,.03,.008]),mesh(new THREE.CircleGeometry(.042,20),new THREE.MeshBasicMaterial({color:'#ff7d73'}),[0,-.022,.01]).scale.set(1,.55,1)&&mesh(new THREE.PlaneGeometry(.125,.02),new THREE.MeshBasicMaterial({color:'#fff'}),[0,.02,.012]));
  const mg=new THREE.Group();Object.values(M).forEach(m=>{m.traverse(k=>k.castShadow=false);mg.add(m)});onHead(mg,0,-.34,1.005);H.add(mg);
  const sweat=ball(.03,mat('#6cc8ff',{roughness:.1}),[.3,.22,.27],[.8,1.3,.8]);H.add(sweat);
  // rambut / penutup kepala
  if(o.hijab){const hm=mat(o.hijab,{roughness:.8});H.add(ball(1,hm,[0,.015,-.105],[.485,.47,.44]));const cape=mesh(new THREE.LatheGeometry([[.14,.99],[.27,.93],[.33,.8],[.335,.68],[.31,.67]].map(a=>new THREE.Vector2(...a)),36),mat(o.hijab,{roughness:.8,side:THREE.DoubleSide}));cape.scale.z=.92;body.add(cape);H.add(ball(.17,hm,[0,-.36,.12],[1.25,.6,1.1]))}
  else{const sh=mesh(new THREE.SphereGeometry(1,36,24,0,Math.PI*2,0,1.72),hair);sh.scale.set(.452,.43,.44);sh.position.set(0,.03,-.03);sh.rotation.x=-.66;H.add(sh);
    if(o.fringe!==false&&!o.peci&&!o.cap){[[-.66,.72,.5],[-.36,.7,.32],[-.05,.74,.08],[.26,.69,-.25],[.56,.72,-.45],[.86,.58,-.6],[-.92,.55,.6]].forEach(([y,p,r])=>{const g=new THREE.Group();const c=mesh(new THREE.ConeGeometry(.098,.2,14),hair,[0,-.05,.012],[Math.PI+.12,0,0]);c.scale.z=.55;g.add(c);onHead(g,y,p,1.04);g.rotateZ(r);H.add(g)})}
    const TF=new THREE.Group();TF.position.set(0,.38,-.02);H.add(TF);
    if(o.tuft){const cv=new THREE.CatmullRomCurve3([[0,.38,-.02],[.02,.5,-.04],[.1,.56,-.01],[.15,.5,.02]].map(a=>new V(...a)));TF.add(mesh(new THREE.TubeGeometry(cv,20,.03,10),hair,[0,-.38,.02]),ball(.03,hair,[.15,.12,.04]));tuft=TF;for(const[a,b,c]of[[-.2,.38,-.05],[.2,.39,-.1],[0,.42,-.12]])H.add(ball(.13,hair,[a,b-.05,c],[1.2,.6,1.2]))}
    if(o.bun)H.add(ball(.17,hair,[0,.44,-.16]),mesh(new THREE.TorusGeometry(.1,.03,8,20),o.bun,[0,.35,-.12],[1.2,0,0]));
    if(o.peci){const p=mesh(new THREE.CylinderGeometry(.37,.462,.3,40),mat('#16161d',{roughness:.85}),[0,.31,-.04],[-.14,0,0]);H.add(p)}
    if(o.cap){const cp=mesh(new THREE.SphereGeometry(1,32,16,0,Math.PI*2,0,1.45),o.cap);cp.scale.set(.47,.42,.46);cp.position.set(0,.07,-.02);cp.rotation.x=-.18;const br=cyl(.27,.27,.03,o.cap,[0,.16,.38],[.2,0,0]);br.scale.z=.75;H.add(cp,br,ball(.035,o.cap,[0,.49,-.08]))}}
  if(o.kumis)for(const s of[-1,1]){const k=caps(.024,.055,'#2a2226',[s*.045,.052,.01],[0,0,Math.PI/2+s*.3]);k.castShadow=false;mg.add(k)}
  if(o.scale)root.scale.setScalar(o.scale);
  const P={x:0,y:0,z:0,ry:0,bob:0,lean:0,roll:0,aL:[0,.12,-.15],aR:[0,.12,-.15],lL:0,lR:0,hx:0,hy:0,hz:0,brow:0,browY:0,mouth:'smile',ms:1,eye:1,look:[0,0],sway:0,mp:1,sweat:0,red:0,sq:0,vis:true};
  const seed=(o.seed||1)*1.37;
  return{root,head,arms,body,set(q={},t=0){const p={...P,...q};root.visible=p.vis;if(!p.vis)return;root.position.set(p.x,p.y,p.z);root.rotation.set(0,p.ry,0);body.position.y=p.bob;body.rotation.set(p.lean,0,p.roll);body.scale.set(1+p.sq*.5,1-p.sq,1+p.sq*.5);
    [p.aL,p.aR].forEach((a,i)=>{const s=i?1:-1;arms[i].g.rotation.set(a[0],a[3]||0,s*a[1]);arms[i].el.rotation.set(a[2],0,0)});
    legs[0].rotation.x=p.lL;legs[1].rotation.x=p.lR;head.rotation.set(p.hx-p.look[1]*.1,p.hy+p.look[0]*.16,p.hz);
    // mata: tempatnya tetap di muka. Yang bergerak cuma kepala & kilau; menutup = garis lengkung, bukan mata gepeng
    const bl=(t+seed*2.3)%(3.3+seed%1),bk=p.wide||bl>.15?1:Math.abs(bl/.15*2-1),op=clamp(p.eye,0,1)*bk,tutup=op<.42;
    eyes.forEach((g,i)=>{const s=i?1:-1,u=g.userData,v=lerp(.62,1,clamp((op-.42)/.58));onHead(g,s*.37+p.look[0]*.03,-.04+p.look[1]*.02);u.lid.visible=tutup;u.e.visible=u.h.visible=u.h2.visible=!tutup;u.e.scale.set(.054,.078*v,.026);u.h.position.set(.014+p.look[0]*.012,(.03+p.look[1]*.012)*v,.022);u.h2.position.set(-.018+p.look[0]*.008,(-.03+p.look[1]*.01)*v,.022)});
    brows.forEach((b,i)=>{const s=i?1:-1;onHead(b,s*.37,.27+p.browY,1.0);b.rotateZ(s*p.brow)});
    cheeks.forEach(c=>{c.material.opacity=.33+p.red*.5});
    for(const k in M)M[k].visible=k===p.mouth;mg.scale.set(p.ms,p.ms*p.mp,p.ms);if(tuft)tuft.rotation.set(p.sway*.4,0,p.sway);
    sweat.visible=p.sweat>0;sweat.position.y=.24-((t*1.4)%1)*.2;sweat.scale.set(.8*p.sweat,1.3*p.sweat,.8*p.sweat);
  }}}
export const walk=(t,v=1.6,k=1)=>{const s=Math.sin(t*v*Math.PI*2)*k;return{lL:s*.75,lR:-s*.75,aL:[-s*.8,.14,-.5],aR:[s*.8,.14,-.5],bob:Math.abs(Math.cos(t*v*Math.PI*2))*.045*k,roll:s*.035}};
export const SIT={y:.0,bob:-.02,lL:-1.5,lR:-1.5};
