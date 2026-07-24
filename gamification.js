/**
 * modules/tanyaAI.js — Tahap 9.
 * UI chat untuk fitur Tanya AI. Logika balasan sepenuhnya di engine/aiTutor.js
 * (mesin aturan lokal, tanpa API eksternal — lihat catatan di file itu).
 */
import { Card, Button } from '../components/ui.js';
import { getBotReply } from '../engine/aiTutor.js';

const SARAN_CEPAT = [
  'Jelaskan deret geometri tak hingga',
  'Aku bingung soal cerita ini, kasih hint dong',
  'Rekomendasi belajar untukku',
  'Bedanya Un dan Sn apa?',
];

// Disimpan di scope modul supaya percakapan tetap ada selama sesi aplikasi
// berjalan (reset kalau halaman di-reload penuh, karena ini SPA di memori).
let messages = [
  { dari: 'bot', teks: 'Halo! Aku siap bantu jelaskan konsep, kasih hint soal, atau rekomendasi belajar. Ingat ya, untuk soal spesifik aku akan minta kamu coba dulu sebelum kasih jawaban penuh 😊' }
];
let session = { pendingTopicId: null, hintLevel: 0, attemptMade: false };

function renderMessages(){
  return messages.map(m => `
    <div style="display:flex; justify-content:${m.dari === 'user' ? 'flex-end' : 'flex-start'}; margin-bottom:8px;">
      <div style="
        max-width:80%; padding:10px 14px; border-radius:var(--radius-sm);
        background:${m.dari === 'user' ? 'var(--orange-soft)' : 'var(--blue-soft)'};
        color:var(--ink);">
        ${m.teks}
      </div>
    </div>
  `).join('');
}

function sendMessage(container, teks){
  if(!teks.trim()) return;
  messages.push({ dari: 'user', teks });
  const { reply, session: updatedSession } = getBotReply(teks, session);
  session = updatedSession;
  messages.push({ dari: 'bot', teks: reply });
  render(container);
  // Scroll ke pesan terbaru
  const box = container.querySelector('#chat-box');
  if(box) box.scrollTop = box.scrollHeight;
}

function render(container){
  container.innerHTML = `
    ${Card(`
      <div class="section-label">Tanya AI</div>
      <div id="chat-box" style="max-height:360px; overflow-y:auto; padding:4px;">${renderMessages()}</div>
      <div style="display:flex; gap:8px; margin-top:12px;">
        <input type="text" id="chat-input" placeholder="Tulis pertanyaanmu..." style="flex:1;">
        ${Button('Kirim', { variant: 'primary', attrs: 'id="btn-kirim"' })}
      </div>
      <div style="margin-top:10px; display:flex; gap:6px; flex-wrap:wrap;">
        ${SARAN_CEPAT.map(s => `<button class="btn btn-ghost" data-saran="${s}" style="font-size:12px;">${s}</button>`).join('')}
      </div>
    `)}
  `;

  const input = container.querySelector('#chat-input');
  container.querySelector('#btn-kirim').addEventListener('click', () => {
    sendMessage(container, input.value);
    input.value = '';
  });
  input.addEventListener('keydown', e => {
    if(e.key === 'Enter'){
      sendMessage(container, input.value);
      input.value = '';
    }
  });
  container.querySelectorAll('[data-saran]').forEach(btn => {
    btn.addEventListener('click', () => sendMessage(container, btn.dataset.saran));
  });

  const box = container.querySelector('#chat-box');
  if(box) box.scrollTop = box.scrollHeight;
}

export default {
  id: 'tanyaai',
  icon: '🤖',
  label: 'Tanya AI',
  render(container){
    render(container);
  }
};
