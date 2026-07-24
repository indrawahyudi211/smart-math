/**
 * engine/gamification.js
 * Semua elemen gamifikasi (Tahap 8) dihitung dari data SUNGGUHAN yang sudah
 * ada (latihanHistory, examHistory, latihanProgress) — bukan angka contoh.
 * Dipanggil oleh modules/latihan.js dan modules/simulasiUjian.js lewat
 * recordSession() setiap kali satu sesi selesai dikerjakan.
 */
import { get as storeGet, set as storeSet } from '../core/store.js';

const XP_PER_LEVEL = 300;

// ---------- util tanggal ----------
function todayStr(){ return new Date().toISOString().slice(0, 10); }
function daysBetween(a, b){ return Math.round((new Date(a) - new Date(b)) / 86400000); }
function weekKeyStr(date = new Date()){
  const d = new Date(date);
  const day = d.getDay() || 7;
  d.setDate(d.getDate() - day + 1); // mundur ke hari Senin minggu ini
  return d.toISOString().slice(0, 10);
}

// ---------- definisi badge ----------
// check(ctx) menerima ringkasan statistik terkini dan mengembalikan true/false.
const BADGE_DEFS = [
  { id: 'langkah-pertama', icon: '🥉', label: 'Langkah Pertama', check: ctx => ctx.totalSesi >= 1 },
  { id: 'pemula-konsisten', icon: '🥈', label: 'Pemula Konsisten', check: ctx => ctx.totalSesi >= 5 },
  { id: 'nilai-sempurna', icon: '💯', label: 'Nilai Sempurna', check: ctx => ctx.adaNilaiSempurna },
  { id: 'master-level-3', icon: '🥇', label: 'Master Level 3', check: ctx => (ctx.latihanProgress[3]?.bestNilai ?? 0) >= 60 },
  { id: 'maraton-ujian', icon: '🏅', label: 'Maraton Ujian', check: ctx => ctx.totalUjian >= 3 },
  { id: 'juara-semua-level', icon: '👑', label: 'Juara Semua Level', check: ctx => [1,2,3,4,5].every(l => (ctx.latihanProgress[l]?.bestNilai ?? 0) >= 60) },
];

export function getGamState(){
  return {
    xp: storeGet('xp', 0),
    unlockedBadges: storeGet('unlockedBadges', []),
    dailyMission: storeGet('dailyMission', null),
    weeklyChallenge: storeGet('weeklyChallenge', null),
    streak: storeGet('streak', { count: 0, lastDate: null }),
  };
}

export function levelFromXP(xp){
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const xpIntoLevel = xp % XP_PER_LEVEL;
  const persen = Math.round((xpIntoLevel / XP_PER_LEVEL) * 100);
  return { level, xpIntoLevel, xpTarget: XP_PER_LEVEL, persen };
}

/**
 * Dipanggil setelah SATU sesi Latihan/Ujian selesai dinilai.
 * sessionInfo: { sumber:'latihan'|'ujian', nilai, benar, salah, lulus }
 * Mengembalikan ringkasan perubahan (untuk ditampilkan di layar hasil).
 */
export function recordSession(sessionInfo){
  const { sumber, nilai, benar, salah, lulus } = sessionInfo;

  // ---- 1. Hitung & simpan XP ----
  let xpGained = benar * 10 - salah * 2;
  if(lulus) xpGained += 20;
  if(sumber === 'ujian') xpGained += 50;
  if(nilai >= 80) xpGained += 30;
  xpGained = Math.max(0, xpGained);

  const xpSebelum = storeGet('xp', 0);
  const levelSebelum = levelFromXP(xpSebelum).level;
  const xpBaru = xpSebelum + xpGained;
  storeSet('xp', xpBaru);
  const levelBaru = levelFromXP(xpBaru).level;

  // ---- 2. Streak harian ----
  const streak = storeGet('streak', { count: 0, lastDate: null });
  const hariIni = todayStr();
  if(streak.lastDate !== hariIni){
    const selisih = streak.lastDate ? daysBetween(hariIni, streak.lastDate) : null;
    streak.count = selisih === 1 ? streak.count + 1 : 1;
    streak.lastDate = hariIni;
    storeSet('streak', streak);
  }

  // ---- 3. Misi Harian: "Selesaikan 1 sesi hari ini" ----
  let dailyMission = storeGet('dailyMission', null);
  let misiHarianBaruSelesai = false;
  if(!dailyMission || dailyMission.date !== hariIni){
    dailyMission = { date: hariIni, target: 1, progress: 0, claimed: false };
  }
  if(!dailyMission.claimed){
    dailyMission.progress = Math.min(dailyMission.target, dailyMission.progress + 1);
    if(dailyMission.progress >= dailyMission.target){
      dailyMission.claimed = true;
      misiHarianBaruSelesai = true;
      storeSet('xp', storeGet('xp', 0) + 20); // bonus misi harian
    }
  }
  storeSet('dailyMission', dailyMission);

  // ---- 4. Tantangan Mingguan: "Selesaikan 3 sesi minggu ini" ----
  const mingguIni = weekKeyStr();
  let weeklyChallenge = storeGet('weeklyChallenge', null);
  let tantanganMingguanBaruSelesai = false;
  if(!weeklyChallenge || weeklyChallenge.weekKey !== mingguIni){
    weeklyChallenge = { weekKey: mingguIni, target: 3, progress: 0, claimed: false };
  }
  if(!weeklyChallenge.claimed){
    weeklyChallenge.progress += 1;
    if(weeklyChallenge.progress >= weeklyChallenge.target){
      weeklyChallenge.claimed = true;
      tantanganMingguanBaruSelesai = true;
      storeSet('xp', storeGet('xp', 0) + 100); // bonus tantangan mingguan
    }
  }
  storeSet('weeklyChallenge', weeklyChallenge);

  // ---- 5. Cek badge baru ----
  const latihanHistory = storeGet('latihanHistory', []);
  const examHistory = storeGet('examHistory', []);
  const ctx = {
    totalSesi: latihanHistory.length + examHistory.length,
    totalUjian: examHistory.length,
    adaNilaiSempurna: [...latihanHistory, ...examHistory].some(s => s.nilai === 100) || nilai === 100,
    latihanProgress: storeGet('latihanProgress', {}),
  };
  const unlockedSebelum = storeGet('unlockedBadges', []);
  const badgeBaru = BADGE_DEFS.filter(b => !unlockedSebelum.includes(b.id) && b.check(ctx));
  if(badgeBaru.length > 0){
    storeSet('unlockedBadges', [...unlockedSebelum, ...badgeBaru.map(b => b.id)]);
  }

  return {
    xpGained,
    xpTotal: storeGet('xp', 0),
    naikLevel: levelBaru > levelSebelum,
    levelBaru,
    misiHarianBaruSelesai,
    tantanganMingguanBaruSelesai,
    badgeBaru,
  };
}

export function getAllBadgesWithStatus(){
  const unlocked = storeGet('unlockedBadges', []);
  return BADGE_DEFS.map(b => ({ ...b, unlocked: unlocked.includes(b.id) }));
}
