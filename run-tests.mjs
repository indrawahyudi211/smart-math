export default {
  id: 'deret-geometri',
  order: 6,
  title: 'Deret Geometri',
  formula: 'Sn = a(r^n − 1) / (r − 1),  untuk r ≠ 1',
  penjelasan: 'Deret geometri adalah jumlah n suku pertama dari barisan geometri. Rumus ini hanya berlaku ketika r≠1 — jika r=1, semua suku bernilai sama, sehingga Sn = n·a.',
  animasi: { type: 'deret-geo', a: 3, r: 2, n: 6 },
  contoh: {
    sederhana: {
      soal: 'Diketahui a=1, r=3, n=5. Tentukan S5.',
      penyelesaian: 'S5 = 1·(3⁵−1)/(3−1) = (243−1)/2 = 242/2 = 121.'
    },
    sedang: {
      soal: 'Sebuah usaha bernilai awal 5 (dalam satuan juta) tumbuh berlipat 2 kali tiap tahun. Tentukan total akumulasi nilai usaha selama 6 tahun (S6).',
      penyelesaian: 'a=5, r=2, n=6. S6 = 5·(2⁶−1)/(2−1) = 5·63 = 315.'
    },
    hots: {
      soal: 'Suatu deret geometri memiliki rasio r=3. Jika S3=26, tentukan nilai a, lalu tentukan S6.',
      penyelesaian: 'S3 = a(3³−1)/(3−1) = a·26/2 = 13a. Karena S3=26 → 13a=26 → a=2. S6 = a(3⁶−1)/(3−1) = 2·(729−1)/2 = 2·364 = 728.'
    }
  },
  kesalahanUmum: 'Rumus Sn=a(r^n−1)/(r−1) HANYA berlaku untuk r≠1. Jika r=1 rumus ini menghasilkan pembagian dengan nol — dalam kasus itu gunakan Sn=n·a karena semua suku bernilai sama dengan a.',
  latihanSingkat: [
    {
      soal: 'Diketahui a=3, r=2, n=4. Nilai S4 = ...',
      opsi: ['45', '24', '48', '36'],
      jawabanIndex: 0,
      pembahasan: 'S4 = 3(2⁴−1)/(2−1) = 3·15 = 45.'
    },
    {
      soal: 'Jika r=1 pada deret geometri dengan a=7 dan n=5, maka S5 = ...',
      opsi: ['7', '35', '12', '2.401'],
      jawabanIndex: 1,
      pembahasan: 'Saat r=1, semua suku sama dengan a, sehingga Sn=n·a=5·7=35.'
    },
    {
      soal: 'Diketahui a=4, r=3, n=3. Nilai S3 = ...',
      opsi: ['52', '36', '40', '48'],
      jawabanIndex: 0,
      pembahasan: 'S3 = 4(3³−1)/(3−1) = 4·26/2 = 52.'
    }
  ]
};
