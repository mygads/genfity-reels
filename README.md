# Genfity Reels

Video promo 3D (9:16) Genfity Order untuk @genfity.id, dibuat dari kode: naskah, suara, adegan 3D, musik, MP4.

**Agen AI: baca `AGENTS.md`.** Isi yang berubah-ubah (naskah, suara, referensi, ide, stok bunyi) ada di Genfity Cloud, diambil dengan `node tools/awan.mjs ambil`.

## Untuk kamu

1. Buka agen apa pun, tempel salah satu kalimat di `panduan/09-prompt.md`.
2. Punya video contoh? Kirim ke agen, atau taruh di cloud, folder `_studio/referensi-masuk`.
3. Video siap upload ada di halaman utama cloud, per tanggal.

## Isi folder

| Tempat | Isi |
|---|---|
| `reels/<nama>/` | Satu reel: `naskah.json`, `film.js` (adegan), `upload.txt` (caption dan pengaturan upload), `out/` (video, versi HP, cover) |
| `film/stage.js`, `char.js`, `world.js`, `ui.js`, `anim.js`, `kartu.js` | Mesin bersama: karakter, warung, layar HP, gerak, kartu gratis dan penutup. Mengubahnya mengubah semua reel |
| `film/tajam.js`, `ao.js` | Mesin gaya baru (reel 04 ke atas): orang bersudut proporsi dewasa, langit, cuaca pagi sampai malam, judul bersorot, label penunjuk. Contoh pakai: `reels/04-antre-kompor-nganggur/` |
| `tools/reel.mjs` | Satu perintah untuk semua: `daftar`, `baru`, `suara`, `cek`, `jadi`, `periksa`, `inspirasi`, `audisi` |
| `inspirasi/` | Taruh video contoh di sini, hasil bedahnya juga di sini |

Cara kerja lengkap: `.agents/skills/reel-genfity/SKILL.md`. Panduan per topik: folder `panduan/`.

## Catatan teknis

- Suara diatur di `suara.json`. Bawaan: `turbo` (Fikry, ElevenLabs v4 Turbo lewat OpenRouter). Pilihan lain: `v4`, `gemini`, `fish`, `edge`
- Caption, adegan, dan bunyi mengikuti `timing.json`. Kalau kata acuan `wd('id','kata')` tidak ada, film berhenti dengan pesan jelas.
- `tools/dsp.py` disalin dari motion-reel (lisensi MIT, `tools/dsp.LICENSE`).
- QR di video mengarah ke https://order.genfity.com.

## Suara: tiga cara

**1. Otomatis.** Isi kunci di `.env` sekali saja (`OPENROUTER_API_KEY=` dan/atau `GEMINI_API_KEY=`), lalu:

```
node tools/reel.mjs suara <nama>
node tools/reel.mjs suara <nama> --mesin gemini
```

Pilihan mesin: `turbo` (bawaan, sekitar $0.06), `v4` (sekitar $0.12), `gemini` (gratis, terbatas per hari), `fish` (gratis untuk tes saja), `edge` (gratis).

**2. Manual lewat web.** Tanpa kunci:

```
node tools/reel.mjs teks <nama>
node tools/reel.mjs pasang <nama> "C:/path/rekaman.mp3"
```

**3. Lewat agen.** Kirim file MP3-nya dan bilang "pasang ke 05".

Setelah itu: `cek`, `jadi`, `periksa`. Gerakan, teks, dan bunyi ikut waktu suara baru.

## Paket upload

```
node tools/kemas.mjs <nama> "2027-01-05 Selasa - Judul"
```

Hasilnya di `siap-upload/`: video kualitas penuh, cover, dan teks caption. Kirim ke cloud dengan `node tools/unggah.mjs "2027-01-05 Selasa - Judul"`. File `-hp.mp4` cuma untuk dikirim lewat chat, jangan diupload.
