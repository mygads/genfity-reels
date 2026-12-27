# Pasang di mesin baru

## Yang dibutuhkan

| Alat | Untuk apa | Windows | Mac | Ubuntu / VPS |
|---|---|---|---|---|
| Git | ambil repo | `winget install Git.Git` | `brew install git` | `sudo apt install git` |
| Node 20+ | mesin video | `winget install OpenJS.NodeJS.LTS` | `brew install node` | https://nodejs.org |
| uv | menjalankan Python (Python-nya diunduh otomatis) | `winget install astral-sh.uv` | `brew install uv` | https://docs.astral.sh/uv |
| ffmpeg | gabung video dan suara | `winget install Gyan.FFmpeg` | `brew install ffmpeg` | `sudo apt install ffmpeg` |
| Google Chrome | menggambar 3D | biasanya sudah ada | sama | `npx playwright-core install --with-deps chromium` |

Tidak perlu Blender, After Effects, atau aplikasi edit video.

## Langkah

```
git clone https://github.com/mygads/genfity-reels.git
cd genfity-reels
npm ci
node tools/siap.mjs
node tools/awan.mjs ambil
```

Repo ini privat: masuk GitHub dulu dengan `gh auth login`. Mau merekam suara baru? Salin `.env.example` jadi `.env`, user yang mengisi kuncinya.

Coba dulu, harus keluar gambar:

```
node tools/reel.mjs cek 08-stiker-hantu 3,10,30
```

Hasilnya di `reels/08-stiker-hantu/out/cek.jpg`.

## Di mana sebaiknya render

| Mesin | Cocok untuk |
|---|---|
| Laptop atau PC dengan kartu grafis | **Semua, termasuk render akhir.** Laptop user: sekitar 0,1 detik per gambar, 90 detik video sekitar 5 menit |
| Home server | Naskah, suara, referensi. Render akhir kalau ada kartu grafis |
| VPS tanpa kartu grafis, atau agen cloud | Naskah, caption, riset, bedah referensi, menulis kode adegan, cek beberapa gambar. Render penuh sangat lambat |

Hasil uji tanpa kartu grafis: sekitar **17 detik per gambar**, jadi video 90 detik butuh belasan jam. Cukup untuk mengecek beberapa gambar, bukan render akhir.

Tanpa kartu grafis, tambahkan `GPU=cpu` di depan perintah: `GPU=cpu node tools/reel.mjs cek <nama> 3,10`. Di dalam Docker tambahkan juga `TANPA_SANDBOX=1`. Chrome di tempat lain: `CHROME=/path/ke/chrome`. Linux dengan kartu grafis memakai `GPU=gl-egl` (bawaan); kalau gagal coba `GPU=vulkan`.

Yang sudah dicoba sampai jadi: Windows 11 dengan Chrome. Mac dan Linux belum pernah dicoba render penuh, jadi mulai dari `cek`.

**Jangan** membagi render ke home server kalau di sana sedang jalan `genfity-ci` atau `genfity-staging`. Jangan menghentikan atau menghapus dua itu.

## Tiap agen

| Agen | Cara dia menemukan aturan | Catatan |
|---|---|---|
| Codex di laptop | `AGENTS.md` dan `.agents/skills/` otomatis | Buka folder repo. Perintah `awan.mjs` butuh izin internet |
| Codex cloud | sama | Di pengaturan environment: izinkan internet ke `cloud.genfity.my.id`, dan metode PUT, MKCOL, PROPFIND, MOVE. Skrip awal: `npm ci && node tools/awan.mjs ambil --ringan` |
| Antigravity | `AGENTS.md` dan `.agents/skills/` otomatis | Buka folder repo sebagai workspace |
| Claude Code | `CLAUDE.md` memuat `AGENTS.md`, skill di `.claude/skills/` | Ketik `/reel-genfity buat ...` |
| Agen lain (Muse, dll) | Suruh baca `AGENTS.md` | Pakai kalimat di `09-prompt.md` |
| Agen tanpa akses GitHub | Salinan panduan ada di cloud, `_studio/BACA-DULU.md` | Bisa bantu naskah, caption, ide, referensi. Tidak bisa render |
