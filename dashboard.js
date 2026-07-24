/**
 * modules/beranda.js — Halaman utama: sapaan, progres ringkas, rekomendasi.
 * Data progres masih statis (placeholder); disambungkan ke store.js/engine
 * yang sesungguhnya pada Tahap 5 (Latihan) dan Tahap 7 (Dashboard).
 */
import { Card, ProgressBar, BarisanTrail, Button } from '../components/ui.js';
import { getGamState, levelFromXP } from '../engine/gamification.js';
import { get as storeGet } from '../core/store.js';

export default {
  id: 'beranda',
  icon: '🏠',
  label: 'Beranda',
  render(container){
    const { xp, streak } = getGamState();
    const { level, persen } = levelFromXP(xp);
    const progress = storeGet('latihanProgress', {});
    const levelTerbuka = [1,2,3,4,5].filter(l => l === 1 || progress[l]?.unlocked).length;

    container.innerHTML = `
      <div class="grid grid-2" style="align-items:center;">
        <div>
          <div class="section-label">SMART MATH · Kelas XII</div>
          <h1 style="font-size:32px;">Kuasai Barisan &amp; Deret<br>lewat pola, bukan hafalan.</h1>
          <p class="muted">Pilih beda tetap atau rasio tetap — lihat polanya tumbuh langsung di depan Anda.</p>
          ${BarisanTrail('arit')}
          ${Button('Lanjutkan Belajar →', { variant:'orange', attrs:'id="btn-lanjut"' })}
        </div>
        ${Card(`
          <div class="section-label">Level Pengguna</div>
          <h3 style="font-size:28px;" class="mono">Level ${level}</h3>
          ${ProgressBar(persen)}
          <p class="muted" style="margin-top:12px;">${levelTerbuka}/5 level Latihan terbuka · Streak ${streak.count} hari 🔥</p>
        `)}
      </div>
      <div class="grid grid-3" style="margin-top:20px;">
        ${Card(`<div class="section-label">Total XP</div><h3 class="mono">${xp} XP</h3><p class="muted">Kerjakan Latihan/Ujian untuk menambah XP</p>`)}
        ${Card(`<div class="section-label">Level Latihan Terbuka</div><h3>${levelTerbuka} dari 5</h3><p class="muted">Buka level berikutnya dengan nilai ≥60</p>`)}
        ${Card(`<div class="section-label">Achievement</div><h3>Lihat Badge &amp; Leaderboard</h3><p class="muted">Cek progres gamifikasi lengkap</p>`)}
      </div>
    `;
    container.querySelector('#btn-lanjut')?.addEventListener('click', () => {
      window.location.hash = '#/latihan';
    });
  }
};
