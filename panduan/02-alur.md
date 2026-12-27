# Dari ide sampai siap upload

| Tahap | Perintah atau file | Hasil |
|---|---|---|
| 1. Pilih ide | `docs/rencana-40-video.md`, `docs/strategi-70.md`, `docs/bank-ide.md` | nomor dan judul |
| 2. Cek selera | `docs/koreksi-user.md`, `inspirasi/DAFTAR.md` | tahu yang disukai dan ditolak |
| 3. Naskah | `reels/<nama>/naskah.json` | dikunci sebelum direkam |
| 4. Suara | `node tools/reel.mjs suara <nama>` | `rekaman.mp3`, `vo.wav`, `timing.json` |
| 5. Contoh pendek | `dunia.js`, `film.js`, render 20-30 detik | **kirim ke user, tunggu jawabannya** |
| 6. Adegan lengkap | `film.js` sampai akhir | gambar dan gerak dicek 3 putaran |
| 7. Musik dan bunyi | daftar `cue` dan `musik` di `film.js` | ikut waktu kata |
| 8. Render dan periksa | `jadi`, lalu `periksa` | harus LOLOS |
| 9. Caption | `upload.txt` | lengkap untuk tiga aplikasi |
| 10. Kirim | `kemas`, `unggah`, `awan.mjs sinkron` | ada di cloud, user yang memposting |

Nama reel: `NN-kata-kata` huruf kecil, contoh `18-warung-di-bulan`. Naskah 07-76 sudah ditulis, suara 04-17 sudah direkam. Cek yang terbaru: `node tools/reel.mjs daftar`.

## Bentuk naskah

`naskah.json` berisi blok. `gap` = jeda setelah blok (detik). `id` unik, dipakai di `film.js`. Tanda emosi dalam kurung siku tidak tampil di layar.

```json
[
 {"rate":"+16%","gap":0.45,"lines":[
  {"id":"hook","text":"[curious] Yang antre dua puluh orang, tapi kompornya nganggur. Kok bisa?"}
 ]}
]
```

Menulis banyak sekaligus: satu file `.txt` (contoh `docs/naskah-17-33.txt`), lalu `uv run python tools/tulis.py <file>`.

## Rumus naskah yang disukai

Premis boleh ngawur, ilmunya harus benar, promosinya satu kali di belakang, kalimat terakhir balik ke lelucon awal.

1. Hook di bawah 4 detik, sesuatu yang janggal dan kelihatan di gambar.
2. Sebabnya, dengan perumpamaan sehari-hari yang diperagakan.
3. Istilah nyata: "ini namanya, bottleneck".
4. Cara mengatasinya, berguna walau tidak daftar.
5. Genfity Order setelah sekitar 70%: paket **Free** gratis (Starter sekarang berbayar), order.genfity.com.
6. Tokoh yang sial dari awal dibayar di kalimat terakhir.

Pola lain, takaran kata, dan aturan klaim ada di skill.
