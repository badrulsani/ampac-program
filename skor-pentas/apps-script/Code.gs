/**
 * SKOR PENTAS · Abg Badr
 * Pelayan untuk borang penilaian public speaking.
 * Hakcipta (c) AbgBadr.com. Hak cipta terpelihara.
 *
 * LANGKAH WAJIB: tukar KUNCI_PANEL di bawah kepada kunci rahsia Abg Badr sendiri.
 */

// 1. Kunci untuk buka Panel Abg Badr. Tukar sekarang (minimum 8 aksara).
const KUNCI_PANEL = 'TUKAR-KUNCI-INI';

// 2. Sumber halaman web. Biarkan seperti ini kecuali diberitahu.
const HTML_URL = 'https://raw.githubusercontent.com/badrulsani/ampac-program/claude/serene-rubin-of5x7h/skor-pentas/index.html';

const NAMA_TAB = 'Penilaian';
const TAJUK = 'Skor Pentas · Abg Badr';
const ZON = 'Asia/Kuala_Lumpur';
const LAJUR = ['ID', 'Masa Dihantar', 'Kod Program', 'Nama Program', 'Tarikh', 'Fasilitator', 'Peserta',
  'Skor Isi (1-10)', 'Skor Intonasi (1-10)', 'Skor Gaya (1-10)',
  'Isi & Bahasa /30', 'Intonasi Suara /30', 'Gaya Persembahan /40', 'Jumlah /100', 'Gred',
  'Kekuatan', 'Perlu Diperbaiki', 'Catatan', 'Tempoh (saat)'];

/* ===================== HALAMAN WEB ===================== */

function doGet(e) {
  const params = JSON.stringify((e && e.parameter) || {}).replace(/</g, '\\u003c');
  const base = JSON.stringify(ScriptApp.getService().getUrl() || '');
  const html = '<script>window.__PARAMS=' + params + ';window.__BASE=' + base + ';</script>' + muatHtml_();
  return HtmlService.createHtmlOutput(html)
    .setTitle(TAJUK)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover');
}

function muatHtml_() {
  const cache = CacheService.getScriptCache();
  const dariCache = bacaPotongan_(function (k) { return cache.get(k); }, 'html');
  if (dariCache) return dariCache;
  try {
    const res = UrlFetchApp.fetch(HTML_URL, { muteHttpExceptions: true, followRedirects: true });
    if (res.getResponseCode() === 200) {
      const html = res.getContentText('UTF-8');
      if (html.indexOf('Skor Pentas') > -1) {
        simpanPotongan_(function (o) { cache.putAll(o, 1800); }, 'html', html, 90000);
        simpanSandaran_(html);
        return html;
      }
    }
  } catch (err) { /* guna sandaran di bawah */ }
  const sandaran = bacaPotongan_(function (k) { return PropertiesService.getScriptProperties().getProperty(k); }, 'bk');
  if (sandaran) return sandaran;
  return '<p style="font-family:sans-serif;padding:24px">Halaman belum dapat dimuatkan. Sila cuba sebentar lagi.</p>';
}

function simpanPotongan_(put, awalan, teks, saiz) {
  const o = {};
  const n = Math.ceil(teks.length / saiz);
  for (let i = 0; i < n; i++) o[awalan + '_' + i] = teks.substr(i * saiz, saiz);
  o[awalan + '_n'] = String(n);
  put(o);
}

function bacaPotongan_(get, awalan) {
  const n = parseInt(get(awalan + '_n') || '0', 10);
  if (!n) return null;
  let s = '';
  for (let i = 0; i < n; i++) {
    const p = get(awalan + '_' + i);
    if (p == null) return null;
    s += p;
  }
  return s;
}

function simpanSandaran_(html) {
  const props = PropertiesService.getScriptProperties();
  const hash = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, html));
  if (props.getProperty('bk_hash') === hash) return;
  const lama = parseInt(props.getProperty('bk_n') || '0', 10);
  for (let i = 0; i < lama; i++) props.deleteProperty('bk_' + i);
  simpanPotongan_(function (o) { props.setProperties(o); }, 'bk', html, 8000);
  props.setProperty('bk_hash', hash);
}

