/**
 * data/materi/index.js
 * Kumpulkan 10 topik materi dalam urutan tetap sesuai brief.
 * modules/materi.js cukup import satu file ini.
 */
import konsepBarisan from './01-konsep-barisan.js';
import konsepDeret from './02-konsep-deret.js';
import barisanAritmetika from './03-barisan-aritmetika.js';
import deretAritmetika from './04-deret-aritmetika.js';
import barisanGeometri from './05-barisan-geometri.js';
import deretGeometri from './06-deret-geometri.js';
import deretTakHingga from './07-deret-geometri-tak-hingga.js';
import aplikasiNyata from './08-aplikasi-nyata.js';
import ringkasanRumus from './09-ringkasan-rumus.js';
import kesalahanUmum from './10-kesalahan-umum.js';

export const TOPICS = [
  konsepBarisan, konsepDeret, barisanAritmetika, deretAritmetika,
  barisanGeometri, deretGeometri, deretTakHingga, aplikasiNyata,
  ringkasanRumus, kesalahanUmum,
];
