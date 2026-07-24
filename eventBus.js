/**
 * data/materi/02-konsep-deret.js
 */
export default {
  id: 'konsep-deret',
  order: 2,
  title: 'Konsep Deret',
  formula: 'Sn = U1 + U2 + ... + Un',
  penjelasan: 'Deret adalah penjumlahan dari suku-suku suatu barisan. Sn melambangkan jumlah n suku pertama. Deret BUKAN barisan itu sendiri — Un adalah satu suku, sedangkan Sn adalah total dari beberapa suku.',
  animasi: { type: 'deret', a: 1, b: 1, n: 6 },
  contoh: {
    sederhana: {
      soal: 'Dari barisan 1, 2, 3, 4, 5, tentukan S5.',
      penyelesaian: 'S5 = 1+2+3+4+5 = 15.'
    },
    sedang: {
      soal: 'Diketahui Un = 2n−1 (barisan bilangan ganjil). Tentukan S6.',
      penyelesaian: 'Suku-sukunya: 1,3,5,7,9,11. S6 = 1+3+5+7+9+11 = 36. (Menariknya, jumlah n bilangan ganjil pertama selalu = n², dan 6²=36 — cocok.)'
    },
    hots: {
      soal: 'Diketahui Sn = n² + 3n untuk suatu barisan. Tentukan U1 dan rumus umum Un.',
      penyelesaian: 'U1 = S1 = 1²+3(1) = 4. Untuk n≥2: Un = Sn − Sn−1 = (n²+3n) − ((n−1)²+3(n−1)) = (n²+3n) − (n²+n−2) = 2n+2. Cek n=1: 2(1)+2=4, sama dengan U1 — jadi rumus Un=2n+2 berlaku untuk semua n≥1.'
    }
  },
  kesalahanUmum: 'Un dan Sn sering dianggap sama — padahal berbeda makna. Untuk mencari Un dari Sn yang diketahui, gunakan Un = Sn − Sn−1, lalu SELALU periksa apakah rumus tersebut juga cocok untuk n=1 (karena S0 tidak terdefinisi).',
  latihanSingkat: [
    {
      soal: 'Jika S4=20 dan S3=12 pada suatu deret, maka U4 = ...',
      opsi: ['8', '20', '12', '32'],
      jawabanIndex: 0,
      pembahasan: 'U4 = S4 − S3 = 20 − 12 = 8.'
    },
    {
      soal: 'Notasi Sn menyatakan...',
      opsi: ['Suku ke-n', 'Jumlah n suku pertama', 'Selisih suku', 'Rasio suku'],
      jawabanIndex: 1,
      pembahasan: 'Sn adalah jumlah dari suku pertama sampai suku ke-n.'
    },
    {
      soal: 'Dari barisan 2,4,6,8,10, nilai S3 adalah...',
      opsi: ['12', '6', '20', '8'],
      jawabanIndex: 0,
      pembahasan: 'S3 = 2+4+6 = 12.'
    }
  ]
};
