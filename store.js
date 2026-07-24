export default {
  id: 'barisan-aritmetika',
  order: 3,
  title: 'Barisan Aritmetika',
  formula: 'Un = a + (n − 1)b',
  penjelasan: 'Barisan aritmetika adalah barisan dengan selisih (beda) tetap antar dua suku berurutan. Beda dilambangkan b = Un − Un−1. Jika b positif, barisan naik; jika b negatif, barisan turun.',
  animasi: { type: 'barisan', a: 5, b: 4, n: 6 },
  contoh: {
    sederhana: {
      soal: 'Diketahui a=3 dan b=5. Tentukan U10.',
      penyelesaian: 'U10 = a+(10−1)b = 3+9(5) = 3+45 = 48.'
    },
    sedang: {
      soal: 'Sebuah gedung pertunjukan menyusun kursi berbentuk barisan aritmetika: baris pertama 12 kursi, tiap baris berikutnya bertambah 4 kursi. Tentukan jumlah kursi pada baris ke-15.',
      penyelesaian: 'Model: a=12, b=4. U15 = 12+(15−1)(4) = 12+56 = 68 kursi.'
    },
    hots: {
      soal: 'Pada barisan aritmetika, U3=17 dan U7=33. Tentukan a, b, dan U20.',
      penyelesaian: 'U3=a+2b=17 dan U7=a+6b=33. Kurangkan: 4b=16 → b=4. Maka a=17−2(4)=9. U20=9+19(4)=9+76=85.'
    }
  },
  kesalahanUmum: 'Kesalahan paling sering: memakai eksponen "n" bukan "(n−1)" saat mensubstitusi ke rumus Un=a+(n−1)b — misalnya untuk suku ke-10, yang dikalikan dengan b seharusnya 9, bukan 10.',
  latihanSingkat: [
    {
      soal: 'Barisan aritmetika a=7, b=−2. Nilai U8 = ...',
      opsi: ['−7', '7', '−9', '9'],
      jawabanIndex: 0,
      pembahasan: 'U8 = 7+(8−1)(−2) = 7−14 = −7.'
    },
    {
      soal: 'Jika U5=20 dan b=3, maka a = ...',
      opsi: ['8', '20', '17', '32'],
      jawabanIndex: 0,
      pembahasan: 'U5=a+4b → 20=a+12 → a=8.'
    },
    {
      soal: 'Ciri utama barisan aritmetika adalah...',
      opsi: ['Rasio antar suku tetap', 'Selisih antar suku tetap', 'Selalu naik', 'Selalu bilangan bulat'],
      jawabanIndex: 1,
      pembahasan: 'Barisan aritmetika dicirikan oleh beda (selisih) yang tetap antar suku berurutan.'
    }
  ]
};
