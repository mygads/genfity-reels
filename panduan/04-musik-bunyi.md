# Musik dan bunyi

Semuanya **dibuat sendiri lewat kode** di `tools/audio.py`, jadi tidak ada urusan hak cipta. Contohnya bisa didengar di `stok/musik/` dan `stok/fx/` (cloud), daftarnya di `stok/DAFTAR.md`.

## Memakai yang ada

Sebut namanya di `film.js`, tidak perlu menyalin file:

```js
cue('koinUp', at('gratis'), 0.8);              // nama, detik, keras
musik: [['jalan','0','masalah'], ['tegang','masalah','solusi'], ['pesta','solusi','D']]
```

`'0'` = awal, `'D'` = akhir, sisanya nama titik potong di `c:{}`. Musik otomatis mengecil saat ada suara orang.

Rasa musik: `jalan` (ceria angklung), `tegang`, `pesta`, `lesu` (sepi, lucu), `detektif`, `bursa` (berita), `seram` (horor lucu), `koto` (Jepang), `pabrik`, `misi` (agen rahasia), `rindu` (sinetron), `barak` (perang), `radio` (tua), `senar`, `gim` (8-bit), `mainan` (kayu, marimba).

## Aturan

- Setiap benda yang terlihat bergerak punya bunyi, **tepat di detiknya**, dengan bahan yang cocok (kayu, logam, kertas, air).
- Rasa musik beda dari dua video terakhir.
- Ada satu momen hening pendek sebelum kejutan (`mute`).
- Keras akhir -14 LUFS, puncak di bawah -1 dB. Diatur otomatis.
- Jangan memakai lagu dari perpustakaan Instagram atau TikTok untuk promosi: izinnya tidak untuk konten bisnis.

## Membuat bunyi atau musik baru

1. Bunyi: tambah fungsi di `B3()`, daftarkan di `b.update({...})` dan kerasnya di `lv.update({...})`. Bahan dasarnya: `modal` (benda padat bergetar), `kayu`, `gesekan`, `klik`, `sub`, `sapuan` (angin), `ruang` (gema), `tumpuk` (gabung).
2. Musik: tulis `def namabaru(b0,b1,g=1)` seperti `mainan`, tambah di `MUSIK`. Dihitung per ketukan.
3. Ekspor lagi supaya agen lain bisa mendengar: `node tools/reel.mjs stok`, lalu `node tools/awan.mjs kirim stok`.

## Musik dari luar

Perlu izin user dulu, sebutkan nama file, sumber, dan ukurannya. Utamakan lisensi CC0 atau yang jelas boleh untuk iklan. Simpan di `stok/musik/` dengan catatan sumber dan lisensi di file `.md` di sebelahnya.
