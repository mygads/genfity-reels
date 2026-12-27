// Kumpulkan yang siap diupload: node tools/kemas.mjs <nama reel> "<YYYY-MM-DD Hari - Judul>"
import fs from 'fs';
const [n,j]=process.argv.slice(2),r=`reels/${n}`,d=`siap-upload/${j}`;
if(!n||!j||!/^\d{4}-\d\d-\d\d /.test(j)){console.log('Contoh: node tools/kemas.mjs 05-lima-meja-jadi-warung "2026-12-29 Selasa - Lima meja jadi warung"');process.exit(1)}
const f=[[`${r}/out/${n}.mp4`,`video-${n.replace(/^\d+-/,'')}.mp4`],[`${r}/out/cover.jpg`,'cover.jpg'],[`${r}/upload.txt`,'caption dan pengaturan.txt']];
for(const[a]of f)if(!fs.existsSync(a)){console.log('Belum ada: '+a);process.exit(1)}
const u=fs.readFileSync(f[2][0],'utf8');for(const b of u.split(/\n={5,}\n/))if((b.match(/#[a-z]/gi)||[]).length>5){console.log('Tagar lebih dari 5 dalam satu caption');process.exit(1)}
fs.mkdirSync(d,{recursive:true});for(const[a,b]of f)fs.copyFileSync(a,`${d}/${b}`);
console.log(d+'\n'+fs.readdirSync(d).map(x=>'  '+x+'  '+(fs.statSync(`${d}/${x}`).size/1e6).toFixed(1)+' MB').join('\n'));
