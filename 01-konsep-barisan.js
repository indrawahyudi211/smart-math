/**
 * data/soal/level-3.js — DIBANGKITKAN oleh scripts/generate-soal.mjs
 * Jangan diedit manual angkanya; edit generator lalu jalankan ulang skrip
 * supaya jawaban & pembahasan tetap konsisten dengan soal.
 */
export default [
  {
    "id": "L3-Q01",
    "tipe": "konsep",
    "tingkatKesulitan": "Sedang",
    "konsepDiuji": "Barisan Aritmetika",
    "indikator": "Menentukan suku ke-n barisan aritmetika dari a dan b",
    "soal": "Diketahui barisan aritmetika dengan suku pertama a=2 dan beda b=3. Tentukan U8.",
    "opsi": [
      "23",
      "26",
      "-19",
      "30"
    ],
    "jawabanIndex": 0,
    "pembahasan": "U8 = a+(8-1)b = 2+(7)(3) = 23.",
    "nomor": 1
  },
  {
    "id": "L3-Q02",
    "tipe": "konsep",
    "tingkatKesulitan": "Sedang",
    "konsepDiuji": "Deret Aritmetika",
    "indikator": "Menghitung jumlah n suku pertama deret aritmetika",
    "soal": "Diketahui barisan aritmetika a=5, b=3. Tentukan S10.",
    "opsi": [
      "370",
      "200",
      "320",
      "185"
    ],
    "jawabanIndex": 3,
    "pembahasan": "U10=5+(9)(3)=32. S10=10/2 x (5+32) = 185.",
    "nomor": 2
  },
  {
    "id": "L3-Q03",
    "tipe": "konsep",
    "tingkatKesulitan": "Sedang",
    "konsepDiuji": "Barisan Geometri",
    "indikator": "Menentukan suku ke-n barisan geometri dari a dan r",
    "soal": "Diketahui barisan geometri dengan suku pertama a=4 dan rasio r=4. Tentukan U6.",
    "opsi": [
      "4096",
      "4096,1",
      "16384",
      "0"
    ],
    "jawabanIndex": 0,
    "pembahasan": "U6 = a . r^(6-1) = 4 x 4^5 = 4096.",
    "nomor": 3
  },
  {
    "id": "L3-Q04",
    "tipe": "konsep",
    "tingkatKesulitan": "Sedang",
    "konsepDiuji": "Deret Geometri",
    "indikator": "Menghitung jumlah n suku pertama deret geometri (r != 1)",
    "soal": "Diketahui barisan geometri a=2, r=2. Tentukan S7.",
    "opsi": [
      "-254",
      "254",
      "126",
      "14"
    ],
    "jawabanIndex": 1,
    "pembahasan": "S7 = a(r^7-1)/(r-1) = 2(2^7-1)/(2-1) = 254.",
    "nomor": 4
  },
  {
    "id": "L3-Q05",
    "tipe": "konsep",
    "tingkatKesulitan": "Sedang",
    "konsepDiuji": "Deret Geometri Tak Hingga",
    "indikator": "Menghitung S-tak-hingga dari a dan r (-1<r<1)",
    "soal": "Diketahui deret geometri tak hingga dengan a=12 dan r=0,6. Tentukan S(tak hingga).",
    "opsi": [
      "37,2",
      "4,8",
      "7,5",
      "30"
    ],
    "jawabanIndex": 3,
    "pembahasan": "S(tak hingga) = a/(1-r) = 12/(1-0,6) = 30.",
    "nomor": 5
  },
  {
    "id": "L3-Q06",
    "tipe": "konsep",
    "tingkatKesulitan": "Sedang",
    "konsepDiuji": "Barisan Aritmetika",
    "indikator": "Menentukan suku ke-n barisan aritmetika dari a dan b",
    "soal": "Diketahui barisan aritmetika dengan suku pertama a=12 dan beda b=4. Tentukan U13.",
    "opsi": [
      "72",
      "-36",
      "60",
      "64"
    ],
    "jawabanIndex": 2,
    "pembahasan": "U13 = a+(13-1)b = 12+(12)(4) = 60.",
    "nomor": 6
  },
  {
    "id": "L3-Q07",
    "tipe": "konsep",
    "tingkatKesulitan": "Sedang",
    "konsepDiuji": "Deret Aritmetika",
    "indikator": "Menghitung jumlah n suku pertama deret aritmetika",
    "soal": "Diketahui barisan aritmetika a=15, b=3. Tentukan S15.",
    "opsi": [
      "562,5",
      "1080",
      "540",
      "855"
    ],
    "jawabanIndex": 2,
    "pembahasan": "U15=15+(14)(3)=57. S15=15/2 x (15+57) = 540.",
    "nomor": 7
  },
  {
    "id": "L3-Q08",
    "tipe": "konsep",
    "tingkatKesulitan": "Sedang",
    "konsepDiuji": "Barisan Geometri",
    "indikator": "Menentukan suku ke-n barisan geometri dari a dan r",
    "soal": "Diketahui barisan geometri dengan suku pertama a=5 dan rasio r=3. Tentukan U6.",
    "opsi": [
      "1215",
      "3645",
      "0,02",
      "1215,1"
    ],
    "jawabanIndex": 0,
    "pembahasan": "U6 = a . r^(6-1) = 5 x 3^5 = 1215.",
    "nomor": 8
  },
  {
    "id": "L3-Q09",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Aritmetika (Kontekstual)",
    "indikator": "Memodelkan situasi pengguna aplikasi teknologi sebagai barisan/deret aritmetika",
    "soal": "Dalam konteks pengguna aplikasi teknologi, nilai pada periode pertama adalah 8 dan setiap periode berikutnya bertambah tetap sebesar 3. Tentukan total akumulasi nilai selama 6 periode pertama.",
    "opsi": [
      "138",
      "186",
      "93",
      "102"
    ],
    "jawabanIndex": 2,
    "pembahasan": "Model: a=8, b=3, n=6. U6=23. S6=6/2(8+23)=93.",
    "nomor": 9
  },
  {
    "id": "L3-Q10",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Geometri (Kontekstual)",
    "indikator": "Memodelkan situasi investasi sebagai barisan/deret geometri",
    "soal": "Dalam konteks investasi, nilai awal adalah 3 dan setiap periode berlipat dengan rasio 2. Tentukan total akumulasi selama 5 periode pertama.",
    "opsi": [
      "15",
      "-93",
      "93",
      "45"
    ],
    "jawabanIndex": 2,
    "pembahasan": "Model: a=3, r=2, n=5. S5=a(r^5-1)/(r-1)=93.",
    "nomor": 10
  },
  {
    "id": "L3-Q11",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Aritmetika (Kontekstual)",
    "indikator": "Memodelkan situasi tabungan sebagai barisan/deret aritmetika",
    "soal": "Dalam konteks tabungan, nilai pada periode pertama adalah 12 dan setiap periode berikutnya bertambah tetap sebesar 5. Tentukan total akumulasi nilai selama 8 periode pertama.",
    "opsi": [
      "376",
      "236",
      "472",
      "256"
    ],
    "jawabanIndex": 1,
    "pembahasan": "Model: a=12, b=5, n=8. U8=47. S8=8/2(12+47)=236.",
    "nomor": 11
  },
  {
    "id": "L3-Q12",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Geometri (Kontekstual)",
    "indikator": "Memodelkan situasi bonus penjualan sebagai barisan/deret geometri",
    "soal": "Dalam konteks bonus penjualan, nilai awal adalah 5 dan setiap periode berlipat dengan rasio 1,5. Tentukan total akumulasi selama 7 periode pertama.",
    "opsi": [
      "35",
      "103,91",
      "-160,86",
      "160,86"
    ],
    "jawabanIndex": 3,
    "pembahasan": "Model: a=5, r=1,5, n=7. S7=a(r^7-1)/(r-1)=160,86.",
    "nomor": 12
  },
  {
    "id": "L3-Q13",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Aritmetika (Kontekstual)",
    "indikator": "Memodelkan situasi cicilan sebagai barisan/deret aritmetika",
    "soal": "Dalam konteks cicilan, nilai pada periode pertama adalah 16 dan setiap periode berikutnya bertambah tetap sebesar 7. Tentukan total akumulasi nilai selama 10 periode pertama.",
    "opsi": [
      "475",
      "950",
      "510",
      "790"
    ],
    "jawabanIndex": 0,
    "pembahasan": "Model: a=16, b=7, n=10. U10=79. S10=10/2(16+79)=475.",
    "nomor": 13
  },
  {
    "id": "L3-Q14",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Geometri (Kontekstual)",
    "indikator": "Memodelkan situasi produksi pabrik sebagai barisan/deret geometri",
    "soal": "Dalam konteks produksi pabrik, nilai awal adalah 3 dan setiap periode berlipat dengan rasio 2,5. Tentukan total akumulasi selama 5 periode pertama.",
    "opsi": [
      "76,13",
      "-193,31",
      "15",
      "193,31"
    ],
    "jawabanIndex": 3,
    "pembahasan": "Model: a=3, r=2,5, n=5. S5=a(r^5-1)/(r-1)=193,31.",
    "nomor": 14
  },
  {
    "id": "L3-Q15",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Aritmetika (Kontekstual)",
    "indikator": "Memodelkan situasi penjualan toko sebagai barisan/deret aritmetika",
    "soal": "Dalam konteks penjualan toko, nilai pada periode pertama adalah 20 dan setiap periode berikutnya bertambah tetap sebesar 4. Tentukan total akumulasi nilai selama 6 periode pertama.",
    "opsi": [
      "360",
      "192",
      "180",
      "240"
    ],
    "jawabanIndex": 2,
    "pembahasan": "Model: a=20, b=4, n=6. U6=40. S6=6/2(20+40)=180.",
    "nomor": 15
  },
  {
    "id": "L3-Q16",
    "tipe": "cerita",
    "tingkatKesulitan": "Sedang-Tinggi",
    "konsepDiuji": "Deret Geometri (Kontekstual)",
    "indikator": "Memodelkan situasi kapasitas stadion sebagai barisan/deret geometri",
    "soal": "Dalam konteks kapasitas stadion, nilai awal adalah 5 dan setiap periode berlipat dengan rasio 2. Tentukan total akumulasi selama 7 periode pertama.",
    "opsi": [
      "635",
      "-635",
      "315",
      "35"
    ],
    "jawabanIndex": 0,
    "pembahasan": "Model: a=5, r=2, n=7. S7=a(r^7-1)/(r-1)=635.",
    "nomor": 16
  },
  {
    "id": "L3-Q17",
    "tipe": "cerita",
    "tingkatKesulitan": "Tinggi",
    "konsepDiuji": "Deret Geometri Tak Hingga (Kontekstual)",
    "indikator": "Memodelkan proses pertumbuhan bakteri yang berlangsung tanpa henti sebagai deret geometri tak hingga",
    "soal": "Dalam konteks pertumbuhan bakteri, kontribusi periode pertama adalah 6 dan setiap periode berikutnya menyusut menjadi 0,3 kali periode sebelumnya, berlangsung tanpa henti. Tentukan total akumulasi keseluruhan.",
    "opsi": [
      "4,2",
      "8,57",
      "4,62",
      "10,37"
    ],
    "jawabanIndex": 1,
    "pembahasan": "Karena berlangsung tanpa henti dengan rasio 0,3 (memenuhi -1<r<1), gunakan S(tak hingga)=a/(1-r)=6/(1-0,3)=8,57.",
    "nomor": 17
  },
  {
    "id": "L3-Q18",
    "tipe": "cerita",
    "tingkatKesulitan": "Tinggi",
    "konsepDiuji": "Deret Geometri Tak Hingga (Kontekstual)",
    "indikator": "Memodelkan proses populasi rusa di taman nasional yang berlangsung tanpa henti sebagai deret geometri tak hingga",
    "soal": "Dalam konteks populasi rusa di taman nasional, kontribusi periode pertama adalah 8 dan setiap periode berikutnya menyusut menjadi 0,4 kali periode sebelumnya, berlangsung tanpa henti. Tentukan total akumulasi keseluruhan.",
    "opsi": [
      "4,8",
      "13,33",
      "16,53",
      "5,71"
    ],
    "jawabanIndex": 1,
    "pembahasan": "Karena berlangsung tanpa henti dengan rasio 0,4 (memenuhi -1<r<1), gunakan S(tak hingga)=a/(1-r)=8/(1-0,4)=13,33.",
    "nomor": 18
  },
  {
    "id": "L3-Q19",
    "tipe": "hots",
    "tingkatKesulitan": "Tinggi",
    "konsepDiuji": "Barisan Aritmetika (Sistem Persamaan)",
    "indikator": "Menentukan a dan b dari dua suku yang diketahui, lalu suku lain",
    "soal": "Pada suatu barisan aritmetika, U2=5 dan U5=17. Tentukan U10.",
    "opsi": [
      "41",
      "37",
      "-35",
      "-17"
    ],
    "jawabanIndex": 1,
    "pembahasan": "U5-U2=(5-2)b -> b=(17-5)/3=4. a=U2-(2-1)b=1. U10=a+(10-1)b=37.",
    "nomor": 19
  },
  {
    "id": "L3-Q20",
    "tipe": "hots",
    "tingkatKesulitan": "Tinggi",
    "konsepDiuji": "Barisan Geometri (Sistem Persamaan)",
    "indikator": "Menentukan a dan r dari dua suku yang diketahui, lalu suku lain",
    "soal": "Pada suatu barisan geometri, U2=5 dan U5=40. Tentukan U7.",
    "opsi": [
      "160,1",
      "320",
      "0,04",
      "160"
    ],
    "jawabanIndex": 3,
    "pembahasan": "U5/U2=r^3 -> r=2. a=U2/r^1=2,5. U7=a.r^(7-1)=160.",
    "nomor": 20
  },
  {
    "id": "L3-Q21",
    "tipe": "hots",
    "tingkatKesulitan": "Tinggi",
    "konsepDiuji": "Hubungan Un dan Sn",
    "indikator": "Menurunkan rumus Un dari Sn yang diberikan dalam bentuk n",
    "soal": "Diketahui Sn = 4n^2 + 3n untuk suatu barisan. Tentukan U8.",
    "opsi": [
      "63",
      "118",
      "67",
      "280"
    ],
    "jawabanIndex": 0,
    "pembahasan": "Un=Sn-Sn-1 = [4n^2+3n] - [4(n-1)^2+3(n-1)] = 4(2n-1)+3. Untuk n=8: U8=4(2(8)-1)+3=63.",
    "nomor": 21
  },
  {
    "id": "L3-Q22",
    "tipe": "hots",
    "tingkatKesulitan": "Tinggi",
    "konsepDiuji": "Barisan Aritmetika (Sistem Persamaan)",
    "indikator": "Menentukan a dan b dari dua suku yang diketahui, lalu suku lain",
    "soal": "Pada suatu barisan aritmetika, U2=8 dan U5=29. Tentukan U10.",
    "opsi": [
      "71",
      "-32",
      "64",
      "-62"
    ],
    "jawabanIndex": 2,
    "pembahasan": "U5-U2=(5-2)b -> b=(29-8)/3=7. a=U2-(2-1)b=1. U10=a+(10-1)b=64.",
    "nomor": 22
  },
  {
    "id": "L3-Q23",
    "tipe": "hots",
    "tingkatKesulitan": "Tinggi",
    "konsepDiuji": "Barisan Geometri (Sistem Persamaan)",
    "indikator": "Menentukan a dan r dari dua suku yang diketahui, lalu suku lain",
    "soal": "Pada suatu barisan geometri, U2=8 dan U5=64. Tentukan U7.",
    "opsi": [
      "256,1",
      "512",
      "256",
      "0,06"
    ],
    "jawabanIndex": 2,
    "pembahasan": "U5/U2=r^3 -> r=2. a=U2/r^1=4. U7=a.r^(7-1)=256.",
    "nomor": 23
  },
  {
    "id": "L3-Q24",
    "tipe": "hots",
    "tingkatKesulitan": "Tinggi",
    "konsepDiuji": "Hubungan Un dan Sn",
    "indikator": "Menurunkan rumus Un dari Sn yang diberikan dalam bentuk n",
    "soal": "Diketahui Sn = 4n^2 + 2n untuk suatu barisan. Tentukan U6.",
    "opsi": [
      "50",
      "156",
      "46",
      "84"
    ],
    "jawabanIndex": 2,
    "pembahasan": "Un=Sn-Sn-1 = [4n^2+2n] - [4(n-1)^2+2(n-1)] = 4(2n-1)+2. Untuk n=6: U6=4(2(6)-1)+2=46.",
    "nomor": 24
  },
  {
    "id": "L3-Q25",
    "tipe": "hots",
    "tingkatKesulitan": "Tinggi",
    "konsepDiuji": "Barisan Aritmetika (Sistem Persamaan)",
    "indikator": "Menentukan a dan b dari dua suku yang diketahui, lalu suku lain",
    "soal": "Pada suatu barisan aritmetika, U2=11 dan U5=41. Tentukan U10.",
    "opsi": [
      "101",
      "-47",
      "-89",
      "91"
    ],
    "jawabanIndex": 3,
    "pembahasan": "U5-U2=(5-2)b -> b=(41-11)/3=10. a=U2-(2-1)b=1. U10=a+(10-1)b=91.",
    "nomor": 25
  }
];
