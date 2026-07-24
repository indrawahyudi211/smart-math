/**
 * components/ui.js
 * Fungsi-fungsi kecil yang mengembalikan string HTML untuk komponen
 * yang dipakai berulang di banyak halaman (kartu, tag, progress bar,
 * motif barisan-trail). Dipusatkan di sini supaya setiap modul halaman
 * (materi, latihan, simulasi ujian, dst) tidak menulis markup yang sama
 * berkali-kali — cukup panggil fungsi ini.
 */

export function Card(innerHtml, { style = '' } = {}){
  return `<div class="card" style="${style}">${innerHtml}</div>`;
}

export function Tag(text, type = 'konsep'){
  // type: 'konsep' | 'cerita' | 'hots'
  return `<span class="tag tag-${type}">${text}</span>`;
}

export function ProgressBar(percent, { color = '' } = {}){
  const fillStyle = color ? `width:${percent}%; background:${color};` : `width:${percent}%;`;
  return `<div class="progress-bar"><div class="progress-fill" style="${fillStyle}"></div></div>`;
}

/**
 * Signature element — deret titik yang membesar mengikuti pola
 * aritmetika (selisih tetap antar ukuran) atau geometri (rasio tetap).
 * activeCount menentukan berapa titik yang "menyala" (dipakai di Achievement
 * untuk menunjukkan progres, dan di Beranda/Eksplorasi sebagai ilustrasi murni).
 */
export function BarisanTrail(pattern = 'arit', totalDots = 5, activeCount = totalDots){
  const sizes = pattern === 'geo'
    ? [6, 10, 18, 30, 48]           // rasio ~1.6x tiap suku
    : [8, 14, 20, 26, 32];          // beda tetap 6px tiap suku
  const dots = Array.from({ length: totalDots }, (_, i) => {
    const size = sizes[i] ?? sizes[sizes.length - 1];
    const inactive = i >= activeCount ? 'inactive' : '';
    return `<div class="dot ${inactive}" style="width:${size}px;height:${size}px;"></div>`;
  }).join('');
  return `<div class="barisan-trail">${dots}</div>`;
}

export function Button(label, { variant = 'primary', attrs = '' } = {}){
  // variant: 'primary' | 'orange' | 'ghost'
  return `<button class="btn btn-${variant}" ${attrs}>${label}</button>`;
}
