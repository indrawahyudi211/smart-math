/**
 * modules/achievement.js — Tahap 8.
 * Menampilkan Level Pengguna, XP, Badge, Misi Harian, Tantangan Mingguan,
 * dan Leaderboard Lokal. Semua data nyata dari store.js / engine/gamification.js.
 */
import { Card, ProgressBar, Button, BarisanTrail } from '../components/ui.js';
import { getGamState, levelFromXP, getAllBadgesWithStatus } from '../engine/gamification.js';
import { get as storeGet, set as storeSet } from '../core/store.js';

function renderLevelXP(){
  const { xp } = getGamState();
  const { level, xpIntoLevel, xpTarget, persen } = levelFromXP(xp);
  return Card(`
    <div class="section-label">Level Pengguna</div>
    <h2 class="mono" style="font-size:32px;">Level ${level}</h2>
    ${ProgressBar(persen)}
    <p class="muted" style="margin-top:8px;">${xpIntoLevel} / ${xpTarget} XP menuju Level ${level + 1} · Total XP: ${xp}</p>
  `);
}

function renderMisiHarian(){
  const { dailyMission } = getGamState();
  const hariIni = new Date().toISOString().slice(0, 10);
  const misi = (dailyMission && dailyMission.date === hariIni) ? dailyMission : { target: 1, progress: 0, claimed: false };
  return Card(`
    <div class="section-label">Misi Harian</div>
    <p>Selesaikan 1 sesi Latihan atau Simulasi Ujian hari ini</p>
    ${ProgressBar((misi.progress / misi.target) * 100, { color: misi.claimed ? 'var(--green-ok)' : undefined })}
    <p class="muted" style="margin-top:6px;">${misi.claimed ? '✅ Selesai — bonus +20 XP diperoleh' : `${misi.progress}/${misi.target} sesi`}</p>
  `);
}

function renderTantanganMingguan(){
  const { weeklyChallenge } = getGamState();
  function weekKeyStr(date = new Date()){
    const d = new Date(date);
    const day = d.getDay() || 7;
    d.setDate(d.getDate() - day + 1);
    return d.toISOString().slice(0, 10);
  }
  const mingguIni = weekKeyStr();
  const tantangan = (weeklyChallenge && weeklyChallenge.weekKey === mingguIni) ? weeklyChallenge : { target: 3, progress: 0, claimed: false };
  return Card(`
    <div class="section-label">Tantangan Mingguan</div>
    <p>Selesaikan 3 sesi Latihan/Ujian minggu ini</p>
    ${ProgressBar(Math.min(100, (tantangan.progress / tantangan.target) * 100), { color: tantangan.claimed ? 'var(--green-ok)' : undefined })}
    <p class="muted" style="margin-top:6px;">${tantangan.claimed ? '✅ Selesai — bonus +100 XP diperoleh' : `${tantangan.progress}/${tantangan.target} sesi`}</p>
  `);
}

function renderStreak(){
  const { streak } = getGamState();
  return Card(`
    <div class="section-label">Streak Belajar</div>
    <h3 style="font-size:24px;">🔥 ${streak.count} hari</h3>
    <p class="muted">Kerjakan minimal 1 sesi tiap hari untuk menjaga streak tetap menyala.</p>
  `);
}

function renderBadges(){
  const badges = getAllBadgesWithStatus();
  const jumlahTerbuka = badges.filter(b => b.unlocked).length;
  const cards = badges.map(b => `
    <div class="card" style="text-align:center; ${b.unlocked ? '' : 'opacity:0.35;'}">
      <div style="font-size:28px;">${b.icon}</div>
      <b style="font-size:13px;">${b.label}</b>
    </div>
  `).join('');
  return `
    <div class="section-label" style="margin-top:20px;">Badge (${jumlahTerbuka}/${badges.length} terbuka)</div>
    ${BarisanTrail('arit', badges.length, jumlahTerbuka)}
    <div class="grid grid-4">${cards}</div>
  `;
}

// ---------- Leaderboard Lokal ----------
// Karena aplikasi tanpa backend, leaderboard ini murni LOKAL di perangkat:
// siswa dapat menyimpan XP mereka saat ini dengan sebuah nama, untuk
// dibandingkan dengan percobaan lain di perangkat yang sama (mis. beberapa
// siswa bergantian memakai satu komputer kelas).
function renderLeaderboard(container){
  const entries = storeGet('leaderboardLocal', []);
  const sorted = [...entries].sort((a, b) => b.xp - a.xp);
  const rows = sorted.map((e, i) => `
    <tr>
      <td style="padding:8px; border-bottom:1px solid var(--border);">#${i + 1}</td>
      <td style="padding:8px; border-bottom:1px solid var(--border);">${e.nama}</td>
      <td class="mono" style="padding:8px; border-bottom:1px solid var(--border); text-align:right;">${e.xp} XP</td>
    </tr>
  `).join('');

  const html = Card(`
    <div class="section-label">Leaderboard Lokal</div>
    <p class="muted">Leaderboard ini tersimpan di perangkat ini saja (tanpa server) — cocok dipakai bergantian di satu komputer kelas.</p>
    ${sorted.length ? `
      <table style="width:100%; border-collapse:collapse; margin-top:10px;">
        <thead><tr>
          <th style="text-align:left; padding:8px; font-size:12px; color:var(--ink-soft);">PERINGKAT</th>
          <th style="text-align:left; padding:8px; font-size:12px; color:var(--ink-soft);">NAMA</th>
          <th style="text-align:right; padding:8px; font-size:12px; color:var(--ink-soft);">XP</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    ` : '<p class="muted">Belum ada entri. Simpan XP Anda dengan sebuah nama untuk memulai leaderboard.</p>'}
    <div style="display:flex; gap:8px; margin-top:14px;">
      ${Button('Simpan XP Saya ke Leaderboard', { variant: 'orange', attrs: 'id="btn-simpan-leaderboard"' })}
    </div>
  `, { style: 'margin-top:20px;' });

  const wrap = document.createElement('div');
  wrap.innerHTML = html;
  wrap.querySelector('#btn-simpan-leaderboard').addEventListener('click', () => {
    const nama = prompt('Masukkan nama untuk leaderboard lokal:');
    if(!nama) return;
    const { xp } = getGamState();
    const current = storeGet('leaderboardLocal', []);
    const withoutSameName = current.filter(e => e.nama.toLowerCase() !== nama.toLowerCase());
    withoutSameName.push({ nama, xp, tanggal: new Date().toISOString() });
    storeSet('leaderboardLocal', withoutSameName);
    renderLeaderboard(container); // refresh
  });
  return wrap;
}

export default {
  id: 'achievement',
  icon: '🏆',
  label: 'Achievement',
  render(container){
    container.innerHTML = `
      <div class="grid grid-2">
        ${renderLevelXP()}
        ${renderStreak()}
      </div>
      <div class="grid grid-2" style="margin-top:16px;">
        ${renderMisiHarian()}
        ${renderTantanganMingguan()}
      </div>
      ${renderBadges()}
    `;
    container.appendChild(renderLeaderboard(container));
  }
};
