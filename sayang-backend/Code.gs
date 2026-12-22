/**
 * Portal S.A.Y.A.N.G. : penerima skor tanpa nama dan pembekal graf dewan.
 * Menyimpan: masa, kod program, edisi, 18 skor. Tiada nama, telefon atau e-mel.
 * Kunci fasilitator disimpan dalam Project Settings > Script Properties, nama: KUNCI
 */
var HELAIAN = "Skor", MIN = 5, EDISI = ["pasangan", "ibubapa", "remaja", "kerja"];

function helaian_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), h = ss.getSheetByName(HELAIAN);
  if (!h) {
    h = ss.insertSheet(HELAIAN);
    var k = ["Masa", "ID", "Program", "Edisi"];
    ["Terima", "Beri", "Terluka"].forEach(function (b) { ["Onde-onde", "Kuih Lapis", "Seri Muka", "Karipap", "Kuih Koci", "Pulut Panggang"].forEach(function (n) { k.push(b + " " + n); }); });
    h.appendRow(k); h.setFrozenRows(1);
  }
  return h;
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function sah_(a, maks) { return Array.isArray(a) && a.length === 6 && a.every(function (x) { return typeof x === "number" && x % 1 === 0 && x >= 0 && x <= maks; }); }

function doGet() { return json_({ ok: true, mesej: "S.A.Y.A.N.G. sedia" }); }

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents), p = String(d.p || "");
    if (!/^[A-Z0-9]{1,30}$/.test(p) || EDISI.indexOf(d.e) < 0) return json_({ ok: false, ralat: "Kod program atau edisi tidak sah." });
    if (d.a === "hantar") return hantar_(d, p);
    if (d.a === "graf") return graf_(d, p);
    return json_({ ok: false, ralat: "Permintaan tidak dikenali." });
  } catch (err) { return json_({ ok: false, ralat: "Permintaan tidak sah." }); }
}

function hantar_(d, p) {
  if (!/^[a-z0-9]{8,40}$/.test(String(d.id)) || !sah_(d.t, 12) || !sah_(d.b, 8) || !sah_(d.l, 4)) return json_({ ok: false, ralat: "Skor tidak sah." });
  var kunci = LockService.getScriptLock(); kunci.waitLock(20000);
  try {
    var h = helaian_(), id = "i" + d.id; // awalan huruf supaya Sheet tidak menukarnya kepada nombor
    if (h.getLastRow() > 1 && h.getRange(2, 2, h.getLastRow() - 1, 1).createTextFinder(id).matchEntireCell(true).findNext()) return json_({ ok: true });
    h.appendRow([new Date(), id, "'" + p, d.e].concat(d.t, d.b, d.l));
    return json_({ ok: true });
  } finally { kunci.releaseLock(); }
}

function graf_(d, p) {
  var k = PropertiesService.getScriptProperties().getProperty("KUNCI");
  if (!k) return json_({ ok: false, ralat: "KUNCI belum ditetapkan dalam Script Properties." });
  if (String(d.k) !== k) { Utilities.sleep(1000); return json_({ ok: false, ralat: "Kunci fasilitator salah." }); }
  var h = helaian_(), n = 0, t = [0, 0, 0, 0, 0, 0], b = t.slice(), top = t.slice();
  (h.getLastRow() > 1 ? h.getRange(2, 1, h.getLastRow() - 1, 22).getValues() : []).forEach(function (r) {
    if (String(r[2]) !== p || r[3] !== d.e) return;
    n++;
    var T = r.slice(4, 10), L = r.slice(16, 22), m = 0;
    for (var i = 0; i < 6; i++) { t[i] += T[i] / 12 * 100; b[i] += r[10 + i] / 8 * 100; if (T[i] > T[m] || (T[i] === T[m] && L[i] > L[m])) m = i; }
    top[m]++;
  });
  if (n < MIN) return json_({ ok: true, n: n }); // kumpulan terlalu kecil: pulangkan bilangan sahaja
  var pur = function (x) { return x / n; };
  return json_({ ok: true, n: n, t: t.map(pur), b: b.map(pur), top: top });
}
