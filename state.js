/**
 * data/materi/01-konsep-barisan.js
 * Topik 1 dari 10 — pengantar sebelum masuk ke jenis barisan spesifik.
 */
export default {
  id: 'konsep-barisan',
  order: 1,
  title: 'Konsep Barisan',
  formula: 'Un = f(n)',
  penjelasan: 'Barisan adalah susunan bilangan yang disusun menurut pola atau aturan tertentu. Setiap bilangan dalam susunan itu disebut suku, dilambangkan U1, U2, U3, ..., Un. Pola sebuah barisan tidak harus linear — bisa kuadratik, rekursif, atau bentuk lain.',
  animasi: { type: 'barisan', a: 2, b: 3, n: 6 },
  contoh: {
    sederhana: {
      soal: 'Tentukan tiga suku berikutnya dari barisan 3, 6, 9, 12, ...',
      penyelesaian: 'Selisih antar suku tetap +3, sehingga pola berikutnya: 12+3=15, 15+3=18, 18+3=21. Jadi tiga suku berikutnya adalah 15, 18, 21.'
    },
    sedang: {
      soal: 'Diketahui Un = n² − n + 1. Tentukan U1 sampai U5.',
      penyelesaian: 'U1=1−1+1=1, U2=4−2+1=3, U3=9−3+1=7, U4=16−4+1=13, U5=25−5+1=21. Selisih antar suku (2,4,6,8) juga membentuk pola — ini disebut barisan tingkat dua.'
    },
    hots: {
      soal: 'Suatu barisan didefinisikan rekursif: Un = 2Un−1 − Un−2, dengan U1=1 dan U2=3. Tentukan U6, lalu tebak rumus umum Un.',
      penyelesaian: 'U3=2(3)−1=5, U4=2(5)−3=7, U5=2(7)−5=9, U6=2(9)−7=11. Selisih antar suku selalu tetap +2, artinya barisan rekursif ini sebenarnya adalah barisan aritmetika dengan a=1, b=2, sehingga Un=2n−1. Ini menunjukkan bahwa aturan rekursif bisa "menyembunyikan" pola aritmetika yang lebih sederhana.'
    }
  },
  kesalahanUmum: 'Siswa sering langsung mengasumsikan semua barisan berpola linear (aritmetika). Padahal pola bisa kuadratik atau rekursif — selalu periksa selisih antar suku, dan jika belum tetap, periksa selisih dari selisihnya, sebelum menyimpulkan jenis polanya.',
  latihanSingkat: [
    {
      soal: 'Pola dari barisan 5, 8, 11, 14, ... adalah...',
      opsi: ['Un = 5 + 3n', 'Un = 5 + (n−1)·3', 'Un = 3 + 5n', 'Un = 3n'],
      jawabanIndex: 1,
      pembahasan: 'Suku pertama a=5, beda tetap b=3, sehingga rumus umum barisan aritmetika Un = a+(n−1)b = 5+(n−1)·3.'
    },
    {
      soal: 'Jika Un = n² + 1, maka U4 = ...',
      opsi: ['16', '17', '15', '9'],
      jawabanIndex: 1,
      pembahasan: 'U4 = 4² + 1 = 16 + 1 = 17.'
    },
    {
      soal: 'Barisan dengan selisih antar suku yang TIDAK tetap disebut...',
      opsi: ['Selalu barisan aritmetika', 'Bukan barisan aritmetika sederhana (bisa kuadratik/lain)', 'Selalu barisan geometri', 'Tidak bisa disebut barisan'],
      jawabanIndex: 1,
      pembahasan: 'Selisih tidak tetap berarti bukan barisan aritmetika sederhana — bisa jadi kuadratik (selisih dari selisihnya tetap) atau berpola lain.'
    }
  ]
};