/* ===================== API UNTUK HOSTING SENDIRI ===================== */

/** Dipanggil oleh halaman yang dihoskan di laman web Abg Badr (contoh akademiampac.com/skorpentas). */
function doPost(e) {
  let out;
  try {
    const b = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (b.a === 'hantar') out = hantarPenilaian(b.r);
    else if (b.a === 'senarai') out = senaraiPenilaian(b.k);
    else if (b.a === 'padam') out = padamPenilaian(b.k, b.id);
    else out = { ok: false, err: 'aksi' };
  } catch (err) {
    out = { ok: false, err: 'pelayan' };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

/* ===================== STOR DATA ===================== */

function buku_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('SHEET_ID');
  if (id) {
    try { return SpreadsheetApp.openById(id); } catch (err) { /* cipta baharu */ }
  }
  const aktif = SpreadsheetApp.getActiveSpreadsheet ? SpreadsheetApp.getActiveSpreadsheet() : null;
  const ss = aktif || SpreadsheetApp.create('Skor Pentas · Data Penilaian (Abg Badr)');
  props.setProperty('SHEET_ID', ss.getId());
  return ss;
}

function tab_() {
  const ss = buku_();
  let sh = ss.getSheetByName(NAMA_TAB);
  if (!sh) {
    sh = ss.getSheets().length === 1 && ss.getSheets()[0].getLastRow() === 0 ? ss.getSheets()[0] : ss.insertSheet();
    sh.setName(NAMA_TAB);
  }
  if (sh.getLastRow() === 0) {
    sh.appendRow(LAJUR);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, LAJUR.length).setFontWeight('bold').setBackground('#141416').setFontColor('#FFFFFF');
    sh.getRange('A:G').setNumberFormat('@');
    sh.getRange('O:S').setNumberFormat('@');
  }
  return sh;
}

function teks_(v, maks) {
  let s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, maks);
  if (/^[=+\-@]/.test(s)) s = "'" + s; // elak formula disuntik ke dalam Sheet
  return s;
}

function skor_(v) {
  const n = Math.round(Number(v));
  if (!(n >= 1 && n <= 10)) throw new Error('skor');
  return n;
}

function senaraiTeks_(a) {
  if (!Array.isArray(a)) return '';
  return a.slice(0, 12).map(function (x) { return teks_(x, 40).replace(/;/g, ','); }).filter(String).join('; ');
}

function gred_(j) {
  return j >= 85 ? 'Cemerlang' : j >= 70 ? 'Baik' : j >= 50 ? 'Sederhana' : 'Perlu Bimbingan';
}

/** Dipanggil oleh borang fasilitator. */
function hantarPenilaian(r) {
  r = r || {};
  const id = String(r.id || '');
  if (!/^[a-z0-9-]{8,40}$/.test(id)) return { ok: false, err: 'id' };
  const peserta = teks_(r.peserta, 80);
  if (!peserta) return { ok: false, err: 'peserta' };
  let s1, s2, s3;
  try { s1 = skor_(r.s1); s2 = skor_(r.s2); s3 = skor_(r.s3); } catch (err) { return { ok: false, err: 'skor' }; }
  const m1 = s1 * 3, m2 = s2 * 3, m3 = s3 * 4, jumlah = m1 + m2 + m3;
  const kod = String(r.kod || '').toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 30) || 'TANPA-KOD';
  const tarikh = /^\d{4}-\d{2}-\d{2}$/.test(String(r.tarikh)) ? String(r.tarikh) : Utilities.formatDate(new Date(), ZON, 'yyyy-MM-dd');
  const tempoh = Number(r.tempoh) > 0 && Number(r.tempoh) < 7200 ? Math.round(Number(r.tempoh)) : '';

  const kunci = LockService.getScriptLock();
  kunci.waitLock(20000);
  try {
    const sh = tab_();
    const last = sh.getLastRow();
    if (last > 1) {
      const ada = sh.getRange(2, 1, last - 1, 1).createTextFinder(id).matchEntireCell(true).findNext();
      if (ada) return { ok: true, id: id, dup: true };
    }
    sh.appendRow([id, Utilities.formatDate(new Date(), ZON, 'yyyy-MM-dd HH:mm:ss'), kod, teks_(r.program, 100), tarikh,
      teks_(r.fasi, 60), peserta, s1, s2, s3, m1, m2, m3, jumlah, gred_(jumlah),
      senaraiTeks_(r.kuat), senaraiTeks_(r.baiki), teks_(r.catatan, 1000), tempoh]);
  } finally {
    kunci.releaseLock();
  }
  return { ok: true, id: id };
}

