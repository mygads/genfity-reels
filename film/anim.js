// Alat animasi: pose-ke-pose (ancang-ancang, lepas, redam), jalan yang kakinya tidak meluncur, kamera halus.
import {clamp,lerp,prog} from './util.js';
const TAU=Math.PI*2;
export const mj=p=>{p=clamp(p);return p*p*p*(p*(p*6-15)+10)};              // minimum-jerk: gerak manusia
export const sm=(t,a,b)=>mj(prog(t,a,b));
const settle=q=>q<=0?0:1-Math.exp(-7.6*q)*(Math.cos(6.2*q)+1.226*Math.sin(6.2*q));  // lewat sedikit lalu diam
// ancang-ancang 0,12 dtk ke arah berlawanan, lalu lepas
const swing=(q,f=1)=>q<=-.12?0:q<0?-.07*Math.sin(Math.PI*(q+.12)/.12):settle(q*f);
const mixv=(a,b,p)=>Array.isArray(a)?a.map((v,i)=>lerp(v,(b[i]??0),p)):lerp(a,b,p);
const DEF={bob:0,lean:0,roll:0,aL:[.02,.12,-.18,0],aR:[.02,.12,-.18,0],lL:0,lR:0,hx:0,hy:0,hz:0,brow:0,browY:0,ms:1,eye:1,look:[0,0],sweat:0,red:0,x:0,y:0,z:0,ry:0,sq:0};
const N4=a=>[a[0],a[1],a[2],a[3]||0];
const full=(p,base)=>{const r={...DEF,...base,...p};r.aL=N4(r.aL);r.aR=N4(r.aR);return r};
// acts(t, dasar, [[detik, pose, cepat?], ...]) tiap pose mewarisi pose dasar
export function acts(t,base,keys,seed=1){
  let cur=full(keys[0][1],base),mouth=cur.mouth||'smile',tm=-9,wide=cur.wide,sway=0;
  for(let i=1;i<keys.length;i++){const[k,p,f=1]=keys[i],nx=full(p,base),q=t-k;if(q<=-.12)break;
    // kepala mendahului badan, tangan menyusul: gerak berlapis
    const s=swing(q,f),sh=swing(q+.05,f),sa=swing(q-.04,f);for(const n in DEF){const w=n[0]==='h'||n==='look'||n.startsWith('brow')?sh:n==='aL'||n==='aR'?sa:n==='eye'||n==='red'||n==='sweat'?clamp(sh):s;cur[n]=mixv(cur[n],nx[n],w)}
    sway+=Math.exp(-Math.max(0,q)*5)*Math.sin(Math.max(0,q)*17)*.22*(q>0);if(q>.02){if((nx.mouth||'smile')!==mouth)tm=k+.02;mouth=nx.mouth||'smile';wide=nx.wide}}
  return{...live(cur,t,seed),mouth,wide,mp:1-.7*Math.exp(-Math.max(0,t-tm)*16),sway:sway+Math.sin(t*1.7+seed)*.025}}
// napas & perpindahan berat badan: pelan, kecil, beda tiap orang
export function live(p,t,s=1){const b=Math.sin(t*TAU*.42+s*1.7),c=Math.sin(t*TAU*.17+s*2.9),d=Math.sin(t*TAU*.26+s*4.1);
  const A=(a,k)=>{const v=N4(a||DEF.aL);return[v[0]+d*.025*k,v[1]+b*.018,v[2]-b*.03,v[3]]};
  return{...p,bob:(p.bob||0)+b*.007,roll:(p.roll||0)+c*.012,hy:(p.hy||0)+c*.045,hx:(p.hx||0)-b*.014,hz:(p.hz||0)-c*.016,aL:A(p.aL,1),aR:A(p.aR,-1)}}
// jalan: fase langkah = jarak tempuh / panjang langkah, jadi telapak tidak licin
const STRIDE=.98;
export function path(t,pts,o={}){let dist=0,x=pts[0][1],z=pts[0][2],ry=null,k=0;
  for(let i=1;i<pts.length;i++){const[a,xa,za]=pts[i-1],[b,xb,zb]=pts[i];const L=Math.hypot(xb-xa,zb-za);if(t<a)break;const p=prog(t,a,b),e=mj(p),h=Math.atan2(xb-xa,zb-za);
    x=lerp(xa,xb,e);z=lerp(za,zb,e);dist+=L*e;if(L>.01){ry=ry===null?lerp(o.ry0??h,h,sm(t,a-.02,a+.24)):lerp(ry,h,sm(t,a-.02,a+.24))}const v=30*p*p*(1-p)*(1-p)*L/(b-a);k=L>.01&&t<=b?clamp(v/1.1):0}
  const f=dist/STRIDE*TAU,s=Math.sin(f),end=pts[pts.length-1][0];if(o.ry1!==undefined)ry=lerp(ry??0,o.ry1,sm(t,end-.2,end+.18));
  return{x,z,ry:ry??o.ry0??0,lL:s*.62*k,lR:-s*.62*k,aL:[-s*.55*k,.14,-.25-.3*k],aR:[s*.55*k,.14,-.25-.3*k],bob:Math.abs(Math.cos(f))*.04*k,roll:Math.sin(f)*.045*k,lean:.07*k,hz:-Math.sin(f)*.035*k,hx:-.03*k,sway:Math.sin(f*2)*.08*k,k}}
