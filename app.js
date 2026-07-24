/**
 * modules/contohSoal.js — Placeholder Contoh Soal berjenjang.
 * Bank contoh soal dipetakan dari js/data/soal/ mulai Tahap 4.
 */
import { Card, Tag, Button } from '../components/ui.js';

export default {
  id: 'contoh',
  icon: '✏️',
  label: 'Contoh Soal',
  render(container){
    container.innerHTML = Card(`
      ${Tag('Soal Cerita', 'cerita')}
      <h3>Tabungan Berbunga</h3>
      <p class="muted">Rina menabung dengan pola tambahan tetap setiap bulan. Tentukan total tabungan pada bulan ke-12...</p>
      ${Button('Lihat Penyelesaian Langkah demi Langkah', { variant:'ghost' })}
    `);
  }
};
