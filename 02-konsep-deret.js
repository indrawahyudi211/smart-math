/**
 * data/soal/level-5.js — DIBANGKITKAN oleh scripts/generate-soal.mjs
 * Jangan diedit manual angkanya; edit generator lalu jalankan ulang skrip
 * supaya jawaban & pembahasan tetap konsisten dengan soal.
 */
export default [
  {
    "id": "L5-Q01",
    "tipe": "konsep",
    "tingkatKesulitan": "Sedang",
    "konsepDiuji": "Barisan Aritmetika",
    "indikator": "Menentukan suku ke-n barisan aritmetika dari a dan b",
    "soal": "Diketahui barisan aritmetika dengan suku pertama a=2 dan beda b=3. Tentukan U10.",
    "opsi": [
      "29",
      "32",
      "38",
      "-25"
    ],
    "jawabanIndex": 0,
    "pembahasan": "U10 = a+(10-1)b = 2+(9)(3) = 29.",
    "nomor": 1
  },
  {
    "id": "L5-Q02",
    "tipe": "konsep",
    "tingkatKesulitan": "Sedang",
    "konsepDiuji": "Deret Aritmetika",
    "indikator": "Menghitung jumlah n suku pertama deret aritmetika",
    "soal": "Diketahui barisan aritmetika a=6, b=3. Tentukan S12.",
    "opsi": [
      "468",
      "270",
      "540",
      "288"
    ],
    "jawabanIndex": 1,
    "pembahasan": "U12=6+(11)(3)=39. S12=12/2 x (6+39) = 270.",
    "nomor": 2
  },
  {
    "id": "L5-Q03",
    "tipe": "konsep",
    "tingkatKesulitan": "Sedang",
    "konsepDiuji": "Barisan Geometri",
    "indikator": "Menentukan suku ke-n barisan geometri dari a dan r",
    "soal": "Diketahui barisan geometri dengan suku pertama a=4 dan rasio r=4. Tentukan U6.",
    "opsi": [
      "4096,1",
      "0",
      "16384",
      "4096"
    ],
    "jawabanIndex": 3,
    "pembahasan": "U6 = a . r^(6-1) = 4 x 4^5 = 4096.",
    "nomor": 3
  },
  {
    "id": "L5-Q04",
    "tipe": "konsep",
    "tingkatKesulitan": "Sedang",
    "konsepDiuji": "Deret Geometri",
    "indikator": "Menghitung jumlah n suku pertama deret geometri (r != 1)",
    "soal": "Diketahui barisan geometri a=2, r=2. Tentukan S7.",
    "opsi": [
      "126",
      "14",
      "254",
      "-254"
    ],
    "jawabanIndex": 2,
    "pembahasan": "S7 = a(r^7-1)/(r-1) = 2(2^7-1)/(2-1) = 254.",
    "nomor": 4
  },
  {
    "id": "L5-Q05",
    "tipe": "konsep",
    "tingkatKesulitan": "Sedang",
    "konsepDiuji": "Deret Geometri Tak Hingga",
    "indikator": "Menghitung S-tak-hingga dari a dan r (-1<r<1)",
    "soal": "Diketahui deret geometri tak hingga dengan a=12 dan r=0,6. Tentukan S(tak hingga).",
    "opsi": [
      "4,8",
      "7,5",
      "30",
      "37,2"
    ],
    "jawabanIndex": 2,
    "pembahasan": "S(tak hingga) = a/(1-r) = 12/(1-0,6) = 30.",
    "nomor": 5
  },
  {
    "id": "L5-Q06",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Aritmetika (Kontekstual)",
    "indikator": "Memodelkan situasi tabungan sebagai barisan/deret aritmetika",
    "soal": "Dalam konteks tabungan, nilai pada periode pertama adalah 8 dan setiap periode berikutnya bertambah tetap sebesar 3. Tentukan total akumulasi nilai selama 6 periode pertama.",
    "opsi": [
      "93",
      "186",
      "102",
      "138"
    ],
    "jawabanIndex": 0,
    "pembahasan": "Model: a=8, b=3, n=6. U6=23. S6=6/2(8+23)=93.",
    "nomor": 6
  },
  {
    "id": "L5-Q07",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Geometri (Kontekstual)",
    "indikator": "Memodelkan situasi bonus penjualan sebagai barisan/deret geometri",
    "soal": "Dalam konteks bonus penjualan, nilai awal adalah 3 dan setiap periode berlipat dengan rasio 2. Tentukan total akumulasi selama 5 periode pertama.",
    "opsi": [
      "45",
      "-93",
      "15",
      "93"
    ],
    "jawabanIndex": 3,
    "pembahasan": "Model: a=3, r=2, n=5. S5=a(r^5-1)/(r-1)=93.",
    "nomor": 7
  },
  {
    "id": "L5-Q08",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Aritmetika (Kontekstual)",
    "indikator": "Memodelkan situasi cicilan sebagai barisan/deret aritmetika",
    "soal": "Dalam konteks cicilan, nilai pada periode pertama adalah 14 dan setiap periode berikutnya bertambah tetap sebesar 5. Tentukan total akumulasi nilai selama 8 periode pertama.",
    "opsi": [
      "272",
      "252",
      "504",
      "392"
    ],
    "jawabanIndex": 1,
    "pembahasan": "Model: a=14, b=5, n=8. U8=49. S8=8/2(14+49)=252.",
    "nomor": 8
  },
  {
    "id": "L5-Q09",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Geometri (Kontekstual)",
    "indikator": "Memodelkan situasi produksi pabrik sebagai barisan/deret geometri",
    "soal": "Dalam konteks produksi pabrik, nilai awal adalah 5 dan setiap periode berlipat dengan rasio 1,5. Tentukan total akumulasi selama 7 periode pertama.",
    "opsi": [
      "160,86",
      "-160,86",
      "103,91",
      "35"
    ],
    "jawabanIndex": 0,
    "pembahasan": "Model: a=5, r=1,5, n=7. S7=a(r^7-1)/(r-1)=160,86.",
    "nomor": 9
  },
  {
    "id": "L5-Q10",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Aritmetika (Kontekstual)",
    "indikator": "Memodelkan situasi penjualan toko sebagai barisan/deret aritmetika",
    "soal": "Dalam konteks penjualan toko, nilai pada periode pertama adalah 20 dan setiap periode berikutnya bertambah tetap sebesar 7. Tentukan total akumulasi nilai selama 10 periode pertama.",
    "opsi": [
      "515",
      "550",
      "830",
      "1030"
    ],
    "jawabanIndex": 0,
    "pembahasan": "Model: a=20, b=7, n=10. U10=83. S10=10/2(20+83)=515.",
    "nomor": 10
  },
  {
    "id": "L5-Q11",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Geometri (Kontekstual)",
    "indikator": "Memodelkan situasi kapasitas stadion sebagai barisan/deret geometri",
    "soal": "Dalam konteks kapasitas stadion, nilai awal adalah 3 dan setiap periode berlipat dengan rasio 2,5. Tentukan total akumulasi selama 5 periode pertama.",
    "opsi": [
      "76,13",
      "193,31",
      "-193,31",
      "15"
    ],
    "jawabanIndex": 1,
    "pembahasan": "Model: a=3, r=2,5, n=5. S5=a(r^5-1)/(r-1)=193,31.",
    "nomor": 11
  },
  {
    "id": "L5-Q12",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Aritmetika (Kontekstual)",
    "indikator": "Memodelkan situasi susunan kursi sebagai barisan/deret aritmetika",
    "soal": "Dalam konteks susunan kursi, nilai pada periode pertama adalah 26 dan setiap periode berikutnya bertambah tetap sebesar 4. Tentukan total akumulasi nilai selama 6 periode pertama.",
    "opsi": [
      "228",
      "276",
      "216",
      "432"
    ],
    "jawabanIndex": 2,
    "pembahasan": "Model: a=26, b=4, n=6. U6=46. S6=6/2(26+46)=216.",
    "nomor": 12
  },
  {
    "id": "L5-Q13",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Geometri (Kontekstual)",
    "indikator": "Memodelkan situasi pemasangan ubin sebagai barisan/deret geometri",
    "soal": "Dalam konteks pemasangan ubin, nilai awal adalah 5 dan setiap periode berlipat dengan rasio 2. Tentukan total akumulasi selama 7 periode pertama.",
    "opsi": [
      "35",
      "315",
      "635",
      "-635"
    ],
    "jawabanIndex": 2,
    "pembahasan": "Model: a=5, r=2, n=7. S7=a(r^7-1)/(r-1)=635.",
    "nomor": 13
  },
  {
    "id": "L5-Q14",
    "tipe": "cerita",
    "tingkatKesulitan": "Tinggi",
    "konsepDiuji": "Deret Geometri Tak Hingga (Kontekstual)",
    "indikator": "Memodelkan proses pembelahan sel yang berlangsung tanpa henti sebagai deret geometri tak hingga",
    "soal": "Dalam konteks pembelahan sel, kontribusi periode pertama adalah 6 dan setiap periode berikutnya menyusut menjadi 0,3 kali periode sebelumnya, berlangsung tanpa henti. Tentukan total akumulasi keseluruhan.",
    "opsi": [
      "10,37",
      "8,57",
      "4,62",
      "4,2"
    ],
    "jawabanIndex": 1,
    "pembahasan": "Karena berlangsung tanpa henti dengan rasio 0,3 (memenuhi -1<r<1), gunakan S(tak hingga)=a/(1-r)=6/(1-0,3)=8,57.",
    "nomor": 14
  },
  {
    "id": "L5-Q15",
    "tipe": "cerita",
    "tingkatKesulitan": "Tinggi",
    "konsepDiuji": "Deret Geometri Tak Hingga (Kontekstual)",
    "indikator": "Memodelkan proses penyebaran unggahan media sosial yang berlangsung tanpa henti sebagai deret geometri tak hingga",
    "soal": "Dalam konteks penyebaran unggahan media sosial, kontribusi periode pertama adalah 8 dan setiap periode berikutnya menyusut menjadi 0,4 kali periode sebelumnya, berlangsung tanpa henti. Tentukan total akumulasi keseluruhan.",
    "opsi": [
      "5,71",
      "4,8",
      "16,53",
      "13,33"
    ],
    "jawabanIndex": 3,
    "pembahasan": "Karena berlangsung tanpa henti dengan rasio 0,4 (memenuhi -1<r<1), gunakan S(tak hingga)=a/(1-r)=8/(1-0,4)=13,33.",
    "nomor": 15
  },
  {
    "id": "L5-Q16",
    "tipe": "hots",
    "tingkatKesulitan": "Sangat Tinggi",
    "konsepDiuji": "Deret Geometri Tak Hingga (Logaritma)",
    "indikator": "Menentukan suku ke berapa yang pertama kali kurang dari suatu batas, memakai logaritma",
    "soal": "Barisan geometri memiliki a=8 dan r=0,5. Tentukan suku ke berapa yang PERTAMA KALI bernilai kurang dari 0,05.",
    "opsi": [
      "7",
      "9",
      "8",
      "10"
    ],
    "jawabanIndex": 1,
    "pembahasan": "a.r^(n-1) < 0,05 -> (n-1) > log(0,05/8)/log(0,5) (tanda dibalik karena log(r) negatif) -> n > 8.32 -> suku ke-9 adalah yang pertama memenuhi syarat.",
    "nomor": 16
  },
  {
    "id": "L5-Q17",
    "tipe": "hots",
    "tingkatKesulitan": "Sangat Tinggi",
    "konsepDiuji": "Kombinasi Barisan Geometri & Deret Tak Hingga (Kontekstual Kompleks)",
    "indikator": "Memodelkan proses penyusutan pada konteks tabungan dan menghitung akumulasi tak hingga dari selisihnya",
    "soal": "Dalam konteks tabungan dengan nilai awal 500 unit, setiap periode nilainya tersisa 0,65 kali nilai periode sebelumnya, dan proses ini berlangsung tanpa henti. (a) Tentukan sisa nilai setelah periode ke-4. (b) Tentukan total keseluruhan nilai yang berkurang sepanjang seluruh proses (dari periode 1 hingga tak hingga).",
    "opsi": [
      "410,75",
      "500",
      "325",
      "89,25"
    ],
    "jawabanIndex": 1,
    "pembahasan": "(a) Sisa periode ke-4 = a.r^4 = 500(0,65)^4 = 89,25. (b) Pengurangan tiap periode membentuk deret geometri dengan suku pertama a(1-r) dan rasio r yang sama; jumlah tak hingga deret ini = a(1-r)/(1-r) = a = 500. Ini masuk akal karena jika proses berlangsung tanpa henti, nilai sisa mendekati 0, sehingga seluruh nilai awal pada akhirnya \"berkurang\".",
    "nomor": 17
  },
  {
    "id": "L5-Q18",
    "tipe": "hots",
    "tingkatKesulitan": "Sangat Tinggi",
    "konsepDiuji": "Hubungan Un dan Sn",
    "indikator": "Menurunkan rumus Un dari Sn yang diberikan dalam bentuk n",
    "soal": "Diketahui Sn = 4n^2 + 3n untuk suatu barisan. Tentukan U8.",
    "opsi": [
      "118",
      "67",
      "280",
      "63"
    ],
    "jawabanIndex": 3,
    "pembahasan": "Un=Sn-Sn-1 = [4n^2+3n] - [4(n-1)^2+3(n-1)] = 4(2n-1)+3. Untuk n=8: U8=4(2(8)-1)+3=63.",
    "nomor": 18
  },
  {
    "id": "L5-Q19",
    "tipe": "hots",
    "tingkatKesulitan": "Sangat Tinggi",
    "konsepDiuji": "Deret Geometri Tak Hingga (Logaritma)",
    "indikator": "Menentukan suku ke berapa yang pertama kali kurang dari suatu batas, memakai logaritma",
    "soal": "Barisan geometri memiliki a=14 dan r=0,65. Tentukan suku ke berapa yang PERTAMA KALI bernilai kurang dari 0,08.",
    "opsi": [
      "11",
      "12",
      "13",
      "14"
    ],
    "jawabanIndex": 2,
    "pembahasan": "a.r^(n-1) < 0,08 -> (n-1) > log(0,08/14)/log(0,65) (tanda dibalik karena log(r) negatif) -> n > 12.99 -> suku ke-13 adalah yang pertama memenuhi syarat.",
    "nomor": 19
  },
  {
    "id": "L5-Q20",
    "tipe": "hots",
    "tingkatKesulitan": "Sangat Tinggi",
    "konsepDiuji": "Kombinasi Barisan Geometri & Deret Tak Hingga (Kontekstual Kompleks)",
    "indikator": "Memodelkan proses penyusutan pada konteks produksi pabrik dan menghitung akumulasi tak hingga dari selisihnya",
    "soal": "Dalam konteks produksi pabrik dengan nilai awal 800 unit, setiap periode nilainya tersisa 0,6 kali nilai periode sebelumnya, dan proses ini berlangsung tanpa henti. (a) Tentukan sisa nilai setelah periode ke-4. (b) Tentukan total keseluruhan nilai yang berkurang sepanjang seluruh proses (dari periode 1 hingga tak hingga).",
    "opsi": [
      "480",
      "103,68",
      "800",
      "696,32"
    ],
    "jawabanIndex": 2,
    "pembahasan": "(a) Sisa periode ke-4 = a.r^4 = 800(0,6)^4 = 103,68. (b) Pengurangan tiap periode membentuk deret geometri dengan suku pertama a(1-r) dan rasio r yang sama; jumlah tak hingga deret ini = a(1-r)/(1-r) = a = 800. Ini masuk akal karena jika proses berlangsung tanpa henti, nilai sisa mendekati 0, sehingga seluruh nilai awal pada akhirnya \"berkurang\".",
    "nomor": 20
  },
  {
    "id": "L5-Q21",
    "tipe": "hots",
    "tingkatKesulitan": "Sangat Tinggi",
    "konsepDiuji": "Hubungan Un dan Sn",
    "indikator": "Menurunkan rumus Un dari Sn yang diberikan dalam bentuk n",
    "soal": "Diketahui Sn = 4n^2 + 2n untuk suatu barisan. Tentukan U6.",
    "opsi": [
      "84",
      "156",
      "46",
      "50"
    ],
    "jawabanIndex": 2,
    "pembahasan": "Un=Sn-Sn-1 = [4n^2+2n] - [4(n-1)^2+2(n-1)] = 4(2n-1)+2. Untuk n=6: U6=4(2(6)-1)+2=46.",
    "nomor": 21
  },
  {
    "id": "L5-Q22",
    "tipe": "hots",
    "tingkatKesulitan": "Sangat Tinggi",
    "konsepDiuji": "Deret Geometri Tak Hingga (Logaritma)",
    "indikator": "Menentukan suku ke berapa yang pertama kali kurang dari suatu batas, memakai logaritma",
    "soal": "Barisan geometri memiliki a=12 dan r=0,6. Tentukan suku ke berapa yang PERTAMA KALI bernilai kurang dari 0,06.",
    "opsi": [
      "11",
      "12",
      "10",
      "13"
    ],
    "jawabanIndex": 1,
    "pembahasan": "a.r^(n-1) < 0,06 -> (n-1) > log(0,06/12)/log(0,6) (tanda dibalik karena log(r) negatif) -> n > 11.37 -> suku ke-12 adalah yang pertama memenuhi syarat.",
    "nomor": 22
  },
  {
    "id": "L5-Q23",
    "tipe": "hots",
    "tingkatKesulitan": "Sangat Tinggi",
    "konsepDiuji": "Kombinasi Barisan Geometri & Deret Tak Hingga (Kontekstual Kompleks)",
    "indikator": "Memodelkan proses penyusutan pada konteks susunan kursi dan menghitung akumulasi tak hingga dari selisihnya",
    "soal": "Dalam konteks susunan kursi dengan nilai awal 600 unit, setiap periode nilainya tersisa 0,75 kali nilai periode sebelumnya, dan proses ini berlangsung tanpa henti. (a) Tentukan sisa nilai setelah periode ke-4. (b) Tentukan total keseluruhan nilai yang berkurang sepanjang seluruh proses (dari periode 1 hingga tak hingga).",
    "opsi": [
      "189,84",
      "600",
      "410,16",
      "450"
    ],
    "jawabanIndex": 1,
    "pembahasan": "(a) Sisa periode ke-4 = a.r^4 = 600(0,75)^4 = 189,84. (b) Pengurangan tiap periode membentuk deret geometri dengan suku pertama a(1-r) dan rasio r yang sama; jumlah tak hingga deret ini = a(1-r)/(1-r) = a = 600. Ini masuk akal karena jika proses berlangsung tanpa henti, nilai sisa mendekati 0, sehingga seluruh nilai awal pada akhirnya \"berkurang\".",
    "nomor": 23
  },
  {
    "id": "L5-Q24",
    "tipe": "hots",
    "tingkatKesulitan": "Sangat Tinggi",
    "konsepDiuji": "Hubungan Un dan Sn",
    "indikator": "Menurunkan rumus Un dari Sn yang diberikan dalam bentuk n",
    "soal": "Diketahui Sn = 4n^2 + 1n untuk suatu barisan. Tentukan U9.",
    "opsi": [
      "69",
      "73",
      "130",
      "333"
    ],
    "jawabanIndex": 0,
    "pembahasan": "Un=Sn-Sn-1 = [4n^2+1n] - [4(n-1)^2+1(n-1)] = 4(2n-1)+1. Untuk n=9: U9=4(2(9)-1)+1=69.",
    "nomor": 24
  },
  {
    "id": "L5-Q25",
    "tipe": "hots",
    "tingkatKesulitan": "Sangat Tinggi",
    "konsepDiuji": "Deret Geometri Tak Hingga (Logaritma)",
    "indikator": "Menentukan suku ke berapa yang pertama kali kurang dari suatu batas, memakai logaritma",
    "soal": "Barisan geometri memiliki a=10 dan r=0,55. Tentukan suku ke berapa yang PERTAMA KALI bernilai kurang dari 0,09.",
    "opsi": [
      "9",
      "7",
      "8",
      "10"
    ],
    "jawabanIndex": 0,
    "pembahasan": "a.r^(n-1) < 0,09 -> (n-1) > log(0,09/10)/log(0,55) (tanda dibalik karena log(r) negatif) -> n > 8.88 -> suku ke-9 adalah yang pertama memenuhi syarat.",
    "nomor": 25
  }
];
