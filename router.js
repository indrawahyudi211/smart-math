/**
 * data/materi/09-ringkasan-rumus.js
 * Topik khusus: bukan trio contoh, melainkan tabel rujukan cepat.
 * materi.js akan mendeteksi field "formulaList" dan merender tabel,
 * bukan blok contoh sederhana/sedang/HOTS.
 */
export default {
  id: 'ringkasan-rumus',
  order: 9,
  title: 'Ringkasan Rumus',
  formula: null,
  penjelasan: 'Semua rumus inti Barisan & Deret Aritmetika-Geometri dalam satu tempat untuk rujukan cepat sebelum latihan atau ujian.',
  animasi: null,
  formulaList: [
    { topik: 'Barisan Aritmetika', rumus: 'Un = a + (n−1)b' },
    { topik: 'Deret Aritmetika', rumus: 'Sn = n/2 · (2a+(n−1)b) = n/2 · (a+Un)' },
    { topik: 'Barisan Geometri', rumus: 'Un = a · r^(n−1)' },
    { topik: 'Deret Geometri (r≠1)', rumus: 'Sn = a(r^n−1)/(r−1)' },
    { topik: 'Deret Geometri (r=1)', rumus: 'Sn = n · a' },
    { topik: 'Deret Geometri Tak Hingga', rumus: 'S∞ = a/(1−r),  syarat −1<r<1' },
    { topik: 'Hubungan Un dan Sn', rumus: 'Un = Sn − Sn−1  (untuk n≥2); U1 = S1' },
  ],
  kesalahanUmum: null,
  latihanSingkat: [
    {
      soal: 'Rumus Sn=n·a berlaku khusus untuk deret geometri ketika...',
      opsi: ['r=0', 'r=1', 'r=−1', 'a=0'],
      jawabanIndex: 1,
      pembahasan: 'Saat r=1, semua suku bernilai sama dengan a, sehingga jumlah n suku = n·a.'
    },
    {
      soal: 'Rumus Un=Sn−Sn−1 dipakai untuk...',
      opsi: ['Mencari rasio', 'Mencari suku ke-n dari rumus Sn yang diketahui', 'Mencari beda', 'Mencari S∞'],
      jawabanIndex: 1,
      pembahasan: 'Jika hanya Sn yang diketahui, Un dicari dengan mengurangkan Sn dengan Sn−1.'
    },
    {
      soal: 'Syarat agar S∞ (deret geometri tak hingga) terdefinisi adalah...',
      opsi: ['r>1', '−1<r<1', 'r=1', 'a>0'],
      jawabanIndex: 1,
      pembahasan: 'Deret geometri tak hingga hanya konvergen (punya nilai berhingga) jika −1<r<1.'
    }
  ]
};
