# SMART MATH
### Barisan dan Deret Aritmetika & Geometri — Kelas XII SMA (Kurikulum Merdeka)

Aplikasi belajar interaktif, berjalan sepenuhnya di browser tanpa backend.
Progres belajar tersimpan di perangkat (Local Storage).

---

## 1. Cara Menjalankan

Browser memblokir ES Modules (`import`/`export`) jika dibuka langsung dari
`file://`. Jalankan lewat server lokal sederhana:

```bash
cd smart-math
python3 -m http.server 8000
```

Lalu buka **http://localhost:8000** di browser.

Alternatif: ekstensi "Live Server" di VS Code, atau `npx serve .`

---

## 2. Struktur Folder Singkat

```
smart-math/
├── index.html              # shell aplikasi
├── css/                     # tokens, base, layout, komponen (lihat css/tokens.css untuk warna)
├── js/
│   ├── app.js                # entry point — daftar 13 halaman didaftarkan di sini
│   ├── core/                 # router, localStorage wrapper, state, event bus
│   ├── components/ui.js      # komponen HTML reusable (Card, Tag, Button, dst)
│   ├── modules/               # satu file per halaman menu
│   ├── data/materi/           # 10 topik materi (rumus, contoh, latihan singkat)
│   ├── data/soal/              # bank 125 soal Latihan (DIBANGKITKAN, lihat §3)
│   ├── engine/                  # scoring, gamifikasi, AI tutor, randomizer soal, animasi
│   └── charts/                  # grafik SVG untuk Dashboard
├── scripts/
│   ├── generate-soal.mjs        # generator bank soal (lihat §3)
│   └── run-tests.mjs             # suite pengujian otomatis (lihat §4)
└── docs/ARCHITECTURE.md          # catatan teknis lengkap per tahap pengembangan
```

## 3. Menambah / Mengubah Soal Latihan

**Jangan edit `js/data/soal/level-*.js` secara manual** — file itu
dibangkitkan otomatis supaya jawaban & pembahasan selalu konsisten dengan
angka soal. Untuk menambah soal atau mengubah pola:

1. Edit generator function atau komposisi di `scripts/generate-soal.mjs`
2. Jalankan ulang: `node scripts/generate-soal.mjs`
3. Jalankan `node scripts/run-tests.mjs` untuk memastikan tidak ada yang rusak

## 4. Menjalankan Pengujian Otomatis

```bash
node scripts/run-tests.mjs
```

Menguji: integritas 125 soal, komposisi 50 soal Simulasi Ujian, akurasi
engine skoring, engine gamifikasi, dan yang paling penting — aturan
"Tanya AI tidak boleh memberi jawaban langsung sebelum siswa mencoba".

## 5. Menambah Topik Materi Baru

Tambahkan file baru di `js/data/materi/`, ikuti struktur file yang sudah
ada (lihat `01-konsep-barisan.js` sebagai contoh), lalu daftarkan di
`js/data/materi/index.js`.

## 6. Keterbatasan yang Perlu Diketahui

- **Tanya AI** adalah mesin aturan/pencocokan pola lokal (bukan LLM
  sungguhan) — ini keputusan yang disengaja karena aplikasi harus berjalan
  tanpa backend. Lihat catatan lengkap di `js/engine/aiTutor.js` dan
  `docs/ARCHITECTURE.md` Tahap 9.
- **Leaderboard Lokal** tersimpan per-perangkat, bukan multi-pengguna
  real-time — cocok untuk beberapa siswa bergantian di satu komputer kelas.
- Progres belajar tidak tersinkron antar perangkat (khas aplikasi tanpa
  backend) — kalau siswa pindah perangkat/browser, progres dimulai dari nol.
- Reset seluruh progres tersedia di halaman Pengaturan.

## 7. Riwayat Pengembangan

Dikembangkan bertahap (Tahap 1–10), dari arsitektur, desain UI, navigasi,
materi, bank soal, simulasi ujian, dashboard analitik, gamifikasi, hingga
Tanya AI — rincian lengkap tiap tahap ada di `docs/ARCHITECTURE.md`.
