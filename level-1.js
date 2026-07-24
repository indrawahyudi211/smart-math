/**
 * engine/aiTutor.js
 * "Tanya AI" (Tahap 9) diimplementasikan sebagai mesin aturan/pencocokan
 * pola berjalan 100% di browser — BUKAN memanggil API LLM eksternal.
 * Ini keputusan yang disengaja: brief mewajibkan aplikasi berjalan TANPA
 * backend, dan memanggil API model bahasa langsung dari browser akan
 * membutuhkan kunci API tersimpan di sisi klien (tidak aman) atau backend
 * proxy (bertentangan dengan requirement). Pendekatan ini tetap memenuhi
 * seluruh kemampuan yang diminta: menjelaskan konsep, hint bertahap,
 * menjelaskan soal cerita/HOTS, rekomendasi belajar, dan ATURAN PALING
 * PENTING — tidak memberi jawaban langsung sebelum siswa mencoba.
 */
import { TOPICS } from '../data/materi/index.js';
import { get as storeGet } from '../core/store.js';

// Kata kunci per topik untuk pencocokan sederhana (bukan NLP penuh).
const TOPIC_KEYWORDS = {
  'konsep-barisan': ['konsep barisan', 'apa itu barisan'],
  'konsep-deret': ['konsep deret', 'apa itu deret', 'un dan sn', 'un vs sn'],
  'barisan-aritmetika': ['barisan aritmetika', 'beda', 'suku ke-n aritmetika'],
  'deret-aritmetika': ['deret aritmetika', 'jumlah suku aritmetika'],
  'barisan-geometri': ['barisan geometri', 'rasio'],
  'deret-geometri': ['deret geometri'],
  'deret-geometri-tak-hingga': ['tak hingga', 's tak hingga', 'deret tak hingga'],
  'aplikasi-nyata': ['aplikasi nyata', 'soal aplikasi', 'kehidupan nyata'],
  'ringkasan-rumus': ['ringkasan rumus', 'semua rumus', 'daftar rumus'],
  'kesalahan-umum': ['kesalahan umum', 'sering salah'],
};

function detectTopic(text){
  const t = text.toLowerCase();
  for(const topic of TOPICS){
    const keywords = TOPIC_KEYWORDS[topic.id] || [];
    if(keywords.some(k => t.includes(k))) return topic;
  }
  // Fallback pencocokan longgar dari judul topik
  return TOPICS.find(topic => t.includes(topic.title.toLowerCase())) || null;
}

function looksLikeProblemStatement(text){
  const t = text.toLowerCase();
  const petunjukSoal = ['tentukan', 'hitung', 'berapa', 'carilah', 'cari nilai', 'diketahui'];
  return petunjukSoal.some(k => t.includes(k));
}

function looksLikeDirectAnswerRequest(text){
  const t = text.toLowerCase();
  return ['jawabannya apa', 'kunci jawaban', 'kasih jawaban', 'kasih tau jawaban', 'apa jawabannya', 'jawaban soal ini apa'].some(k => t.includes(k));
}

function looksLikeAttempt(text, session){
  const t = text.toLowerCase();
  const penanda = ['jawaban saya', 'menurut saya', 'saya jawab', 'saya coba', 'saya rasa', 'saya sudah coba', 'coba saya'];
  if(penanda.some(k => t.includes(k))) return true;
  // Balasan angka polos HANYA dianggap "upaya menjawab" jika sebelumnya bot
  // memang sedang menunggu upaya (ada pendingTopicId) DAN pesan ini bukan
  // pernyataan soal baru — supaya soal baru yang mengandung angka tidak
  // salah terdeteksi sebagai jawaban siswa.
  const baleNumerikSaja = /\d/.test(text) && text.length < 60 && !looksLikeProblemStatement(text);
  return baleNumerikSaja && !!session?.pendingTopicId;
}

function isHintRequest(text){
  const t = text.toLowerCase();
  return ['hint', 'petunjuk', 'bingung', 'bantu dong', 'gimana caranya', 'caranya gimana', 'lagi hint'].some(k => t.includes(k));
}

function isRecommendationRequest(text){
  const t = text.toLowerCase();
  return ['rekomendasi', 'lemah', 'harus belajar apa', 'saran belajar', 'apa yang perlu saya pelajari'].some(k => t.includes(k));
}

function buildRecommendationReply(){
  const mastery = storeGet('topicMastery', {});
  const entries = Object.entries(mastery).map(([topik, v]) => ({ topik, persen: Math.round((v.benar / v.total) * 100) }));
  if(entries.length === 0){
    return 'Kamu belum punya riwayat pengerjaan soal, jadi saya belum bisa menilai kelemahanmu. Coba kerjakan beberapa soal di halaman Latihan dulu, nanti saya bisa kasih rekomendasi yang lebih akurat 🙂';
  }
  const lemah = entries.sort((a, b) => a.persen - b.persen).slice(0, 2);
  const daftar = lemah.map(l => `${l.topik} (${l.persen}%)`).join(' dan ');
  return `Berdasarkan riwayat pengerjaanmu, topik yang paling perlu diperkuat adalah ${daftar}. Coba buka halaman Materi untuk topik itu dulu, baru kerjakan beberapa soal Latihan lagi supaya makin kuat.`;
}

