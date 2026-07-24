/**
 * modules/dashboard.js
 * Dashboard Belajar — Tahap 7.
 * SEMUA data di sini nyata, diambil dari localStorage (store.js), hasil
 * pengerjaan Latihan (Tahap 5) dan Simulasi Ujian (Tahap 6). Tidak ada
 * data contoh/statis lagi seperti pada Tahap 1-3.
 */
import { Card, ProgressBar, Tag, Button } from '../components/ui.js';
import { svgLineChart } from '../charts/chartHelpers.js';
import { get as storeGet } from '../core/store.js';

const AMBANG_KUASAI = 70; // persen — di bawah ini dianggap "perlu dipelajari lagi"

function formatWaktuSingkat(totalSeconds){
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}m ${s}d`;
}

function buildTimeline(){
  const latihan = storeGet('latihanHistory', []).map(h => ({ ...h, sumber: 'Latihan' }));
  const ujian = storeGet('examHistory', []).map(h => ({ ...h, sumber: 'Ujian', tanggal: h.tanggal }));
  return [...latihan, ...ujian].sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal));
}

function renderEmptyState(container){
  container.innerHTML = Card(`
    <div class="section-label">Belum Ada Data</div>
    <h3>Dashboard akan terisi begitu Anda mulai belajar</h3>
    <p class="muted">Kerjakan setidaknya satu sesi Latihan atau Simulasi Ujian untuk melihat perkembangan nilai, akurasi, dan penguasaan materi di sini.</p>
    ${Button('Mulai Latihan Sekarang', { variant: 'orange', attrs: 'id="btn-ke-latihan"' })}
  `, { style: 'text-align:center;' });
  container.querySelector('#btn-ke-latihan').addEventListener('click', () => { window.location.hash = '#/latihan'; });
}

function renderStatCards(timeline){
  const rataNilai = Math.round(timeline.reduce((s, t) => s + t.nilai, 0) / timeline.length);
  const rataAkurasi = Math.round(timeline.reduce((s, t) => s + t.akurasi, 0) / timeline.length);
  const waktuList = timeline.filter(t => typeof t.waktuPakaiDetik === 'number');
  const rataWaktu = waktuList.length
    ? Math.round(waktuList.reduce((s, t) => s + t.waktuPakaiDetik, 0) / waktuList.length)
    : null;

  return `
    <div class="grid grid-3">
      ${Card(`<div class="section-label">Rata-rata Nilai</div><h3 class="mono">${rataNilai}</h3><p class="muted">dari ${timeline.length} sesi</p>`)}
      ${Card(`<div class="section-label">Rata-rata Akurasi</div><h3 class="mono">${rataAkurasi}%</h3>`)}
      ${Card(`<div class="section-label">Rata-rata Waktu Pengerjaan</div><h3 class="mono">${rataWaktu != null ? formatWaktuSingkat(rataWaktu) : '—'}</h3>`)}
    </div>
  `;
}

function renderProgressChart(timeline){
  const values = timeline.map(t => t.nilai);
  const labels = timeline.map((t, i) => `${t.sumber}${t.level ? ' L' + t.level : ''} — ${new Date(t.tanggal).toLocaleDateString('id-ID')}`);
  return Card(`
    <div class="section-label">Grafik Perkembangan Nilai</div>
    ${svgLineChart(values, { color: 'var(--blue-bright)', labels })}
    <p class="muted" style="margin-top:8px;">Setiap titik = satu sesi Latihan atau Simulasi Ujian, diurutkan dari yang terlama.</p>
  `, { style: 'margin-top:16px;' });
}

function renderMasteryChart(topicMastery){
  const entries = Object.entries(topicMastery)
    .map(([topik, v]) => ({ topik, persen: Math.round((v.benar / v.total) * 100), total: v.total }))
    .sort((a, b) => a.persen - b.persen);

  if(entries.length === 0){
    return Card(`<div class="section-label">Penguasaan Materi</div><p class="muted">Belum ada data topik — kerjakan lebih banyak soal Latihan/Ujian.</p>`, { style: 'margin-top:16px;' });
  }

  const bars = entries.map(e => {
    const color = e.persen < AMBANG_KUASAI ? 'var(--red-bad)' : (e.persen < 85 ? 'var(--orange-signal)' : 'var(--green-ok)');
    return `
      <div style="margin-bottom:12px;">
        <div style="display:flex; justify-content:space-between; font-size:13px;">
          <span>${e.topik}</span><span class="mono">${e.persen}% (${e.total} soal)</span>
        </div>
        ${ProgressBar(e.persen, { color })}
      </div>
    `;
  }).join('');

  return Card(`<div class="section-label">Penguasaan Materi</div>${bars}`, { style: 'margin-top:16px;' });
}

function renderRekomendasi(topicMastery, progress){
  const entries = Object.entries(topicMastery)
    .map(([topik, v]) => ({ topik, persen: Math.round((v.benar / v.total) * 100) }))
    .sort((a, b) => a.persen - b.persen);

  const lemah = entries.filter(e => e.persen < AMBANG_KUASAI).slice(0, 3);

  let saran;
  if(lemah.length > 0){
    saran = `
      <p class="muted">Fokuskan belajar pada topik berikut (penguasaan masih di bawah ${AMBANG_KUASAI}%):</p>
      <ul style="margin:8px 0 0 18px; padding:0;">
        ${lemah.map(l => `<li>${l.topik} — ${l.persen}%</li>`).join('')}
      </ul>
      ${Button('Buka Halaman Materi', { variant: 'primary', attrs: 'id="btn-ke-materi"', })}
    `;
  }else{
    const belumLulus = [1,2,3,4,5].find(lvl => !progress[lvl]?.bestNilai || progress[lvl].bestNilai < 60);
    saran = belumLulus
      ? `<p class="muted">Semua topik yang sudah dicoba menunjukkan penguasaan baik. Lanjutkan ke <b>Latihan Level ${belumLulus}</b> untuk melatih level berikutnya.</p>${Button('Buka Latihan', { variant:'primary', attrs:'id="btn-ke-latihan2"' })}`
      : `<p class="muted">Kerja bagus! Semua level sudah dilalui dengan baik. Coba <b>Simulasi Ujian</b> untuk mengukur kesiapan menyeluruh.</p>${Button('Buka Simulasi Ujian', { variant:'orange', attrs:'id="btn-ke-ujian"' })}`;
  }

  return Card(`<div class="section-label">Rekomendasi Latihan Berikutnya</div>${saran}`, { style: 'margin-top:16px;' });
}

export default {
  id: 'dashboard',
  icon: '📊',
  label: 'Dashboard Belajar',
  render(container){
    const timeline = buildTimeline();
    if(timeline.length === 0){
      renderEmptyState(container);
      return;
    }
    const topicMastery = storeGet('topicMastery', {});
    const progress = storeGet('latihanProgress', {});

    container.innerHTML = `
      ${renderStatCards(timeline)}
      ${renderProgressChart(timeline)}
      ${renderMasteryChart(topicMastery)}
      ${renderRekomendasi(topicMastery, progress)}
    `;

    container.querySelector('#btn-ke-materi')?.addEventListener('click', () => { window.location.hash = '#/materi'; });
    container.querySelector('#btn-ke-latihan2')?.addEventListener('click', () => { window.location.hash = '#/latihan'; });
    container.querySelector('#btn-ke-ujian')?.addEventListener('click', () => { window.location.hash = '#/ujian'; });
  }
};
