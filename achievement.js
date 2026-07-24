/**
 * modules/materi.js
 * Halaman Materi — 10 topik lengkap (Tahap 4).
 * Struktur: daftar topik (pill nav) + panel konten yang berisi:
 *   rumus, ilustrasi/animasi (via engine/sequenceAnimator), 3 contoh
 *   berjenjang, kesalahan umum, dan latihan singkat interaktif.
 * Topik 9 & 10 memakai tampilan khusus (tabel rumus / kartu salah-benar).
 */
import { Card, Tag, Button } from '../components/ui.js';
import { renderAnimasi } from '../engine/sequenceAnimator.js';
import { TOPICS } from '../data/materi/index.js';

// Diingat di scope modul supaya topik terakhir yang dibuka tetap
// terlihat kalau siswa berpindah halaman lalu kembali ke Materi dalam sesi yang sama.
let activeTopicId = TOPICS[0].id;

function renderTopicPills(){
  return `
    <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:20px;">
      ${TOPICS.map(t => `
        <button class="btn ${t.id === activeTopicId ? 'btn-orange' : 'btn-ghost'}"
                data-topic="${t.id}" style="font-size:12px; padding:8px 14px;">
          ${t.order}. ${t.title}
        </button>
      `).join('')}
    </div>
  `;
}

function renderContohTrio(contoh){
  const blok = (label, type, data) => `
    <div class="card" style="margin-bottom:12px;">
      ${Tag(label, type)}
      <p style="margin-top:10px;"><b>Soal:</b> ${data.soal}</p>
      <details style="margin-top:8px;">
        <summary style="cursor:pointer; color:var(--blue-bright); font-weight:600;">Lihat Penyelesaian</summary>
        <p class="muted" style="margin-top:8px;">${data.penyelesaian}</p>
      </details>
    </div>
  `;
  return `
    ${blok('Contoh Sederhana', 'konsep', contoh.sederhana)}
    ${blok('Contoh Sedang (Soal Cerita)', 'cerita', contoh.sedang)}
    ${blok('Contoh HOTS', 'hots', contoh.hots)}
  `;
}

function renderFormulaTable(list){
  const rows = list.map(r => `
    <tr>
      <td style="padding:10px; border-bottom:1px solid var(--border);">${r.topik}</td>
      <td class="mono" style="padding:10px; border-bottom:1px solid var(--border);">${r.rumus}</td>
    </tr>
  `).join('');
  return Card(`
    <table style="width:100%; border-collapse:collapse;">
      <thead><tr>
        <th style="text-align:left; padding:10px; color:var(--ink-soft); font-size:12px;">TOPIK</th>
        <th style="text-align:left; padding:10px; color:var(--ink-soft); font-size:12px;">RUMUS</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>
  `);
}

function renderMistakeCards(list){
  return list.map(m => Card(`
    <div class="section-label">${m.topik}</div>
    <p style="color:var(--red-bad); margin-top:6px;">❌ ${m.salah}</p>
    <p style="color:var(--green-ok);">✅ ${m.benar}</p>
  `, { style: 'margin-bottom:12px;' })).join('');
}

function renderKasusLain(list){
  if(!list) return '';
  return `
    <div class="section-label" style="margin-top:20px;">Konteks Lain untuk Dieksplorasi</div>
    <div class="grid grid-2">
      ${list.map(k => Card(`<b>${k.konteks}</b><p class="muted" style="margin-top:6px;">${k.ringkas}</p>`)).join('')}
    </div>
  `;
}

