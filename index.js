/**
 * engine/questionRandomizer.js
 * Simulasi Ujian memakai kembali bank soal Latihan (Tahap 5) — bukan bank
 * terpisah — supaya tidak ada duplikasi 50 soal baru. 125 soal dari 5 level
 * digabung, difilter per tipe, lalu diacak setiap kali ujian dimulai.
 */
import { LEVEL_QUESTION_BANK } from '../data/soal/index.js';

function shuffle(arr){
  const a = [...arr];
  for(let i = a.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildPool(){
  const all = Object.values(LEVEL_QUESTION_BANK).flat();
  return {
    sedang: all.filter(q => q.tipe === 'konsep'),   // brief menyebut "20 sedang" = soal konsep tingkat sedang
    cerita: all.filter(q => q.tipe === 'cerita'),
    hots: all.filter(q => q.tipe === 'hots'),
  };
}

/**
 * Bangun satu paket 50 soal acak sesuai komposisi brief.
 * Setiap panggilan menghasilkan urutan & pilihan soal yang berbeda.
 */
export function buildExamSet({ sedang = 20, cerita = 20, hots = 10 } = {}){
  const pool = buildPool();
  const pick = (arr, n) => shuffle(arr).slice(0, Math.min(n, arr.length));
  const combined = [
    ...pick(pool.sedang, sedang),
    ...pick(pool.cerita, cerita),
    ...pick(pool.hots, hots),
  ];
  return shuffle(combined);
}
