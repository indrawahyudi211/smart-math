/**
 * modules/simulasiUjian.js
 * Simulasi Ujian — Tahap 6.
 * Beda dengan Latihan: 50 soal ACAK, timer 90 menit (auto-submit saat habis),
 * dan jawaban TERKUNCI begitu dipilih (tidak bisa diubah lagi).
 */
import { Card, Tag, Button, ProgressBar } from '../components/ui.js';
import { buildExamSet } from '../engine/questionRandomizer.js';
import { computeScore, computeTopicBreakdown, mergeTopicMastery } from '../engine/scoring.js';
import { recordSession } from '../engine/gamification.js';
import { get as storeGet, set as storeSet } from '../core/store.js';
import { eventBus } from '../core/eventBus.js';

const DURASI_DETIK = 90 * 60;

let view = 'start';           // 'start' | 'exam' | 'result'
let examQuestions = [];
let userAnswers = [];
let currentQIndex = 0;
let remainingSeconds = DURASI_DETIK;
let timerHandle = null;
let hasil = null;
let waktuMulai = null;
let lastGamReward = null;

function formatWaktu(totalSeconds){
  const s = Math.max(0, totalSeconds);
  const h = String(Math.floor(s / 3600)).padStart(2, '0');
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
  const sec = String(s % 60).padStart(2, '0');
  return `${h}:${m}:${sec}`;
}

function stopTimer(){
  if(timerHandle){ clearInterval(timerHandle); timerHandle = null; }
}

// Kalau siswa pindah ke halaman lain di tengah ujian, hentikan timer supaya
// tidak terus berjalan diam-diam di background tanpa tampilan.
eventBus.on('page:changed', ({ pageId }) => {
  if(pageId !== 'ujian' && view === 'exam') stopTimer();
});

function ensureTimerRunning(container){
  if(timerHandle) return; // sudah berjalan, tidak perlu start ulang
  timerHandle = setInterval(() => {
    remainingSeconds--;
    const timerEl = container.querySelector('#exam-timer');
    if(timerEl) timerEl.textContent = formatWaktu(remainingSeconds);
    if(remainingSeconds <= 0){
      stopTimer();
      finishExam(container, true);
    }
  }, 1000);
}

function startExam(container){
  examQuestions = buildExamSet({ sedang: 20, cerita: 20, hots: 10 });
  userAnswers = new Array(examQuestions.length).fill(null);
  currentQIndex = 0;
  remainingSeconds = DURASI_DETIK;
  waktuMulai = Date.now();
  view = 'exam';

  stopTimer();
  ensureTimerRunning(container);
  render(container);
}

function finishExam(container, habisWaktu = false){
  stopTimer();
  hasil = computeScore(examQuestions, userAnswers);
  const waktuPakaiDetik = Math.round((Date.now() - waktuMulai) / 1000);

  const history = storeGet('examHistory', []);
  history.push({
    tanggal: new Date().toISOString(),
    nilai: hasil.nilai,
    akurasi: hasil.akurasi,
    benar: hasil.benar,
    salah: hasil.salah,
    kosong: hasil.kosong,
    waktuPakaiDetik,
    habisWaktu,
  });
  storeSet('examHistory', history);

  const breakdown = computeTopicBreakdown(examQuestions, userAnswers);
  const cumulative = storeGet('topicMastery', {});
  storeSet('topicMastery', mergeTopicMastery(cumulative, breakdown));

  lastGamReward = recordSession({ sumber: 'ujian', nilai: hasil.nilai, benar: hasil.benar, salah: hasil.salah, lulus: hasil.nilai >= 60 });

  view = 'result';
  render(container);
}

