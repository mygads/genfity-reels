# Suara (VO)

## Pilihan user

**Fikry - Soft Indonesian, ElevenLabs v4 Turbo.** Semua video memakai suara yang sama. Setelannya di `suara.json`:

| Setelan | Nilai |
|---|---|
| Model | `eleven_v4_turbo` (utama) atau `eleven_v4` (lebih ekspresif, dua kali lebih mahal) |
| Voice ID | `9FTRiYGus1Go14CGxTDt` |
| Bahasa | `id` |
| Stability | 0.4 (0.3 lebih hidup, 0.55 lebih rata) |
| Similarity | 0.75 |

## Tiga cara

**1. Otomatis** (butuh `OPENROUTER_API_KEY` di `.env`):

```
node tools/reel.mjs suara <nama>
node tools/reel.mjs suara <nama> --mesin v4
node tools/reel.mjs suara <nama> --take 2
```

**2. Lewat web ElevenLabs** (tanpa kunci):

```
node tools/reel.mjs teks <nama>
```

Tempel isi `reels/<nama>/elevenlabs.txt` di ElevenLabs, pilih Fikry dan model v4, unduh MP3, lalu:

```
node tools/reel.mjs pasang <nama> "path/rekaman.mp3"
```

**3. Sudah ada rekamannya.** Ambil dari cloud: `node tools/awan.mjs ambil reels/<nama>`. Suara 04-17 sudah direkam. **Jangan direkam ulang.**

| Mesin | Biaya kira-kira per 80 detik | Boleh untuk jualan? |
|---|---|---|
| `turbo` | $0.06 | lihat catatan |
| `v4` | $0.12 | lihat catatan |
| `gemini` | gratis, terbatas per hari | cek ketentuannya |
| `fish` | gratis untuk tes | versi gratis tidak boleh |
| `edge` | gratis | hanya untuk mencoba |

Izin komersial ElevenLabs lewat OpenRouter belum ketemu tertulis jelas. Paket berbayar langsung di ElevenLabs sudah termasuk izin komersial. Harga dicek 25 Desember 2026, bisa berubah.

Mesin `infron` di kode sudah mati (kuncinya diblokir). Jangan dipakai.

## Supaya enak didengar

- Kunci naskah dulu. Mengubah satu kata berarti merekam ulang semuanya.
- 5-8 tanda emosi per video, bahasa Inggris, tepat sebelum kalimatnya: `[curious]`, `[amused]`, `[tired voice]`, `[confident]`, `[warm, friendly voice]`.
- Jeda pakai koma, titik, `...`. Penekanan pakai HURUF BESAR.
- Angka dan singkatan ditulis seperti dibaca. Ejaan khusus sudah diatur di `lafal`: Genfity dibaca "Jenfiti", QR "kiu-ar", HP "ha-pe". Itu bukan salah ketik.
- Baris "gratis" dan alamat web jangan diberi efek suara.

Setelah suara terpasang, `timing.json` berisi waktu tiap kata. Semua gerak, teks, dan bunyi mengikuti file itu.
