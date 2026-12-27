/* Pelayan J.E.L.A.S. (Google Apps Script). Pilihan: hanya perlu untuk peta pasukan automatik.
   1. Buka Google Sheet kosong > Extensions > Apps Script. Tampal fail ini.
   2. Project Settings > Script Properties: tambah KUNCI_FASILITATOR dengan kata laluan yang panjang.
   3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
   4. Salin pautan /exec ke API dalam jelas/config.js.
   Nama peserta tidak pernah diterima atau disimpan di sini. */
var MIN = 5, HELAIAN = "Skor";

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    if (d.a === "hantar") return jawab(hantar(d));
    if (d.a === "graf") return jawab(graf(d));
    return jawab({ ok: false, e: "Permintaan tidak dikenali." });
  } catch (x) { return jawab({ ok: false, e: "Permintaan tidak dapat diproses." }); }
}
function doGet() { // buka pautan /exec dalam pelayar untuk semak pemasangan
  var ada = !!PropertiesService.getScriptProperties().getProperty("KUNCI_FASILITATOR");
  helaian();
  return ContentService.createTextOutput(ada ? "Pelayan JELAS sedia." : "Pelayan JELAS hidup, tetapi KUNCI_FASILITATOR belum diisi dalam Script Properties.");
}
function jawab(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function helaian() {
  var b = SpreadsheetApp.getActive(), h = b.getSheetByName(HELAIAN);
  if (!h) { h = b.insertSheet(HELAIAN); h.appendRow(["Masa", "ID", "Program"].concat(["n", "u", "t"].reduce(function (o, k) { return o.concat(["J", "E", "L", "A", "S"].map(function (x) { return k + x; })); }, []), ["Jawapan"])); }
  return h;
}
function prog(s) { return String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 30); }
function sah(a, lo, hi) { return Array.isArray(a) && a.length === 5 && a.every(function (x) { return typeof x === "number" && x % 1 === 0 && x >= lo && x <= hi; }); }
function hantar(d) {
  var p = prog(d.p), id = "i" + String(d.id || "").replace(/[^a-z0-9]/g, "").slice(0, 40);
  if (!p || id.length < 9 || !sah(d.n, -12, 12) || !sah(d.u, 0, 12) || !sah(d.t, -6, 6) || !/^[0-9A-O]{28}$/.test(String(d.j)) || d.n.reduce(function (a, b) { return a + b; }, 0) !== 0) return { ok: false, e: "Data tidak sah." };
  var k = LockService.getScriptLock(); k.waitLock(20000);
  try {
    var h = helaian(), v = h.getDataRange().getValues(), r = 0;
    for (var i = 1; i < v.length; i++) if (v[i][1] === id && String(v[i][2]) === "P:" + p) r = i + 1; // jawapan terkini menggantikan yang lama
    var b = [new Date(), id, "P:" + p].concat(d.n, d.u, d.t, ["J:" + d.j]);
    if (r) h.getRange(r, 1, 1, b.length).setValues([b]); else h.appendRow(b);
  } finally { k.releaseLock(); }
  return { ok: true };
}
function graf(d) {
  var kunci = PropertiesService.getScriptProperties().getProperty("KUNCI_FASILITATOR");
  if (!kunci || String(d.k || "") !== kunci) { Utilities.sleep(1000); return { ok: false, e: "Kunci fasilitator tidak betul." }; }
  var p = "P:" + prog(d.p), g = { c: 0, n: [0, 0, 0, 0, 0], u: [0, 0, 0, 0, 0], t: [0, 0, 0, 0, 0], top: [0, 0, 0, 0, 0] }, q = [];
  for (var z = 0; z < 28; z++) q.push({});
  helaian().getDataRange().getValues().slice(1).forEach(function (r) {
    if (String(r[2]) !== p) return;
    var n = r.slice(3, 8).map(Number), u = r.slice(8, 13).map(Number), t = r.slice(13, 18).map(Number), a = 0;
    for (var i = 0; i < 5; i++) { if (n[i] > n[a] || (n[i] === n[a] && u[i] > u[a])) a = i; g.n[i] += (n[i] + 12) / 24 * 100; g.u[i] += u[i] / 12 * 100; g.t[i] += (t[i] + 6) / 12 * 100; }
    g.top[a]++; g.c++;
    String(r[18]).slice(2).split("").forEach(function (c, i) { if (q[i]) q[i][c] = (q[i][c] || 0) + 1; }); // kiraan sahaja, bukan jawapan individu
  });
  if (g.c < MIN) return { ok: false, e: "Baru " + g.c + " peserta. Perlu sekurang-kurangnya " + MIN + "." };
  ["n", "u", "t"].forEach(function (k) { g[k] = g[k].map(function (x) { return x / g.c; }); });
  return { ok: true, g: g, q: q };
}
