/**
 * data/materi/10-kesalahan-umum.js
 * Topik khusus: review lintas-topik. materi.js mendeteksi field
 * "mistakeList" dan merender kartu "Salah vs Benar", bukan trio contoh.
 */
export default {
  id: 'kesalahan-umum',
  order: 10,
  title: 'Kesalahan Umum',
  formula: null,
  penjelasan: 'Rangkuman kesalahan yang paling sering terjadi di seluruh topik Barisan & Deret — baik untuk mengulang sebelum ujian maupun untuk memeriksa pemahaman sendiri.',
  animasi: null,
  mistakeList: [
    {
      topik: 'Barisan Aritmetika',
      salah: 'Memakai eksponen "n" (bukan "n−1") saat substitusi ke Un=a+(n−1)b.',
      benar: 'Selalu kurangi 1 dari posisi suku sebelum dikalikan b: Un=a+(n−1)b.'
    },
    {
      topik: 'Barisan Geometri',
      salah: 'Menghitung rasio dengan Un−1/Un (terbalik).',
      benar: 'Rasio r = Un/Un−1 — suku SESUDAH dibagi suku SEBELUM.'
    },
    {
      topik: 'Konsep Deret',
      salah: 'Menganggap Un dan Sn adalah hal yang sama.',
      benar: 'Un = satu suku tertentu; Sn = jumlah beberapa suku pertama. Un=Sn−Sn−1.'
    },
    {
      topik: 'Deret Geometri',
      salah: 'Memakai rumus Sn=a(r^n−1)/(r−1) walau r=1 (pembagian dengan nol).',
      benar: 'Jika r=1, pakai Sn=n·a.'
    },
    {
      topik: 'Deret Geometri Tak Hingga',
      salah: 'Memakai rumus S∞=a/(1−r) tanpa memeriksa syarat −1<r<1.',
      benar: 'Periksa dulu syarat kekonvergenan; jika |r|≥1, S∞ tidak terdefinisi.'
    },
    {
      topik: 'Soal Aplikasi Nyata',
      salah: 'Langsung mencoba-coba rumus tanpa memodelkan cerita terlebih dahulu.',
      benar: 'Identifikasi dulu jenis pola (beda tetap = aritmetika, rasio tetap = geometri) dari konteks cerita.'
    }
  ],
  kesalahanUmum: null,
  latihanSingkat: [
    {
      soal: 'Rasio r=Un−1/Un adalah kesalahan karena...',
      opsi: ['Arah pembagian terbalik, seharusnya Un/Un−1', 'Rumusnya benar', 'Hanya berlaku untuk aritmetika', 'r tidak pernah dihitung dengan pembagian'],
      jawabanIndex: 0,
      pembahasan: 'Rasio yang benar adalah suku sesudah dibagi suku sebelum: r=Un/Un−1.'
    },
    {
      soal: 'Jika r=1 pada deret geometri, rumus yang harus dipakai adalah...',
      opsi: ['Sn=a(r^n−1)/(r−1)', 'Sn=n·a', 'Sn=n/2(a+Un)', 'S∞=a/(1−r)'],
      jawabanIndex: 1,
      pembahasan: 'Rumus umum deret geometri tidak berlaku saat r=1 (pembagian dengan nol) — gunakan Sn=n·a.'
    },
    {
      soal: 'Sebelum memakai S∞=a/(1−r), yang WAJIB diperiksa lebih dulu adalah...',
      opsi: ['Nilai a harus positif', 'Syarat −1<r<1', 'n harus genap', 'b harus 0'],
      jawabanIndex: 1,
      pembahasan: 'Rumus S∞ hanya berlaku jika deret konvergen, yaitu saat −1<r<1.'
    }
  ]
};
