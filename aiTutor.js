/**
 * modules/latihan.js
 * Halaman Latihan — 5 level x 25 soal (Tahap 5).
 * Alur: pilih level -> kerjakan soal (jawaban BOLEH diubah, beda dengan
 * Simulasi Ujian yang menguncinya) -> submit -> lihat hasil & pembahasan.
 * Progres & status buka/kunci level disimpan permanen lewat store.js.
 */
import { Card, Tag, Button, ProgressBar } from '../components/ui.js';
import { LEVEL_QUESTION_BANK } from '../data/soal/index.js';
import { computeScore, isLulus, AMBANG_LULUS_NILAI, computeTopicBreakdown, mergeTopicMastery } from '../engine/scoring.js';
import { recordSession } from '../engine/gamification.js';
import { get as storeGet, set as storeSet } from '../core/store.js';

const TOTAL_LEVEL = 5;

// ---------- state di memori untuk sesi pengerjaan yang sedang berjalan ----------
let view = 'levels';       // 'levels' | 'quiz' | 'result'
let activeLevel = 1;
let activeQuestions = [];
let userAnswers = [];       // index opsi terpilih per soal, atau null
let currentQIndex = 0;
let lastHasil = null;
let waktuMulaiLevel = null;
let lastGamReward = null;

// ---------- persistensi progres level ----------
function getProgress(){
  return storeGet('latihanProgress', { 1: { unlocked: true } });
}
function saveProgress(progress){
  storeSet('latihanProgress', progress);
}
function isLevelUnlocked(level, progress){
  if(level === 1) return true;
  return !!progress[level]?.unlocked;
}

function startLevel(level){
  activeLevel = level;
  activeQuestions = LEVEL_QUESTION_BANK[level];
  userAnswers = new Array(activeQuestions.length).fill(null);
  currentQIndex = 0;
  waktuMulaiLevel = Date.now();
  view = 'quiz';
}

function submitLevel(container){
  lastHasil = computeScore(activeQuestions, userAnswers);
  const waktuPakaiDetik = Math.round((Date.now() - waktuMulaiLevel) / 1000);

  const progress = getProgress();
  progress[activeLevel] = {
    ...(progress[activeLevel] || {}),
    unlocked: true,
    bestNilai: Math.max(progress[activeLevel]?.bestNilai ?? 0, lastHasil.nilai),
    lastNilai: lastHasil.nilai,
    attempts: (progress[activeLevel]?.attempts ?? 0) + 1,
  };
  if(isLulus(lastHasil) && activeLevel < TOTAL_LEVEL){
    progress[activeLevel + 1] = { ...(progress[activeLevel + 1] || {}), unlocked: true };
  }
  saveProgress(progress);

  // Riwayat untuk grafik perkembangan di Dashboard (Tahap 7)
  const history = storeGet('latihanHistory', []);
  history.push({
    tanggal: new Date().toISOString(),
    level: activeLevel,
    nilai: lastHasil.nilai,
    akurasi: lastHasil.akurasi,
    waktuPakaiDetik,
  });
  storeSet('latihanHistory', history);

  // Akumulasi penguasaan per topik untuk "materi yang perlu dipelajari lagi"
  const breakdown = computeTopicBreakdown(activeQuestions, userAnswers);
  const cumulative = storeGet('topicMastery', {});
  storeSet('topicMastery', mergeTopicMastery(cumulative, breakdown));

  lastGamReward = recordSession({ sumber: 'latihan', nilai: lastHasil.nilai, benar: lastHasil.benar, salah: lastHasil.salah, lulus: isLulus(lastHasil) });

  view = 'result';
  render(container);
}

// ============================================================
// RENDER: daftar level
// ============================================================
function renderLevelList(container){
  const progress = getProgress();
  const specs = [
    { n: 1, comp: '15 Konsep · 5 Cerita · 5 HOTS' },
    { n: 2, comp: '10 Konsep · 10 Cerita · 5 HOTS' },
    { n: 3, comp: '8 Konsep · 10 Cerita · 7 HOTS' },
    { n: 4, comp: '5 Konsep · 10 Cerita · 10 HOTS' },
    { n: 5, comp: '5 Konsep Kompleks · 10 Cerita Kompleks · 10 HOTS Tinggi' },
  ];
  const cards = specs.map(s => {
    const unlocked = isLevelUnlocked(s.n, progress);
    const p = progress[s.n];
    const badge = p?.bestNilai != null ? `<p class="mono muted" style="margin-top:6px;">Nilai terbaik: ${p.bestNilai}</p>` : '';
    return Card(`
      <h3>Level ${s.n}${unlocked ? '' : ' 🔒'}</h3>
      <p class="muted mono">${s.comp}</p>
      ${badge}
      ${Button(unlocked ? (p ? 'Ulangi Level' : 'Mulai') : 'Selesaikan level sebelumnya', {
        variant: unlocked ? 'primary' : 'ghost',
        attrs: `data-level="${s.n}" ${unlocked ? '' : 'disabled'}`
      })}
    `, { style: unlocked ? '' : 'opacity:0.7;' });
  }).join('');

  container.innerHTML = `
    <p class="muted">Pilih level — komposisi soal makin kompleks di level lebih tinggi. Level berikutnya terbuka setelah nilai level ini mencapai minimal ${AMBANG_LULUS_NILAI}.</p>
    <div class="grid grid-4">${cards}</div>
  `;
  container.querySelectorAll('[data-level]:not([disabled])').forEach(btn => {
    btn.addEventListener('click', () => {
      startLevel(Number(btn.dataset.level));
      render(container);
    });
  });
}

