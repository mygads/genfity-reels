# Membuat adegan 3D

Tidak perlu Blender (kapan perlu: lihat `10-pilihan.md`). Semua bentuk dibuat dari kode three.js, digambar Chrome per gambar, lalu disatukan ffmpeg. Tiap gambar dihitung dari **detik ke berapa** (`t`), jadi hasilnya selalu sama dan bisa dirender tidak berurutan.

## File per video

| File | Isi |
|---|---|
| `reels/<nama>/dunia.js` | Tempat, benda, tokoh. Hanya bentuk, tanpa cerita |
| `reels/<nama>/film.js` | Cerita: kapan apa bergerak, kamera, tulisan, bunyi, musik |

## Mesin bersama di `film/`

| File | Isi |
|---|---|
| `sinema.js` | Mesin utama: langit, cahaya, lensa, kabut, asap, perpindahan adegan, teks bawah, `putar()` |
| `efek.js` | Bahan tambahan, basah, tembus cahaya, tepi menyala, genangan, tanaman, model `.glb` |
| `gerak.js` | Kamera tenang, cara masuk, gerak hidup, reaksi, partikel |
| `bantu.js` | `sh` (satu bidikan), `jd`/`judul` (tulisan), `jatuh`, `lengkung`, `pop`, `gratis` (kartu gratis), `penutup` (kartu akhir) |
| `bahan.js`, `benda.js` | Bahan kayu, logam, kain. Meja, piring, HP, dan lainnya |
| `manusia.js` | Orang dengan jari, bibir, kelopak mata |
| `stage.js`, `ui.js`, `kartu.js` | Layar HP dan tablet Genfity, logo, waktu kata |
| `tajam.js` | Gaya reel 04-07 |

Mengubah `film/` mengubah **semua** video. Untuk satu video, tulis di foldernya sendiri.

## Waktu mengikuti suara

```js
at('hook')              // detik kalimat berid 'hook' mulai
end('hook')             // detik selesai
wd('pagar','manjat')    // detik kata yang berawalan "manjat" di kalimat 'pagar'
```

Jangan menulis detik mentah. Kalau suara diganti, semuanya ikut bergeser.

## Contoh terkecil

```js
import {S,THREE,at,end,wd,suasana,tanah,putar,cue,kitar} from '/film/sinema.js';
import {F,sh,K,jd,judul} from '/film/bantu.js';
const kotak=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({color:'#ef5a12'}));kotak.castShadow=true;S.add(kotak);
const isi=t=>{suasana('pagi');kotak.position.y=.5+Math.abs(Math.sin(t*3))};          // semua dari t, tidak menyimpan keadaan
const kam=K([0,{p:kitar([0,.6,0],7,.1,.25),l:[0,.6,0],f:30,fok:[0,.6,0],ap:.1,roll:0,gy:0}],
            [4,{p:kitar([0,.6,0],6,.2,.25),l:[0,.6,0],f:30,fok:[0,.6,0],ap:.1,roll:0,gy:0},'halus']);
sh(0,99,isi,kam);jd('Judul pendek',at('hook'),end('hook'),{r:0});
putar({c:{},film:F,atas:judul,musik:[['jalan','0','D']],bpm:112});
```

Contoh lengkap: `reels/08-stiker-hantu/` (detail tinggi), `reels/17b-anti-mantan-mainan/` (kamera tenang, satu ambilan), `reels/04-antre-kompor-nganggur/` (disukai user, gaya lama).

## Aturan gambar

Selera terbaru selalu ada di `docs/koreksi-user.md`. Yang sudah pasti:

- **Pakai 11 teknik gambar** di `10-pilihan.md`, dan gerak siap pakai di `gerak.js` sebelum menulis sendiri.
- **Kamera tenang.** `roll:0, gy:0`. Tidak berputar-putar, sedikit potongan, meluncur pelan. Penonton selalu tahu ini di mana.
- **Tidak terlalu dekat.** Tokoh terlihat utuh dan menghadap kamera.
- **Benda menempel di tempatnya.** Yang dipegang ikut posisi tangan, yang berenang ada di dalam air. Cek dari dekat.
- **Satu kejadian, satu gerak jelas.** Ada ancang-ancang, gerak, lalu berhenti sebentar.
- **Tiap video dunianya beda**: bahan, warna, bentuk tokoh, cara bercerita. Bukan cuma ganti lokasi.
- **Tiap video juga punya cara ambil gambar sendiri** (permintaan user 28 Des 2026). Sebelum menulis adegan, isi 5 baris ini dan pastikan beda dari 2 video terakhir di tabel Rotasi `docs/bank-pola.md`: dunia, skala (raksasa, miniatur, seukuran orang), cara kamera, cara tokoh bergerak, warna dan cahaya. Yang sudah terpakai: 17c = gang sore, kamera lurus; 12b = meja peta, miniatur dan orang sungguhan, kamera ganti sudut tiap adegan.
- **Ekspresi terbaca**: wajah tokoh menghadap kamera minimal sekali per adegan, tangan tidak menutupi mulut, dan ekspresi berubah saat ceritanya berubah.
- **Detail tetap tinggi**: benda kecil di latar hidup, bahan terlihat nyata.
- Judul mulai dari y 288 ke bawah. Teks bawah di y 1452. Kanvas 1080 x 1920.
- Tidak boleh `Math.random()` atau menyimpan keadaan antar gambar. Pakai `rnd` atau hitung dari `t`.

## Cara memeriksa

```
node tools/reel.mjs cek <nama>                      # 48 gambar sepanjang film
node tools/reel.mjs cek <nama> 3.2,3.4,3.6 --w 540  # detik tertentu, lebih besar
node tools/reel.mjs aman <nama>                     # merah = ketutup tombol aplikasi
```

**Gambar diam tidak cukup.** Tiga video ditolak karena geraknya tidak pernah dilihat. Render potongan kecil lalu jejerkan rapat:

```
REEL=<nama> node tools/render.mjs video --from 8 --to 14 --w 540 --out out/tes.mp4
ffmpeg -y -i out/tes.mp4 -vf "fps=8,scale=180:-2,tile=12x4" -frames:v 1 out/tes.jpg
```

Di PowerShell, baris pertama ditulis: `$env:REEL="<nama>"; node tools/render.mjs video --from 8 --to 14 --w 540 --out out/tes.mp4`

Minimal 3 putaran. Tiap putaran perbaiki 3 yang terburuk.
