// Satu pintu untuk semua reel. Jalankan dari folder genfity-reels:
//   node tools/reel.mjs daftar
//   node tools/reel.mjs baru  <nama> [--dari 04-antre-kompor-nganggur]   folder reel baru, disalin dari reel yang sudah jadi
//   node tools/reel.mjs suara <nama> [--mesin turbo|v4|infron|gemini|fish|edge] [--take 2]   rekam lewat API lalu pasang (tanpa --mesin = pilihan di suara.json)
//   node tools/reel.mjs teks  <nama>                                    teks untuk ditempel di web ElevenLabs atau Gemini
//   node tools/reel.mjs pasang <nama> "C:/path/rekaman.mp3"              pasang rekaman dari web
//   node tools/reel.mjs audisi [id1,id2]                               daftar suara ElevenLabs, atau rekam contohnya
//   node tools/reel.mjs cek   <nama> [1.2,3.4,...] [--w 220]            lembar gambar (tanpa angka = seluruh film)
//   node tools/reel.mjs aman  <nama> [1.2,3.4]                          lembar gambar + area yang ketutup tombol/caption IG, TikTok, Shorts
//   node tools/reel.mjs jadi  <nama>                                    musik + render + gabung + versi HP + cover (sekitar 5 menit)
//   node tools/reel.mjs periksa <nama>                                  format, kerasnya suara, layar hitam/macet, kata yang tidak terdengar
//   node tools/reel.mjs stok                                           ekspor semua musik dan bunyi ke stok/
//   node tools/reel.mjs inspirasi [file.mp4 ...]                       bedah video contoh (tanpa nama = semua yang baru di folder inspirasi/)
import fs from 'fs';import path from 'path';import {spawn} from 'child_process';
const [cmd,nama,...sisa]=process.argv.slice(2),opt=(k,d)=>{const i=sisa.indexOf('--'+k);return i<0?d:sisa[i+1]};
if(!fs.existsSync('film/stage.js')){console.log('Jalankan dari folder genfity-reels');process.exit(1)}
const semua=()=>fs.readdirSync('reels').filter(d=>fs.existsSync(`reels/${d}/naskah.json`));
if(cmd==='daftar'){for(const d of semua())console.log(d,fs.existsSync(`reels/${d}/out/${d}.mp4`)?'(jadi)':'(belum dirender)');process.exit()}
if(cmd==='inspirasi'){const vid=/\.(mp4|mov|webm|mkv)$/i,slug=f=>path.basename(f).replace(/\.[^.]+$/,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,50);
  const l=(nama?[nama,...sisa]:fs.readdirSync('inspirasi').filter(f=>vid.test(f)&&!fs.existsSync(`inspirasi/${slug(f)}/data.json`)).map(f=>'inspirasi/'+f)),hilang=l.filter(f=>!fs.existsSync(f)||!vid.test(f));
  if(hilang.length||!l.length){console.log(hilang.length?'Bukan file video / tidak ada: '+hilang.join(', '):'Tidak ada video baru di folder inspirasi/');process.exit(1)}
  let gagal=0;const kerja=async()=>{for(let f;f=l.shift();)await new Promise(ok=>spawn('uv',['run','-q','--python','3.12','--with','faster-whisper','--with','numpy','python','tools/inspirasi.py',f],{stdio:'inherit',env:{...process.env,PYTHONIOENCODING:'utf-8',HF_HUB_DISABLE_PROGRESS_BARS:'1'}}).on('close',k=>{if(k){gagal++;console.log('GAGAL:',f)}ok()}))};
  await Promise.all([kerja(),kerja()]);process.exit(gagal?1:0)}
if(cmd==='stok'){const u=k=>new Promise(ok=>spawn('uv',['run','-q','--python','3.12','--with','numpy','--with','scipy','--with','librosa','--with','soundfile','python','tools/stok.py'],{stdio:'inherit',env:{...process.env,PYTHONIOENCODING:'utf-8',BAGIAN:k}}).on('close',ok));fs.mkdirSync('out/stok',{recursive:true});const r=[await u('0/4'),...await Promise.all(['1/4','2/4','3/4'].map(u))];await u('9999/10000');process.exit(r.some(Boolean)?1:0)}
if(cmd==='audisi')process.exit(await new Promise(ok=>spawn('uv',['run','-q','--python','3.12','python','tools/audisi.py',...(nama?[nama]:[])],{stdio:'inherit',env:{...process.env,PYTHONIOENCODING:'utf-8'}}).on('close',k=>ok(k?1:0))));
if(!nama||!/^\d\d[a-z]?-[a-z0-9-]+$/.test(nama)){console.log('Nama reel harus seperti 02-rugi-diam-diam');process.exit(1)}
const DR=`reels/${nama}`,O=`${DR}/out`;
const run=(c,a)=>new Promise((ok,no)=>spawn(c,a,{stdio:'inherit',env:{...process.env,REEL:nama,PYTHONIOENCODING:'utf-8',...(opt('take')?{TAKE:opt('take')}:{})}}).on('close',k=>k?no(Error(c+' '+a.slice(0,3).join(' ')+' gagal')):ok()));
const py=(f,...m)=>run('uv',['run','-q','--python','3.12',...m.flatMap(x=>['--with',x]),'python',f]);
if(cmd==='baru'){const dari='reels/'+opt('dari','04-antre-kompor-nganggur');if(fs.existsSync(DR)){console.log(DR,'sudah ada, tidak ditimpa');process.exit(1)}
  fs.mkdirSync(DR,{recursive:true});for(const f of['naskah.json','dunia.js','film.js','upload.txt'])if(fs.existsSync(`${dari}/${f}`))fs.copyFileSync(`${dari}/${f}`,`${DR}/${f}`);console.log(DR,'dibuat dari',dari);process.exit()}
