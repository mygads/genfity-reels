// BAHAN: tekstur prosedural (kayu, aspal basah, tembok, anyaman, logam...) + perakit benda yang menyimpan UV, jadi tiap permukaan punya serat dan kasar-halus sendiri.
import * as THREE from 'three';import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {deru,normalDari,clamp,lerp,hal} from './manusia.js';
const {sin,cos,PI,abs,min,max,hypot,floor}=Math,MR=THREE.MirroredRepeatWrapping,RW=THREE.RepeatWrapping;
const acak=s=>{let a=s*7919+13;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const kanvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const fbm=(x,y,s=0,n=4)=>{let a=.5,v=0;for(let i=0;i<n;i++){v+=a*deru(x,y,s+i*7);x*=2.03;y*=2.03;a*=.5}return v};
const C3=c=>{const k=new THREE.Color(c);return[k.r*255,k.g*255,k.b*255].map((v,i)=>new THREE.Color(c).getStyle().match(/[\d.]+/g)[i]*1)};
// f(u,v) -> [tinggi, warna[3], kasar]
const petak=(n,f,{k=2,wrap=MR}={})=>{const H=new Float32Array(n*n);let ka;const kc=kanvas(n,n,x=>{const d=x.createImageData(n,n);ka=kanvas(n,n,y=>{const e=y.createImageData(n,n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const[h,c,r]=f(i/n,j/n),o=j*n+i;H[o]=h;d.data.set([...c,255],o*4);e.data.set([0,r*255,0,255],o*4)}y.putImageData(e,0,0)});x.putImageData(d,0,0)});const m=new THREE.CanvasTexture(kc),g=new THREE.CanvasTexture(ka),q=normalDari(n,H,k);m.colorSpace=THREE.SRGBColorSpace;for(const t of[m,g,q]){t.wrapS=t.wrapT=wrap;t.anisotropy=8}return{map:m,normalMap:q,roughnessMap:g}};
const mix=(a,b,p)=>a.map((v,i)=>lerp(v,b[i],clamp(p)));
const kayu=(a,b,s,kusam=.62)=>petak(512,(u,v)=>{const w=fbm(u*1.6,v*3,s)*.5,g=abs(sin((v*13+w*5)*PI)),n=fbm(u*4,v*54,s+3,3),r=fbm(u*3,v*2,s+9),p=.42*g+.34*(n+.5)+.2;const c=mix(C3(a),C3(b),p*.85+.12);const no=hal(.62,.7,fbm(u*26,v*9,s+20,2)+.32);return[p*.35+n*.35,mix(c,[c[0]*.5,c[1]*.42,c[2]*.38],.55*no+.5*max(0,r)),clamp(kusam+.22*n+.15*r)]},{k:1.5});
const tambal={};const T=(n,f)=>tambal[n]??=f();
const M=(n,tx,o={})=>T('m'+n,()=>new THREE.MeshStandardMaterial({...tx(),vertexColors:true,roughness:1,...o}));
export const B={
 get kayu(){return M('kayu',()=>T('kayu',()=>kayu('#8a5330','#c98d55',1)))},get kayuTua(){return M('kayuTua',()=>T('kayuTua',()=>kayu('#3f2415','#7a4a2a',4,.55)))},get kayuHalus(){return T('mkh',()=>new THREE.MeshPhysicalMaterial({...T('kayuHalus',()=>kayu('#7a4322','#b87842',8,.42)),vertexColors:true,roughness:1,clearcoat:.35,clearcoatRoughness:.35}))},
 get tembok(){return M('tembok',()=>T('tembok',()=>petak(512,(u,v)=>{const a=fbm(u*8,v*8,2,5),n=fbm(u*2.2,v*2.2,5),s=fbm(u*14,v*1.5,8);const k=.86+.18*a-.3*hal(.05,.35,n)-.16*max(0,s);return[a*.8+.3*deru(u*160,v*160,3),[238*k,232*k,222*k],.9]},{k:2.6})))},
 get beton(){return M('beton',()=>T('beton',()=>petak(512,(u,v)=>{const g=min(abs(((u*4)%1)-.5),abs(((v*4+(floor(u*4)%2)*.5)%1)-.5)),e=hal(.485,.46,max(abs(((u*4)%1)-.5),abs(((v*4)%1)-.5))),a=fbm(u*20,v*20,4),k=(.62+.2*a)*(.45+.55*e)*(1+.12*deru(floor(u*4)*3.3,floor(v*4)*7.7,2));return[e*2+a*.6,[150*k*1.5,146*k*1.5,150*k*1.5],.72-.2*fbm(u*4,v*4,9)]},{k:2})))},
 get anyam(){return M('anyam',()=>T('anyam',()=>petak(256,(u,v)=>{const n=16,i=floor(u*n),j=floor(v*n),a=(i+j)%2,p=u*n%1,q=v*n%1,h=a?sin(p*PI)*.6+.4*hal(0,.2,min(q,1-q)):sin(q*PI)*.6+.4*hal(0,.2,min(p,1-p)),s=a?deru(u*20,v*220,1):deru(u*220,v*20,2),k=.45+.6*h+.1*s;return[h*2+s*.3,[214*k,170*k,104*k],.75]},{k:3,wrap:RW})),{side:2})},
 get logam(){return M('logam',()=>T('logam',()=>petak(256,(u,v)=>{const s=deru(u*4,v*180,1),a=fbm(u*6,v*6,3);return[s*.12+a*.1,[205+20*s,206+20*s,212+20*s],clamp(.26+.2*a+.08*s)]},{k:.5})),{metalness:.92})},
 get besi(){return M('besi',()=>T('besi',()=>petak(256,(u,v)=>{const a=fbm(u*7,v*7,6),r=hal(.08,.3,a);return[a,mix([62,62,70],[122,68,40],r*.75),.55+.35*r]},{k:1.6})),{metalness:.55})},
 get cat(){return M('cat',()=>T('cat',()=>petak(256,(u,v)=>{const a=fbm(u*9,v*9,2),k=1+.07*a;return[a*.25+.1*deru(u*120,v*120,1),[244*k,244*k,244*k],.5+.2*a]},{k:.8})))},
 get plastik(){return T('mpl',()=>new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.32,clearcoat:.4,clearcoatRoughness:.25}))},get polos(){return T('mpo',()=>new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85}))},
 get keramik(){return T('mke',()=>new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.18,clearcoat:.8,clearcoatRoughness:.08}))},get makanan(){return T('mma',()=>new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.48,clearcoat:.35,clearcoatRoughness:.35}))},
 get kaca(){return T('mka',()=>new THREE.MeshPhysicalMaterial({color:'#dff0ff',transparent:true,opacity:.2,roughness:.04,clearcoat:1,clearcoatRoughness:.02,depthWrite:false,side:2,envMapIntensity:2.2}))},
 get emas(){return T('mem',()=>new THREE.MeshPhysicalMaterial({vertexColors:true,metalness:.95,roughness:.26,clearcoat:.4,emissive:'#ff9a1c',emissiveIntensity:.13}))},
 get kertas(){return M('kertas',()=>T('kertas',()=>petak(256,(u,v)=>{const a=fbm(u*5,v*5,4),s=deru(u*140,v*140,2),k=.96+.05*a;return[a+.12*s,[246*k,240*k,226*k],.92]},{k:1.4})),{side:2})},
 koranKecil:null};
