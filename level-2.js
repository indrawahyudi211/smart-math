/**
 * engine/scoring.js
 * Aturan penilaian sesuai brief: Benar=+4, Salah=-1, Kosong=0.
 * Dipakai oleh modules/latihan.js (Tahap 5) dan nanti modules/simulasiUjian.js (Tahap 6).
 */

/**
 * questions: array soal {jawabanIndex, ...}
 * answers: array (index sejajar dengan questions) berisi index opsi yang dipilih, atau null jika kosong
 */
export function computeScore(questions, answers){
  let benar = 0, salah = 0, kosong = 0;
  questions.forEach((q, i) => {
    const picked = answers[i];
    if(picked === null || picked === undefined) kosong++;
    else if(picked === q.jawabanIndex) benar++;
    else salah++;
  });

  const totalSoal = questions.length;
  const skorMentah = benar * 4 + salah * -1 + kosong * 0;
  const skorMaksimal = totalSoal * 4;
  // Nilai diskalakan ke 0-100 supaya mudah dibandingkan antar level dengan jumlah soal berbeda.
  const nilai = Math.max(0, Math.round((skorMentah / skorMaksimal) * 100));
  const akurasi = totalSoal > 0 ? Math.round((benar / totalSoal) * 100) : 0;

  return { benar, salah, kosong, totalSoal, skorMentah, nilai, akurasi };
}

/** Ambang kelulusan sebuah level, dipakai untuk membuka level berikutnya. */
export const AMBANG_LULUS_NILAI = 60;

export function isLulus(hasil){
  return hasil.nilai >= AMBANG_LULUS_NILAI;
}

/**
 * Hitung rincian benar/total per topik (q.konsepDiuji) dari satu sesi
 * pengerjaan (Latihan atau Simulasi Ujian). Dipakai untuk mengakumulasi
 * "penguasaan materi" di Dashboard (Tahap 7).
 */
export function computeTopicBreakdown(questions, answers){
  const breakdown = {};
  questions.forEach((q, i) => {
    const topik = q.konsepDiuji || 'Lainnya';
    if(!breakdown[topik]) breakdown[topik] = { benar: 0, total: 0 };
    breakdown[topik].total++;
    if(answers[i] === q.jawabanIndex) breakdown[topik].benar++;
  });
  return breakdown;
}

/**
 * Gabungkan breakdown topik dari satu sesi baru ke dalam akumulasi yang
 * sudah tersimpan (menjumlahkan benar & total per topik).
 */
export function mergeTopicMastery(existing, fresh){
  const merged = { ...existing };
  Object.entries(fresh).forEach(([topik, val]) => {
    const prev = merged[topik] || { benar: 0, total: 0 };
    merged[topik] = { benar: prev.benar + val.benar, total: prev.total + val.total };
  });
  return merged;
}