if(!fs.existsSync(`${DR}/naskah.json`)){console.log(DR,'belum ada. Yang ada:',semua().join(', '));process.exit(1)}
fs.mkdirSync(O,{recursive:true});
try{
const pasang=async f=>{const k=`${O}/kata.json`,r=`${DR}/rekaman${path.extname(f).toLowerCase()}`;if(path.resolve(f)!==path.resolve(r))fs.copyFileSync(f,r);
  await run('uv',['run','-q','--python','3.12','--with','faster-whisper','--with','numpy','python','tools/selaras.py',r,k]);process.env.FILE=r;process.env.KATA=k;await py('tools/vo.py','edge-tts','numpy');await py('tools/naskah.py');await run('node',['tools/render.mjs','cues'])};
if(cmd==='suara'){const S=JSON.parse(fs.readFileSync('suara.json')),m=opt('mesin',S.mesin);if(!['turbo','v4','infron','infron-turbo','gemini','fish','edge'].includes(m)){console.log('Mesin suara: turbo | v4 | infron | gemini | fish | edge');process.exit(1)}
  process.env.MESIN=m;if(m==='edge'){await py('tools/vo.py','edge-tts','numpy');await py('tools/naskah.py');await run('node',['tools/render.mjs','cues'])}
  else{const t=`${O}/rekaman.txt`;await run('uv',['run','-q','--python','3.12','python','tools/rekam.py',t]);const f=fs.readFileSync(t,'utf8');fs.rmSync(t);await pasang(f)}}
else if(cmd==='teks')await run('uv',['run','-q','--python','3.12','python','tools/teks.py']);
else if(cmd==='pasang'){const f=sisa[0]||'';if(!fs.existsSync(f)){console.log('Pakai: node tools/reel.mjs pasang <nama> "C:/path/rekaman.mp3"');process.exit(1)}await pasang(f)}
else if(cmd==='aman'){const D=JSON.parse(fs.readFileSync(`${DR}/timing.json`)).duration,ts=sisa[0]&&/^[\d.,]+$/.test(sisa[0])?sisa[0]:Array.from({length:32},(_,i)=>(D*(i+.5)/32).toFixed(2)).join(),o=`${O}/aman.jpg`,n=ts.split(',').length;
  await run('node',['tools/render.mjs','aman',ts,o,'--w',opt('w','240')]);console.log(o,'merah = ketutup aplikasi. Judul, kartu, dan teks harus di luar warna itu',n)}
else if(cmd==='cek'){const w=opt('w','220');
  if(sisa[0]&&/^[\d.,]+$/.test(sisa[0]))await run('node',['tools/render.mjs','stills',sisa[0],`${O}/cek.jpg`,'--w',w]);
  else{const D=JSON.parse(fs.readFileSync(`${DR}/timing.json`)).duration,n=48,ts=[...Array(n)].map((_,i)=>((i+.5)*D/n).toFixed(2));
    await Promise.all([0,1].map(k=>run('node',['tools/render.mjs','stills',ts.slice(k*24,k*24+24).join(','),`${O}/cek${k+1}.jpg`,'--w',w,'--cols','8'])))}}
else if(cmd==='jadi'){await run('node',['tools/render.mjs','cues']);
  await Promise.all([py('tools/audio.py','numpy','scipy','librosa','soundfile'),run('node',['tools/render.mjs','video','--jobs','2','--out',`${O}/video.mp4`])]);
  const f=`${O}/${nama}.mp4`,meta=['-metadata','artist=Genfity','-metadata','album_artist=Genfity','-metadata',`copyright=© ${new Date().getFullYear()} Genfity`,'-metadata','title='+nama.replace(/^\d+-/,'').replace(/-/g,' ').replace(/^./,c=>c.toUpperCase())],ff=(...a)=>run('ffmpeg',['-y','-v','error',...a]);
  await ff('-i',`${O}/video.mp4`,'-i',`${O}/mix.wav`,'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','256k','-shortest',...meta,'-movflags','+faststart',f);
  if(fs.statSync(f).size>200e6){const b=`${O}/besar.mp4`;fs.renameSync(f,b);await ff('-i',b,'-c:v','libx264','-preset','medium','-crf','17','-maxrate','14M','-bufsize','28M','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','copy',...meta,'-movflags','+faststart',f);fs.rmSync(b)} // enak diupload dari HP
  await Promise.all([ff('-i',f,'-c:v','libx264','-preset','fast','-crf','22','-pix_fmt','yuv420p','-c:a','copy',...meta,'-movflags','+faststart',`${O}/${nama}-hp.mp4`),ff('-ss',opt('cover','3.15'),'-i',f,'-frames:v','1','-q:v','2',`${O}/cover.jpg`)]);
  for(const x of['video.mp4','music.wav'])fs.rmSync(`${O}/${x}`,{force:true});console.log('selesai:',f)}
else if(cmd==='periksa')await py('tools/periksa.py','faster-whisper');
else console.log('Perintah: daftar | baru | suara | teks | pasang | cek | jadi | periksa | inspirasi | audisi');
}catch(e){console.log('GAGAL:',e.message);process.exit(1)}
