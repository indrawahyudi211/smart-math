/**
 * engine/sequenceAnimator.js
 * Mesin animasi generik untuk memvisualisasikan barisan & deret.
 * Dipakai oleh SEMUA topik materi (bukan animasi khusus per topik) supaya:
 *  - kode animasi tidak ditulis ulang 10 kali
 *  - tampilan konsisten (siswa belajar membaca satu jenis visual yang sama)
 *
 * type:
 *  - 'barisan'    → titik-titik muncul satu per satu sesuai Un
 *  - 'deret'      → batang bertumpuk merepresentasikan Sn (jumlah kumulatif)
 *  - 'tak-hingga' → deret geometri dengan animasi "mengerut" menuju batas S∞
 */

function hitungSukuAritmetika(a, b, n){
  return Array.from({ length: n }, (_, i) => a + i * b);
}
function hitungSukuGeometri(a, r, n){
  return Array.from({ length: n }, (_, i) => a * Math.pow(r, i));
}

/** Render visual barisan: satu titik/kartu per suku, muncul berurutan dengan delay. */
function renderBarisan(container, terms){
  const max = Math.max(...terms.map(Math.abs)) || 1;
  container.innerHTML = `
    <div class="seq-viz" style="display:flex; align-items:flex-end; gap:10px; flex-wrap:wrap;">
      ${terms.map((t, i) => `
        <div class="seq-term" style="
            animation:seqPop 400ms ease ${i * 250}ms both;
            display:flex; flex-direction:column; align-items:center; gap:4px;">
          <div style="
              width:${18 + (Math.abs(t) / max) * 36}px;
              height:${18 + (Math.abs(t) / max) * 36}px;
              border-radius:50%; background:var(--orange-signal);"></div>
          <span class="mono" style="font-size:12px;">U${i + 1}=${round(t)}</span>
        </div>
      `).join('')}
    </div>
    <style>@keyframes seqPop{ from{opacity:0; transform:scale(0.4);} to{opacity:1; transform:scale(1);} }</style>
  `;
}

/** Render visual deret: batang jumlah kumulatif (Sn) bertumpuk naik. */
function renderDeret(container, terms){
  const cumulative = [];
  terms.reduce((acc, t, i) => { const s = acc + t; cumulative.push(s); return s; }, 0);
  const max = Math.max(...cumulative.map(Math.abs)) || 1;
  container.innerHTML = `
    <div class="seq-viz" style="display:flex; align-items:flex-end; gap:10px; height:160px;">
      ${cumulative.map((s, i) => `
        <div style="display:flex; flex-direction:column; align-items:center; gap:4px; justify-content:flex-end; height:100%;">
          <span class="mono" style="font-size:12px;">S${i + 1}</span>
          <div style="
              width:26px; background:var(--blue-bright); border-radius:4px 4px 0 0;
              height:${(Math.abs(s) / max) * 110}px;
              animation:seqGrow 500ms ease ${i * 220}ms both;"></div>
        </div>
      `).join('')}
    </div>
    <style>@keyframes seqGrow{ from{ height:0; opacity:0; } }</style>
  `;
}

/** Render deret geometri tak hingga: batang mengerut menuju garis batas S∞. */
function renderTakHingga(container, a, r, n = 8){
  const terms = hitungSukuGeometri(a, r, n);
  const limit = a / (1 - r);
  const cumulative = [];
  terms.reduce((acc, t) => { const s = acc + t; cumulative.push(s); return s; }, 0);
  renderDeret(container, terms);
  const note = document.createElement('p');
  note.className = 'muted mono';
  note.style.marginTop = '8px';
  note.textContent = `S∞ = a/(1-r) = ${round(limit)}  (batang akan mendekati nilai ini tanpa pernah melewatinya)`;
  container.appendChild(note);
}

function round(x){ return Math.round(x * 100) / 100; }

/**
 * API utama — dipanggil dari modules/materi.js.
 * params: { type, a, b, r, n }
 */
export function renderAnimasi(container, params){
  const { type, a = 2, b = 2, r = 2, n = 5 } = params;
  if(type === 'deret'){
    renderDeret(container, hitungSukuAritmetika(a, b, n));
  }else if(type === 'deret-geo'){
    renderDeret(container, hitungSukuGeometri(a, r, n));
  }else if(type === 'tak-hingga'){
    renderTakHingga(container, a, r, n);
  }else if(type === 'barisan-geo'){
    renderBarisan(container, hitungSukuGeometri(a, r, n));
  }else{
    renderBarisan(container, hitungSukuAritmetika(a, b, n));
  }
}
