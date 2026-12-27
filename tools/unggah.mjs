// Kirim satu folder siap-upload ke cloud Genfity: node tools/unggah.mjs "<nama folder di siap-upload>"
// File dengan nama sama ditimpa. Tidak pernah menghapus. Isi di cloud dicocokkan lagi setelah dikirim.
import fs from 'fs';import path from 'path';import crypto from 'crypto';
const n=process.argv[2],d=`siap-upload/${n}`;if(!n||!fs.existsSync(d)){console.log('Folder tidak ada. Pilihan:\n'+(fs.existsSync('siap-upload')?fs.readdirSync('siap-upload').join('\n'):'(kosong)'));process.exit(1)}
const{alamat,kode}=JSON.parse(fs.readFileSync('cloud.json','utf8')),D=`${alamat}/public.php/dav/files/${kode}/${encodeURIComponent(n)}`,H={'X-Requested-With':'XMLHttpRequest'};
const mk=await fetch(D,{method:'MKCOL',headers:H});if(![201,405].includes(mk.status)){console.log('Gagal membuat folder di cloud: '+mk.status);process.exit(1)}
let gagal=0;for(const f of fs.readdirSync(d)){const b=fs.readFileSync(path.join(d,f)),u=`${D}/${encodeURIComponent(f)}`,tipe={'.mp4':'video/mp4','.jpg':'image/jpeg','.txt':'text/plain; charset=utf-8'}[path.extname(f)]||'application/octet-stream';
 const sha=x=>crypto.createHash('sha256').update(x).digest('hex');
 let r;if(b.length<50e6)r=await fetch(u,{method:'PUT',headers:{...H,'Content-Type':tipe},body:b});
 else{ // dipotong 20 MB, disatukan lagi di cloud
  const U=`${alamat}/public.php/dav/uploads/${kode}/genfity-${sha(b).slice(0,16)}-${Date.now()}`,h={...H,Destination:u,'OC-Total-Length':''+b.length};r=await fetch(U,{method:'MKCOL',headers:h});
  for(let k=0,o=0;r.ok&&o<b.length;k++,o+=20e6)r=await fetch(`${U}/${String(k+1).padStart(5,'0')}`,{method:'PUT',headers:{...h,'Content-Type':'application/octet-stream'},body:b.subarray(o,o+20e6)});
  if(r.ok)r=await fetch(`${U}/.file`,{method:'MOVE',headers:h})}
 if(!r.ok){console.log(`GAGAL ${f}: ${r.status}`);gagal++;continue}
 const c=await fetch(u,{headers:H}),z=Buffer.from(await c.arrayBuffer());if(c.ok&&sha(z)===sha(b))console.log(`OK ${f} ${(b.length/1e6).toFixed(1)} MB, isinya sama persis`);else{console.log(`PERIKSA ${f}: isi di cloud beda (${c.status}, ${z.length})`);gagal++}}
console.log(gagal?`${gagal} file bermasalah`:`Selesai: ${alamat}/s/${kode}`);process.exit(gagal?1:0);