export const nyala=(c,k=1)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k)});
// perakit: satu gumpalan per bahan
const mx=new THREE.Matrix4(),eu=new THREE.Euler(),qt=new THREE.Quaternion(),cl=new THREE.Color();let SD=1;
export class Susun{constructor(){this.m=new Map()}
 tambah(mat,g,p=[0,0,0],r=[0,0,0],s=1,o={}){g=g.index?g.toNonIndexed():g.clone();if(!g.attributes.normal)g.computeVertexNormals();const P=g.attributes.position,n=P.count;if(!o.uv){g.computeBoundingBox();const b=g.boundingBox,d=[b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z],L=d.indexOf(max(...d)),U=new Float32Array(n*2),k=o.k||1,q=acak(SD++),ou=q()*3,ov=q()*3,a=[0,0,0],e=[0,0,0],f=[0,0,0],N=new THREE.Vector3(),A=new THREE.Vector3(),B2=new THREE.Vector3();for(let i=0;i<n;i+=3){A.fromBufferAttribute(P,i+1);B2.fromBufferAttribute(P,i);A.sub(B2);N.fromBufferAttribute(P,i+2).sub(B2);A.cross(N);const c=[abs(A.x),abs(A.y),abs(A.z)],m=c.indexOf(max(...c));let[u,v]=[0,1,2].filter(z=>z!==m);if(d[v]>d[u]||v===L)[u,v]=[v,u];if(u!==L&&m!==L&&v===L)[u,v]=[v,u];for(let j=i;j<i+3;j++){const x=[P.getX(j),P.getY(j),P.getZ(j)];U[j*2]=x[u]*k+ou;U[j*2+1]=x[v]*k+ov}}g.setAttribute('uv',new THREE.BufferAttribute(U,2))}
  const S=Array.isArray(s)?s:[s,s,s];g.applyMatrix4(mx.compose(new THREE.Vector3(...p),qt.setFromEuler(eu.set(...r)),new THREE.Vector3(...S)));
  if(!g.attributes.color||o.c){cl.set(o.c||'#fff');const v=1+(acak(SD*3)()-.5)*(o.v??.1),a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([cl.r*v,cl.g*v,cl.b*v],i*3);g.setAttribute('color',new THREE.BufferAttribute(a,3))}for(const k of Object.keys(g.attributes))if(!['position','normal','uv','color'].includes(k))g.deleteAttribute(k);if(!this.m.has(mat))this.m.set(mat,[]);this.m.get(mat).push(g);return this}
 kotak(mat,a,b,c,p,r,o={}){const e=min(o.e??.008,a/2.2,b/2.2,c/2.2);return this.tambah(mat,e>.0005?new RoundedBoxGeometry(a,b,c,2,e):new THREE.BoxGeometry(a,b,c),p,r,1,o)}
 pipa(mat,a,b,h,p,r,o={}){return this.tambah(mat,new THREE.CylinderGeometry(a,b,h,o.n||24,1,!!o.buka),p,r,1,o)}
 putar(mat,K,p,r,o={}){return this.tambah(mat,new THREE.LatheGeometry(K.map(q=>new THREE.Vector2(...q)),o.n||36),p,r,o.s||1,o)}
 bola(mat,q,p,s=1,o={}){return this.tambah(mat,new THREE.SphereGeometry(q,o.n||20,o.m||14),p,o.r||[0,0,0],s,o)}
 cincin(mat,a,b,p,r,o={}){return this.tambah(mat,new THREE.TorusGeometry(a,b,o.m||8,o.n||32,o.arc||PI*2),p,r,o.s||1,o)}
 selang(mat,K,q,o={}){return this.tambah(mat,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(K.map(a=>new THREE.Vector3(...a))),o.n||32,q,o.m||8),[0,0,0],[0,0,0],1,o)}
 jadi(){const g=new THREE.Group();for(const[m,a]of this.m){const x=new THREE.Mesh(mergeGeometries(a),m);x.castShadow=!m.transparent;x.receiveShadow=true;g.add(x)}return g}}
// lingkungan pantulan: kubah warna + panel lampu
export const lingkungan=(R,o)=>{const s=new THREE.Scene(),k=new THREE.Mesh(new THREE.SphereGeometry(20,32,16),new THREE.ShaderMaterial({side:1,uniforms:{a:{value:new THREE.Color(o.atas)},b:{value:new THREE.Color(o.tengah)},c:{value:new THREE.Color(o.bawah)}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a,b,c;varying vec3 p;void main(){gl_FragColor=vec4(p.y>0.?mix(b,a,pow(p.y,.5)):mix(b,c,min(1.,-p.y*4.)),1.);}'}));s.add(k);for(const[c,i,w,h,p]of o.panel){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),nyala(c,i));m.position.set(...p);m.lookAt(0,0,0);m.material.side=2;s.add(m)}const g=new THREE.PMREMGenerator(R),t=g.fromScene(s,.02).texture;g.dispose();return t};
export {fbm,acak,petak,mix,C3,kanvas};
