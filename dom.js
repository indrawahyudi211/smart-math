/**
 * data/materi/08-aplikasi-nyata.js
 * Topik ini memakai field tambahan "kasusLain" (galeri konteks singkat)
 * di luar trio contoh sederhana/sedang/HOTS, untuk menunjukkan keluasan
 * penerapan barisan & deret di berbagai bidang sesuai brief.
 */
export default {
  id: 'aplikasi-nyata',
  order: 8,
  title: 'Aplikasi dalam Kehidupan Nyata',
  formula: 'Langkah kunci: kenali dulu JENIS pola (aritmetika/geometri) dari konteks cerita, baru pilih rumus.',
  penjelasan: 'Soal aplikasi nyata menuntut siswa membangun model matematika terlebih dahulu dari suatu konteks (investasi, produksi, populasi, dsb.) sebelum bisa memakai rumus barisan/deret.',
  animasi: { type: 'deret-geo', a: 10, r: 1.2, n: 5 },
  contoh: {
    sederhana: {
      soal: '[Konteks: Ubin] Sebuah teras dipasangi ubin membentuk pola: baris pertama 6 ubin, tiap baris berikutnya bertambah 2 ubin. Tentukan jumlah ubin pada baris ke-9, dan total ubin jika ada 9 baris.',
      penyelesaian: 'Model aritmetika: a=6, b=2. U9=6+8(2)=22. S9=9/2(6+22)=4,5(28)=126 ubin.'
    },
    sedang: {
      soal: '[Konteks: Investasi] Modal awal usaha 10 (juta) tumbuh 20% tiap tahun (r=1,2). Tentukan nilai usaha pada tahun ke-5, dan total akumulasi nilai selama 5 tahun.',
      penyelesaian: 'Model geometri: a=10, r=1,2, n=5. U5=10(1,2)⁴=10(2,0736)=20,736. S5=10(1,2⁵−1)/(1,2−1)=10(1,48832)/0,2=74,416.'
    },
    hots: {
      soal: '[Konteks: Lingkungan] Luas hutan 800 ha berkurang 25% dari sisa luasnya setiap tahun (sisa jadi 75% tahun sebelumnya). (a) Tentukan sisa luas setelah tahun ke-4. (b) Jika proses ini berlangsung tanpa henti, tentukan total luas yang HILANG sepanjang waktu.',
      penyelesaian: '(a) Sisa luas = 800(0,75)ⁿ. Setelah tahun ke-4: 800(0,75)⁴=800(0,3164)=253,125 ha. (b) Luas hilang tiap tahun ke-n membentuk deret geometri dengan a=200 (yaitu 800×0,25) dan r=0,75. Total hilang tak hingga = 200/(1−0,75)=200/0,25=800 ha — sama dengan luas awal, sesuai intuisi bahwa dalam jangka sangat panjang seluruh hutan akan habis jika pola ini terus berlanjut.'
    }
  },
  kasusLain: [
    { konteks: 'Cicilan', ringkas: 'Cicilan yang menurun tetap tiap bulan membentuk barisan aritmetika turun (b negatif).' },
    { konteks: 'Menara Gelas', ringkas: 'Susunan gelas bertingkat dengan pertambahan tetap tiap tingkat — dimodelkan sebagai deret aritmetika, serupa kasus ubin/kursi.' },
    { konteks: 'Media Sosial', ringkas: 'Jumlah pembagian (share) sebuah unggahan yang berlipat ganda tiap jam adalah barisan geometri dengan r=2.' },
    { konteks: 'Populasi & Bakteri', ringkas: 'Pertumbuhan populasi yang berlipat pada interval waktu tetap (lihat topik Barisan Geometri) adalah contoh klasik penerapan barisan geometri.' }
  ],
  kesalahanUmum: 'Langkah pertama dan tersulit dalam soal aplikasi nyata adalah mengenali JENIS pola dari konteks cerita sebelum memilih rumus. Banyak siswa langsung mencoba-coba rumus tanpa memodelkan situasinya terlebih dahulu, sehingga salah pilih antara pendekatan aritmetika dan geometri.',
  latihanSingkat: [
    {
      soal: '[Konteks: Kursi Bioskop] Baris pertama 10 kursi, tiap baris bertambah tetap 5 kursi. Total kursi untuk 6 baris pertama adalah...',
      opsi: ['135', '120', '150', '90'],
      jawabanIndex: 0,
      pembahasan: 'a=10, b=5, n=6. U6=10+5(5)=35. S6=6/2(10+35)=3(45)=135.'
    },
    {
      soal: 'Sebuah konteks cerita menyebutkan nilai "berlipat ganda tiap periode tetap". Ini menandakan pola...',
      opsi: ['Aritmetika (beda tetap)', 'Geometri (rasio tetap)', 'Tidak bisa dimodelkan barisan/deret', 'Selalu tak hingga'],
      jawabanIndex: 1,
      pembahasan: '"Berlipat ganda" berarti dikalikan rasio tetap tiap periode — ciri khas barisan/deret geometri, bukan aritmetika.'
    },
    {
      soal: '[Konteks: Modal Usaha] a=2 (juta), tumbuh 3x tiap tahun (r=3), n=4 tahun. Total akumulasi (S4) adalah...',
      opsi: ['80', '54', '162', '40'],
      jawabanIndex: 0,
      pembahasan: 'S4=2(3⁴−1)/(3−1)=2(80)/2=80.'
    }
  ]
};
