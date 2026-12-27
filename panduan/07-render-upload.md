# Render, periksa, kirim

```
node tools/reel.mjs jadi <nama> --cover 3.1
node tools/reel.mjs periksa <nama>
```

`jadi` sekitar 5-8 menit di laptop user. Satu render dalam satu waktu. `periksa` harus **LOLOS**: ukuran, keras suara, layar hitam atau macet, kata yang tidak terdengar.

| Hasil di `reels/<nama>/out/` | Untuk |
|---|---|
| `<nama>.mp4` | **yang diunggah.** 1080x1920, 30 fps, H.264, kualitas penuh |
| `<nama>-hp.mp4` | dikirim lewat chat saja |
| `cover.jpg` | sampul |

Setelah LOLOS, tonton lagi potongan dari MP4 jadinya, bukan dari gambar uji.

## Caption

Tulis `reels/<nama>/upload.txt`. Contek susunan `reels/05-lima-meja-jadi-warung/upload.txt`: judul, tanggal, caption Instagram, TikTok, judul Shorts, komentar yang disematkan, balasan DM, pengaturan.

- Maksimal 5 tagar per caption.
- Kalimat pertama seperti orang mencari, ditutup satu pertanyaan.
- Fakta dari luar ditulis sumbernya.
- Label AI: **nyala** di semua aplikasi. TikTok: "Merek Anda" juga nyala.
- Jam awal 19.00 WIB.

## Kirim ke cloud

```
node tools/kemas.mjs <nama> "2027-01-22 Jumat - Gim warung"
node tools/unggah.mjs "2027-01-22 Jumat - Gim warung"
node tools/awan.mjs sinkron
```

Semua baris `unggah` harus "isinya sama persis". Foldernya muncul di halaman utama cloud, siap diunduh user dari HP. **User yang memposting.**

Batas durasi yang dipakai: di bawah 2 menit 50 detik, supaya satu file bisa dipakai di Reels, TikTok, dan Shorts.

## Setelah tayang

User mengirim screenshot statistik setelah 7 hari. Isi `docs/catatan-hasil.md`, cari satu penyebab utama, ubah urutan di `docs/rencana-konten.md`.
