/**
 * modules/pengaturan.js — Pengaturan tampilan & data.
 * Toggle Dark Mode di sini SUDAH fungsional (tersambung ke store.js),
 * karena ini bagian dari infrastruktur inti Tahap 3 — bukan placeholder.
 */
import { Card, Button } from '../components/ui.js';
import { set as storeSet, get as storeGet, resetAll } from '../core/store.js';
import { setState } from '../core/state.js';

export default {
  id: 'pengaturan',
  icon: '⚙️',
  label: 'Pengaturan',
  render(container){
    const isDark = document.body.classList.contains('dark');
    container.innerHTML = `
      ${Card(`
        <div class="section-label">Tampilan</div>
        <p class="muted">Dark Mode saat ini: <b>${isDark ? 'Aktif' : 'Nonaktif'}</b></p>
        ${Button('Ganti Dark Mode', { variant:'primary', attrs:'id="btn-toggle-dark"' })}
      `)}
      ${Card(`
        <div class="section-label">Data</div>
        <p class="muted">Reset seluruh progres yang tersimpan di perangkat ini (tidak bisa dibatalkan).</p>
        ${Button('Reset Progres', { variant:'ghost', attrs:'id="btn-reset"' })}
      `, { style: 'margin-top:16px;' })}
    `;

    container.querySelector('#btn-toggle-dark').addEventListener('click', () => {
      document.body.classList.toggle('dark');
      const nowDark = document.body.classList.contains('dark');
      storeSet('darkMode', nowDark);
      setState({ darkMode: nowDark });
      this.render(container); // re-render supaya label status ikut berubah
    });

    container.querySelector('#btn-reset').addEventListener('click', () => {
      if(confirm('Yakin ingin menghapus semua progres belajar?')){
        resetAll();
        alert('Progres berhasil direset.');
      }
    });
  }
};
