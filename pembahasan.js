/**
 * modules/tentang.js — Halaman informasi aplikasi.
 */
import { Card } from '../components/ui.js';

export default {
  id: 'tentang',
  icon: 'ℹ️',
  label: 'Tentang',
  render(container){
    container.innerHTML = Card(`
      <h3>SMART MATH</h3>
      <p class="muted">Aplikasi belajar Barisan &amp; Deret Aritmetika &amp; Geometri untuk siswa SMA Kelas XII, dikembangkan sesuai Kurikulum Merdeka.</p>
      <p class="muted">Dibangun tanpa backend — seluruh progres tersimpan di perangkat (Local Storage).</p>
    `);
  }
};
