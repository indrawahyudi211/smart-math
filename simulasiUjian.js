/**
 * modules/petaKonsep.js — Peta alur antar-topik. Klik simpul akan
 * navigasi ke Materi dengan topik terkait (disambungkan penuh di Tahap 4).
 */
import { Card } from '../components/ui.js';

const TOPICS = [
  { label: 'Konsep Barisan', tone: 'blue-soft' },
  { label: 'Barisan Aritmetika', tone: 'blue-soft' },
  { label: 'Deret Aritmetika', tone: 'orange-soft' },
  { label: 'Barisan Geometri', tone: 'blue-soft' },
  { label: 'Deret Geometri', tone: 'orange-soft' },
  { label: 'Deret Tak Hingga', tone: 'red' },
];

export default {
  id: 'peta',
  icon: '🗺️',
  label: 'Peta Konsep',
  render(container){
    const nodes = TOPICS.map((t, i) => {
      const bg = t.tone === 'red' ? 'var(--red-bad)' : `var(--${t.tone})`;
      const color = t.tone === 'red' ? '#fff' : 'inherit';
      const arrow = i < TOPICS.length - 1 ? '<span class="mono">→</span>' : '';
      return `<div class="card" style="background:${bg}; color:${color}; border:none; text-align:center; min-width:140px;">${t.label}</div>${arrow}`;
    }).join('');

    container.innerHTML = `
      <p class="muted">Peta konsep menunjukkan urutan &amp; keterkaitan topik — klik simpul untuk masuk ke materi.</p>
      ${Card(`<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">${nodes}</div>`)}
    `;
  }
};
