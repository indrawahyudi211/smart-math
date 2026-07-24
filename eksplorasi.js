# SMART MATH — Catatan Arsitektur (Progres Tahap 1–3)

## Cara menjalankan
ES Modules (`import`/`export`) diblokir browser lewat `file://` (CORS).
Jalankan lewat server lokal sederhana:

    cd smart-math
    python3 -m http.server 8000
    # lalu buka http://localhost:8000 di browser

Atau pakai ekstensi "Live Server" di VS Code.

## Status per Tahap
- Tahap 1 (Arsitektur & Folder): selesai.
- Tahap 2 (Desain Antarmuka): selesai — lihat mockup statis sebelumnya.
- Tahap 3 (Navigasi & Komponen): selesai —
  - Router hash-based (`js/core/router.js`) fungsional, semua 13 halaman
    bisa dinavigasi lewat sidebar maupun URL `#/nama-halaman`.
  - `store.js` (localStorage wrapper) dan `state.js` (state di memori) siap dipakai modul lain.
  - Dark Mode FUNGSIONAL (bukan lagi mockup) — tersimpan permanen lewat store.js.
  - Komponen reusable (`components/ui.js`): Card, Tag, ProgressBar, BarisanTrail, Button.
- Tahap 4 (Modul Materi): selesai —
  - 10 topik penuh (`js/data/materi/01..10*.js`), tiap topik berisi rumus,
    penjelasan, 3 contoh berjenjang (sederhana/sedang/HOTS) dengan pembahasan
    lengkap, kesalahan umum, dan 3 soal latihan singkat interaktif (radio +
    cek jawaban + pembahasan instan).
  - Topik 9 (Ringkasan Rumus) & 10 (Kesalahan Umum) memakai tampilan khusus
    (tabel rumus / kartu salah-vs-benar) lewat field `formulaList` / `mistakeList`.
  - Ilustrasi & animasi memakai satu mesin generik (`engine/sequenceAnimator.js`)
    yang dipakai ulang oleh semua topik — bukan animasi custom per topik.
  - Navigasi 10 topik lewat pill-button di dalam halaman Materi (`modules/materi.js`).

- Tahap 5 (Modul Latihan): selesai —
  - Bank soal 5 level x 25 soal (125 soal total, semua orisinal) dibangkitkan
    lewat generator `scripts/generate-soal.mjs` — jawaban & pembahasan dihitung
    oleh kode (bukan manual) untuk menjamin akurasi, dengan distraktor dari
    kesalahan umum yang logis (salah eksponen n vs n-1, rasio terbalik, dst).
  - Komposisi tiap level PERSIS sesuai brief (15/5/5, 10/10/5, 8/10/7, 5/10/10, 5/10/10).
  - Alur: pilih level → kerjakan soal (jawaban BOLEH diubah, beda dari Simulasi
    Ujian) dengan peta soal & navigasi → submit → hasil (nilai 0-100, akurasi,
    breakdown benar/salah/kosong) → pembahasan lengkap semua soal.
  - Skoring (`engine/scoring.js`): Benar=+4, Salah=−1, Kosong=0, sesuai brief.
  - Progres & status buka/kunci level persist lewat store.js; level berikutnya
    terbuka otomatis setelah nilai ≥60 (AMBANG_LULUS_NILAI di scoring.js).
  - Validasi otomatis: seluruh 125 soal dicek (opsi 4 unik, jawabanIndex valid,
    tidak ada NaN/Infinity) — 0 error.

- Tahap 6 (Simulasi Ujian): selesai —
  - 50 soal ACAK tiap kali mencoba (20 sedang, 20 cerita, 10 HOTS), diambil dari
    bank soal Latihan yang sama (125 soal) lewat `engine/questionRandomizer.js`
    — bukan bank terpisah, supaya tidak ada duplikasi konten.
  - Timer 90 menit, auto-submit saat waktu habis; timer PAUSE otomatis jika
    siswa berpindah halaman di tengah ujian (mencegah hasil ujian tiba-tiba
    menimpa halaman lain), dan RESUME saat kembali ke halaman Simulasi Ujian.
  - Jawaban TERKUNCI permanen begitu dipilih (beda dari Latihan yang bebas diubah).
  - Riwayat setiap percobaan (nilai, akurasi, waktu pakai) tersimpan ke
    localStorage lewat store.js (key `examHistory`) — akan dipakai grafik
    perkembangan di Dashboard, Tahap 7.
  - Diuji: komposisi 50 soal selalu tepat 20/20/10, tidak ada soal duplikat
    dalam satu paket ujian, dan simulasi skoring (42 benar/5 salah/3 kosong)
    menghasilkan nilai yang sesuai perhitungan manual (163/200 → 82).

- Tahap 7 (Dashboard Analitik): selesai —
  - SEMUA data ditampilkan nyata dari localStorage — tidak ada lagi angka
    contoh statis seperti versi Tahap 1-3. Menampilkan empty-state yang ramah
    jika siswa belum pernah mengerjakan Latihan/Ujian sama sekali.
  - Rata-rata nilai, akurasi, dan waktu pengerjaan dihitung dari gabungan
    riwayat Latihan (`latihanHistory`) + Simulasi Ujian (`examHistory`).
  - Grafik Perkembangan Nilai: line chart SVG murni (`charts/chartHelpers.js`,
    tanpa library eksternal, sesuai keputusan arsitektur Tahap 1).
  - Grafik Penguasaan Materi: diakumulasi per topik (`topicMastery`) dari
    SETIAP soal yang pernah dikerjakan di Latihan maupun Ujian, diurutkan dari
    yang paling lemah.
  - Rekomendasi Latihan Berikutnya: aturan sederhana — kalau ada topik dengan
    penguasaan <70%, sarankan revisi Materi topik itu; kalau semua topik baik
    tapi ada level belum lulus, sarankan level itu; kalau semua sudah lulus,
    sarankan coba Simulasi Ujian.
  - Diuji: logika penggabungan mastery lintas-sesi (2 sesi digabung, hasil
    persentase dicek manual = 67% dan 50%, cocok) dan chart SVG tidak
    menghasilkan NaN untuk data kosong/1 titik/banyak titik.

