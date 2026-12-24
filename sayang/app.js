/* Portal S.A.Y.A.N.G. : aliran, skor, laporan, padanan dan panel fasilitator. */
(function () {
"use strict";
var app = document.getElementById("app");
var MIN_KUMPULAN = 5; // graf dewan hanya dipaparkan jika sekurang-kurangnya 5 orang
var dalamClaude = !!window.claude || /claude/.test(location.hostname);
var NAMA_ED = Object.keys(EDISI), edKod = {};
NAMA_ED.forEach(function (k) { edKod[EDISI[k].kod] = k; });

/* ---------- alat ---------- */
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
function simpan(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function ambil(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
function sesi(k, v) { try { if (v === undefined) return JSON.parse(sessionStorage.getItem(k)); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
var tt;
function toast(t) { var e = $("toast"); e.textContent = t; e.className = "on"; clearTimeout(tt); tt = setTimeout(function () { e.className = ""; }, 2400); }
function salin(t) {
  function lama() { var a = document.createElement("textarea"); a.value = t; document.body.appendChild(a); a.select(); var ok = false; try { ok = document.execCommand("copy"); } catch (e) {} a.remove(); toast(ok ? "Sudah disalin" : "Tidak dapat menyalin. Tekan lama untuk salin."); }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { toast("Sudah disalin"); }, lama); else lama();
}
function namaBersih(s) { return String(s || "").replace(/[^\p{L}\p{N}' .@\/-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 24); }
function kodProg(s) { return String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 30); }
function bhs(ed, i) { var x = EDISI[ed].bahasa[i], g = BAHASA[i]; var rs = x.r || g.r; return { n: g.kuih, r: rs, nr: g.kuih + " (" + rs + ")", d: x.d || g.d, maaf: x.maaf || g.maaf, sebab: g.sebab, x: x }; }
function tajukKad(ed) { return EDISI[ed].kad || "Cara Sayang Saya"; }
function anda(ed) { return ed === "remaja" ? "kamu" : "anda"; }
function besar(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function warna(ed) { var e = EDISI[ed || "pasangan"], r = document.documentElement.style; ["c", "c2", "a", "s"].forEach(function (k) { r.setProperty("--" + k, e[k]); }); document.querySelector("meta[name=theme-color]").content = e.c; }
function gayaEd(e) { return "--c:" + e.c + ";--c2:" + e.c2; }
function lukis(h) { app.innerHTML = h; window.scrollTo(0, 0); }
function kepala(kanan) { return '<header class="top"><div><a href="#utama"><img src="logo-sayang.png" alt="S.A.Y.A.N.G., halaman utama" class="lgs"></a><span>' + (kanan || "") + '</span><img src="logo-ampac.png" alt="AMPAC" class="lga"></div></header>'; }
function penafian() { return '<div class="not"><b>Penafian</b><ul>' + PENAFIAN.map(function (x) { return '<li>' + x + '</li>'; }).join("") + '</ul></div>'; }
var KAKI = '<footer class="nop"><div><p>Penafian: alat refleksi sahaja, bukan diagnosis atau nasihat profesional. <a href="#penafian">Baca penafian penuh</a></p><span>Dibangunkan oleh AMPAC Human Development bersama Abg Badr</span><a href="https://www.ampacorporatetraining.com">www.ampacorporatetraining.com</a></div></footer>';
function halPenafian() { warna("pasangan"); lukis(kepala() + '<div class="band"><div class="in nar"><h1 style="color:var(--c)">Penafian</h1>' + penafian() + '<div class="bar"><a class="btn" href="#utama">Halaman utama</a></div></div></div>' + KAKI); }

/* ---------- soalan dan skor ---------- */
/* 14 set, tiga pilihan setiap satu. Peserta memilih PALING (2 mata) dan PALING TIDAK (0 mata); yang tinggal dapat 1 mata.
   Set 1-6 keperluan, 7-8 bila terluka (turut dikira sebagai keperluan), 9-14 apa yang diberi.
   Set 1-8: setiap kuih muncul 4 kali. Set 9-14: 3 kali. Dalam kedua-dua kumpulan, setiap kuih bertemu setiap kuih lain 1 atau 2 kali.
   Jika kuih teratas seri, satu set penentu dipaparkan dan pilihannya disimpan dalam s.u (6 = tidak perlu). */
var SUSUN = [[0, 1, 2], [0, 1, 3], [0, 4, 5], [1, 4, 5], [2, 3, 4], [2, 3, 5], [0, 3, 5], [1, 2, 4], [0, 1, 2], [0, 1, 5], [0, 3, 4], [1, 3, 4], [2, 3, 5], [2, 4, 5]];
var BIL = SUSUN.length, SEKSYEN = { t: { nom: 1, bil: 6 }, l: { nom: 2, bil: 2 }, b: { nom: 3, bil: 6 } };
function sek(n) { return n < 6 ? "t" : n < 8 ? "l" : "b"; }
function pilihan(ed, n) { // [kuih, teks]; kedudukan digilirkan supaya tiada kuih sentiasa di atas
  var q = EDISI[ed].set[n], o = SUSUN[n].map(function (k, i) { return [k, q[i + 1]]; }), g = [2, 1, 2, 0, 2, 1, 0, 2, 1, 2, 0, 2, 1, 0][n];
  return o.slice(g).concat(o.slice(0, g));
}
function kira(jwp) { // jwp[n] = [kuih PALING, kuih PALING TIDAK]
  var s = { t: [0, 0, 0, 0, 0, 0], b: [0, 0, 0, 0, 0, 0], l: [0, 0, 0, 0, 0, 0], u: 6 };
  SUSUN.forEach(function (o, n) { o.forEach(function (k) { var m = k === jwp[n][0] ? 2 : k === jwp[n][1] ? 0 : 1, j = sek(n); s[j === "b" ? "b" : "t"][k] += m; if (j === "l") s.l[k] += m; }); });
  return s;
}
function teratas(s, j) { var m = Math.max.apply(0, s[j]); return [0, 1, 2, 3, 4, 5].filter(function (i) { return s[j][i] === m; }); }
var MAX = { t: 8, b: 6, l: 2 };
function pc(s, j, i) { return Math.round(s[j][i] / MAX[j] * 100); }
function turut(s, j) { // tertinggi dahulu; seri dipecahkan dengan set penentu (s.u), skor Terluka, kemudian keperluan
  return [0, 1, 2, 3, 4, 5].sort(function (a, b) { return s[j][b] - s[j][a] || (j === "t" ? (b === s.u) - (a === s.u) : 0) || s.l[b] - s.l[a] || s.t[b] - s.t[a] || a - b; });
}
function julat(s, j) { return Math.max.apply(0, s[j]) - Math.min.apply(0, s[j]); }

/* ---------- kod padanan: SYN + edisi + 18 skor + penentu + semakan . nama ---------- */
var POLA = "SYN([PIRK])([0-8]{6}[0-6]{6}[0-2]{6}[0-6])([0-9A-Z])";
function semak(v) { var k = 0; v.split("").forEach(function (x, i) { k += x * (i + 3); }); return (k % 36).toString(36).toUpperCase(); }
function buatKod(r) {
  var v = r.s.t.concat(r.s.b, r.s.l, r.s.u).join("");
  return "SYN" + EDISI[r.ed].kod + v + semak(v) + (r.nm ? "." + r.nm.replace(/ /g, "_") : "");
}
function jum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
function bacaKod(t) {
  t = String(t || ""); try { t = decodeURIComponent(t); } catch (e) {}
  var m = new RegExp(POLA + "(?:\\.([\\p{L}\\p{N}_'@\\/-]{1,24}))?", "iu").exec(t);
  if (!m || semak(m[2]) !== m[3].toUpperCase()) return null;
  var v = m[2].split("").map(Number), s = { t: v.slice(0, 6), b: v.slice(6, 12), l: v.slice(12, 18), u: v[18] };
  if (jum(s.t) !== 24 || jum(s.b) !== 18 || jum(s.l) !== 6) return null;
  return { ed: edKod[m[1].toUpperCase()], s: s, nm: namaBersih((m[4] || "").replace(/_/g, " ")) };
}
var JODOH = { pasangan: "pasangan", ibubapa: "remaja", remaja: "ibubapa", kerja: "kerja" };

/* ---------- keadaan ---------- */
var VERSI = 2; // 1 = skala lama, 2 = PALING dan PALING TIDAK
var K = sesi("sayang_kuiz"); if (K && K.v !== VERSI) K = null; // kuiz yang sedang berjalan
var prm = new URLSearchParams(location.search);
var PROG = kodProg(prm.get("p"));
function hasil() { var h = ambil("sayang_hasil"); return h && h.v === VERSI ? h : null; }
function hasilLama() { var h = ambil("sayang_hasil"); return !!h && h.v !== VERSI; }
function tabSaya(v) { return v ? sesi("sayang_tab", 1) : sesi("sayang_tab"); }
function kodMenunggu(v) { return v === undefined ? sesi("sayang_kod") : sesi("sayang_kod", v); }

/* ---------- halaman utama ---------- */
function utama() {
  warna("pasangan");
  var h = hasil();
  lukis(kepala() +
    '<div class="band pen"><div class="hero"><div><h1>Sayang dah ada. Tapi sampai tak?</h1>' +
    '<p class="lead">Ada orang tunjuk sayang dengan kata-kata. Ada yang diam-diam tolong isi minyak kereta. Kenali kuih yang paling mengisi hati anda, dan pastikan sayang anda betul-betul sampai.</p>' +
    '<div class="bar"><a class="btn put" href="#edisi">Pilih edisi anda</a></div><p class="kec sof">14 situasi, lebih kurang 4 minit. Percuma dan tanpa pendaftaran.</p></div>' +
    '<div class="dulang"><div>' + BAHASA.map(function (b, i) { return '<figure>' + kuih(i, 150) + '<figcaption>' + b.kuih + '</figcaption></figure>'; }).join("") + '</div></div></div></div>' +
    (h ? '<div class="band lem"><div class="in"><h2>Peranti ini ada satu keputusan</h2><p>Keputusan <b>' + esc(h.nm) + '</b>, edisi ' + EDISI[h.ed].n + '. Kalau itu anda, sambung semula laporan dan pelan 30 hari.</p><div class="bar"><button class="btn" id="smb">Buka laporan saya</button><button class="lnk" id="pdm">Bukan saya, padam keputusan</button></div></div></div>' : hasilLama() ? '<div class="band lem"><div class="in"><h2>Ujian ini sudah dinaik taraf</h2><p>Soalan baharu lebih pendek dan lebih tepat, jadi keputusan lama dalam peranti ini tidak lagi digunakan. Jom jawab semula.</p></div></div>' : "") +
    '<div class="band" id="edisi"><div class="in"><h2>Sayang siapa yang anda nak pastikan sampai?</h2><div class="edi">' +
    NAMA_ED.map(function (k, n) { var e = EDISI[k], g = [[5, 0], [4, 3], [0, 1], [3, 2]][n]; return '<a href="#' + k + '" style="' + gayaEd(e) + '"><div class="t"><h3>' + e.n + '</h3><p>' + e.ajak + '</p><p class="kec">' + e.untuk + '</p><span class="mula">Mula edisi ini</span></div><div class="g">' + kuih(g[0], 128) + kuih(g[1], 84) + '</div></a>'; }).join("") +
    '</div></div></div>' +
    '<div class="band"><div class="in"><h2>Apa yang anda dapat</h2><div class="dua"><div><h3>Laporan diri</h3><p>Profil enam kuih, apa yang mengisi dan melukakan hati, serta cara memujuk anda.</p></div><div><h3>Jurang Sayang</h3><p>Bezanya antara apa yang diperlukan dengan apa yang diberi.</p></div><div><h3>Laporan Berdua</h3><p>Padankan kod dengan pasangan, anak remaja atau rakan sekerja. Lihat sayang mana yang belum sampai.</p></div><div><h3>Pelan 30 hari</h3><p>Tindakan kecil setiap minggu, lengkap dengan ayat yang boleh terus disebut.</p></div></div></div></div><div class="band lem"><div class="in">' + penafian() + '</div></div>' + KAKI);
  if (h) {
    $("smb").onclick = function () { tabSaya(1); location.hash = "laporan"; };
    $("pdm").onclick = function () { padam(); utama(); toast("Keputusan dipadam"); };
  }
}
function padam() { ["sayang_hasil", "sayang_pelan", "sayang_padan"].forEach(function (k) { simpan(k, null); }); ["sayang_tab", "sayang_kuiz"].forEach(function (k) { sesi(k, null); }); K = null; }

/* ---------- mula edisi ---------- */
function mula(ed) {
  warna(ed);
  var e = EDISI[ed], r = ed === "remaja", hantar = PROG && TETAPAN.API, tunggu = bacaKod(kodMenunggu());
  lukis(kepala("Edisi " + e.n) +
    '<div class="band pen"><div class="hhero"><div class="in"><h1>' + e.ajak + '</h1><p class="lead">' + e.intro + '</p>' +
    (PROG ? '<p><b>Program: ' + esc(PROG) + '</b></p>' : "") + '</div><div class="g">' + kuih({ pasangan: 5, ibubapa: 4, remaja: 0, kerja: 3 }[ed]) + '</div></div></div>' +
    '<div class="band"><form class="in nar" id="fm">' +
    (tunggu ? '<p class="not"><b>' + esc(tunggu.nm || "Seseorang") + ' sedang menunggu jawapan ' + anda(ed) + '.</b> Selepas siap, Laporan Berdua terbuka terus.</p>' : "") +
    '<h2>Sebelum mula</h2><label for="nm">Nama panggilan ' + anda(ed) + '<input id="nm" maxlength="24" autocomplete="off" required placeholder="Contoh: Aisyah"></label>' +
    '<label for="lw">' + e.labelLawan + '<input id="lw" maxlength="24" autocomplete="off" placeholder="' + e.phLawan + '"></label>' +
    '<label class="sem" for="ok"><input type="checkbox" id="ok"><span>' + (r ? "Umur saya 13 hingga 19 tahun. Jika bawah 18, mak ayah atau penjaga tahu saya menjawab ujian ini. " : "") + 'Saya faham ini alat refleksi, bukan diagnosis atau nasihat profesional, dan saya sudah membaca penafian di bawah. ' + (hantar ? "Skor saya akan masuk ke graf program <b>tanpa nama</b>, dan fasilitator hanya nampak purata kumpulan. Nama dan laporan penuh kekal dalam peranti ini." : "Keputusan disimpan dalam peranti ini dan hanya dikongsi jika saya sendiri menghantarnya.") + '</span></label>' +
    '<button class="btn" disabled id="go">Mula jawab</button><p class="sof kec">Setiap situasi ada tiga pilihan. Pilih satu yang PALING dan satu yang PALING TIDAK. Ketiga-tiganya mungkin baik, jadi ikut kata hati. Tiada jawapan betul atau salah.</p>' + penafian() + '</form></div>' + KAKI);
  function cek() { $("go").disabled = !($("nm").value.trim() && $("ok").checked); }
  $("nm").oninput = cek; $("ok").onchange = cek;
  $("fm").onsubmit = function (ev) {
    ev.preventDefault(); cek(); if ($("go").disabled) return;
    K = { v: VERSI, ed: ed, nm: namaBersih($("nm").value) || "Saya", lw: namaBersih($("lw").value), p: PROG, kg: !!(PROG && TETAPAN.API), j: [], i: 0, pt: "t", at: Date.now() };
    sesi("sayang_kuiz", K); location.hash = "soalan";
  };
}

/* ---------- kuiz ---------- */
var kunci = false;
function kuiz() {
  if (!K) { location.hash = "utama"; return; }
  warna(K.ed);
  var e = EDISI[K.ed], tentu = K.i === BIL, q = tentu ? "b" : sek(K.i), sec = { t: e.secT, b: e.secB, l: e.secL }[q], z = SEKSYEN[q];
  if (K.pt === q) { // muka pembuka bahagian
    lukis(kepala("Edisi " + e.n) + '<div class="band"><div class="kuiz"><div>' + kuih({ t: 0, b: 3, l: 5 }[q], q === "t" ? 130 : 200) + '</div><h1 style="color:var(--c)">' + sec[0] + '</h1><p class="lead">' + sec[1] + '</p>' +
      (q === "t" ? '<ol class="cara"><li><b>Tekan yang PALING</b> kena dengan ' + (K.ed === "ibubapa" ? "dia" : anda(K.ed)) + '.</li><li><b>Tekan yang PALING TIDAK</b>, antara dua yang tinggal.</li></ol><p>Kalau semuanya baik, bayangkan ' + anda(K.ed) + ' hanya boleh dapat satu.</p>' : "") +
      '<p class="sof">Bahagian ' + z.nom + ' daripada 3, ' + z.bil + ' situasi.</p><button class="btn" id="trs">Teruskan</button></div></div>');
    $("trs").onclick = function () { K.pt = ""; sesi("sayang_kuiz", K); kuiz(); };
    return;
  }
  var seri = tentu ? teratas(kira(K.j), "t") : null;
  var O = tentu ? seri.map(function (k) { return [k, e.bahasa[k].isi]; }) : pilihan(K.ed, K.i), J = (K.j[K.i] || []).slice(), dua = !tentu;
  lukis(kepala(esc(K.nm)) + '<div class="band"><div class="kuiz"><div class="prog" role="progressbar" aria-label="Kemajuan" aria-valuemin="0" aria-valuemax="' + BIL + '" aria-valuenow="' + K.i + '"><i style="width:' + (K.i / BIL * 100) + '%"></i></div><p class="sof kec">' + (tentu ? "Set penentu" : "Situasi " + (K.i + 1) + " daripada " + BIL + ". " + sec[0] + ".") + '</p><h1 class="soal" tabindex="-1" id="sl">' + (tentu ? "Jawapan " + anda(K.ed) + " sangat rapat. Kalau boleh pilih satu sahaja, mana satu yang PALING?" : e.set[K.i][0]) + '</h1>' +
    (dua ? '<p class="arah" id="arh" aria-live="polite"></p>' : "") + '<div class="pil">' + O.map(function (o) { return '<button data-k="' + o[0] + '"><span>' + o[1] + '</span><b></b></button>'; }).join("") +
    '</div><div class="bar">' + (K.i ? '<button class="lnk" id="blk">Situasi sebelum</button>' : "") + '<button class="lnk" id="dpn" hidden>Seterusnya</button></div></div></div>');
  $("sl").focus({ preventScroll: true });
  var B = [].slice.call(app.querySelectorAll(".pil button"));
  function papar() {
    B.forEach(function (b) { var k = +b.dataset.k, p = J[0] === k ? 1 : J[1] === k ? 2 : 0; b.className = ["", "on", "tak"][p]; b.setAttribute("aria-pressed", !!p); b.lastChild.textContent = ["", "PALING", "PALING TIDAK"][p]; });
    if (dua) $("arh").innerHTML = J[0] == null ? '<i>1</i>Pilih yang <b>PALING</b>' : J[1] == null ? '<i>2</i>Sekarang, pilih yang <b>PALING TIDAK</b>' : 'Tekan pilihan untuk menukar.';
    $("dpn").hidden = J[0] == null || (dua && J[1] == null);
  }
  function maju() {
    if (tentu) return siap(J[0]);
    K.j[K.i] = J.slice();
    var lama = sek(K.i); K.i++;
    if (K.i === BIL) { if (teratas(kira(K.j), "t").length < 2) { K.i--; return siap(6); } }
    else if (sek(K.i) !== lama && !K.j[K.i]) K.pt = sek(K.i);
    sesi("sayang_kuiz", K); kuiz();
  }
  papar();
  B.forEach(function (b) {
    b.onclick = function () {
      if (kunci) return; var k = +b.dataset.k;
      if (tentu) J = [k];
      else if (J[0] === k) J = []; // tarik balik PALING: mula semula set ini
      else if (J[1] === k) J.length = 1;
      else if (J[0] == null) J = [k];
      else J[1] = k;
      papar();
      if (tentu || J.length === 2) { kunci = true; setTimeout(function () { kunci = false; maju(); }, 420); }
    };
  });
  if ($("blk")) $("blk").onclick = function () { if (kunci) return; K.i--; sesi("sayang_kuiz", K); kuiz(); };
  $("dpn").onclick = function () { if (!kunci) maju(); };
}
function siap(u) {
  var s = kira(K.j); s.u = u;
  var r = { v: VERSI, ed: K.ed, nm: K.nm, lw: K.lw, s: s, at: Date.now(), laju: Date.now() - K.at < 40000, id: Math.random().toString(36).slice(2, 12) + Date.now().toString(36), p: K.p, hantar: K.kg ? "tunggu" : "" };
  simpan("sayang_hasil", r); simpan("sayang_pelan", {}); simpan("sayang_padan", null);
  sesi("sayang_kuiz", null); K = null; tabSaya(1); SEMASA = r;
  var t = kodMenunggu();
  if (t && cubaPadan(t, true)) { kodMenunggu(null); hantarSkor(r); location.hash = "berdua"; return; }
  hantarSkor(r); location.hash = "laporan";
}
var SEMASA = null; // sandaran jika localStorage disekat
function rekod() { return hasil() || SEMASA; }

/* ---------- hantar skor tanpa nama ---------- */
function api(data) {
  return fetch(TETAPAN.API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data) }).then(function (x) { return x.json(); });
}
function hantarSkor(r) {
  if (r.hantar !== "tunggu" && r.hantar !== "gagal") return;
  // Pelayan menyimpan skala 12, 8 dan 4. Skor ditukar ke skala itu supaya Apps Script tidak perlu dipasang semula.
  var gen = function (x) { var b = Math.floor(x), d = x - b; return d === 0.5 ? b + b % 2 : Math.round(x); }, seri = teratas(r.s, "t"), at = turut(r.s, "t")[0];
  var l = r.s.l.map(function (x, i) { return seri.length < 2 || seri.indexOf(i) < 0 ? x * 2 : i === at ? 4 : Math.min(3, x * 2); }); // kuih utama peserta kekal kuih utama dalam graf
  api({ a: "hantar", id: r.id, p: r.p, e: r.ed, t: r.s.t.map(function (x) { return gen(x * 1.5); }), b: r.s.b.map(function (x) { return gen(x * 4 / 3); }), l: l }).then(function (x) { if (!x.ok) throw 0; r.hantar = "ok"; }).catch(function () { r.hantar = "gagal"; }).then(function () { simpan("sayang_hasil", r); paparHantar(r); });
}
function paparHantar(r) {
  var e = $("hst"); if (!e) return;
  e.hidden = !r.hantar;
  e.innerHTML = r.hantar === "ok" ? "Skor sudah masuk ke graf program, tanpa nama." : r.hantar === "gagal" ? 'Skor belum masuk ke graf program. <button class="lnk" id="cbl">Cuba lagi</button>' : "Menghantar skor ke graf program...";
  if ($("cbl")) $("cbl").onclick = function () { r.hantar = "tunggu"; paparHantar(r); hantarSkor(r); };
}

/* ---------- bahagian laporan ---------- */
function carta(ed, s, dua) {
  var e = EDISI[ed];
  return (dua ? '<div class="keyb"><span>' + e.labT + '</span><span>' + e.labB + '</span></div>' : "") + '<div class="brs dua">' + turut(s, "t").map(function (i) {
    var b = bhs(ed, i);
    return '<div class="br">' + kuih(i, 64) + '<div><b class="n">' + b.n + '</b><br><span class="kec sof">' + b.d + '</span><div class="x"><span><i style="width:' + pc(s, "t", i) + '%"></i></span>' + pc(s, "t", i) + '</div>' + (dua ? '<div class="x b"><span><i style="width:' + pc(s, "b", i) + '%"></i></span>' + pc(s, "b", i) + '</div>' : "") + '</div></div>';
  }).join("") + '</div>';
}
function ayatJurang(r) {
  var ed = r.ed, s = r.s, T = turut(s, "t"), B = turut(s, "b"), n = function (i) { return bhs(ed, i).nr; }, lw = esc(r.lw || EDISI[ed].lawan), A = anda(ed);
  if (julat(s, "b") === 0 || julat(s, "t") === 0) return "Skor " + A + " sama rata, jadi belum ada jurang yang jelas. Berbual dengan " + lw + " dan tanya terus: bila kali terakhir dia rasa disayangi?";
  if (ed === "ibubapa") {
    var m = [0, 1, 2, 3, 4, 5].sort(function (a, b) { return (pc(s, "t", b) - pc(s, "b", b)) - (pc(s, "t", a) - pc(s, "b", a)); })[0], d = pc(s, "t", m) - pc(s, "b", m);
    return d >= 20 ? "Anda rasa " + lw + " memerlukan " + n(m) + ", tetapi itu yang paling jarang sampai kepadanya berbanding keperluannya. Mulakan di situ." : "Apa yang anda beri hampir sepadan dengan apa yang anda rasa " + lw + " perlukan. Sekarang semak, betulkah tekaan anda?";
  }
  var besarS = ed === "kerja" ? "penghargaan" : "sayang";
  var P = teratas(s, "b"), beri = P.length === 2 ? n(P[0]) + " dan " + n(P[1]) : n(B[0]);
  if (P.indexOf(T[0]) >= 0) return besar(A) + " paling banyak memberi " + n(T[0]) + ", dan itu juga yang " + A + " tunggu. Berhati-hati, sebab " + lw + " mungkin menunggu kuih yang lain.";
  return besar(A) + " paling banyak menunjukkan " + besarS + " dengan " + beri + ", tetapi hati " + A + " paling menunggu " + n(T[0]) + ". Orang di sekeliling mungkin menyangka itulah yang " + A + " mahu.";
}
function bantuan(ed) {
  if (ed === "kerja") return '<div class="not"><b>Penghargaan tidak menggantikan keselamatan</b><p>Jika ada buli, gangguan atau ugutan di tempat kerja, ini bukan soal cara memberi penghargaan. Rujuk HR atau saluran aduan syarikat. Untuk sokongan emosi, hubungi Talian HEAL 15555 atau Befrienders 03-7627 2929.</p></div>';
  return '<div class="not"><b>Bila sayang tidak selamat</b><p>Ujian ini tidak boleh menilai keselamatan sesuatu hubungan. Jika ' + anda(ed) + ' dipukul, diugut, dikawal atau takut berada di rumah, itu bukan soal cara menunjukkan sayang dan bukan salah ' + anda(ed) + '. Jangan guna laporan ini untuk bertahan.</p><p>Talian Kasih <b>15999</b> atau WhatsApp <b style="white-space:nowrap">019-261 5999</b>. Sokongan emosi: Befrienders <b style="white-space:nowrap">03-7627 2929</b> atau Talian HEAL <b>15555</b>. Kecemasan: <b>999</b>.</p></div>';
}
function sasaran(r) { // dua bahasa untuk pelan minggu kedua, dan sebabnya
  var p = padanan(r);
  if (p && r.ed !== "remaja") return [turut(p.s, "t").slice(0, 2), "Dipilih daripada jawapan sebenar " + esc(p.nm || EDISI[r.ed].lawan) + "."];
  if (r.ed === "ibubapa") return [turut(r.s, "t").slice(0, 2), "Dipilih daripada tekaan anda tentang " + esc(r.lw || "anak anda") + ". Selepas padanan dengan edisi Remaja, senarai ini ikut jawapan sebenarnya."];
  return [turut(r.s, "b").reverse().slice(0, 2), "Dipilih daripada kuih yang paling jarang " + anda(r.ed) + " beri." + (r.ed === "remaja" ? "" : " Selepas padanan kod, senarai ini ikut keperluan sebenar " + EDISI[r.ed].lawan + ".")];
}
function pelan(r) {
  var e = EDISI[r.ed], z = sasaran(r), a = bhs(r.ed, z[0][0]), b = bhs(r.ed, z[0][1]);
  var m2 = a.x.buat.concat(b.x.buat.slice(0, 3)), tik = ambil("sayang_pelan") || {}, kid = z[0].join("");
  function mg(t, d, list, id) { return '<div class="min"><h3>' + t + '</h3><p class="sof">' + d + '</p>' + list.map(function (x, n) { var k = id + n; return '<label class="sem" for="' + k + '"><input type="checkbox" id="' + k + '"' + (tik[k] ? " checked" : "") + '><span>' + x + '</span></label>'; }).join("") + '</div>'; }
  return '<div class="dua" id="pln">' + mg("Minggu 1: Perasan", "Kenal pasti bila sayang tidak sampai.", e.m1, "p1_") + mg("Minggu 2: Cuba", "Satu tindakan kecil sehari untuk memberi " + a.nr + " dan " + b.nr + ". " + z[1], m2, "p2_" + kid + "_") + mg("Minggu 3: Baiki", "Selesaikan satu perkara kecil dengan elok.", e.m3, "p3_") + mg("Minggu 4: Kekalkan", "Jadikan ia kebiasaan.", e.m4, "p4_") + '</div>';
}
function ikatPelan() { var p = $("pln"); if (p) p.onchange = function (ev) { var t = ambil("sayang_pelan") || {}; if (ev.target.checked) t[ev.target.id] = 1; else delete t[ev.target.id]; simpan("sayang_pelan", t); }; }

function mesejPadan(r) {
  var u = { pasangan: "Saya dah jawab ujian S.A.Y.A.N.G. Jom awak jawab pula, nanti kita buka Laporan Berdua.", ibubapa: "Mak ayah dah jawab ujian S.A.Y.A.N.G. dan cuba teka hati kamu. Jom kamu jawab, kita tengok betul ke tidak.", remaja: "Saya dah jawab ujian S.A.Y.A.N.G. Jom mak ayah cuba teka apa jawapan saya.", kerja: "Saya dah jawab ujian S.A.Y.A.N.G. edisi Kerja. Jom awak jawab pula, supaya kita lebih faham cara menghargai satu sama lain." }[r.ed];
  return u + "\n\n" + TETAPAN.URL + "?e=" + JODOH[r.ed] + "#k-" + encodeURIComponent(buatKod(r)) + "\n\nKod: " + buatKod(r);
}
function teksKad(r) {
  var a = bhs(r.ed, turut(r.s, "t")[0]), b = bhs(r.ed, turut(r.s, "t")[1]), p = bhs(r.ed, turut(r.s, "l")[0]);
  return tajukKadR(r) + "\n\n" + a.nr + " dan " + b.nr + "\nYang mengisi hati: " + a.x.isi + "\nYang melukakan: " + a.x.luka + "\nCara memujuk: " + p.x.pujuk + "\n\nCuba juga: " + TETAPAN.URL;
}
function tajukKadR(r) { return r.ed === "ibubapa" ? "Tekaan Saya Tentang " + (r.lw || "Anak Saya") : tajukKad(r.ed) + ": " + r.nm; }

/* ---------- laporan peserta ---------- */
function laporan() {
  var r = rekod();
  if (!r || !EDISI[r.ed]) { location.hash = "utama"; return; }
  if (!tabSaya() && hasil()) { location.hash = "utama"; return; } // tab baharu: tanya dahulu, mungkin telefon dikongsi
  warna(r.ed);
  var ed = r.ed, e = EDISI[ed], s = r.s, T = turut(s, "t"), B = turut(s, "b"), L = turut(s, "l"), a = bhs(ed, T[0]), b = bhs(ed, T[1]), p = bhs(ed, L[0]), A = anda(ed), ib = ed === "ibubapa";
  var siapa = ib ? esc(r.lw || "anak anda") : A, imbang = julat(s, "t") <= 2;
  lukis(kepala("Edisi " + e.n) +
    '<div class="band pen"><div class="hhero"><div class="in"><p>' + (ib ? "Laporan " + esc(r.nm) + " tentang " + siapa : "Laporan " + esc(r.nm)) + '</p><h1>' + (imbang ? "Hampir seimbang, didahului " + a.n + " dan " + b.n : a.n + " dan " + b.n) + '</h1><p class="lead">' + e.profil + ', iaitu ' + a.r + ' dan ' + b.r + '.</p><p>' + a.n + ': ' + a.sebab.charAt(0).toLowerCase() + a.sebab.slice(1) + '</p>' + (imbang ? '<p>Skor enam kuih sangat rapat, jadi jangan terlalu fokus pada urutan.</p>' : "") + '</div><div class="g">' + kuih(T[0]) + '<div>' + kuih(T[1]) + '</div></div></div></div>' +
    '<nav class="nav" aria-label="Bahagian laporan"><a href="#profil">Profil</a><a href="#jurang">Jurang</a><a href="#hati">Isi hati</a><a href="#pujuk">Memujuk</a><a href="#kad">Kad</a><a href="#padan">Laporan Berdua</a><a href="#pelan">Pelan 30 hari</a></nav>' +
    (r.laju ? '<div class="band"><div class="in"><p class="not"><b>Jawapan ' + A + ' sangat laju.</b> Laporan ini mungkin kurang tepat. Cuba jawab semula dengan tenang dan bayangkan setiap situasi.</p></div></div>' : "") +
    '<section class="band" id="profil"><div class="in"><h2>Profil enam kuih</h2><p class="not nop" id="hst" hidden></p>' + carta(ed, s, true) + '<p class="sof kec">Skor membandingkan enam kuih dalam diri ' + (ib ? "anak dan diri anda" : A) + ' sendiri. Skor rendah bukan bermaksud tidak penting, cuma ada kuih lain yang lebih diutamakan. Jangan bandingkan skor dengan orang lain.</p></div></section>' +
    '<section class="band pen" id="jurang"><div class="in"><h2>Jurang Sayang</h2><p class="besar">' + ayatJurang(r) + '</p></div></section>' +
    '<section class="band" id="hati"><div class="in"><h2>' + (ib ? "Apa yang mungkin mengisi dan melukakan hati " + siapa : "Apa yang mengisi dan melukakan hati " + A) + '</h2><div class="dua">' + [a, b].map(function (x) { return '<div class="min"><h3>' + x.n + '</h3><p class="sof">' + besar(x.r) + '</p><p><b>Mengisi:</b> ' + x.x.isi + '</p><p><b>Melukakan:</b> ' + x.x.luka + '</p></div>'; }).join("") + '</div></div></section>' +
    '<section class="band lem"><div class="in"><h2>' + e.tajukMinta + '</h2><div class="dua">' + [a, b].map(function (x) { return '<div class="ayat"><q>' + x.x.minta + '</q><button class="lnk nop" style="justify-self:start" data-s="' + esc(x.x.minta) + '">Salin ayat</button></div>'; }).join("") + '</div></div></section>' +
    '<section class="band" id="pujuk"><div class="in"><h2>' + (ib ? "Cara memujuk " + siapa : "Cara memujuk " + A) + '</h2><p class="besar">' + p.x.pujuk + '</p><div class="dua"><div class="min"><h3>Kalau belum berkesan</h3><p>' + bhs(ed, L[1]).x.pujuk + '</p></div><div class="min"><h3>Cara ' + A + ' meminta maaf</h3><p>' + bhs(ed, B[0]).maaf.replace(/^Anda/, besar(A)).replace(/\bAnda\b/g, besar(A)).replace(/\banda\b/g, A) + '</p></div></div></div></section>' +
    '<section class="band lem" id="kad"><div class="in dua"><div class="in"><h2>Kad untuk dikongsi</h2><p>Hantar kepada ' + (ib ? "pasangan atau simpan sebagai peringatan" : e.lawan) + '. Kadang-kadang, orang yang sayang kita cuma perlukan manual yang jelas.</p><div class="bar nop"><button class="btn" id="kimg">' + (dalamClaude ? "Salin teks kad" : "Kongsi gambar kad") + '</button>' + (dalamClaude ? "" : '<button class="lnk" id="ktx">Salin teks kad</button>') + '</div><p class="sof kec nop">Boleh juga tekan lama pada gambar untuk menyimpannya.</p></div><img class="kadimg" id="kg" alt="Kad ringkasan untuk dikongsi"></div></section>' +
    '<section class="band" id="padan"><div class="in">' + kotakPadan(r) + '</div></section>' +
    '<section class="band lem" id="pelan"><div class="in"><h2>Pelan 30 hari</h2><p>Satu perkara kecil sehari sudah cukup. Tandakan bila siap, dan tanda itu kekal dalam peranti ini.</p>' + pelan(r) + '</div></section>' +
    '<section class="band pen"><div class="in"><p class="besar">' + e.hikmah[0] + '</p><p>' + e.hikmah[1] + '</p></div></section>' +
    '<section class="band"><div class="in">' + bantuan(ed) + penafian() + '<div class="bar nop">' + (dalamClaude ? "" : '<button class="btn gar" id="cet">Simpan sebagai PDF</button>') + '<a class="lnk" style="display:inline-flex;align-items:center" href="#utama">Halaman utama</a><button class="lnk" id="ulg">Padam dan jawab semula</button></div></div></section>' + KAKI);
  paparHantar(r); ikatPelan(); ikatPadan(r);
  app.querySelectorAll("[data-s]").forEach(function (x) { x.onclick = function () { salin(x.dataset.s); }; });
  var teks = function () { salin(teksKad(r)); };
  $("kimg").onclick = dalamClaude ? teks : function () { kongsiKad(r); };
  if ($("ktx")) $("ktx").onclick = teks;
  if ($("cet")) $("cet").onclick = function () { window.print(); };
  $("ulg").onclick = function () { if ($("ulg").dataset.y) { padam(); SEMASA = null; location.hash = ed; } else { $("ulg").dataset.y = 1; $("ulg").textContent = "Pasti? Tekan sekali lagi untuk padam"; } };
  lukisKad(r);
}

/* ---------- gambar kad ---------- */
var KADKANVAS = null;
function lukisKad(r) {
  var ed = r.ed, e = EDISI[ed], T = turut(r.s, "t"), a = bhs(ed, T[0]), b = bhs(ed, T[1]), p = bhs(ed, turut(r.s, "l")[0]);
  var c = document.createElement("canvas"), x = c.getContext("2d"); c.width = 1080; c.height = 1350; KADKANVAS = c;
  function tulis(t, px, y, f, w, lh, maks) {
    x.font = f; var bar = "", n = 0;
    t.split(" ").forEach(function (k) { if (x.measureText(bar + k).width > w && bar) { x.fillText(bar.trim(), px, y); y += lh; bar = ""; n++; } bar += k + " "; });
    x.fillText(bar.trim(), px, y); return y + lh;
  }
  var H = '"Baloo 2","Trebuchet MS",sans-serif', P = '"Plus Jakarta Sans",sans-serif';
  function siapKad() { try { $("kg").src = c.toDataURL("image/png"); } catch (err) {} }
  function lukisSemua() {
    x.fillStyle = "#fff"; x.fillRect(0, 0, 1080, 1350); x.fillStyle = e.c; x.fillRect(0, 0, 1080, 610); x.fillStyle = "#C9CCD3"; x.fillRect(0, 610, 1080, 12);
    x.fillStyle = "#fff"; tulis(tajukKadR(r), 70, 110, "700 44px " + H, 940, 52);
    var y = tulis(a.n, 70, 270, "800 100px " + H, 600, 96); y = tulis("dan " + b.n, 70, y - 10, "700 54px " + H, 560, 58); tulis(besar(a.r) + ", " + b.r, 70, y, "500 28px " + P, 560, 38);
    y = 700;
    [["Yang mengisi hati", a.x.isi], ["Yang melukakan", a.x.luka], ["Cara memujuk", p.x.pujuk]].forEach(function (z) { x.fillStyle = e.c; y = tulis(z[0], 70, y, "800 42px " + H, 940, 50); x.fillStyle = "#2B1B1F"; y = tulis(z[1], 70, y, "500 33px " + P, 940, 46) + 28; });
    [["logo-sayang.png", 70, 1180, 130, 0], ["logo-ampac.png", 1010, 1215, 62, 1]].forEach(function (g) { var im = new Image(); im.onload = function () { var w = g[3] * im.width / im.height; x.drawImage(im, g[4] ? g[1] - w : g[1], g[2], w, g[3]); siapKad(); }; im.src = g[0]; });
    var im = new Image(); im.onload = function () { x.drawImage(im, 660, 270, 370, 301); siapKad(); }; im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(kuih(T[0], 740));
  }
  var f = document.fonts && document.fonts.load ? Promise.all(["800 40px 'Baloo 2'", "700 40px 'Baloo 2'", "500 30px 'Plus Jakarta Sans'"].map(function (q) { return document.fonts.load(q); })) : Promise.resolve();
  f.then(lukisSemua, lukisSemua);
}
function kongsiKad(r) {
  KADKANVAS.toBlob(function (bl) {
    var f = new File([bl], "kad-sayang.png", { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f] }).catch(function () {}); return; }
    var a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = "kad-sayang.png"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); toast("Gambar kad disimpan");
  });
}

/* ---------- padanan ---------- */
function padanan(r) { var k = ambil("sayang_padan") || PADANSEMASA, p = k && bacaKod(k); return p && p.ed === JODOH[r.ed] ? p : null; }
var PADANSEMASA = null;
function cubaPadan(t, senyap) {
  var r = rekod(), p = bacaKod(t), er = "";
  if (!p && /SYG[PIRK][0-9A-C]{18}/i.test(t)) er = "Kod ini daripada versi ujian yang lama. Minta dia jawab semula, sekejap sahaja.";
  else if (!p) er = "Kod tidak lengkap atau tersalah salin. Salin keseluruhan mesej WhatsApp dan tampal semula.";
  else if (p.ed !== JODOH[r.ed]) er = "Kod ini daripada edisi " + EDISI[p.ed].n + ". Untuk padanan ini, dia perlu jawab edisi " + EDISI[JODOH[r.ed]].n + ".";
  else if (buatKod(p) === buatKod(r)) er = "Ini kod sendiri. Minta kod daripada orang yang ingin dipadankan.";
  if (er) { if (!senyap) $("per").textContent = er; return false; }
  PADANSEMASA = buatKod(p); simpan("sayang_padan", PADANSEMASA); return true;
}
function kotakPadan(r) {
  var e = EDISI[r.ed], p = padanan(r), j = EDISI[JODOH[r.ed]];
  return '<h2>Laporan Berdua</h2>' + (p ? '<p>Sudah dipadankan dengan <b>' + esc(p.nm || e.lawan) + '</b>.</p><div class="bar"><a class="btn" href="#berdua">Buka Laporan Berdua</a></div>' : "") +
    '<div class="dua nop"><div class="min"><h3>Hantar kod ' + anda(r.ed) + '</h3><p>' + besar(e.lawan) + ' jawab edisi ' + j.n + ', kemudian laporan berdua terbuka di telefonnya. Kod ini mengandungi nama panggilan dan skor ' + anda(r.ed) + ', jadi hantar kepada orang itu sahaja.</p><p class="kod">' + esc(buatKod(r)) + '</p><div class="bar"><a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(mesejPadan(r)) + '">Hantar melalui WhatsApp</a><button class="lnk" id="skd">Salin mesej</button></div></div>' +
    '<div class="min"><h3>Masukkan kod dia</h3><label for="kd2">Tampal kod atau keseluruhan mesej<textarea id="kd2" rows="3" placeholder="SYN..."></textarea></label><p class="ral" id="per" role="alert"></p><button class="btn gar" id="pdn">Padankan</button></div></div>';
}
function ikatPadan(r) {
  $("skd").onclick = function () { salin(mesejPadan(r)); };
  $("pdn").onclick = function () { $("per").textContent = ""; if (cubaPadan($("kd2").value)) location.hash = "berdua"; };
}
function status(v) { return v >= 65 ? ["", "Sampai"] : v >= 40 ? ["h", "Hampir"] : ["t", "Belum sampai"]; }
function arah(penerima, pemberi, edT, edB, nT, nB) { // tiga keperluan utama penerima lawan apa yang pemberi beri
  var T = turut(penerima.s, "t").slice(0, 3), g = T.slice().sort(function (a, b) { return pc(pemberi.s, "b", a) - pc(pemberi.s, "b", b); })[0], f = bhs(edB, g);
  return '<div class="in"><h3>Apa yang ' + nT + ' tunggu daripada ' + nB + '</h3><div class="brs">' + T.map(function (i) { var v = pc(pemberi.s, "b", i), st = status(v); return '<div class="br">' + kuih(i, 64) + '<div class="bar" style="justify-content:space-between"><div><b class="n">' + bhs(edT, i).n + '</b><br><span class="kec">' + besar(bhs(edT, i).r) + '</span><br><span class="kec sof">Perlu ' + pc(penerima.s, "t", i) + ', diberi ' + v + '</span></div><span class="st ' + st[0] + '">' + st[1] + '</span></div></div>'; }).join("") +
    '</div><div class="ayat"><p><b>' + nB + ', cuba minggu ini:</b> ' + f.x.buat[0] + '</p><q>' + f.x.ayat + '</q></div></div>';
}
function berdua() {
  var r = rekod(), p = r && padanan(r);
  if (!p || (!tabSaya() && hasil())) { location.hash = r ? "laporan" : "utama"; return; }
  warna(r.ed);
  var a = esc(r.nm), b = esc(p.nm || "Dia"), h = "";
  if (a.toLowerCase() === b.toLowerCase()) b += " (2)";
  if (r.ed === "ibubapa" || r.ed === "remaja") {
    var ib = r.ed === "ibubapa" ? r : p, an = r.ed === "ibubapa" ? p : r, ni = r.ed === "ibubapa" ? a : b, na = r.ed === "ibubapa" ? b : a;
    var tk = turut(ib.s, "t"), sb = turut(an.s, "t"), kena = tk.slice(0, 2).filter(function (i) { return sb.slice(0, 2).indexOf(i) >= 0; }).length, n = function (i) { return bhs("remaja", i).nr; }, pj = turut(an.s, "l")[0];
    h = '<div class="band pen"><div class="in"><p>Tekaan ' + ni + ' lawan jawapan ' + na + '</p><h1>' + ["Tekaan tersasar, dan itu berita baik", "Satu tekaan kena, satu lagi kejutan", "Dua-dua tekaan kena"][kena] + '</h1><p class="lead">' + ni + " meneka " + n(tk[0]) + " dan " + n(tk[1]) + ". " + na + " sebenarnya memilih " + n(sb[0]) + " dan " + n(sb[1]) + ". " + (kena < 2 ? "Sekarang sayang itu boleh dihantar ke alamat yang betul." : "Teruskan, dan pastikan ia benar-benar sampai setiap hari.") + '</p></div></div>' +
      '<div class="band"><div class="in"><h2>Tekaan dan jawapan sebenar</h2><div class="keyb"><span>Jawapan ' + na + '</span><span>Tekaan ' + ni + '</span></div><div class="brs dua">' + sb.map(function (i) { return '<div class="br">' + kuih(i, 64) + '<div><b class="n">' + bhs("remaja", i).n + '</b><br><span class="kec sof">' + bhs("remaja", i).d + '</span><div class="x"><span><i style="width:' + pc(an.s, "t", i) + '%"></i></span>' + pc(an.s, "t", i) + '</div><div class="x b"><span><i style="width:' + pc(ib.s, "t", i) + '%"></i></span>' + pc(ib.s, "t", i) + '</div></div></div>'; }).join("") + '</div></div></div>' +
      '<div class="band lem"><div class="in dua">' + arah(an, ib, "remaja", "ibubapa", na, ni) + '<div class="in"><h3>Bila ' + na + ' terasa hati</h3><p class="besar">' + bhs("ibubapa", pj).x.pujuk + '</p><p>' + (turut(ib.s, "l")[0] === pj ? ni + " meneka bahagian ini dengan tepat." : ni + " meneka " + bhs("ibubapa", turut(ib.s, "l")[0]).nr + ", tetapi " + na + " lebih memerlukan " + n(pj) + ".") + '</p></div></div></div>';
  } else {
    var ta = turut(r.s, "t")[0], tb = turut(p.s, "t")[0], m = function (i) { return bhs(r.ed, i).nr; };
    h = '<div class="band pen"><div class="in"><p>Laporan Berdua, edisi ' + EDISI[r.ed].n + '</p><h1>' + a + " dan " + b + '</h1><p class="lead">' + (ta === tb ? "Dua-dua paling menunggu " + m(ta) + ". Keperluan yang sama memudahkan, tetapi jangan sampai dua-dua menunggu dan tiada siapa yang mula." : a + " paling menunggu " + m(ta) + ". " + b + " paling menunggu " + m(tb) + ". Berbeza bukan masalah. Yang memenatkan ialah memberi dengan bersungguh-sungguh, tetapi bukan yang ditunggu.") + '</p></div></div>' +
      '<div class="band"><div class="in dua">' + arah(p, r, r.ed, r.ed, b, a) + arah(r, p, r.ed, r.ed, a, b) + '</div></div>' +
      '<div class="band lem"><div class="in"><h2>Bila keadaan tegang</h2><div class="dua"><div class="min"><h3>Untuk memujuk ' + b + '</h3><p>' + bhs(r.ed, turut(p.s, "l")[0]).x.pujuk + '</p></div><div class="min"><h3>Untuk memujuk ' + a + '</h3><p>' + bhs(r.ed, turut(r.s, "l")[0]).x.pujuk + '</p></div></div></div></div>';
  }
  lukis(kepala("Laporan Berdua") + h +
    '<div class="band"><div class="in"><h2>Tiga soalan untuk dibincangkan malam ini</h2><div class="dua"><p class="besar">Bahagian mana dalam laporan ini yang paling kena?</p><p class="besar">Ada tak sayang yang pernah diberi, tapi kita tak perasan?</p><p class="besar">Apa satu perkara kecil yang kita nak mula esok?</p></div>' +
    '<p class="sof kec">Status dikira daripada kuih yang paling kerap diberi berbanding kuih lain. Sampai: 65 ke atas. Hampir: 40 hingga 64. Belum sampai: bawah 40. Ini garis panduan perbualan, bukan markah hubungan dan bukan ukuran banyaknya sayang. Jangan guna laporan ini untuk menang bergaduh.</p>' + bantuan(r.ed) + penafian() +
    '<div class="bar nop"><a class="btn" href="#pelan">Buka pelan 30 hari</a>' + (dalamClaude ? "" : '<button class="btn gar" id="cet">Simpan sebagai PDF</button>') + '<button class="lnk" id="put">Buang padanan ini</button></div></div></div>' + KAKI);
  if ($("cet")) $("cet").onclick = function () { window.print(); };
  $("put").onclick = function () { PADANSEMASA = null; simpan("sayang_padan", null); location.hash = "laporan"; };
}

/* ---------- panel fasilitator ---------- */
var SYOR = [
  "Mulakan perjumpaan seterusnya dengan pusingan penghargaan: setiap orang sebut satu perkara yang spesifik tentang orang di sebelahnya.",
  "Tetapkan satu waktu bebas telefon setiap minggu, dan mulakan daripada orang yang paling dihormati.",
  "Bina rasa selamat dahulu: tunaikan satu janji yang pernah tertangguh sebelum membuat janji baharu.",
  "Galakkan bantuan tanpa disuruh: setiap orang ambil satu tugas orang lain dalam minggu ini.",
  "Latih kepekaan: setiap orang catat tiga perkara kecil tentang orang terdekat, kemudian buat sesuatu dengan salah satunya.",
  "Hidupkan semula salam dan pelukan bersama keluarga sebelum berpisah dan ketika pulang."];
var F = null; // data graf semasa: {e,n,t[],b[],top[],contoh}
function agregat(list, e) {
  var o = { e: e, n: list.length, t: [0, 0, 0, 0, 0, 0], b: [0, 0, 0, 0, 0, 0], top: [0, 0, 0, 0, 0, 0] };
  list.forEach(function (s) { o.top[turut(s, "t")[0]]++; for (var i = 0; i < 6; i++) { o.t[i] += pc(s, "t", i) / list.length; o.b[i] += pc(s, "b", i) / list.length; } });
  return o;
}
function graf() {
  var g = $("grf"); if (!F) { g.innerHTML = ""; return; }
  if (F.n < MIN_KUMPULAN) { g.innerHTML = '<div class="band lem"><div class="in"><h2>' + F.n + ' jawapan diterima</h2><p>Graf dibuka selepas sekurang-kurangnya ' + MIN_KUMPULAN + ' orang menjawab, supaya tiada sesiapa boleh diteka daripada data kumpulan.</p></div></div>'; return; }
  var ed = F.e, n = function (i) { return bhs(ed, i).n; }, id = [0, 1, 2, 3, 4, 5], T = id.slice().sort(function (a, b) { return F.t[b] - F.t[a]; }), J = id.slice().sort(function (a, b) { return (F.t[b] - F.b[b]) - (F.t[a] - F.b[a]); }), d = Math.round(F.t[J[0]] - F.b[J[0]]);
  var sy = []; J.slice(0, 2).concat(T).forEach(function (i) { if (sy.length < 3 && sy.indexOf(i) < 0) sy.push(i); });
  function syor(i) { return ed === "kerja" && i === 5 ? "Ketua turun padang bersama pasukan sekurang-kurangnya sekali sebulan, dan ajak ahli yang jarang terlibat." : SYOR[i]; }
  g.innerHTML = '<div class="band pen"><div class="in"><p>' + (F.contoh ? "DATA CONTOH, bukan peserta sebenar. " : "") + "Graf dewan, edisi " + EDISI[ed].n + ($("fp").value ? ", " + esc(kodProg($("fp").value)) : "") + '</p><h1>Dewan ini paling menunggu ' + n(T[0]) + '</h1><p class="lead">' + bhs(ed, T[0]).d + '</p></div></div>' +
    '<div class="band"><div class="in"><div class="kpi"><div><b>' + F.n + '</b>orang menjawab</div><div><b>' + n(T[0]) + '</b>keperluan tertinggi</div><div><b>' + (d >= 5 ? n(J[0]) : "Kecil") + '</b>' + (d >= 5 ? "jurang terbesar, beza " + d : "jurang, semua hampir sepadan") + '</div></div>' +
    '<div class="keyb"><span>' + (ed === "ibubapa" ? "Tekaan keperluan anak" : "Yang diperlukan") + '</span><span>Yang diberi</span></div><div class="brs dua">' + T.map(function (i) { return '<div class="br">' + kuih(i, 64) + '<div><b class="n">' + n(i) + '</b> <span class="kec sof">pilihan utama ' + F.top[i] + ' orang</span><br><span class="kec">' + bhs(ed, i).d + '</span><div class="x"><span><i style="width:' + F.t[i] + '%"></i></span>' + Math.round(F.t[i]) + '</div><div class="x b"><span><i style="width:' + F.b[i] + '%"></i></span>' + Math.round(F.b[i]) + '</div></div></div>'; }).join("") + '</div></div></div>' +
    '<div class="band lem"><div class="in"><h2>Tiga syor untuk penganjur</h2><div class="dua">' + sy.map(function (i) { return '<div class="ayat"><h3>' + n(i) + '</h3><p>' + syor(i) + '</p></div>'; }).join("") + '</div><p class="sof kec">Skor 0 hingga 100 menunjukkan keutamaan antara enam kuih, dan purata semuanya sentiasa sekitar 50. Laporan ini peringkat kumpulan, tanpa nama, dan bukan untuk penilaian individu.</p>' + penafian() + (dalamClaude ? "" : '<div class="bar nop"><button class="btn" id="cet">Simpan laporan penganjur (PDF)</button></div>') + '</div></div>';
  if ($("cet")) $("cet").onclick = function () { window.print(); };
}
var jam = null;
function fasilitator() {
  warna(F ? F.e : "pasangan");
  var S = ambil("sayang_fasi") || {};
  lukis(kepala("Panel fasilitator") +
    '<div class="band nop"><div class="in"><h1 style="color:var(--c)">Panel fasilitator</h1><p class="lead">Pilih edisi, beri kod program, paparkan QR. Graf dewan hanya menunjukkan data kumpulan, tanpa nama.</p><div class="dua"><div class="min">' +
    '<label for="fe">Edisi<select id="fe">' + NAMA_ED.map(function (k) { return '<option value="' + k + '"' + (S.e === k ? " selected" : "") + '>' + EDISI[k].n + '</option>'; }).join("") + '</select></label>' +
    '<label for="fp">Kod program (huruf dan nombor sahaja)<input id="fp" maxlength="30" autocomplete="off" placeholder="Contoh: KELUARGA2712" value="' + esc(S.p || "") + '"></label>' +
    '<label for="fu">Pautan portal<input id="fu" autocomplete="off" value="' + esc(TETAPAN.URL) + '"></label><p class="kod" id="fl"></p><button class="lnk" style="justify-self:start" id="fsl">Salin pautan peserta</button></div><div class="qr" id="fq"></div></div></div></div>' +
    '<div class="band lem nop"><div class="in"><h2>Graf dewan</h2><div class="dua"><div class="min"><h3>Secara langsung</h3>' +
    (TETAPAN.API ? '<label for="fk">Kunci fasilitator<input id="fk" type="password" autocomplete="off"></label><div class="bar"><button class="btn" id="fm">Muat graf</button><label class="sem" for="fa"><input type="checkbox" id="fa"><span>Muat semula setiap 20 saat</span></label></div>' : '<p>Belum aktif. Pasang Google Apps Script dahulu dan isi pautannya dalam <b>config.js</b>. Sementara itu, guna cara tampal kod.</p>') +
    '<p class="ral" id="fr" role="alert"></p></div><div class="min"><h3>Tampal kod</h3><label for="ft">Kod daripada peserta. Nama akan dibuang.<textarea id="ft" rows="4" placeholder="SYN... (satu atau banyak)"></textarea></label><div class="bar"><button class="btn gar" id="fb">Bina graf</button><button class="lnk" id="fc">Lihat data contoh</button></div></div></div></div></div><div id="grf"></div>' + KAKI);
  function kemas() {
    var o = { e: $("fe").value, p: kodProg($("fp").value), u: $("fu").value.trim() || TETAPAN.URL }; simpan("sayang_fasi", { e: o.e, p: o.p });
    var u = o.u.split(/[?#]/)[0] + "?e=" + o.e + (o.p ? "&p=" + o.p : ""); $("fl").textContent = u; warna(o.e);
    var q = qrcode(0, "M"); q.addData(u); q.make(); $("fq").innerHTML = q.createSvgTag({ cellSize: 8, margin: 16, scalable: true }); return u;
  }
  kemas();
  ["fe", "fp", "fu"].forEach(function (i) { $(i).addEventListener("input", function () { F = null; graf(); kemas(); }); });
  $("fsl").onclick = function () { salin($("fl").textContent); };
  $("fb").onclick = function () {
    var e = $("fe").value, lihat = {}, l = [], lain = 0;
    ($("ft").value.match(new RegExp(POLA.replace(/[()]/g, "") + "(?:\\.[^\\s]*)?", "gi")) || []).forEach(function (k) { var x = bacaKod(k); if (!x) return; var y = k.toUpperCase(); if (lihat[y]) return; lihat[y] = 1; if (x.ed === e) l.push(x.s); else lain++; });
    $("fr").textContent = l.length ? "" : "Tiada kod edisi " + EDISI[e].n + " dijumpai" + (lain ? " (" + lain + " kod daripada edisi lain)." : "."); F = l.length ? agregat(l, e) : null; graf();
  };
  $("fc").onclick = function () {
    var b = 7, rn = function () { b = (b * 16807) % 2147483647; return b / 2147483647; }, l = [], w = [2.4, 2, 2.2, 1.2, .8, 1.5], v = [.6, .9, 1.4, 2.4, 1, 1.1];
    for (var k = 0; k < 32; k++) l.push(kira(SUSUN.map(function (o, n) { var x = o.map(function (i) { return [i, (sek(n) === "b" ? v : w)[i] + rn() * 2.4]; }).sort(function (p, q) { return q[1] - p[1]; }); return [x[0][0], x[2][0]]; })));
    F = agregat(l, $("fe").value); F.contoh = 1; graf(); $("grf").scrollIntoView();
  };
  if (TETAPAN.API) {
    $("fk").value = sesi("sayang_kunci") || "";
    var muat = function () {
      if (!$("fk")) { clearInterval(jam); return; }
      var e = $("fe").value, p = kodProg($("fp").value); if (!p || !$("fk").value) { $("fr").textContent = "Isi kod program dan kunci dahulu."; return; }
      sesi("sayang_kunci", $("fk").value);
      api({ a: "graf", p: p, e: e, k: $("fk").value }).then(function (x) {
        if (!$("fr")) return;
        if (!x.ok) { $("fr").textContent = x.ralat || "Tidak dapat memuatkan data."; return; }
        $("fr").textContent = ""; F = { e: e, n: x.n, t: x.t, b: x.b, top: x.top }; if ($("fe").value === e) graf();
      }).catch(function () { if ($("fr")) $("fr").textContent = "Internet atau pelayan bermasalah. Cuba lagi, atau guna cara tampal kod."; });
    };
    $("fm").onclick = muat;
    $("fa").onchange = function () { clearInterval(jam); if ($("fa").checked) { muat(); jam = setInterval(muat, 20000); } };
  }
  graf();
}

/* ---------- laluan ---------- */
var BAHAGIAN = ["profil", "jurang", "hati", "pujuk", "kad", "padan", "pelan"], skrin = "";
function laluan() {
  var h = location.hash.slice(1);
  if (/^k-/.test(h)) { // pautan jemputan padanan
    var kod = h.slice(2), p = bacaKod(kod), r = rekod();
    if (p) {
      if (r && JODOH[r.ed] === p.ed && buatKod(r) !== buatKod(p) && tabSaya() && cubaPadan(kod, true)) { location.replace("#berdua"); return; }
      kodMenunggu(kod); location.replace("#" + JODOH[p.ed]); return;
    }
    h = "utama";
  }
  clearInterval(jam);
  if (BAHAGIAN.indexOf(h) >= 0) { if (skrin !== "laporan") { laporan(); if (location.hash.slice(1) !== h) return; skrin = "laporan"; } if ($(h)) $(h).scrollIntoView(); return; }
  if (h === "edisi") { if (skrin !== "utama") utama(); skrin = "utama"; $("edisi").scrollIntoView(); return; }
  if (!h) { var e = (prm.get("e") || "").toLowerCase(); h = EDISI[e] ? e : "utama"; }
  skrin = h;
  if (EDISI[h]) mula(h); else if (h === "soalan") kuiz(); else if (h === "laporan") laporan(); else if (h === "berdua") berdua(); else if (h === "fasilitator") fasilitator(); else if (h === "penafian") halPenafian(); else { skrin = "utama"; utama(); }
}
window.addEventListener("hashchange", laluan);
laluan();
})();