function semakKunci_(k) {
  if (KUNCI_PANEL === 'TUKAR-KUNCI-INI' || String(KUNCI_PANEL).length < 8) return 'kunci_default';
  if (String(k || '') !== KUNCI_PANEL) { Utilities.sleep(900); return 'kunci'; }
  return '';
}

/** Dipanggil oleh Panel Abg Badr. */
function senaraiPenilaian(k) {
  const e = semakKunci_(k);
  if (e) return { ok: false, err: e };
  const sh = tab_();
  const last = sh.getLastRow();
  if (last < 2) return { ok: true, rows: [] };
  const v = sh.getRange(2, 1, last - 1, LAJUR.length).getDisplayValues();
  const pisah = function (s) { return s ? s.split(/;\s*/).filter(String) : []; };
  const tanpaPetik = function (s) { return String(s).replace(/^'/, ''); };
  return {
    ok: true,
    rows: v.filter(function (x) { return x[0]; }).map(function (x) {
      return {
        id: x[0], masa: x[1], kod: x[2], program: tanpaPetik(x[3]), tarikh: x[4], fasi: tanpaPetik(x[5]), peserta: tanpaPetik(x[6]),
        s1: Number(x[7]), s2: Number(x[8]), s3: Number(x[9]),
        kuat: pisah(x[15]), baiki: pisah(x[16]), catatan: tanpaPetik(x[17]), tempoh: x[18] ? Number(x[18]) : ''
      };
    })
  };
}

function padamPenilaian(k, id) {
  const e = semakKunci_(k);
  if (e) return { ok: false, err: e };
  const kunci = LockService.getScriptLock();
  kunci.waitLock(20000);
  try {
    const sh = tab_();
    const last = sh.getLastRow();
    if (last < 2) return { ok: false, err: 'tiada' };
    const c = sh.getRange(2, 1, last - 1, 1).createTextFinder(String(id)).matchEntireCell(true).findNext();
    if (!c) return { ok: false, err: 'tiada' };
    sh.deleteRow(c.getRow());
    return { ok: true };
  } finally {
    kunci.releaseLock();
  }
}

/* ===================== ALAT ABG BADR ===================== */

/** Jalankan SEKALI dari editor: cipta stor data dan beri kebenaran. */
function persediaan() {
  const sh = tab_();
  Logger.log('Stor data sedia: ' + sh.getParent().getUrl());
  Logger.log(semakKunci_(KUNCI_PANEL) === 'kunci_default'
    ? 'AMARAN: tukar KUNCI_PANEL di baris atas dahulu (minimum 8 aksara).'
    : 'Kunci panel sudah ditetapkan.');
  muatHtml_();
  Logger.log('Halaman web dimuatkan. Seterusnya: Deploy > New deployment > Web app.');
}

/** Jalankan jika halaman web dikemas kini tetapi belum nampak perubahan. */
function segarkanHalaman() {
  const cache = CacheService.getScriptCache();
  const n = parseInt(cache.get('html_n') || '0', 10);
  const k = ['html_n'];
  for (let i = 0; i < n; i++) k.push('html_' + i);
  cache.removeAll(k);
  muatHtml_();
  Logger.log('Halaman disegarkan.');
}