// ============================================================
// RENDER: sesi pengerjaan soal
// ============================================================
function renderQuiz(container){
  const q = activeQuestions[currentQIndex];
  const answeredCount = userAnswers.filter(a => a !== null).length;

  const palette = activeQuestions.map((_, i) => `
    <button class="btn ${i === currentQIndex ? 'btn-orange' : (userAnswers[i] !== null ? 'btn-primary' : 'btn-ghost')}"
            data-goto="${i}" style="padding:4px 0; width:32px; font-size:11px;">${i + 1}</button>
  `).join('');

  container.innerHTML = `
    <div class="topbar" style="margin-bottom:12px;">
      <div>
        <div class="section-label">Level ${activeLevel} — Soal ${currentQIndex + 1} dari ${activeQuestions.length}</div>
        <p class="muted">Terjawab: ${answeredCount}/${activeQuestions.length}</p>
      </div>
      ${Button('Keluar ke Daftar Level', { variant: 'ghost', attrs: 'id="btn-keluar"' })}
    </div>

    <div class="grid grid-2" style="align-items:start;">
      <div>
        ${Card(`
          ${Tag(q.tipe === 'konsep' ? 'Konsep' : q.tipe === 'cerita' ? 'Soal Cerita' : 'HOTS', q.tipe === 'konsep' ? 'konsep' : q.tipe === 'cerita' ? 'cerita' : 'hots')}
          <p style="margin-top:10px;">${q.soal}</p>
          <div id="opsi-holder" style="margin-top:14px;"></div>
        `)}
        <div style="display:flex; gap:8px; margin-top:14px;">
          ${Button('← Sebelumnya', { variant: 'ghost', attrs: `id="btn-prev" ${currentQIndex === 0 ? 'disabled' : ''}` })}
          ${Button('Selanjutnya →', { variant: 'primary', attrs: `id="btn-next" ${currentQIndex === activeQuestions.length - 1 ? 'disabled' : ''}` })}
          ${Button('Selesai & Lihat Hasil', { variant: 'orange', attrs: 'id="btn-selesai"' })}
        </div>
      </div>
      ${Card(`<div class="section-label">Peta Soal</div><div style="display:grid; grid-template-columns:repeat(5,1fr); gap:6px; margin-top:8px;">${palette}</div>`)}
    </div>
  `;

  const opsiHolder = container.querySelector('#opsi-holder');
  opsiHolder.innerHTML = q.opsi.map((opt, oi) => `
    <label style="display:block; padding:8px 0; cursor:pointer;">
      <input type="radio" name="opsi-soal" value="${oi}" ${userAnswers[currentQIndex] === oi ? 'checked' : ''}> ${opt}
    </label>
  `).join('');
  opsiHolder.querySelectorAll('input[type="radio"]').forEach(input => {
    input.addEventListener('change', () => {
      userAnswers[currentQIndex] = Number(input.value);
      // Refresh peta soal saja (supaya tidak kehilangan fokus input)
      container.querySelectorAll('[data-goto]')[currentQIndex]?.classList.add('btn-primary');
    });
  });

  container.querySelector('#btn-prev')?.addEventListener('click', () => { currentQIndex--; render(container); });
  container.querySelector('#btn-next')?.addEventListener('click', () => { currentQIndex++; render(container); });
  container.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', () => { currentQIndex = Number(btn.dataset.goto); render(container); });
  });
  container.querySelector('#btn-selesai').addEventListener('click', () => {
    const kosong = userAnswers.filter(a => a === null).length;
    const lanjut = kosong === 0 || confirm(`Masih ada ${kosong} soal kosong. Tetap selesaikan?`);
    if(lanjut) submitLevel(container);
  });
  container.querySelector('#btn-keluar').addEventListener('click', () => {
    if(confirm('Keluar akan membatalkan progres pengerjaan level ini. Lanjutkan?')){
      view = 'levels';
      render(container);
    }
  });
}

