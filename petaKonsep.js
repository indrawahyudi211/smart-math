/**
 * modules/eksplorasi.js — Placeholder simulasi interaktif.
 * Slider a1/beda-rasio/n akan dihubungkan ke engine perhitungan +
 * grafik nyata (chartHelpers.js) di Tahap 4/5.
 */
import { Card, BarisanTrail } from '../components/ui.js';

export default {
  id: 'eksplorasi',
  icon: '🎛️',
  label: 'Eksplorasi Konsep',
  render(container){
    container.innerHTML = `
      <p class="muted">Ubah parameter, lihat barisan &amp; grafiknya berubah <b>real-time</b>.</p>
      <div class="grid grid-2">
        ${Card(`
          <div class="section-label">Parameter</div>
          <label class="muted">Suku pertama (a)</label><input type="range">
          <label class="muted">Beda (b) / Rasio (r)</label><input type="range">
          <label class="muted">Jumlah suku (n)</label><input type="range">
        `)}
        ${Card(`
          <div class="section-label">Hasil</div>
          ${BarisanTrail('geo')}
          <p class="mono">2, 6, 18, 54, 162 ...</p>
          <p class="muted">Grafik akan dirender di sini pada Tahap 4.</p>
        `)}
      </div>
    `;
  }
};
