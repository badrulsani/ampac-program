/* Pengiraan skor J.E.L.A.S. Tiada paparan di sini, supaya boleh diuji berasingan.
   s.n = kecenderungan (-12 hingga 12), s.u = yang digunakan (0 hingga 12), s.t = bila tertekan (-6 hingga 6).
   Semua bahagian adalah pilihan terpaksa: jumlah setiap bahagian tetap, jadi mustahil semua lampu mendapat skor tinggi. */
var LIMA = [0, 1, 2, 3, 4];
var GAUL = [[2, 0, 4, 1, 3], [3, 4, 1, 0, 2], [1, 2, 3, 4, 0], [4, 3, 0, 2, 1], [0, 1, 2, 3, 4]];

function senaraiSoalan() {
  function set(b) { return function (x, i) { return { b: b, t: x[0], o: GAUL[(i + b) % 5].map(function (k) { return [k, x[1][k]]; }) }; }; }
  return SITUASI.map(set(1)).concat(PASANG.map(function (x) { return { b: 2, a: x[0], c: x[1], ta: x[2], tc: x[3] }; }), TEKAN.map(set(3)));
}
function kiraSkor(jwp) { // bahagian 1 dan 3: [paling, paling tidak]; bahagian 2: 0 (memang pertama) hingga 3 (memang kedua)
  var s = { n: [0, 0, 0, 0, 0], u: [0, 0, 0, 0, 0], t: [0, 0, 0, 0, 0] };
  senaraiSoalan().forEach(function (q, i) {
    if (q.b === 2) { s.u[q.a] += 3 - jwp[i]; s.u[q.c] += jwp[i]; return; }
    var z = q.b === 1 ? s.n : s.t; z[jwp[i][0]]++; z[jwp[i][1]]--;
  });
  return s;
}
function pcs(s) { // semua dalam 0 hingga 100, 50 ialah paras tengah
  return { n: s.n.map(function (x) { return (x + 12) / 24 * 100; }), u: s.u.map(function (x) { return x / 12 * 100; }), t: s.t.map(function (x) { return (x + 6) / 12 * 100; }) };
}
function relatif(u) { var m = u.reduce(function (a, b) { return a + b; }, 0) / 5; return u.map(function (x) { return x - m + 50; }); }
function analisis(p) { // p = pcs() seorang, atau purata pasukan
  var ru = relatif(p.u), j = LIMA.map(function (i) { return p.n[i] - ru[i]; });
  var T = LIMA.slice().sort(function (a, b) { return p.n[b] - p.n[a] || p.u[b] - p.u[a] || a - b; });
  var S = LIMA.slice().sort(function (a, b) { return p.t[b] - p.t[a] || p.n[b] - p.n[a] || a - b; });
  /* pendam: kecenderungan kuat tetapi kurang digunakan. paksa: kerap digunakan walaupun bukan kecenderungan. */
  var pendam = LIMA.filter(function (i) { return p.n[i] >= 58 && ru[i] <= 42; }).sort(function (a, b) { return j[b] - j[a]; });
  var paksa = LIMA.filter(function (i) { return p.n[i] <= 46 && ru[i] >= 62; }).sort(function (a, b) { return j[a] - j[b]; });
  return { T: T, gelap: T[4], silau: S[0], pendam: pendam.length ? pendam[0] : -1, paksa: paksa.length ? paksa[0] : -1, jurang: j, ru: ru, julat: p.n[T[0]] - p.n[T[4]] };
}
function gabungan(T) { return GABUNG[[T[0], T[1]].sort().join("")]; }

/* kod: JL2 + satu aksara bagi setiap 28 jawapan + semakan . nama. Skor dikira semula daripada jawapan. */
function kodJawapan(j) { return j.map(function (x) { return (typeof x === "number" ? x : x[0] * 5 + x[1]).toString(36); }).join("").toUpperCase(); }
function bukaJawapan(k) {
  var q = senaraiSoalan(), o = []; if (String(k).length !== q.length) return null;
  for (var i = 0; i < q.length; i++) {
    var v = parseInt(k[i], 36); if (isNaN(v)) return null;
    if (q[i].b === 2) { if (v > 3) return null; o.push(v); } else { if (v > 24 || Math.floor(v / 5) === v % 5) return null; o.push([Math.floor(v / 5), v % 5]); }
  }
  return o;
}
function semakan(k) { var n = 0; k.split("").forEach(function (c, i) { n += parseInt(c, 36) * (i + 3); }); return (n % 36).toString(36).toUpperCase(); }
function buatKod(j, nm) { var k = kodJawapan(j); return "JL2" + k + semakan(k) + (nm ? "." + nm.replace(/ /g, "_") : ""); }
function bacaKod(t) {
  var m = /JL2([0-9A-O]{28})([0-9A-Z])(?:\.([\p{L}\p{N}_'@\/-]{1,24}))?/iu.exec(String(t || "")); if (!m) return null;
  var k = m[1].toUpperCase(), j = semakan(k) === m[2].toUpperCase() && bukaJawapan(k);
  return j ? { j: j, s: kiraSkor(j), nm: (m[3] || "").replace(/_/g, " ").trim() } : null;
}
function kiraan(list) { // berapa orang memberi setiap jawapan, bagi setiap soalan
  return senaraiSoalan().map(function (_, i) { var o = {}; list.forEach(function (j) { var c = kodJawapan([j[i]]); o[c] = (o[c] || 0) + 1; }); return o; });
}
/* Semakan soalan: soalan yang hampir semua orang jawab sama tidak membezakan sesiapa. */
function semakSoalan(kq) {
  return senaraiSoalan().map(function (q, i) {
    var o = kq[i], n = 0, a = [0, 0, 0, 0, 0], c, v;
    for (c in o) { v = parseInt(c, 36); n += o[c]; a[q.b === 2 ? (v < 2 ? 0 : 1) : Math.floor(v / 5)] += o[c]; }
    var w = a.indexOf(Math.max.apply(null, a)), pc = n ? a[w] / n * 100 : 0, sunyi = q.b === 2 ? [] : LIMA.filter(function (k) { return a[k] / n < .05; });
    return { i: i, t: q.b === 2 ? q.ta + " / " + q.tc : q.t, pc: pc, w: q.b === 2 ? (w ? q.tc : q.ta) : q.o.filter(function (x) { return x[0] === w; })[0][1], sama: pc > (q.b === 2 ? 80 : 50), sunyi: sunyi.map(function (k) { return q.o.filter(function (x) { return x[0] === k; })[0][1]; }) };
  });
}
function jawapanRagu(j) { // selalu pilih kedudukan yang sama
  var q = senaraiSoalan(), pos = [0, 0, 0, 0, 0], ps = [0, 0, 0, 0];
  q.forEach(function (x, i) { if (x.b === 2) ps[j[i]]++; else x.o.forEach(function (o, k) { if (o[0] === j[i][0]) pos[k]++; }); });
  return Math.max.apply(null, pos) >= 12 || Math.max.apply(null, ps) === 10;
}
function semuaKod(t) {
  var ada = {}, o = [];
  (String(t).match(/JL2[0-9A-O]{28}[0-9A-Z](?:\.[^\s]*)?/gi) || []).forEach(function (k) { var x = bacaKod(k), y = k.toUpperCase(); if (x && !ada[y]) { ada[y] = 1; o.push(x); } });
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
