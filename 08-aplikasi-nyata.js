/**
 * data/soal/level-4.js — DIBANGKITKAN oleh scripts/generate-soal.mjs
 * Jangan diedit manual angkanya; edit generator lalu jalankan ulang skrip
 * supaya jawaban & pembahasan tetap konsisten dengan soal.
 */
export default [
  {
    "id": "L4-Q01",
    "tipe": "konsep",
    "tingkatKesulitan": "Sedang",
    "konsepDiuji": "Barisan Aritmetika",
    "indikator": "Menentukan suku ke-n barisan aritmetika dari a dan b",
    "soal": "Diketahui barisan aritmetika dengan suku pertama a=2 dan beda b=3. Tentukan U9.",
    "opsi": [
      "29",
      "26",
      "-22",
      "34"
    ],
    "jawabanIndex": 1,
    "pembahasan": "U9 = a+(9-1)b = 2+(8)(3) = 26.",
    "nomor": 1
  },
  {
    "id": "L4-Q02",
    "tipe": "konsep",
    "tingkatKesulitan": "Sedang",
    "konsepDiuji": "Deret Aritmetika",
    "indikator": "Menghitung jumlah n suku pertama deret aritmetika",
    "soal": "Diketahui barisan aritmetika a=6, b=3. Tentukan S11.",
    "opsi": [
      "247,5",
      "462",
      "396",
      "231"
    ],
    "jawabanIndex": 3,
    "pembahasan": "U11=6+(10)(3)=36. S11=11/2 x (6+36) = 231.",
    "nomor": 2
  },
  {
    "id": "L4-Q03",
    "tipe": "konsep",
    "tingkatKesulitan": "Sedang",
    "konsepDiuji": "Barisan Geometri",
    "indikator": "Menentukan suku ke-n barisan geometri dari a dan r",
    "soal": "Diketahui barisan geometri dengan suku pertama a=4 dan rasio r=4. Tentukan U6.",
    "opsi": [
      "0",
      "4096",
      "4096,1",
      "16384"
    ],
    "jawabanIndex": 1,
    "pembahasan": "U6 = a . r^(6-1) = 4 x 4^5 = 4096.",
    "nomor": 3
  },
  {
    "id": "L4-Q04",
    "tipe": "konsep",
    "tingkatKesulitan": "Sedang",
    "konsepDiuji": "Deret Geometri",
    "indikator": "Menghitung jumlah n suku pertama deret geometri (r != 1)",
    "soal": "Diketahui barisan geometri a=2, r=2. Tentukan S7.",
    "opsi": [
      "254",
      "14",
      "126",
      "-254"
    ],
    "jawabanIndex": 0,
    "pembahasan": "S7 = a(r^7-1)/(r-1) = 2(2^7-1)/(2-1) = 254.",
    "nomor": 4
  },
  {
    "id": "L4-Q05",
    "tipe": "konsep",
    "tingkatKesulitan": "Sedang",
    "konsepDiuji": "Deret Geometri Tak Hingga",
    "indikator": "Menghitung S-tak-hingga dari a dan r (-1<r<1)",
    "soal": "Diketahui deret geometri tak hingga dengan a=12 dan r=0,6. Tentukan S(tak hingga).",
    "opsi": [
      "7,5",
      "4,8",
      "30",
      "37,2"
    ],
    "jawabanIndex": 2,
    "pembahasan": "S(tak hingga) = a/(1-r) = 12/(1-0,6) = 30.",
    "nomor": 5
  },
  {
    "id": "L4-Q06",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Aritmetika (Kontekstual)",
    "indikator": "Memodelkan situasi menara gelas sebagai barisan/deret aritmetika",
    "soal": "Dalam konteks menara gelas, nilai pada periode pertama adalah 8 dan setiap periode berikutnya bertambah tetap sebesar 3. Tentukan total akumulasi nilai selama 6 periode pertama.",
    "opsi": [
      "186",
      "138",
      "93",
      "102"
    ],
    "jawabanIndex": 2,
    "pembahasan": "Model: a=8, b=3, n=6. U6=23. S6=6/2(8+23)=93.",
    "nomor": 6
  },
  {
    "id": "L4-Q07",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Geometri (Kontekstual)",
    "indikator": "Memodelkan situasi pertumbuhan bakteri sebagai barisan/deret geometri",
    "soal": "Dalam konteks pertumbuhan bakteri, nilai awal adalah 3 dan setiap periode berlipat dengan rasio 2. Tentukan total akumulasi selama 5 periode pertama.",
    "opsi": [
      "-93",
      "45",
      "15",
      "93"
    ],
    "jawabanIndex": 3,
    "pembahasan": "Model: a=3, r=2, n=5. S5=a(r^5-1)/(r-1)=93.",
    "nomor": 7
  },
  {
    "id": "L4-Q08",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Aritmetika (Kontekstual)",
    "indikator": "Memodelkan situasi populasi rusa di taman nasional sebagai barisan/deret aritmetika",
    "soal": "Dalam konteks populasi rusa di taman nasional, nilai pada periode pertama adalah 14 dan setiap periode berikutnya bertambah tetap sebesar 5. Tentukan total akumulasi nilai selama 8 periode pertama.",
    "opsi": [
      "252",
      "272",
      "504",
      "392"
    ],
    "jawabanIndex": 0,
    "pembahasan": "Model: a=14, b=5, n=8. U8=49. S8=8/2(14+49)=252.",
    "nomor": 8
  },
  {
    "id": "L4-Q09",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Geometri (Kontekstual)",
    "indikator": "Memodelkan situasi pembelahan sel sebagai barisan/deret geometri",
    "soal": "Dalam konteks pembelahan sel, nilai awal adalah 5 dan setiap periode berlipat dengan rasio 1,5. Tentukan total akumulasi selama 7 periode pertama.",
    "opsi": [
      "-160,86",
      "35",
      "103,91",
      "160,86"
    ],
    "jawabanIndex": 3,
    "pembahasan": "Model: a=5, r=1,5, n=7. S7=a(r^7-1)/(r-1)=160,86.",
    "nomor": 9
  },
  {
    "id": "L4-Q10",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Aritmetika (Kontekstual)",
    "indikator": "Memodelkan situasi penyebaran unggahan media sosial sebagai barisan/deret aritmetika",
    "soal": "Dalam konteks penyebaran unggahan media sosial, nilai pada periode pertama adalah 20 dan setiap periode berikutnya bertambah tetap sebesar 7. Tentukan total akumulasi nilai selama 10 periode pertama.",
    "opsi": [
      "1030",
      "515",
      "550",
      "830"
    ],
    "jawabanIndex": 1,
    "pembahasan": "Model: a=20, b=7, n=10. U10=83. S10=10/2(20+83)=515.",
    "nomor": 10
  },
  {
    "id": "L4-Q11",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Geometri (Kontekstual)",
    "indikator": "Memodelkan situasi omzet bisnis kecil sebagai barisan/deret geometri",
    "soal": "Dalam konteks omzet bisnis kecil, nilai awal adalah 3 dan setiap periode berlipat dengan rasio 2,5. Tentukan total akumulasi selama 5 periode pertama.",
    "opsi": [
      "-193,31",
      "76,13",
      "193,31",
      "15"
    ],
    "jawabanIndex": 2,
    "pembahasan": "Model: a=3, r=2,5, n=5. S5=a(r^5-1)/(r-1)=193,31.",
    "nomor": 11
  },
  {
    "id": "L4-Q12",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Aritmetika (Kontekstual)",
    "indikator": "Memodelkan situasi pertumbuhan ekonomi daerah sebagai barisan/deret aritmetika",
    "soal": "Dalam konteks pertumbuhan ekonomi daerah, nilai pada periode pertama adalah 26 dan setiap periode berikutnya bertambah tetap sebesar 4. Tentukan total akumulasi nilai selama 6 periode pertama.",
    "opsi": [
      "276",
      "228",
      "216",
      "432"
    ],
    "jawabanIndex": 2,
    "pembahasan": "Model: a=26, b=4, n=6. U6=46. S6=6/2(26+46)=216.",
    "nomor": 12
  },
  {
    "id": "L4-Q13",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Geometri (Kontekstual)",
    "indikator": "Memodelkan situasi luas lahan konservasi sebagai barisan/deret geometri",
    "soal": "Dalam konteks luas lahan konservasi, nilai awal adalah 5 dan setiap periode berlipat dengan rasio 2. Tentukan total akumulasi selama 7 periode pertama.",
    "opsi": [
      "-635",
      "635",
      "315",
      "35"
    ],
    "jawabanIndex": 1,
    "pembahasan": "Model: a=5, r=2, n=7. S7=a(r^7-1)/(r-1)=635.",
    "nomor": 13
  },
  {
    "id": "L4-Q14",
    "tipe": "cerita",
    "tingkatKesulitan": "Tinggi",
    "konsepDiuji": "Deret Geometri Tak Hingga (Kontekstual)",
    "indikator": "Memodelkan proses bonus penjualan yang berlangsung tanpa henti sebagai deret geometri tak hingga",
    "soal": "Dalam konteks bonus penjualan, kontribusi periode pertama adalah 6 dan setiap periode berikutnya menyusut menjadi 0,3 kali periode sebelumnya, berlangsung tanpa henti. Tentukan total akumulasi keseluruhan.",
    "opsi": [
      "8,57",
      "4,2",
      "4,62",
      "10,37"
    ],
    "jawabanIndex": 0,
    "pembahasan": "Karena berlangsung tanpa henti dengan rasio 0,3 (memenuhi -1<r<1), gunakan S(tak hingga)=a/(1-r)=6/(1-0,3)=8,57.",
    "nomor": 14
  },
  {
    "id": "L4-Q15",
    "tipe": "cerita",
    "tingkatKesulitan": "Tinggi",
    "konsepDiuji": "Deret Geometri Tak Hingga (Kontekstual)",
    "indikator": "Memodelkan proses cicilan yang berlangsung tanpa henti sebagai deret geometri tak hingga",
    "soal": "Dalam konteks cicilan, kontribusi periode pertama adalah 8 dan setiap periode berikutnya menyusut menjadi 0,4 kali periode sebelumnya, berlangsung tanpa henti. Tentukan total akumulasi keseluruhan.",
    "opsi": [
      "4,8",
      "16,53",
      "13,33",
      "5,71"
    ],
    "jawabanIndex": 2,
    "pembahasan": "Karena berlangsung tanpa henti dengan rasio 0,4 (memenuhi -1<r<1), gunakan S(tak hingga)=a/(1-r)=8/(1-0,4)=13,33.",
    "nomor": 15
  },
  {
    "id": "L4-Q16",
    "tipe": "hots",
    "tingkatKesulitan": "Sangat Tinggi",
    "konsepDiuji": "Deret Geometri Tak Hingga (Logaritma)",
    "indikator": "Menentukan suku ke berapa yang pertama kali kurang dari suatu batas, memakai logaritma",
    "soal": "Barisan geometri memiliki a=8 dan r=0,5. Tentukan suku ke berapa yang PERTAMA KALI bernilai kurang dari 0,05.",
    "opsi": [
      "9",
      "10",
      "8",
      "7"
    ],
    "jawabanIndex": 0,
    "pembahasan": "a.r^(n-1) < 0,05 -> (n-1) > log(0,05/8)/log(0,5) (tanda dibalik karena log(r) negatif) -> n > 8.32 -> suku ke-9 adalah yang pertama memenuhi syarat.",
    "nomor": 16
  },
  {
    "id": "L4-Q17",
    "tipe": "hots",
    "tingkatKesulitan": "Sangat Tinggi",
    "konsepDiuji": "Kombinasi Barisan Geometri & Deret Tak Hingga (Kontekstual Kompleks)",
    "indikator": "Memodelkan proses penyusutan pada konteks menara gelas dan menghitung akumulasi tak hingga dari selisihnya",
    "soal": "Dalam konteks menara gelas dengan nilai awal 500 unit, setiap periode nilainya tersisa 0,65 kali nilai periode sebelumnya, dan proses ini berlangsung tanpa henti. (a) Tentukan sisa nilai setelah periode ke-4. (b) Tentukan total keseluruhan nilai yang berkurang sepanjang seluruh proses (dari periode 1 hingga tak hingga).",
    "opsi": [
      "500",
      "325",
      "89,25",
      "410,75"
    ],
    "jawabanIndex": 0,
    "pembahasan": "(a) Sisa periode ke-4 = a.r^4 = 500(0,65)^4 = 89,25. (b) Pengurangan tiap periode membentuk deret geometri dengan suku pertama a(1-r) dan rasio r yang sama; jumlah tak hingga deret ini = a(1-r)/(1-r) = a = 500. Ini masuk akal karena jika proses berlangsung tanpa henti, nilai sisa mendekati 0, sehingga seluruh nilai awal pada akhirnya \"berkurang\".",
    "nomor": 17
  },
  {
    "id": "L4-Q18",
    "tipe": "hots",
    "tingkatKesulitan": "Sangat Tinggi",
    "konsepDiuji": "Hubungan Un dan Sn",
    "indikator": "Menurunkan rumus Un dari Sn yang diberikan dalam bentuk n",
    "soal": "Diketahui Sn = 4n^2 + 3n untuk suatu barisan. Tentukan U8.",
    "opsi": [
      "67",
      "63",
      "118",
      "280"
    ],
    "jawabanIndex": 1,
    "pembahasan": "Un=Sn-Sn-1 = [4n^2+3n] - [4(n-1)^2+3(n-1)] = 4(2n-1)+3. Untuk n=8: U8=4(2(8)-1)+3=63.",
    "nomor": 18
  },
  {
    "id": "L4-Q19",
    "tipe": "hots",
    "tingkatKesulitan": "Sangat Tinggi",
    "konsepDiuji": "Deret Geometri Tak Hingga (Logaritma)",
    "indikator": "Menentukan suku ke berapa yang pertama kali kurang dari suatu batas, memakai logaritma",
    "soal": "Barisan geometri memiliki a=14 dan r=0,65. Tentukan suku ke berapa yang PERTAMA KALI bernilai kurang dari 0,08.",
    "opsi": [
      "12",
      "14",
      "13",
      "11"
    ],
    "jawabanIndex": 2,
    "pembahasan": "a.r^(n-1) < 0,08 -> (n-1) > log(0,08/14)/log(0,65) (tanda dibalik karena log(r) negatif) -> n > 12.99 -> suku ke-13 adalah yang pertama memenuhi syarat.",
    "nomor": 19
  },
  {
    "id": "L4-Q20",
    "tipe": "hots",
    "tingkatKesulitan": "Sangat Tinggi",
    "konsepDiuji": "Kombinasi Barisan Geometri & Deret Tak Hingga (Kontekstual Kompleks)",
    "indikator": "Memodelkan proses penyusutan pada konteks pembelahan sel dan menghitung akumulasi tak hingga dari selisihnya",
    "soal": "Dalam konteks pembelahan sel dengan nilai awal 800 unit, setiap periode nilainya tersisa 0,6 kali nilai periode sebelumnya, dan proses ini berlangsung tanpa henti. (a) Tentukan sisa nilai setelah periode ke-4. (b) Tentukan total keseluruhan nilai yang berkurang sepanjang seluruh proses (dari periode 1 hingga tak hingga).",
    "opsi": [
      "103,68",
      "696,32",
      "800",
      "480"
    ],
    "jawabanIndex": 2,
    "pembahasan": "(a) Sisa periode ke-4 = a.r^4 = 800(0,6)^4 = 103,68. (b) Pengurangan tiap periode membentuk deret geometri dengan suku pertama a(1-r) dan rasio r yang sama; jumlah tak hingga deret ini = a(1-r)/(1-r) = a = 800. Ini masuk akal karena jika proses berlangsung tanpa henti, nilai sisa mendekati 0, sehingga seluruh nilai awal pada akhirnya \"berkurang\".",
    "nomor": 20
  },
  {
    "id": "L4-Q21",
    "tipe": "hots",
    "tingkatKesulitan": "Sangat Tinggi",
    "konsepDiuji": "Hubungan Un dan Sn",
    "indikator": "Menurunkan rumus Un dari Sn yang diberikan dalam bentuk n",
    "soal": "Diketahui Sn = 4n^2 + 2n untuk suatu barisan. Tentukan U6.",
    "opsi": [
      "156",
      "50",
      "46",
      "84"
    ],
    "jawabanIndex": 2,
    "pembahasan": "Un=Sn-Sn-1 = [4n^2+2n] - [4(n-1)^2+2(n-1)] = 4(2n-1)+2. Untuk n=6: U6=4(2(6)-1)+2=46.",
    "nomor": 21
  },
  {
    "id": "L4-Q22",
    "tipe": "hots",
    "tingkatKesulitan": "Sangat Tinggi",
    "konsepDiuji": "Deret Geometri Tak Hingga (Logaritma)",
    "indikator": "Menentukan suku ke berapa yang pertama kali kurang dari suatu batas, memakai logaritma",
    "soal": "Barisan geometri memiliki a=12 dan r=0,6. Tentukan suku ke berapa yang PERTAMA KALI bernilai kurang dari 0,06.",
    "opsi": [
      "12",
      "11",
      "13",
      "10"
    ],
    "jawabanIndex": 0,
    "pembahasan": "a.r^(n-1) < 0,06 -> (n-1) > log(0,06/12)/log(0,6) (tanda dibalik karena log(r) negatif) -> n > 11.37 -> suku ke-12 adalah yang pertama memenuhi syarat.",
    "nomor": 22
  },
  {
    "id": "L4-Q23",
    "tipe": "hots",
    "tingkatKesulitan": "Sangat Tinggi",
    "konsepDiuji": "Kombinasi Barisan Geometri & Deret Tak Hingga (Kontekstual Kompleks)",
    "indikator": "Memodelkan proses penyusutan pada konteks pertumbuhan ekonomi daerah dan menghitung akumulasi tak hingga dari selisihnya",
    "soal": "Dalam konteks pertumbuhan ekonomi daerah dengan nilai awal 600 unit, setiap periode nilainya tersisa 0,75 kali nilai periode sebelumnya, dan proses ini berlangsung tanpa henti. (a) Tentukan sisa nilai setelah periode ke-4. (b) Tentukan total keseluruhan nilai yang berkurang sepanjang seluruh proses (dari periode 1 hingga tak hingga).",
    "opsi": [
      "450",
      "189,84",
      "410,16",
      "600"
    ],
    "jawabanIndex": 3,
    "pembahasan": "(a) Sisa periode ke-4 = a.r^4 = 600(0,75)^4 = 189,84. (b) Pengurangan tiap periode membentuk deret geometri dengan suku pertama a(1-r) dan rasio r yang sama; jumlah tak hingga deret ini = a(1-r)/(1-r) = a = 600. Ini masuk akal karena jika proses berlangsung tanpa henti, nilai sisa mendekati 0, sehingga seluruh nilai awal pada akhirnya \"berkurang\".",
    "nomor": 23
  },
  {
    "id": "L4-Q24",
    "tipe": "hots",
    "tingkatKesulitan": "Sangat Tinggi",
    "konsepDiuji": "Hubungan Un dan Sn",
    "indikator": "Menurunkan rumus Un dari Sn yang diberikan dalam bentuk n",
    "soal": "Diketahui Sn = 4n^2 + 1n untuk suatu barisan. Tentukan U9.",
    "opsi": [
      "130",
      "69",
      "73",
      "333"
    ],
    "jawabanIndex": 1,
    "pembahasan": "Un=Sn-Sn-1 = [4n^2+1n] - [4(n-1)^2+1(n-1)] = 4(2n-1)+1. Untuk n=9: U9=4(2(9)-1)+1=69.",
    "nomor": 24
  },
  {
    "id": "L4-Q25",
    "tipe": "hots",
    "tingkatKesulitan": "Sangat Tinggi",
    "konsepDiuji": "Deret Geometri Tak Hingga (Logaritma)",
    "indikator": "Menentukan suku ke berapa yang pertama kali kurang dari suatu batas, memakai logaritma",
    "soal": "Barisan geometri memiliki a=10 dan r=0,55. Tentukan suku ke berapa yang PERTAMA KALI bernilai kurang dari 0,09.",
    "opsi": [
      "10",
      "9",
      "8",
      "7"
    ],
    "jawabanIndex": 1,
    "pembahasan": "a.r^(n-1) < 0,09 -> (n-1) > log(0,09/10)/log(0,55) (tanda dibalik karena log(r) negatif) -> n > 8.88 -> suku ke-9 adalah yang pertama memenuhi syarat.",
    "nomor": 25
  }
];
