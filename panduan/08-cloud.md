# Cara kerja cloud

Alamat ada di `cloud.json`. Folder dengan tanggal di halaman utama = video siap upload. Folder `_studio` = bahan kerja semua agen.

```
_studio/
  BACA-DULU.md            untuk agen yang tidak bisa membuka GitHub
  docs/                   ide, jadwal, naskah gabungan, koreksi user, status kerja
  reels/<nama>/           naskah.json, rekaman, vo.wav, timing.json, upload.txt
  inspirasi/<folder>/     video referensi dan hasil bedahnya
  referensi-masuk/        tempat user menaruh video baru
  stok/musik  stok/fx     contoh musik dan bunyi
  panduan-salinan/        salinan panduan dari GitHub (jangan diedit di sini)
```

| Perintah | Fungsi |
|---|---|
| `node tools/awan.mjs status` | lihat bedanya, tidak mengubah apa pun |
| `node tools/awan.mjs ambil` | unduh yang baru |
| `node tools/awan.mjs ambil docs` | hanya satu bagian |
| `node tools/awan.mjs ambil --ringan` | tanpa video dan audio |
| `node tools/awan.mjs kirim` | unggah yang berubah |
| `node tools/awan.mjs sinkron` | ambil lalu kirim |

- Tidak pernah menghapus, baik di cloud maupun di sini.
- Dua agen mengubah file yang sama: versi cloud disimpan sebagai `nama.dari-cloud.md` di sebelahnya. Gabungkan ke file asli, hapus yang `.dari-cloud`, lalu `kirim`.
- `TAHAN` artinya di cloud ada versi lebih baru. Jalankan `sinkron`.
- Hanya teks, gambar, video, dan audio yang disinkron. Kode tidak pernah diambil dari cloud.
- Kalau user memasang kata sandi di tautan cloud, isi lewat variabel `CLOUD_PASSWORD`. Jangan ditulis di file repo.

## Taruh di mana?

| Yang baru | Tempat |
|---|---|
| Koreksi atau selera user | `docs/koreksi-user.md`, lalu cloud |
| Naskah, caption, ide, jadwal | `docs/` atau `reels/<nama>/`, lalu cloud |
| Cara kerja yang berlaku lama | `panduan/` atau skill, lalu GitHub |
| Kode adegan, alat, musik baru | `reels/<nama>/*.js`, `film/`, `tools/`, lalu GitHub |