// ============================================================
// RENDER: layar mulai
// ============================================================
function renderStart(container){
  const history = storeGet('examHistory', []);
  const terakhir = history[history.length - 1];
  container.innerHTML = Card(`
    <div class="section-label">Simulasi Ujian</div>
    <h2>50 Soal Acak · Timer 90 Menit</h2>
    <p class="muted">Komposisi: 20 soal sedang, 20 soal cerita, 10 soal HOTS — diacak dari bank soal, urutan berbeda setiap kali mencoba.</p>
    <p class="muted">⚠️ Jawaban akan TERKUNCI begitu dipilih dan tidak dapat diubah. Ujian akan otomatis diselesaikan jika waktu habis.</p>
    ${terakhir ? `<p class="muted mono" style="margin-top:10px;">Percobaan terakhir: nilai ${terakhir.nilai}, akurasi ${terakhir.akurasi}%</p>` : ''}
    ${Button('Mulai Simulasi Ujian', { variant: 'orange', attrs: 'id="btn-mulai-ujian"' })}
  `, { style: 'text-align:center;' });

  container.querySelector('#btn-mulai-ujian').addEventListener('click', () => startExam(container));
}

// ============================================================
// RENDER: sesi ujian
// ============================================================
function renderExam(container){
  const q = examQuestions[currentQIndex];
  const answeredCount = userAnswers.filter(a => a !== null).length;
  const isLocked = userAnswers[currentQIndex] !== null;

  const palette = examQuestions.map((_, i) => `
    <button class="btn ${i === currentQIndex ? 'btn-orange' : (userAnswers[i] !== null ? 'btn-primary' : 'btn-ghost')}"
            data-goto="${i}" style="padding:4px 0; width:28px; font-size:10px;">${i + 1}</button>
  `).join('');

  container.innerHTML = `
    <div class="topbar" style="margin-bottom:12px;">
      <div>
        <div class="section-label">Soal ${currentQIndex + 1} dari ${examQuestions.length}</div>
        <p class="muted">Terjawab: ${answeredCount}/${examQuestions.length}</p>
      </div>
      <div style="text-align:right;">
        <div class="section-label">Sisa Waktu</div>
        <h2 id="exam-timer" class="mono" style="margin:0; color:${remainingSeconds < 300 ? 'var(--red-bad)' : 'var(--ink)'};">${formatWaktu(remainingSeconds)}</h2>
      </div>
    </div>

    <div class="grid grid-2" style="align-items:start;">
      <div>
        ${Card(`
          ${Tag(q.tipe === 'konsep' ? 'Sedang' : q.tipe === 'cerita' ? 'Soal Cerita' : 'HOTS', q.tipe === 'konsep' ? 'konsep' : q.tipe === 'cerita' ? 'cerita' : 'hots')}
          ${isLocked ? '<span class="tag" style="background:var(--border); margin-left:6px;">🔒 Terkunci</span>' : ''}
          <p style="margin-top:10px;">${q.soal}</p>
          <div id="opsi-holder" style="margin-top:14px;"></div>
        `)}
        <div style="display:flex; gap:8px; margin-top:14px; flex-wrap:wrap;">
          ${Button('← Sebelumnya', { variant: 'ghost', attrs: `id="btn-prev" ${currentQIndex === 0 ? 'disabled' : ''}` })}
          ${Button('Selanjutnya →', { variant: 'primary', attrs: `id="btn-next" ${currentQIndex === examQuestions.length - 1 ? 'disabled' : ''}` })}
          ${Button('Selesaikan Ujian', { variant: 'orange', attrs: 'id="btn-selesai-ujian"' })}
        </div>
      </div>
      ${Card(`<div class="section-label">Peta Soal</div><div style="display:grid; grid-template-columns:repeat(8,1fr); gap:5px; margin-top:8px;">${palette}</div>`)}
    </div>
  `;

  const opsiHolder = container.querySelector('#opsi-holder');
  opsiHolder.innerHTML = q.opsi.map((opt, oi) => `
    <label style="display:block; padding:8px 0; ${isLocked ? 'opacity:0.7;' : 'cursor:pointer;'}">
      <input type="radio" name="opsi-ujian" value="${oi}" ${userAnswers[currentQIndex] === oi ? 'checked' : ''} ${isLocked ? 'disabled' : ''}> ${opt}
    </label>
  `).join('');

  if(!isLocked){
    opsiHolder.querySelectorAll('input[type="radio"]').forEach(input => {
      input.addEventListener('change', () => {
        // Jawaban dikunci PERMANEN begitu dipilih — sesuai brief Simulasi Ujian.
        userAnswers[currentQIndex] = Number(input.value);
        render(container);
      });
    });
  }

  container.querySelector('#btn-prev')?.addEventListener('click', () => { currentQIndex--; render(container); });
  container.querySelector('#btn-next')?.addEventListener('click', () => { currentQIndex++; render(container); });
  container.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', () => { currentQIndex = Number(btn.dataset.goto); render(container); });
  });
  container.querySelector('#btn-selesai-ujian').addEventListener('click', () => {
    const kosong = userAnswers.filter(a => a === null).length;
    const lanjut = kosong === 0 || confirm(`Masih ada ${kosong} soal kosong. Selesaikan ujian sekarang?`);
    if(lanjut) finishExam(container, false);
  });
}