function renderQuiz(container, questions){
  const wrap = document.createElement('div');
  wrap.innerHTML = questions.map((q, qi) => `
    <div class="card quiz-q" data-qi="${qi}" style="margin-bottom:12px;">
      <p><b>${qi + 1}. ${q.soal}</b></p>
      ${q.opsi.map((opt, oi) => `
        <label style="display:block; padding:6px 0; cursor:pointer;">
          <input type="radio" name="q${qi}" value="${oi}"> ${opt}
        </label>
      `).join('')}
      <div class="quiz-feedback muted" style="margin-top:8px; display:none;"></div>
    </div>
  `).join('') + Button('Cek Semua Jawaban', { variant: 'primary', attrs: 'id="btn-cek-latihan"' });

  wrap.querySelector('#btn-cek-latihan').addEventListener('click', () => {
    questions.forEach((q, qi) => {
      const qEl = wrap.querySelector(`.quiz-q[data-qi="${qi}"]`);
      const picked = qEl.querySelector(`input[name="q${qi}"]:checked`);
      const feedback = qEl.querySelector('.quiz-feedback');
      feedback.style.display = 'block';
      if(!picked){
        feedback.style.color = 'var(--ink-soft)';
        feedback.textContent = 'Pilih salah satu jawaban terlebih dahulu.';
        return;
      }
      const correct = Number(picked.value) === q.jawabanIndex;
      feedback.style.color = correct ? 'var(--green-ok)' : 'var(--red-bad)';
      feedback.innerHTML = `${correct ? '✅ Benar.' : '❌ Belum tepat.'} ${q.pembahasan}`;
    });
  });

  return wrap;
}

function renderTopic(container, topic){
  const isFormulaSheet = !!topic.formulaList;
  const isMistakeReview = !!topic.mistakeList;

  let bodyHtml = '';

  if(topic.formula){
    bodyHtml += Card(topic.formula, { style: 'text-align:center; font-size:20px; background:var(--blue-soft); border:none; margin-bottom:16px;' });
  }
  bodyHtml += `<p class="muted">${topic.penjelasan}</p>`;

  if(topic.animasi){
    bodyHtml += `<div class="section-label" style="margin-top:16px;">Ilustrasi &amp; Animasi</div>`;
    bodyHtml += `<div class="card" id="viz-holder" style="margin-bottom:16px;"></div>`;
  }

  if(isFormulaSheet){
    bodyHtml += `<div class="section-label" style="margin-top:16px;">Tabel Rumus</div>`;
    bodyHtml += renderFormulaTable(topic.formulaList);
  }else if(isMistakeReview){
    bodyHtml += `<div class="section-label" style="margin-top:16px;">Kesalahan vs Perbaikan</div>`;
    bodyHtml += renderMistakeCards(topic.mistakeList);
  }else{
    bodyHtml += `<div class="section-label" style="margin-top:16px;">Contoh Berjenjang</div>`;
    bodyHtml += renderContohTrio(topic.contoh);
    bodyHtml += renderKasusLain(topic.kasusLain);
    if(topic.kesalahanUmum){
      bodyHtml += Card(`<div class="section-label">⚠️ Kesalahan Umum</div><p class="muted">${topic.kesalahanUmum}</p>`, { style: 'margin-top:16px; border-left:4px solid var(--orange-signal);' });
    }
  }

  const panel = document.createElement('div');
  panel.innerHTML = bodyHtml;

  if(topic.animasi){
    const holder = panel.querySelector('#viz-holder');
    renderAnimasi(holder, topic.animasi);
  }

  panel.innerHTML += `<div class="section-label" style="margin-top:20px;">Latihan Singkat</div>`;
  panel.appendChild(renderQuiz(panel, topic.latihanSingkat));

  container.appendChild(panel);
}

export default {
  id: 'materi',
  icon: '📘',
  label: 'Materi',
  render(container){
    const topic = TOPICS.find(t => t.id === activeTopicId) ?? TOPICS[0];

    container.innerHTML = `<div class="section-label">Topik ${topic.order} dari ${TOPICS.length}</div><h2>${topic.title}</h2>`;

    const pillsWrap = document.createElement('div');
    pillsWrap.innerHTML = renderTopicPills();
    container.appendChild(pillsWrap);

    pillsWrap.querySelectorAll('[data-topic]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTopicId = btn.dataset.topic;
        this.render(container);
      });
    });

    renderTopic(container, topic);
  }
};
