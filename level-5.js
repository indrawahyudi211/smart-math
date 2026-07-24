/**
 * app.js — entry point aplikasi.
 * Tugasnya: kumpulkan semua modul halaman, daftarkan ke router,
 * pasang toggle dark mode global, lalu nyalakan router.
 */
import { registerPages, initRouter } from './core/router.js';
import { runMigrationsIfNeeded, get as storeGet } from './core/store.js';

import beranda from './modules/beranda.js';
import petaKonsep from './modules/petaKonsep.js';
import materi from './modules/materi.js';
import eksplorasi from './modules/eksplorasi.js';
import contohSoal from './modules/contohSoal.js';
import latihan from './modules/latihan.js';
import simulasiUjian from './modules/simulasiUjian.js';
import dashboard from './modules/dashboard.js';
import pembahasan from './modules/pembahasan.js';
import achievement from './modules/achievement.js';
import tanyaAI from './modules/tanyaAI.js';
import pengaturan from './modules/pengaturan.js';
import tentang from './modules/tentang.js';

// Urutan array ini menentukan urutan tampil di sidebar — sesuai brief.
const PAGES = [
  beranda, petaKonsep, materi, eksplorasi, contohSoal,
  latihan, simulasiUjian, dashboard, pembahasan,
  achievement, tanyaAI, pengaturan, tentang,
];

function applyStoredDarkMode(){
  const isDark = storeGet('darkMode', false);
  document.body.classList.toggle('dark', isDark);
}

function bootstrap(){
  runMigrationsIfNeeded();
  applyStoredDarkMode();

  registerPages(PAGES);
  initRouter({
    container: document.getElementById('page-container'),
    navContainer: document.getElementById('sidebar-nav'),
    defaultPage: 'beranda',
  });
}

document.addEventListener('DOMContentLoaded', bootstrap);
