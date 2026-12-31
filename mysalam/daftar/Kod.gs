/* Borang pendaftaran mySalam Creator Hub. Tampal dalam Google Sheet: Extensions > Apps Script. */
const TAB = 'Pendaftaran';
const TAJUK = ['Masa', 'Nama', 'Email', 'WhatsApp', 'Lokasi', 'Ulangan', 'ID'];

function helaian() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(TAB);
  if (!s) {
    s = ss.insertSheet(TAB);
    s.getRange(1, 1, 1, TAJUK.length).setValues([TAJUK]).setFontWeight('bold');
    s.setFrozenRows(1);
  }
  return s;
}

/* Buang aksara awal yang boleh dibaca sebagai formula */
function bersih(v, n) {
  return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().replace(/^[=+\-@\s]+/, '').slice(0, n);
}

function balas(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const kunci = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    const id = bersih(d.id, 60), nama = bersih(d.nama, 80), email = bersih(d.email, 120).toLowerCase(),
      wa = String(d.wa || '').replace(/\D/g, '').slice(0, 15), lokasi = bersih(d.lokasi, 120);
    if (!id || !nama || !email || !wa || !lokasi) return balas({ ok: false, sebab: 'tidak lengkap' });
    kunci.waitLock(25000);
    const s = helaian(), n = s.getLastRow() - 1;
    const lama = n > 0 ? s.getRange(2, 1, n, TAJUK.length).getValues() : [];
    if (lama.some(r => String(r[6]) === id)) return balas({ ok: true });
    const ulang = lama.some(r => String(r[2]) === email || String(r[3]) === wa) ? 'Ya' : '';
    const baris = s.getLastRow() + 1;
    s.getRange(baris, 2, 1, 6).setNumberFormat('@');
    s.getRange(baris, 1, 1, TAJUK.length).setValues([[new Date(), nama, email, wa, lokasi, ulang, id]]);
    SpreadsheetApp.flush();
    return balas({ ok: true });
  } catch (x) {
    return balas({ ok: false, sebab: 'ralat' });
  } finally {
    kunci.releaseLock();
  }
}

function doGet() {
  helaian();
  return ContentService.createTextOutput('Borang mySalam Creator Hub sudah aktif.');
}