// ============================================================
// RENDER: hasil & pembahasan
// ============================================================
function renderResult(container){
  const h = lastHasil;
  const lulus = isLulus(h);
  const g = lastGamReward;
  const rewardBlock = g ? Card(`
      <div class="section-label">🎮 Hasil Gamifikasi</div>
      <p>+${g.xpGained} XP ${g.naikLevel ? `— 🎉 Naik ke Level Pengguna ${g.levelBaru}!` : ''}</p>
      ${g.misiHarianBaruSelesai ? '<p class="muted">✅ Misi Harian selesai (+20 XP bonus).</p>' : ''}
      ${g.tantanganMingguanBaruSelesai ? '<p class="muted">✅ Tantangan Mingguan selesai (+100 XP bonus).</p>' : ''}
      ${g.badgeBaru.length ? `<p class="muted">🏆 Badge baru: ${g.badgeBaru.map(b => `${b.icon} ${b.label}`).join(', ')}</p>` : ''}
    `, { style: 'margin-bottom:16px; border-left:4px solid var(--orange-signal);' }) : '';
  const reviewCards = activeQuestions.map((q, i) => {
    const picked = userAnswers[i];
    const benar = picked === q.jawabanIndex;
    const statusColor = picked === null ? 'var(--ink-soft)' : (benar ? 'var(--green-ok)' : 'var(--red-bad)');
    const statusText = picked === null ? '⬜ Kosong' : (benar ? '✅ Benar' : '❌ Salah');
    return Card(`
      <p style="color:${statusColor}; font-weight:600; font-size:13px;">${statusText} — Soal ${i + 1}</p>
      <p style="margin-top:6px;">${q.soal}</p>
      <p class="muted" style="margin-top:6px;"><b>Jawaban benar:</b> ${q.opsi[q.jawabanIndex]}</p>
      <p class="muted">${q.pembahasan}</p>
    `, { style: 'margin-bottom:10px;' });
  }).join('');

  container.innerHTML = `
    ${rewardBlock}
    ${Card(`
      <div class="section-label">Hasil Level ${activeLevel}</div>
      <h2 class="mono" style="font-size:36px; color:${lulus ? 'var(--green-ok)' : 'var(--red-bad)'};">${h.nilai}</h2>
      <p>${lulus ? '🎉 Selamat, Anda LULUS level ini!' : `Belum mencapai ambang batas ${AMBANG_LULUS_NILAI}. Coba lagi!`}</p>
      ${ProgressBar(h.nilai, { color: lulus ? 'var(--green-ok)' : 'var(--red-bad)' })}
      <div class="grid grid-3" style="margin-top:16px;">
        <div><div class="section-label">Benar</div><h3 class="mono">${h.benar}</h3></div>
        <div><div class="section-label">Salah</div><h3 class="mono">${h.salah}</h3></div>
        <div><div class="section-label">Kosong</div><h3 class="mono">${h.kosong}</h3></div>
      </div>
      <p class="muted" style="margin-top:10px;">Akurasi: ${h.akurasi}% · Skor mentah (Benar×4, Salah×−1): ${h.skorMentah}</p>
      <div style="display:flex; gap:8px; margin-top:16px; flex-wrap:wrap;">
        ${Button('Ulangi Level Ini', { variant: 'ghost', attrs: 'id="btn-ulangi"' })}
        ${lulus && activeLevel < TOTAL_LEVEL ? Button(`Lanjut ke Level ${activeLevel + 1} →`, { variant: 'orange', attrs: 'id="btn-lanjut-level"' }) : ''}
        ${Button('Kembali ke Daftar Level', { variant: 'primary', attrs: 'id="btn-kembali"' })}
      </div>
    `)}
    <div class="section-label" style="margin-top:20px;">Pembahasan Lengkap</div>
    ${reviewCards}
  `;

  container.querySelector('#btn-ulangi').addEventListener('click', () => { startLevel(activeLevel); render(container); });
  container.querySelector('#btn-kembali').addEventListener('click', () => { view = 'levels'; render(container); });
  container.querySelector('#btn-lanjut-level')?.addEventListener('click', () => { startLevel(activeLevel + 1); render(container); });
}

function render(container){
  if(view === 'quiz') renderQuiz(container);
  else if(view === 'result') renderResult(container);
  else renderLevelList(container);
}

export default {
  id: 'latihan',
  icon: '🧩',
  label: 'Latihan',
  render(container){
    view = 'levels'; // selalu mulai dari daftar level saat berpindah ke halaman ini
    render(container);
  }
};