// ============================================================
// RENDER: hasil ujian
// ============================================================
function renderResult(container){
  const h = hasil;
  const g = lastGamReward;
  const rewardBlock = g ? Card(`
      <div class="section-label">🎮 Hasil Gamifikasi</div>
      <p>+${g.xpGained} XP ${g.naikLevel ? `— 🎉 Naik ke Level Pengguna ${g.levelBaru}!` : ''}</p>
      ${g.misiHarianBaruSelesai ? '<p class="muted">✅ Misi Harian selesai (+20 XP bonus).</p>' : ''}
      ${g.tantanganMingguanBaruSelesai ? '<p class="muted">✅ Tantangan Mingguan selesai (+100 XP bonus).</p>' : ''}
      ${g.badgeBaru.length ? `<p class="muted">🏆 Badge baru: ${g.badgeBaru.map(b => `${b.icon} ${b.label}`).join(', ')}</p>` : ''}
    `, { style: 'margin-bottom:16px; border-left:4px solid var(--orange-signal);' }) : '';
  const reviewCards = examQuestions.map((q, i) => {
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
      <div class="section-label">Hasil Simulasi Ujian</div>
      <h2 class="mono" style="font-size:36px;">${h.nilai}</h2>
      ${ProgressBar(h.nilai)}
      <div class="grid grid-3" style="margin-top:16px;">
        <div><div class="section-label">Benar</div><h3 class="mono">${h.benar}</h3></div>
        <div><div class="section-label">Salah</div><h3 class="mono">${h.salah}</h3></div>
        <div><div class="section-label">Kosong</div><h3 class="mono">${h.kosong}</h3></div>
      </div>
      <p class="muted" style="margin-top:10px;">Akurasi: ${h.akurasi}%</p>
      <div style="display:flex; gap:8px; margin-top:16px; flex-wrap:wrap;">
        ${Button('Coba Lagi (Soal Baru Diacak)', { variant: 'orange', attrs: 'id="btn-ulangi-ujian"' })}
        ${Button('Kembali ke Menu Ujian', { variant: 'primary', attrs: 'id="btn-kembali-ujian"' })}
      </div>
    `)}
    <div class="section-label" style="margin-top:20px;">Pembahasan Lengkap</div>
    ${reviewCards}
  `;

  container.querySelector('#btn-ulangi-ujian').addEventListener('click', () => startExam(container));
  container.querySelector('#btn-kembali-ujian').addEventListener('click', () => { view = 'start'; render(container); });
}

function render(container){
  if(view === 'exam') renderExam(container);
  else if(view === 'result') renderResult(container);
  else renderStart(container);
}

export default {
  id: 'ujian',
  icon: '⏱️',
  label: 'Simulasi Ujian',
  render(container){
    if(view === 'exam') ensureTimerRunning(container);
    render(container);
  }
};
