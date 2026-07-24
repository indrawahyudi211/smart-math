/**
 * modules/pembahasan.js — Placeholder Pembahasan (5 bagian per soal).
 * Diisi data pembahasan nyata begitu bank soal ada (Tahap 5/6).
 */
import { Card, Tag } from '../components/ui.js';

export default {
  id: 'pembahasan',
  icon: '💡',
  label: 'Pembahasan',
  render(container){
    container.innerHTML = Card(`
      ${Tag('HOTS', 'hots')}
      <h3>Soal #24 — Populasi Bakteri</h3>
      <div class="section-label" style="margin-top:12px;">1. Konsep</div><p class="muted">Pertumbuhan eksponensial → deret geometri.</p>
      <div class="section-label">2. Analisis</div><p class="muted">Identifikasi rasio pertumbuhan per jam.</p>
      <div class="section-label">3. Penyelesaian</div><p class="mono muted">Un = a · r^(n-1)</p>
      <div class="section-label">4. Kesalahan Umum</div><p class="muted">Lupa n-1 pada eksponen.</p>
      <div class="section-label">5. Cara Cepat</div><p class="muted">(disi jika tersedia trik hitung cepat)</p>
    `);
  }
};
