export default {
  id: 'deret-aritmetika',
  order: 4,
  title: 'Deret Aritmetika',
  formula: 'Sn = n/2 · (2a + (n−1)b)  =  n/2 · (a + Un)',
  penjelasan: 'Deret aritmetika adalah jumlah n suku pertama dari barisan aritmetika. Ada dua bentuk rumus — bentuk kedua (memakai Un) lebih cepat dipakai JIKA Un sudah diketahui atau mudah dihitung terlebih dahulu.',
  animasi: { type: 'deret', a: 5, b: 4, n: 6 },
  contoh: {
    sederhana: {
      soal: 'Diketahui a=2, b=3, n=10. Tentukan S10.',
      penyelesaian: 'U10 = 2+9(3) = 29. S10 = 10/2 · (2+29) = 5 · 31 = 155.'
    },
    sedang: {
      soal: 'Sebuah pabrik memproduksi 120 unit barang pada bulan pertama, bertambah tetap 15 unit setiap bulan. Tentukan total produksi selama 12 bulan.',
      penyelesaian: 'a=120, b=15, n=12. U12=120+11(15)=120+165=285. S12=12/2 · (120+285)=6 · 405=2.430 unit.'
    },
    hots: {
      soal: 'Suatu deret aritmetika memiliki S10=145 dan S20=590. Tentukan a dan b.',
      penyelesaian: 'S10=5(2a+9b)=145 → 2a+9b=29. S20=10(2a+19b)=590 → 2a+19b=59. Kurangkan: 10b=30 → b=3. Maka 2a=29−27=2 → a=1.'
    }
  },
  kesalahanUmum: 'Siswa sering langsung memakai rumus Sn=n/2(a+Un) padahal Un belum dihitung dulu — pastikan Un dihitung lebih dulu (atau gunakan bentuk pertama Sn=n/2(2a+(n−1)b)) jika Un belum diketahui.',
  latihanSingkat: [
    {
      soal: 'Diketahui a=4, b=2, n=5. Nilai S5 = ...',
      opsi: ['30', '20', '24', '40'],
      jawabanIndex: 3,
      pembahasan: 'U5=4+4(2)=12. S5=5/2(4+12)=5/2(16)=40.'
    },
    {
      soal: 'Rumus Sn=n/2(a+Un) paling efisien dipakai ketika...',
      opsi: ['b belum diketahui', 'Un sudah diketahui/mudah dihitung', 'n sangat besar', 'a=0'],
      jawabanIndex: 1,
      pembahasan: 'Bentuk ini menghindari perlunya menghitung (n−1)b secara terpisah jika Un sudah tersedia.'
    },
    {
      soal: 'Jika S6=54 dan a=4, dan b=2, apakah nilai tersebut konsisten?',
      opsi: ['Ya, S6=54 benar', 'Tidak, seharusnya S6=42', 'Tidak, seharusnya S6=45', 'Tidak cukup data'],
      jawabanIndex: 0,
      pembahasan: 'U6=4+5(2)=14. S6=6/2(4+14)=3(18)=54. Konsisten.'
    }
  ]
};
