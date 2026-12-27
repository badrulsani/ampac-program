/* Pengiraan skor J.E.L.A.S. Tiada paparan di sini, supaya boleh diuji berasingan.
   s.n = cahaya semula jadi (-12 hingga 12), s.u = yang digunakan (0 hingga 8), s.t = bila tertekan (0 hingga 8). */
var LIMA = [0, 1, 2, 3, 4];
var GAUL = [[2, 0, 4, 1, 3], [3, 4, 1, 0, 2], [1, 2, 3, 4, 0], [4, 3, 0, 2, 1], [0, 1, 2, 3, 4]];
var SUSUN2 = [[3, 0, 4, 2, 1], [1, 2, 0, 4, 3]], SUSUN3 = [[2, 4, 1, 3, 0], [0, 3, 2, 1, 4]];

function senaraiSoalan() {
  var q = SITUASI.map(function (x, i) { return { b: 1, t: x[0], o: GAUL[i % 5].map(function (k) { return [k, x[1][k]]; }) }; });
  SUSUN2.forEach(function (r, n) { r.forEach(function (k) { q.push({ b: 2, k: k, t: GUNA[k][n] }); }); });
  SUSUN3.forEach(function (r, n) { r.forEach(function (k) { q.push({ b: 3, k: k, t: TEKAN[k][n] }); }); });
  return q;
}
function kiraSkor(jwp) { // bahagian 1: [paling, paling tidak]; bahagian 2 dan 3: 0 hingga 4
  var s = { n: [0, 0, 0, 0, 0], u: [0, 0, 0, 0, 0], t: [0, 0, 0, 0, 0] };
  senaraiSoalan().forEach(function (q, i) {
    if (q.b === 1) { s.n[jwp[i][0]]++; s.n[jwp[i][1]]--; } else s[q.b === 2 ? "u" : "t"][q.k] += jwp[i];
  });
  return s;
}
function pcs(s) { // semua dalam 0 hingga 100
  return { n: s.n.map(function (x) { return (x + 12) / 24 * 100; }), u: s.u.map(function (x) { return x / 8 * 100; }), t: s.t.map(function (x) { return x / 8 * 100; }) };
}
function relatif(u) { var m = u.reduce(function (a, b) { return a + b; }, 0) / 5; return u.map(function (x) { return x - m + 50; }); }
function analisis(p) { // p = pcs() seorang, atau purata pasukan
  var ru = relatif(p.u), j = LIMA.map(function (i) { return p.n[i] - ru[i]; });
  var T = LIMA.slice().sort(function (a, b) { return p.n[b] - p.n[a] || p.u[b] - p.u[a] || a - b; });
  var S = LIMA.slice().sort(function (a, b) { return p.t[b] - p.t[a] || p.n[b] - p.n[a] || a - b; });
  /* pendam: kecenderungan kuat tetapi kurang digunakan. paksa: kerap digunakan walaupun bukan kecenderungan. */
  var pendam = LIMA.filter(function (i) { return p.n[i] >= 58 && ru[i] <= 47; }).sort(function (a, b) { return j[b] - j[a]; });
  var paksa = LIMA.filter(function (i) { return p.n[i] <= 46 && ru[i] >= 62; }).sort(function (a, b) { return j[a] - j[b]; });
  return { T: T, gelap: T[4], silau: S[0], silauPc: p.t[S[0]], pendam: pendam.length ? pendam[0] : -1, paksa: paksa.length ? paksa[0] : -1, jurang: j, ru: ru, julat: p.n[T[0]] - p.n[T[4]] };
}
function gabungan(T) { return GABUNG[[T[0], T[1]].sort().join("")]; }

/* kod: JLS + 5 semula jadi + 5 guna + 5 tekan + semakan . nama */
function buatKod(s, nm) {
  var v = s.n.map(function (x) { return x + 12; }).concat(s.u, s.t), k = 0;
  v.forEach(function (x, i) { k += x * (i + 3); });
  return "JLS" + v.map(function (x) { return x.toString(36); }).join("").toUpperCase() + (k % 36).toString(36).toUpperCase() + (nm ? "." + nm.replace(/ /g, "_") : "");
}
function bacaKod(t) {
  var m = /JLS([0-9A-O]{5})([0-8]{10})([0-9A-Z])(?:\.([\p{L}\p{N}_'@\/-]{1,24}))?/iu.exec(String(t || ""));
  if (!m) return null;
  var v = (m[1] + m[2]).split("").map(function (c) { return parseInt(c, 36); }), k = 0;
  v.forEach(function (x, i) { k += x * (i + 3); });
  if ((k % 36).toString(36).toUpperCase() !== m[3].toUpperCase()) return null;
  var n = v.slice(0, 5).map(function (x) { return x - 12; });
  if (n.reduce(function (a, b) { return a + b; }, 0) !== 0) return null;
  return { s: { n: n, u: v.slice(5, 10), t: v.slice(10) }, nm: (m[4] || "").replace(/_/g, " ").trim() };
}
function semuaKod(t) {
  var ada = {}, o = [];
  (String(t).match(/JLS[0-9A-O]{5}[0-8]{10}[0-9A-Z](?:\.[^\s]*)?/gi) || []).forEach(function (k) { var x = bacaKod(k), y = k.toUpperCase(); if (x && !ada[y]) { ada[y] = 1; o.push(x); } });
  return o;
}
function agregat(list) { // purata pasukan
  var o = { c: list.length, n: [0, 0, 0, 0, 0], u: [0, 0, 0, 0, 0], t: [0, 0, 0, 0, 0], top: [0, 0, 0, 0, 0] };
  list.forEach(function (s) { var p = pcs(s); o.top[analisis(p).T[0]]++; LIMA.forEach(function (i) { ["n", "u", "t"].forEach(function (j) { o[j][i] += p[j][i] / list.length; }); }); });
  return o;
}
function kumpulan(list, g) { // agih ikut lampu utama secara ular, supaya setiap kumpulan bercampur
  var o = []; for (var i = 0; i < g; i++) o.push([]);
  list.map(function (x) { return { nm: x.nm || "Tanpa nama", k: analisis(pcs(x.s)).T[0] }; }).sort(function (a, b) { return a.k - b.k; }).forEach(function (x, i) { o[i % g].push(x); });
  return o;
}
if (typeof module !== "undefined") module.exports = { senaraiSoalan: senaraiSoalan, kiraSkor: kiraSkor, pcs: pcs, analisis: analisis, buatKod: buatKod, bacaKod: bacaKod, semuaKod: semuaKod, agregat: agregat, kumpulan: kumpulan, gabungan: gabungan };