function hintForTopic(topic, level){
  if(!topic){
    return level === 1
      ? 'Coba ceritakan dulu: ini soal tentang barisan/deret ARITMETIKA (beda tetap) atau GEOMETRI (rasio tetap)? Itu langkah pertama yang penting.'
      : 'Setelah tahu jenisnya, tuliskan dulu apa yang diketahui (suku pertama, beda/rasio, atau suku ke berapa yang ditanya) sebelum masuk ke rumus.';
  }
  if(level === 1){
    return `Ini kelihatannya berkaitan dengan "${topic.title}". Coba identifikasi dulu: apa yang diketahui dari soal (nilai suku pertama, beda/rasio, jumlah suku)? Rumus dasarnya: ${topic.formula ?? '(lihat halaman Materi topik ini)'}.`;
  }
  return `Petunjuk lanjutan untuk "${topic.title}": ${topic.kesalahanUmum ?? 'Pastikan kamu substitusi angka ke rumus dengan hati-hati, terutama bagian eksponen (n) atau (n−1).'} Coba kerjakan satu langkah dulu, lalu ceritakan hasilnya ke saya (misalnya: "jawaban saya ...").`;
}

/**
 * Fungsi utama. session: { pendingTopicId, hintLevel, attemptMade } — disimpan
 * oleh modules/tanyaAI.js selama sesi chat berjalan (tidak persisten ke localStorage,
 * reset tiap kali halaman Tanya AI dibuka ulang).
 */
export function getBotReply(userMessage, session){
  const s = { ...session };

  if(isRecommendationRequest(userMessage)){
    return { reply: buildRecommendationReply(), session: s };
  }

  // ATURAN UTAMA: kalau siswa minta jawaban langsung dan belum pernah mencoba,
  // AI menolak dan mendorong siswa mencoba dulu.
  if(looksLikeDirectAnswerRequest(userMessage) && !s.attemptMade){
    return {
      reply: 'Sebelum saya kasih tahu, coba dulu kerjakan minimal satu langkah ya — misalnya tentukan dulu apa yang diketahui dan rumus mana yang cocok. Setelah itu ceritakan jawabanmu ke saya (contoh: "jawaban saya ..."), dan saya bantu periksa 🙂',
      session: s,
    };
  }

  // Siswa menyatakan sudah mencoba menjawab -> boleh dibantu penuh sekarang.
  if(looksLikeAttempt(userMessage, s)){
    const topic = detectTopic(userMessage) || (s.pendingTopicId ? TOPICS.find(t => t.id === s.pendingTopicId) : null);
    s.attemptMade = true;
    if(topic){
      return {
        reply: `Bagus, sudah mencoba! Untuk topik "${topic.title}", rumus yang dipakai: ${topic.formula ?? '(lihat halaman Materi)'}. ${topic.kesalahanUmum ? 'Ingat juga: ' + topic.kesalahanUmum : ''} Coba cocokkan langkahmu dengan itu — kalau masih belum yakin, buka halaman Materi topik ini atau Pembahasan untuk lihat penyelesaian lengkap serupa.`,
        session: s,
      };
    }
    return {
      reply: 'Bagus, sudah mencoba! Untuk mengecek apakah jawabanmu tepat, coba bandingkan dengan contoh soal serupa di halaman Materi atau lihat Pembahasan untuk pola penyelesaian yang mirip.',
      session: s,
    };
  }

  // Soal cerita / HOTS eksplisit disebut siswa.
  if(userMessage.toLowerCase().includes('soal cerita')){
    return {
      reply: 'Untuk soal cerita, langkah pertama SELALU: ubah ceritanya jadi angka matematika dulu — apa itu nilai awal (a)? Apa yang bertambah/berkurang tetap (aritmetika) atau dikalikan tetap (geometri)? Coba tuliskan pemodelanmu dulu, baru kita lanjutkan.',
      session: { ...s, pendingTopicId: 'aplikasi-nyata', hintLevel: 1 },
    };
  }
  if(userMessage.toLowerCase().includes('hots')){
    return {
      reply: 'Soal HOTS biasanya butuh lebih dari satu rumus atau beberapa langkah. Coba pecah dulu: bagian mana yang bisa dihitung langsung, dan bagian mana yang butuh informasi dari hasil sebelumnya? Ceritakan soalnya, nanti saya bantu arahkan langkah pertamanya.',
      session: { ...s, hintLevel: 1 },
    };
  }

  // Soal berbentuk pertanyaan matematis -> beri hint bertahap, JANGAN langsung jawab.
  if(looksLikeProblemStatement(userMessage) || isHintRequest(userMessage)){
    const topic = detectTopic(userMessage);
    const hintLevel = s.pendingTopicId === (topic?.id ?? s.pendingTopicId) ? (s.hintLevel ?? 0) + 1 : 1;
    return {
      reply: hintForTopic(topic, Math.min(hintLevel, 2)),
      session: { ...s, pendingTopicId: topic?.id ?? s.pendingTopicId, hintLevel, attemptMade: false },
    };
  }

  // Penjelasan konsep murni (bukan soal spesifik) -> boleh dijelaskan langsung.
  const topic = detectTopic(userMessage);
  if(topic){
    return {
      reply: `${topic.penjelasan} ${topic.formula ? `Rumus: ${topic.formula}.` : ''} Mau lihat contoh soalnya? Buka halaman Materi topik "${topic.title}" untuk contoh berjenjang lengkap.`,
      session: { ...s, pendingTopicId: topic.id, hintLevel: 0 },
    };
  }

  return {
    reply: 'Saya bisa bantu jelaskan konsep Barisan & Deret, kasih hint soal (tanpa langsung kasih jawaban ya, kamu coba dulu 😊), atau kasih rekomendasi belajar berdasarkan riwayatmu. Coba tanya, misalnya: "jelaskan deret geometri tak hingga" atau "aku bingung soal cerita ini, kasih hint dong".',
    session: s,
  };
}
