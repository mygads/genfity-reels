// Sinkron isi yang berubah-ubah dengan Genfity Cloud (folder _studio). Tidak pernah menghapus, tidak pernah menimpa perubahan orang lain.
//   node tools/awan.mjs ambil  [awalan ...] [--ringan]     unduh yang baru. --ringan = tanpa video dan audio
//   node tools/awan.mjs kirim  [awalan ...]                unggah yang baru atau berubah
//   node tools/awan.mjs sinkron [awalan ...]               ambil lalu kirim
//   node tools/awan.mjs status                             apa yang beda, tanpa mengubah apa pun
//   node tools/awan.mjs referensi [file.mp4 ...] [--dari "link"] [--catatan "kata user"]
//                                                          bedah video contoh lalu unggah. Tanpa nama file = semua isi referensi-masuk/
// Contoh awalan: docs   reels/18-warung-di-bulan   inspirasi   stok/fx
import fs from 'fs';import path from 'path';import crypto from 'crypto';import {spawnSync} from 'child_process';
const A=process.argv.slice(2),cmd=A.shift(),opt=k=>{const i=A.indexOf('--'+k);return i<0?'':A.splice(i,2)[1]||''},flag=k=>{const i=A.indexOf('--'+k);if(i<0)return false;A.splice(i,1);return true};
if(!fs.existsSync('film/sinema.js')){console.log('Jalankan dari folder utama genfity-reels');process.exit(1)}
const {alamat,kode}=JSON.parse(fs.readFileSync('cloud.json','utf8')),AKAR=`${alamat}/public.php/dav/files/${kode}`,ST='.awan.json',DASAR='_studio';
const H={'X-Requested-With':'XMLHttpRequest',...(process.env.CLOUD_PASSWORD?{Authorization:'Basic '+Buffer.from('anonymous:'+process.env.CLOUD_PASSWORD).toString('base64')}:{})};
const dari=opt('dari'),catatan=opt('catatan'),ringan=flag('ringan'),awalan=A.map(x=>x.replace(/\\/g,'/').replace(/^\.\//,'').replace(/\/$/,''));
const MEDIA=/\.(mp4|mov|webm|mkv|mp3|wav|m4a)$/i;
// Hanya data. Kode (js, py, sh) dan aturan agen TIDAK pernah diambil dari cloud: tautannya bisa ditulis siapa saja yang memegangnya.
const BOLEH=[/^docs\/[^/]+\.(md|txt|png|jpg)$/,/^inspirasi\/[^/]+\.md$/,/^inspirasi\/[^/]+\/[^/]+\.(md|json|jpg|png|mp4|mov|webm)$/,/^referensi-masuk\/[^/]+\.(mp4|mov|webm|mkv|jpg|png|txt|md)$/i,/^stok\/[^/]+\.md$/,/^stok\/contoh\/[^/]+\.(mp4|jpg|md)$/,/^stok\/(musik|fx|vo|gambar)\/[^/]+\.(mp3|wav|md|txt|png|jpg)$/,/^reels\/\d\d[a-z]?-[a-z0-9-]+\/(naskah\.json|teks\.json|timing\.json|fx\.json|upload\.txt|caption\.md|jenis\.txt|elevenlabs\.txt|gemini\.txt|catatan\.md|rekaman\.(mp3|wav|m4a)|vo\.wav)$/];
const LEWAT=/(^|\/)\.|\.\.|\.dari-cloud\.|^reels\/9\d-coba/;
const boleh=p=>!LEWAT.test(p)&&BOLEH.some(r=>r.test(p)),kena=p=>!awalan.length||awalan.some(a=>p===a||p.startsWith(a+'/')||(a.startsWith('reels/')&&p.startsWith(a)));
const url=p=>`${AKAR}/${[DASAR,...p.split('/')].filter(Boolean).map(encodeURIComponent).join('/')}`,sha=b=>crypto.createHash('sha256').update(b).digest('hex'),bersih=e=>(e||'').replace(/^W\//,'').replace(/"|&quot;/g,'').replace(/-gzip$/,'');
let S=fs.existsSync(ST)?JSON.parse(fs.readFileSync(ST,'utf8')):{};const simpan=()=>{fs.writeFileSync(ST+'.tmp',JSON.stringify(S));fs.renameSync(ST+'.tmp',ST)};
const hashLokal=p=>{const s=fs.statSync(p),q=S[p]?.l;if(q&&q[0]===s.mtimeMs&&q[1]===s.size)return q[2];const h=sha(fs.readFileSync(p));S[p]={...S[p],l:[s.mtimeMs,s.size,h]};return h};
async function antre(l,n,f){const q=[...l];await Promise.all([...Array(n)].map(async()=>{while(q.length)await f(q.shift())}))}
async function http(u,o={},k=3){for(let i=0;;i++)try{const r=await fetch(u,{...o,headers:{...H,...o.headers}});if(r.status<500&&r.status!==429&&r.status!==423||i>=k)return r;await new Promise(z=>setTimeout(z,1500*(i+1)))}catch(e){if(i>=k)throw e;await new Promise(z=>setTimeout(z,1500*(i+1)))}}
async function daftarCloud(){const o={};let l=[''];while(l.length){const lagi=[];await antre(l,8,async d=>{
  const r=await http(url(d)+'/',{method:'PROPFIND',headers:{Depth:'1'}});if(r.status===404)return;if(r.status!==207)throw Error('Cloud menjawab '+r.status+(r.status===401?' (butuh CLOUD_PASSWORD)':''));
  for(const m of(await r.text()).split('<d:response>').slice(1)){let p=decodeURIComponent(m.match(/<d:href>(.*?)</)[1].replace(/&amp;/g,'&')).split(`/files/${kode}/${DASAR}`)[1]?.replace(/^\/|\/$/g,'');if(!p||p===d)continue;
   if(/<d:collection/.test(m)){if(!awalan.length||awalan.some(a=>(a+'/').startsWith(p+'/')||(p+'/').startsWith(a+'/')||(a.startsWith('reels/')&&p.startsWith(a))))lagi.push(p)}
   else o[p]={etag:bersih(m.match(/<d:getetag>(.*?)</)?.[1]),besar:+(m.match(/getcontentlength>(\d+)/)?.[1]||0)}}});l=lagi}return o}
function daftarLokal(){const o=[];const j=d=>{if(fs.existsSync(d))for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=d+'/'+e.name;if(e.isDirectory()){if(!['out','node_modules'].includes(e.name))j(p)}else if(boleh(p)&&kena(p))o.push(p)}};['docs','reels','inspirasi','stok','referensi-masuk'].forEach(j);return o}
const unduh=async p=>{const r=await http(url(p));if(!r.ok)throw Error(`${p}: ${r.status}`);return{b:Buffer.from(await r.arrayBuffer()),etag:bersih(r.headers.get('oc-etag')||r.headers.get('etag'))}};
const tulis=(p,b)=>{fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p+'.tmp~',b);fs.renameSync(p+'.tmp~',p)};
const folder=new Set();async function buatFolder(p){let d='';for(const x of['',...p.split('/').slice(0,-1)]){d=[d,x].filter(Boolean).join('/');if(folder.has(d||'/'))continue;const r=await http(url(d),{method:'MKCOL'});if(![201,405].includes(r.status))throw Error('gagal membuat folder '+d+': '+r.status);folder.add(d||'/')}}
async function unggah(p,b,syarat){const u=url(p);if(b.length<50e6)return http(u,{method:'PUT',headers:{'Content-Type':'application/octet-stream',...syarat},body:b});
  const U=`${alamat}/public.php/dav/uploads/${kode}/studio-${sha(b).slice(0,16)}-${Date.now()}`,h={Destination:u,'OC-Total-Length':''+b.length};let r=await http(U,{method:'MKCOL',headers:h});
  for(let k=0,o=0;r.ok&&o<b.length;k++,o+=20e6)r=await http(`${U}/${String(k+1).padStart(5,'0')}`,{method:'PUT',headers:h,body:b.subarray(o,o+20e6)});return r.ok?http(`${U}/.file`,{method:'MOVE',headers:h}):r}
const bentrok=[];let galat=0;
async function ambil(cek){const C=await daftarCloud();let n=0,lewat=0;const l=Object.keys(C).filter(p=>{if(!boleh(p)){lewat++;return false}return kena(p)&&!(ringan&&MEDIA.test(p))});
  await antre(l,6,async p=>{try{const c=C[p],s=S[p],ada=fs.existsSync(p);if(ada&&s?.etag===c.etag)return;if(cek){n++;console.log((ada?'beda di cloud: ':'baru di cloud: ')+p);return}
    const{b,etag}=await unduh(p),h=sha(b),lok=ada?hashLokal(p):null;
    if(ada&&lok!==h&&lok!==s?.sha){const q=p.replace(/(\.[^.]+)$/,'.dari-cloud$1');tulis(q,b);bentrok.push([p,q]);S[p]={...S[p],etag,sha:h,tunda:1};return} // dua-duanya berubah: simpan berdampingan
    if(lok!==h){tulis(p,b);n++;console.log('ambil '+p)}S[p]={etag,sha:h};hashLokal(p)}catch(e){galat++;console.log('GAGAL '+e.message)}});
  simpan();console.log(`${cek?'Perlu diambil':'Diambil'}: ${n} file${lewat?` (${lewat} file di cloud dilewati karena bukan jenis data yang dikenal)`:''}`);return C}
async function kirim(C,cek){let n=0;const kecil=(a,b)=>fs.statSync(a).size-fs.statSync(b).size;await antre(daftarLokal().filter(p=>!(ringan&&MEDIA.test(p))).sort(kecil),4,async p=>{try{const h=hashLokal(p),s=S[p],c=C[p];
    if(s?.tunda&&fs.existsSync(p.replace(/(\.[^.]+)$/,'.dari-cloud$1'))){if(!bentrok.some(x=>x[0]===p))bentrok.push([p,p.replace(/(\.[^.]+)$/,'.dari-cloud$1')]);return}
    if(c&&s?.etag===c.etag&&s.sha===h)return;if(cek){n++;console.log((c?'berubah di sini: ':'baru di sini: ')+p);return}
    if(c&&s?.etag!==c.etag){const d=await unduh(p);if(sha(d.b)===h){S[p]={...S[p],etag:d.etag||c.etag,sha:h};return}galat++;console.log(`TAHAN ${p}: di cloud ada versi lebih baru. Jalankan "ambil" dulu.`);return}
    const b=fs.readFileSync(p);await buatFolder(p);const r=await unggah(p,b,c?{'If-Match':`"${c.etag}"`}:{'If-None-Match':'*'});
    if(r.status===412){const d=await unduh(p).catch(()=>0);if(d&&sha(d.b)===h){S[p]={...S[p],etag:d.etag,sha:h};n++;console.log('kirim '+p);return} // percobaan pertama ternyata sudah masuk
     galat++;console.log(`TAHAN ${p}: baru saja diubah mesin lain. Jalankan "sinkron" lagi.`);return}if(!r.ok)throw Error(`${p}: ${r.status}`);
    const v=await http(url(p),{method:'PROPFIND',headers:{Depth:'0'}}),t=await v.text(),z=+(t.match(/getcontentlength>(\d+)/)?.[1]||-1);if(z!==b.length)throw Error(`${p}: ukuran di cloud ${z}, seharusnya ${b.length}`);
    S[p]={l:S[p].l,etag:bersih(t.match(/<d:getetag>(.*?)</)?.[1]),sha:h};n++;console.log('kirim '+p);if(n%20===0)simpan()}catch(e){galat++;console.log('GAGAL '+e.message)}});
  if(!cek&&!awalan.length)await salinan();simpan();console.log(`${cek?'Perlu dikirim':'Dikirim'}: ${n} file`)}
// Salinan panduan dari GitHub, satu arah ke cloud, untuk agen yang tidak bisa membuka GitHub.
async function salinan(){const l=[['panduan/CLOUD.md','BACA-DULU.md'],['AGENTS.md','panduan-salinan/AGENTS.md'],['.agents/skills/reel-genfity/SKILL.md','panduan-salinan/SKILL.md'],...(fs.existsSync('panduan')?fs.readdirSync('panduan').filter(f=>f.endsWith('.md')&&f!=='CLOUD.md').map(f=>['panduan/'+f,'panduan-salinan/'+f]):[])];
  S._salinan??={};for(const[a,b]of l){if(!fs.existsSync(a))continue;const x=fs.readFileSync(a),h=sha(x);if(S._salinan[b]===h)continue;await buatFolder(b);const r=await unggah(b,x,{});if(r.ok){S._salinan[b]=h;console.log('salinan '+b)}else{galat++;console.log(`GAGAL ${b}: ${r.status}`)}}}
function daftarReferensi(){const r=fs.existsSync('inspirasi')?fs.readdirSync('inspirasi').filter(d=>fs.existsSync(`inspirasi/${d}/data.json`)):[];
  const b=r.map(d=>{const j=JSON.parse(fs.readFileSync(`inspirasi/${d}/data.json`,'utf8')),c=fs.existsSync(`inspirasi/${d}/catatan.md`)?fs.readFileSync(`inspirasi/${d}/catatan.md`,'utf8'):'',g=k=>(c.match(new RegExp('^'+k+':[ \\t]*(.*)$','m'))?.[1]||'').replace(/\|/g,'/').trim();
   return`| ${d} | ${j.durasi} dtk | ${j.potongan?.length??'-'} | ${j.kata_per_detik??'-'} | ${g('Ditambahkan')||'-'} | ${g('Kata user')||'-'} | ${g('Pelajaran')||'BELUM DIISI'} |`});
  fs.mkdirSync('inspirasi',{recursive:true});fs.writeFileSync('inspirasi/DAFTAR.md','# Daftar video referensi\n\nDibuat otomatis oleh `node tools/awan.mjs referensi`. Jangan diedit tangan, isi `catatan.md` di folder masing-masing.\nTiap folder: `video.mp4`, `lembar.jpg` (seluruh video), `hook.jpg` (3 detik pertama), `data.json` (potongan, tempo, transkrip), `catatan.md`.\n\n| Folder | Durasi | Potongan | Kata/detik | Ditambahkan | Kata user | Pelajaran |\n|---|---|---|---|---|---|---|\n'+b.join('\n')+'\n')}
if(['ambil','kirim','sinkron','status'].includes(cmd)){if(cmd==='ambil')await ambil();else if(cmd==='kirim')await kirim(await daftarCloud());else if(cmd==='sinkron'){await ambil();await kirim(await daftarCloud())}else{await ambil(1);await kirim(await daftarCloud(),1)}}
else if(cmd==='referensi'){const file=A.length?A:(fs.existsSync('referensi-masuk')?fs.readdirSync('referensi-masuk').map(f=>'referensi-masuk/'+f):[]).filter(f=>/\.(mp4|mov|webm|mkv)$/i.test(f));
  const punya=new Map();if(fs.existsSync('inspirasi'))for(const d of fs.readdirSync('inspirasi')){const f=`inspirasi/${d}/data.json`;if(fs.existsSync(f))punya.set(JSON.parse(fs.readFileSync(f,'utf8')).sha,d)}
  const baru=[];for(const f of file){if(!fs.existsSync(f)||!/\.(mp4|mov|webm|mkv)$/i.test(f)){console.log('Bukan video / tidak ada: '+f);galat++;continue}
   const h=sha(fs.readFileSync(f));if(punya.has(h)){console.log(`${f}: sudah ada di inspirasi/${punya.get(h)}`);continue}
   const slug=path.basename(f).replace(/\.[^.]+$/,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40)||'video',n=fs.existsSync('inspirasi/'+slug)?`${slug}-${h.slice(0,6)}`:slug,d='inspirasi/'+n,v=`${d}/video${path.extname(f).toLowerCase().replace('.mkv','.mp4')}`;
   fs.mkdirSync(d,{recursive:true});if(/\.mkv$/i.test(f))spawnSync('ffmpeg',['-y','-v','error','-i',f,'-c','copy',v]);else fs.copyFileSync(f,v);
   const k=spawnSync('uv',['run','-q','--python','3.12','--with','faster-whisper','--with','numpy','python','tools/inspirasi.py',v,n],{stdio:'inherit',env:{...process.env,PYTHONIOENCODING:'utf-8',HF_HUB_DISABLE_PROGRESS_BARS:'1'}});if(k.status){galat++;console.log('GAGAL membedah '+f);continue}
   const j=JSON.parse(fs.readFileSync(d+'/data.json','utf8'));j.sha=h;j.sumber=path.basename(f);fs.writeFileSync(d+'/data.json',JSON.stringify(j,null,1));
   fs.writeFileSync(d+'/catatan.md',`# ${n}\n\nDitambahkan: ${new Date().toISOString().slice(0,10)}\nSumber: ${dari||'-'}\nKata user: ${catatan||'-'}\nPelajaran:\n\n## Bedah\n\n- Yang bikin berhenti scroll di 3 detik pertama:\n- Yang bikin orang nunggu:\n- Cara tiap bagian disambung:\n- Kamera (diam, meluncur, berapa potongan):\n- Warna, dunia, bentuk tokoh:\n- Musik dan bunyi:\n- Yang TIDAK cocok untuk Genfity:\n`);punya.set(h,n);baru.push(d)}
  daftarReferensi();awalan.length=0;awalan.push('inspirasi');await ambil();daftarReferensi();await kirim(await daftarCloud());
  if(baru.length)console.log('\nLihat lembar.jpg dan hook.jpg, isi catatan.md (baris "Pelajaran:" wajib), lalu jalankan: node tools/awan.mjs referensi\n'+baru.join('\n'))}
else{console.log(fs.readFileSync('tools/awan.mjs','utf8').split('\n').filter(x=>x.startsWith('//')).slice(0,9).join('\n'));process.exit(1)}
if(bentrok.length){console.log('\nDIUBAH DI DUA TEMPAT. Gabungkan isinya ke file kiri, hapus file kanan, lalu "kirim":');for(const[a,b]of bentrok)console.log(`  ${a}   <-   ${b}`)}
process.exit(galat||bentrok.length?1:0);
