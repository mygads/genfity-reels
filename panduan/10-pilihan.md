# Menu pilihan: tampilan, gerak, suasana, bunyi

Lihat dulu contohnya, baru pilih. Dua video contoh ada di cloud: `stok/contoh/00-lab-efek.mp4` (11 teknik gambar, satu per satu) dan `stok/contoh/00b-lab-pilihan.mp4` (gerak, partikel, suasana). Bunyi dan musik: `stok/DAFTAR.md`.

## 11 teknik gambar

Wajib dipertimbangkan di setiap adegan. Semuanya ada di mesin `sinema.js`.

| # | Teknik | Cara pakai | Untuk |
|---|---|---|---|
| 1 | Tekstur | `BT.paving bata batuKali genteng tegel terazo kardus pasir triplek`, `B.kayu tembok beton anyam logam besi kertas ...` | Permukaan punya serat |
| 2 | Timbul | sudah ada di tiap bahan. Lebih dalam: `m.normalScale.setScalar(1.7)` | Nat dan retakan jadi dalam |
| 3 | Basah kering | `basah(BT.bata,{skala:1.3,batas:.47})` | Sebagian licin, sebagian kusam |
| 4 | Gelap di celah | kamera `{ao:1.4}` | Benda menempel, tidak mengambang |
| 5 | Bayangan | `suasana('sore')` atau `'senja'` | Matahari dari belakang, bayangan panjang |
| 6 | Tembus cahaya | `BT.daun`, `BT.kainTipis`, `BT.lilin`, atau `tembusCahaya(m)` | Daun, tirai, kertas menyala dari belakang |
| 7 | Pantulan | `lantai(BT.paving)` lalu `genangan(basah,pantul)` 0-1 | Genangan memantulkan benda |
| 8 | Tepi menyala | `BT.catMobil` atau `tepi(m,{kuat:1})` | Bentuk terpisah dari latar |
| 9 | Kabut | `kabut('#f6b67c',.04)` setelah `suasana()` | Yang jauh jadi samar |
| 10 | Lampu menyala | `nyala('#ffd9a0',4)` + kamera `{bloom:.3}` + `L1` di dekatnya | Lampu terlihat hidup |
| 11 | Warna film | selalu aktif (ACES) | Terang dan gelap menyatu |

`import {BT,basah,tepi,tembusCahaya,lantai,kabut,rumpun,rimbun,muatModel} from '/film/efek.js'`

Kalau semua dinyalakan penuh, gambar jadi ramai. Pilih satu yang jadi bintang, sisanya pelan. Tepi menyala dan bloom paling gampang kelewatan.

## Gerak

`import {KM,MASUK,HIDUP,REAKSI,Butir,Letus,pasang,tumpuk} from '/film/gerak.js'`

- **Kamera tenang** `KM`: `diam dorong mundur samping naik atas ikut pindah`. Contoh: `sh(a,b,isi,KM.dorong({ke:[0,1,0],jarak:7,maju:.15}))`. Tidak ada yang miring atau berputar.
- **Masuk dan keluar** `MASUK`: `muncul jatuh lompat geser tumbuh putar buka hilang terbang`. Contoh: `pasang(meja,[0,0,0],MASUK.jatuh(t,at('meja')))`.
- **Terus bergerak** `HIDUP`: `napas ayun lampu melayang gemetar pantul denyut angguk`.
- **Reaksi sekali** `REAKSI`: `kena gepeng kaget geleng`.
- Gabung beberapa: `pasang(g,p,tumpuk(MASUK.lompat(t,a),HIDUP.napas(t)))`.
- **Partikel** `new Butir('hujan',900,{luas:[7,5,6]})` lalu `.set(t,kuat)`: `hujan salju daun konfeti debu kunang bara gelembung`. Letusan sekali: `new Letus('konfeti',90,[0,1,0])`.
- Lain: `beruntun` (masuk satu-satu), `guling` (roda tidak licin), `tali`, `kibar` (bendera).

## Suasana

`suasana('...')`: `subuh pagi siang mendung hujan sore senja malam studio`. Suasana hujan tidak membawa air: tambahkan `Butir('hujan')`, `genangan(1,1)`, dan bunyi `hujanS`.

## Blender: perlu atau tidak?

**Tidak perlu untuk pekerjaan sehari-hari.** Mesin kita sudah punya sebelas teknik di atas, bekerja di semua agen tanpa pasang aplikasi, dan gambarnya langsung mengikuti kata di rekaman suara.

Pakai Blender hanya kalau butuh **satu model yang sulit dibuat dengan kode**: hewan, wajah detail, kendaraan rumit. Modelnya dibuat di Blender, diekspor `.glb`, lalu dimuat di sini:

```js
const kucing=await muatModel('/film/assets/model/kucing.glb',{tinggi:.4});   // otomatis berdiri di lantai
```

Memindahkan seluruh film ke Blender tidak disarankan: rendernya lebih lama, dan waktu per kata, teks, layar HP, serta kartu gratis harus dibuat ulang.

Model gratis dari internet boleh dipakai kalau lisensinya CC0 atau jelas mengizinkan iklan. Minta izin user sebelum mengunduh (nama, sumber, ukuran), simpan di `film/assets/model/`, dan catat sumber serta lisensinya di `film/assets/model/SUMBER.md`. Animasi rangka bawaan model belum didukung.
