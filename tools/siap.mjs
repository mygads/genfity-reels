// Cek kesiapan mesin ini: node tools/siap.mjs
import fs from 'fs';import {spawnSync} from 'child_process';
let kurang=0;const ok=(n,b,x='',wajib=true)=>{if(!b&&wajib)kurang++;console.log((b?'ADA     ':wajib?'KURANG  ':'KOSONG  ')+n+(x?'  '+x:''))};
const v=(c,a)=>{const r=spawnSync(c,a,{encoding:'utf8'});return r.status===0?(r.stdout||r.stderr).split('\n')[0].slice(0,60):''};
ok('Node 20+',+process.versions.node.split('.')[0]>=20,process.version);
let t=v('uv',['--version']);ok('uv (Python)',t,t||'pasang: https://docs.astral.sh/uv');
t=v('ffmpeg',['-version']);ok('ffmpeg',t,t||'pasang ffmpeg');t=v('ffprobe',['-version']);ok('ffprobe',t);t=v('git',['--version']);ok('git',t);
ok('paket npm',fs.existsSync('node_modules/three')&&fs.existsSync('node_modules/playwright-core'),'npm ci');
if(fs.existsSync('node_modules/playwright-core')){const{chromium}=await import('playwright-core');let b,m='';for(const o of process.env.CHROME?[{executablePath:process.env.CHROME}]:[{channel:'chrome'},{channel:'chromium'}])try{b=await chromium.launch({...o,headless:true,args:process.env.TANPA_SANDBOX?['--no-sandbox']:[]});break}catch(e){m=e.message}
 ok('Chrome',b,b?b.version():'pasang Google Chrome, atau: npx playwright-core install --with-deps chromium');await b?.close()}
const env=fs.existsSync('.env')?fs.readFileSync('.env','utf8'):'';for(const k of['OPENROUTER_API_KEY','GEMINI_API_KEY','ELEVENLABS_API_KEY'])ok('kunci '+k,process.env[k]||new RegExp('^'+k+'=[ \\t]*\\S','m').test(env),'hanya untuk merekam suara baru',false);
try{const{alamat,kode}=JSON.parse(fs.readFileSync('cloud.json'));const r=await fetch(`${alamat}/public.php/dav/files/${kode}/`,{method:'PROPFIND',headers:{Depth:'0','X-Requested-With':'XMLHttpRequest'},signal:AbortSignal.timeout(20000)});ok('Genfity Cloud',r.status===207,r.status===207?'':'jawaban '+r.status)}catch(e){ok('Genfity Cloud',false,'tidak terhubung. Di agen cloud, izinkan alamat cloud.genfity.my.id')}
ok('isi cloud sudah diambil',fs.existsSync('docs/koreksi-user.md'),'node tools/awan.mjs ambil');
console.log(kurang?`\n${kurang} hal harus dibereskan dulu`:'\nSiap dipakai');process.exit(kurang?1:0);