- Tahap 8 (Gamifikasi): selesai —
  - `engine/gamification.js`: XP dihitung dari hasil sungguhan tiap sesi
    (benar×10 − salah×2, +20 bonus lulus, +50 bonus sesi Ujian, +30 bonus
    nilai≥80). Level Pengguna = XP/300 (dibulatkan). Semua dipanggil lewat
    `recordSession()` dari Latihan & Simulasi Ujian setelah submit.
  - Badge (6 buah, dicek dari data nyata: latihanHistory, examHistory,
    latihanProgress) — sekali terbuka, tersimpan permanen di `unlockedBadges`.
  - Misi Harian ("selesaikan 1 sesi hari ini", reset tiap hari, bonus +20 XP)
    dan Tantangan Mingguan ("3 sesi minggu ini", reset tiap minggu ISO,
    bonus +100 XP) — dilacak lewat store.js dengan kunci tanggal/minggu.
  - Streak harian (hari berturut-turut dengan minimal 1 sesi).
  - Leaderboard Lokal: karena aplikasi tanpa backend, diimplementasikan
    sebagai tabel lokal-per-perangkat — siswa bisa menyimpan XP mereka
    dengan sebuah nama (cocok untuk beberapa siswa bergantian memakai satu
    komputer kelas), BUKAN leaderboard multi-device real-time.
  - Halaman Beranda diperbarui memakai data XP/Level/Streak yang sungguhan
    (bukan angka contoh Tahap 1-3 lagi).
  - Halaman hasil Latihan & Simulasi Ujian kini menampilkan ringkasan reward
    (XP didapat, naik level, misi/tantangan selesai, badge baru).
  - Diuji: simulasi 5 sesi berturut lewat Node (dengan polyfill localStorage)
    — XP terkumpul benar, level naik pada ambang yang tepat, 3 badge terbuka
    sesuai kondisi masing-masing, misi harian & tantangan mingguan ter-klaim
    tepat sekali saja.

- Tahap 9 (Tanya AI): selesai —
  - KEPUTUSAN DESAIN PENTING: "Tanya AI" diimplementasikan sebagai mesin
    aturan/pencocokan pola (`engine/aiTutor.js`) yang berjalan 100% di
    browser — BUKAN memanggil API LLM eksternal. Alasannya: brief mewajibkan
    aplikasi berjalan TANPA backend, dan memanggil API model bahasa dari
    browser membutuhkan API key tersimpan di sisi klien (tidak aman) atau
    backend proxy (bertentangan dengan requirement "tanpa backend"). Kalau ke
    depannya Bapak/Ibu ingin AI Tutor sungguhan berbasis LLM, ini butuh
    keputusan arsitektur baru (menambah backend kecil) — beri tahu saya kalau
    ingin membahas opsi itu.
  - Kemampuan yang tetap terpenuhi: menjelaskan konsep (memakai data materi
    10 topik yang sudah ada), hint bertahap 2 level, penjelasan soal cerita
    & HOTS, rekomendasi belajar dari `topicMastery` sungguhan (Tahap 7).
  - ATURAN UTAMA (paling penting): AI TIDAK memberi jawaban langsung sebelum
    siswa menyatakan sudah mencoba — diuji lewat 5 skenario percakapan
    berurutan di Node, termasuk kasus edge yang semula GAGAL (soal baru yang
    mengandung angka salah terdeteksi sebagai "sudah mencoba") dan sudah
    diperbaiki serta diverifikasi ulang.
  - UI chat dengan bubble pesan, saran pertanyaan cepat, dan riwayat
    percakapan bertahan selama sesi aplikasi berjalan (reset saat reload).

- Tahap 10 (Pengujian, Optimasi, Dokumentasi): selesai —
  - `scripts/run-tests.mjs`: suite pengujian otomatis konsolidasi (30
    pemeriksaan) mencakup integritas 125 soal Latihan, komposisi 50 soal
    Simulasi Ujian, akurasi engine skoring, engine gamifikasi, dan aturan
    inti Tanya AI. Semua LULUS pada pengujian akhir.
  - Verifikasi statis: seluruh path `import` di setiap file JS dicek
    otomatis benar-benar mengarah ke file yang ada (tidak ada broken import).
  - Verifikasi server: SEMUA file (bukan sampel) di `index.html`, `css/`,
    `js/` dicoba di-serve lewat server lokal — semua 200 OK.
  - Audit kebersihan kode: tidak ada `console.log`/`debugger` tersisa di
    kode aplikasi (di luar skrip generator/test yang memang untuk CLI).
  - Ukuran proyek total ~472KB (termasuk 125 soal + 10 topik materi
    lengkap) — ringan untuk dibuka di perangkat siswa dengan koneksi terbatas.
  - `README.md` ditambahkan di root proyek: panduan menjalankan, struktur
    folder, cara menambah soal/topik materi, cara menjalankan pengujian, dan
    keterbatasan yang perlu diketahui (Tanya AI berbasis aturan, Leaderboard
    lokal-per-perangkat, tidak ada sinkronisasi antar-perangkat).

## PROYEK SELESAI (Tahap 1–10)
Semua tahap yang diminta pada brief awal sudah diimplementasikan, diuji, dan
didokumentasikan. Lihat README.md di root proyek untuk panduan penggunaan
dan pengembangan lebih lanjut.
