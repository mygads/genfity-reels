import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { THREE };
export const C={navy:'#23284e',deep:'#181b33',orange:'#ed6211',or2:'#f4923e',yellow:'#ffc93c',cream:'#fff1dc',green:'#10b981',purple:'#7c3aed',red:'#ef4444'};
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const lerp=(a,b,p)=>a+(b-a)*p;
export const prog=(t,a,b)=>clamp((t-a)/(b-a));
export const io=p=>p<.5?4*p*p*p:1-(-2*p+2)**3/2;
export const out=p=>1-(1-p)**3;
export const inn=p=>p*p*p;
export const ease=(t,a,b)=>io(prog(t,a,b));
export const spring=(t,f=2.6,d=6)=>t<=0?0:1-Math.exp(-d*t)*Math.cos(2*Math.PI*f*t);
export const mix3=(a,b,p)=>a.map((v,i)=>lerp(v,b[i],p));
export const rnd=s=>{let a=s*7919+13;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const mc=new Map();
export function mat(color,o={}){const k=color+JSON.stringify(o);if(!mc.has(k))mc.set(k,new THREE.MeshStandardMaterial({color,roughness:.62,metalness:0,...o}));return mc.get(k)}
export function mesh(g,m,p=[0,0,0],r=[0,0,0]){const x=new THREE.Mesh(g,typeof m==='string'?mat(m):m);x.position.set(...p);x.rotation.set(...r);x.castShadow=x.receiveShadow=true;return x}
export const rbox=(w,h,d,m,p,r=.04,rot)=>mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.01,h/2.01,d/2.01)),m,p,rot);
export const cyl=(a,b,h,m,p,rot,s=32)=>mesh(new THREE.CylinderGeometry(a,b,h,s),m,p,rot);
export const ball=(r,m,p,s=[1,1,1])=>{const x=mesh(new THREE.SphereGeometry(r,28,20),m,p);x.scale.set(...s);return x};
export const caps=(r,l,m,p,rot)=>mesh(new THREE.CapsuleGeometry(r,l,6,16),m,p,rot);
export const grp=(...k)=>{const g=new THREE.Group();k.flat().forEach(x=>g.add(x));return g};
export function tex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.redraw=f=>{x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);f(x,w,h);t.needsUpdate=true};if(fn)t.redraw(fn);return t}
export function rr(x,a,b,w,h,r){x.beginPath();x.roundRect(a,b,w,h,r)}
export function txt(x,s,a,b,size,col,o={}){x.font=`${o.w||700} ${size}px ${o.f||'Outfit'}`;x.textAlign=o.al||'left';x.textBaseline=o.bl||'alphabetic';if(o.st){x.lineJoin='round';x.strokeStyle=o.st;x.lineWidth=o.sw||8;x.strokeText(s,a,b)}x.fillStyle=col;x.fillText(s,a,b)}
