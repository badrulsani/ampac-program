/* J.E.L.A.S. : paparan dan aliran. Kandungan di data.js, lukisan di lampu.js, kiraan di skor.js. */
(function () {
"use strict";
var A = document.getElementById("app"), KUNCI = "jelas_", MIN_KUMPULAN = 5;
var dalamClaude = !!window.claude || /claude/.test(location.hostname);
if (dalamClaude) TETAPAN.API = ""; // Claude menyekat hantaran ke luar
var Q = senaraiSoalan(), kawan = null, pasukan = null;
function $(s) { return document.querySelector(s); }
function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
function simpan(k, v, st) { try { (st || localStorage).setItem(KUNCI + k, JSON.stringify(v)); } catch (e) {} }
function ambil(k, st) { try { return JSON.parse((st || localStorage).getItem(KUNCI + k)); } catch (e) { return null; } }
function buang(k, st) { try { (st || localStorage).removeItem(KUNCI + k); } catch (e) {} }
var S; try { S = window.sessionStorage; } catch (e) { S = null; }
function sejarah() { return (ambil("sejarah") || []).filter(function (x) { return bacaKod(x.k); }); }
function namaBersih(s) { return String(s || "").replace(/[^\p{L}\p{N} '@\/-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 24); }
function kodProg(s) { return String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 30); }
function toast(t) { var e = $("#toast"); e.textContent = t; e.className = "on"; clearTimeout(toast.t); toast.t = setTimeout(function () { e.className = ""; }, 2600); }
function salin(t, m) {
  function lama() { var x = document.createElement("textarea"); x.value = t; x.style.cssText = "position:fixed;top:0;opacity:0"; document.body.appendChild(x); x.select(); var ok = false; try { ok = document.execCommand("copy"); } catch (e) {} x.remove(); toast(ok ? m : "Tidak dapat menyalin. Tekan lama pada teks untuk menyalin."); }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { toast(m); }, lama); else lama();
}
function li(a) { return "<ul>" + a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; }
function bulat(x) { return Math.max(0, Math.min(100, Math.round(x))); }
function kecil(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
function kepala(l) { return '<img class="logo-cetak" src="logo-jelas-cerah.svg" alt=""><header class="atas"><a href="#" aria-label="Laman utama J.E.L.A.S.">' + (TETAPAN.LOGO ? '<img src="' + TETAPAN.LOGO + '" alt="J.E.L.A.S.">' : "<b>J.E.L.A.S.</b>") + "</a>" + (l || "") + "</header>"; }
function kaki() { return '<footer><img src="logo-ampac.png" alt="AMPAC" width="126" height="27"><p>AMPAC Human Development Sdn Bhd</p><nav><a href="#fasilitator">Panel fasilitator</a><a href="#penafian">Cara guna dan penafian</a></nav></footer>'; }
function pasang(h, t) { A.innerHTML = h; window.scrollTo(0, 0); document.title = t || "J.E.L.A.S. oleh AMPAC"; }

/* ---------- Utama ---------- */
function utama() {
  var d = ambil("saya") || {}, sm = ambil("jawab", S), p = kodProg(new URLSearchParams(location.search).get("p") || (sm && sm.p) || "");
  var ada = sejarah();
  pasang(kepala('<a class="pautan" href="#fasilitator">Untuk organisasi</a>') +
    '<section class="wira"><div class="langit" aria-hidden="true">' + LAMPU.map(function (_, i) { return lampu(i, 200, 0); }).join("") + "</div>" +
    '<div class="isi"><h1>Bila keadaan kabur, lampu mana yang anda pasang?</h1><p class="besar">Ada orang perlukan susunan. Ada yang perlu mencuba dahulu. Ada yang hanya jelas selepas berbincang. Kenali cara anda, kemudian tukar kejelasan itu kepada tindakan.</p>' +
    (sm && sm.j && sm.j.length ? '<p><a class="btn" href="#ujian">Sambung dari soalan ' + Math.min(sm.j.length + 1, Q.length) + "</a></p>" : "") +
    (ada.length ? '<p><a class="btn dua" href="#laporan">Buka laporan terakhir saya</a></p>' : "") + "</div></section>" +
    '<section class="mula"><form id="mula" class="isi"><h2>Mula ujian</h2><p>28 soalan, lebih kurang 7 minit. Tiada jawapan yang paling bagus. Semuanya munasabah, jadi pilih yang paling anda.</p>' +
    '<label for="nm">Nama panggilan</label><input id="nm" maxlength="24" autocomplete="nickname" value="' + esc(d.nm || "") + '">' +
    '<label for="pg">Kod program <small>(jika diberi)</small></label><input id="pg" maxlength="30" autocapitalize="characters" autocomplete="off" value="' + esc(p) + '">' +
    (TETAPAN.API ? '<label class="semak"><input type="checkbox" id="iz"><span>Saya izinkan jawapan saya dihantar tanpa nama untuk peta pasukan dan penambahbaikan soalan.</span></label>' : "") +
    '<button class="btn">Pasang lampu saya</button><p class="nota">Jawapan dan laporan disimpan dalam peranti ini sahaja' + (TETAPAN.API ? ", kecuali anda memberi izin di atas" : "") + ".</p></form></section>" +
    '<section class="terang"><div class="isi"><h2>Lima lampu, lima cara untuk jadi jelas</h2><p>Setiap orang ada kelima-limanya. Yang berbeza ialah lampu mana yang anda capai dahulu.</p><div class="lima">' +
    LAMPU.map(function (x, i) { return "<article>" + foto(i) + "<div><h3>" + x.n + "</h3><p>" + x.d + ".</p></div></article>"; }).join("") + "</div></div></section>" +
    '<section class="kuning"><div class="isi dua-lajur"><div><h2>Untuk anda</h2>' + li(["Potensi yang sudah bersinar dan potensi yang masih terpendam", "Risiko bila kekuatan digunakan terlalu banyak", "Tindakan khusus untuk bahagian yang masih malap", "Manual diri untuk dikongsi dengan ketua atau rakan", "Pelan 30 hari yang boleh ditanda"]) + "</div>" +
    "<div><h2>Untuk organisasi</h2>" + li(["Peta kekuatan pasukan tanpa mendedahkan nama", "Titik lemah dalam aliran kerja, dari masalah hingga pelaksanaan", "Cadangan proses dan norma kerja", "Kumpulan seimbang untuk aktiviti atau projek", "Pelan pemerkasaan 90 hari"]) + '<a class="btn" href="#fasilitator">Buka panel fasilitator</a></div></div></section>' + kaki());
  $("#mula").onsubmit = function (e) {
    e.preventDefault(); var nm = namaBersih($("#nm").value);
    if (!nm) { toast("Tulis nama panggilan anda dahulu."); $("#nm").focus(); return; }
    if ($("#iz") && $("#iz").checked && !kodProg($("#pg").value)) { toast("Isi kod program supaya skor sampai ke program yang betul."); $("#pg").focus(); return; }
    simpan("saya", { nm: nm });
    simpan("jawab", { nm: nm, p: kodProg($("#pg").value), iz: !!($("#iz") && $("#iz").checked), j: [], m: Date.now(), b: 0 }, S);
    ambilMem = ambil("jawab", S) || { nm: nm, p: "", iz: false, j: [], m: Date.now(), b: 0 };
    location.hash = "ujian";
  };
}

/* ---------- Ujian ---------- */
var ambilMem = null, sementara = null, kunciKlik = false;
var BAHAGIAN = [null,
  ["Cara anda jadi jelas", "12 situasi. Bagi setiap satu, pilih ayat yang <b>paling</b> kena dengan anda, kemudian yang <b>paling tidak</b> kena.", 0],
  ["Apa yang anda guna sekarang", "10 pasangan ayat. Fikirkan <b>sebulan ini</b> dan pilih yang lebih banyak berlaku, walaupun kedua-duanya ada pada anda.", 3],
  ["Bila anda tertekan", "6 situasi terakhir. Semua pilihannya memang kurang manis, dan itu sengaja. Pilih yang <b>paling</b> dan <b>paling tidak</b> menggambarkan anda.", 2]];
function ujian() {
  var d = ambilMem = ambilMem || ambil("jawab", S);
  if (!d) { location.hash = ""; return; }
  var i = d.j.length; if (i >= Q.length) { tamat(d); return; }
  var q = Q[i], maju = '<div class="maju" role="progressbar" aria-label="Kemajuan ujian" aria-valuemin="0" aria-valuemax="28" aria-valuenow="' + i + '"><i style="width:' + (i / Q.length * 100) + '%"></i></div>';
  kunciKlik = false;
  if (d.b < q.b) {
    var B = BAHAGIAN[q.b];
    pasang(kepala() + maju + '<section class="soal pembuka"><div class="isi">' + foto(B[2]) + "<p>Bahagian " + q.b + " daripada 3</p><h1>" + B[0] + '</h1><p class="besar">' + B[1] + '</p><button class="btn" id="terus">Teruskan</button></div></section>');
    $("#terus").onclick = function () { d.b = q.b; simpan("jawab", d, S); ujian(); }; return;
  }
  var h = kepala() + maju + '<section class="soal"><div class="isi"><p class="kira">Soalan ' + (i + 1) + " daripada " + Q.length + "</p>";
  if (q.b !== 2) {
    h += '<h1 tabindex="-1">' + esc(q.t) + '</h1><p class="arah" id="arah" aria-live="polite">' + (sementara === null ? "Pilih yang <b>paling</b> kena dengan anda" : "Sekarang pilih yang <b>paling tidak</b> kena") + '</p><div class="pilih">' +
      q.o.map(function (o) { var y = sementara === o[0]; return '<button data-k="' + o[0] + '" class="' + (y ? "ya" : "") + '"' + (y ? ' aria-pressed="true"' : "") + "><span>" + esc(o[1]) + "</span>" + (y ? "<em>Paling kena</em>" : "") + "</button>"; }).join("") + "</div>";
  } else {
    h += '<h1 tabindex="-1">Sebulan ini, yang mana lebih banyak berlaku?</h1><div class="banding"><p><b>Pertama</b>' + esc(q.ta) + "</p><p><b>Kedua</b>" + esc(q.tc) + '</p></div><div class="pilih skala">' + SKALA.map(function (x, k) { return '<button data-k="' + k + '"><span>' + x + "</span></button>"; }).join("") + "</div>";
  }
  pasang(h + (i || sementara !== null ? '<button class="undur" id="undur">Kembali</button>' : "") + "</div></section>");
  $(".soal h1").focus({ preventScroll: true });
  A.querySelectorAll(".pilih button").forEach(function (b) {
    b.onclick = function () {
      if (kunciKlik) return; var k = +b.dataset.k;
      if (q.b !== 2) {
        if (sementara === null) { sementara = k; ujian(); return; }
        if (sementara === k) { sementara = null; ujian(); return; }
        d.j.push([sementara, k]); b.classList.add("tidak");
      } else { d.j.push(k); b.classList.add("ya"); }
      sementara = null; kunciKlik = true; simpan("jawab", d, S); setTimeout(ujian, 220);
    };
  });
  if ($("#undur")) $("#undur").onclick = function () { if (sementara !== null) sementara = null; else { d.j.pop(); simpan("jawab", d, S); } ujian(); };
}
function tamat(d) {
  var s = kiraSkor(d.j), rata = jawapanRagu(d.j), laju = Date.now() - d.m < 75000;
  var sj = sejarah();
  sj.push({ k: buatKod(d.j, d.nm), t: Date.now(), p: d.p, r: rata || laju }); simpan("sejarah", sj.slice(-12));
  if (d.iz && TETAPAN.API && d.p) {
    var id = ambil("id") || (Date.now().toString(36) + Math.random().toString(36).slice(2, 10)); simpan("id", id);
    fetch(TETAPAN.API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ a: "hantar", id: id, p: d.p, n: s.n, u: s.u, t: s.t, j: kodJawapan(d.j) }) })
      .then(function (r) { return r.json(); }).then(function (r) { toast(r.ok ? "Skor dihantar tanpa nama ke peta pasukan." : "Skor tidak dapat dihantar. Beri kod anda kepada fasilitator."); })
      .catch(function () { toast("Skor tidak dapat dihantar. Beri kod anda kepada fasilitator."); });
  }
  ambilMem = null; buang("jawab", S); location.replace("#laporan");
}

/* ---------- Laporan peserta ---------- */
function palang(n, u, na, nb) {
  return '<div class="petunjuk"><span><i class="w1"></i>' + na + '</span><span><i class="w2"></i>' + nb + '</span></div><div class="carta">' + LAMPU.map(function (x, i) {
    return '<div class="baris"><h3>' + x.n + '</h3><div class="btg" title="' + x.n + ", " + na + ": " + bulat(n[i]) + '"><i class="w1" style="width:' + bulat(n[i]) * .88 + '%"></i><b>' + bulat(n[i]) + '</b></div><div class="btg" title="' + x.n + ", " + nb + ": " + bulat(u[i]) + '"><i class="w2" style="width:' + bulat(u[i]) * .88 + '%"></i><b>' + bulat(u[i]) + "</b></div></div>";
  }).join("") + "</div>";
}
function jikaMaka(i) { return ("Jika " + LAMPU[i].silau.bila + ", maka saya akan " + LAMPU[i].silau.maka + ".").replace(/\banda\b/g, "saya"); }
function pelan30(a) {
  var u = LAMPU[a.T[0]], k = LAMPU[a.pendam >= 0 ? a.pendam : a.T[1]], s = LAMPU[a.silau], g = LAMPU[a.gelap];
  return [["Minggu 1", "Guna kekuatan utama: " + u.n, [u.kuasa[0], u.kuasa[1], "Hantar Manual Diri kepada seorang yang selalu bekerja dengan anda."]],
    ["Minggu 2", (a.pendam >= 0 ? "Hidupkan potensi terpendam: " : "Kuatkan lampu kedua: ") + k.n, [k.kuasa[0], k.kuasa[1], k.kuasa[2]]],
    ["Minggu 3", "Kawal silau: " + s.n, [s.silau.buat[0], s.silau.buat[1], "Tampal ayat ini di tempat kerja. " + jikaMaka(a.silau)]],
    ["Minggu 4", "Terangi yang malap: " + g.n, g.gelap.buat.concat("Pilih satu tabiat untuk diteruskan, kemudian ulang ujian ini.")]];
}
function manual(nm, a) {
  var x = LAMPU[a.T[0]], y = LAMPU[a.T[1]];
  return "MANUAL DIRI: " + nm + "\n\nSaya paling cepat jelas bila: " + kecil(x.d.replace("Jelas bila ", "")) + ", kemudian " + kecil(y.d.replace("Jelas bila ", "")) + ".\n\nBila beri tugas: " + x.arahan + "\n\nTolong elakkan: " + x.jangan + "\n\nBila saya tertekan: saya mungkin menunjukkan tanda \u201c" + kecil(LAMPU[a.silau].silau.n) + "\u201d. Tegur saya dengan baik.\n\nSaya sedang melatih: " + LAMPU[a.gelap].n + ". Bantu saya dengan bertanya: " + LAMPU[a.gelap].tanya + "\n\nDaripada ujian J.E.L.A.S., AMPAC";
}
function laporan() {
  var sj = sejarah(), z = sj[sj.length - 1], r = z && bacaKod(z.k);
  if (!r) { location.replace("#"); return; }
  var p = pcs(r.s), a = analisis(p), g = gabungan(a.T), x = LAMPU[a.T[0]], y = LAMPU[a.T[1]], gl = LAMPU[a.gelap], sl = LAMPU[a.silau], nm = r.nm || "Anda";
  var tanda = ambil("pelan_" + z.t) || {}, pl = pelan30(a), jum = pl.reduce(function (n, m) { return n + m[2].length; }, 0);
  var h = kepala('<a class="pautan" href="#">Laman utama</a>') + '<section class="wira hasil"><div class="isi"><div class="pasang">' + lampu(a.T[0], 360) + lampu(a.T[1], 140) + "</div><div><p>Laporan " + esc(nm) + "</p><h1>" + g[0] + '</h1><p class="besar">' + g[1] + "</p><p>Lampu utama <b>" + x.n + "</b>, disokong oleh <b>" + y.n + "</b>.</p></div></div></section>" +
    '<nav class="lompat" aria-label="Bahagian laporan"><a data-l="potensi">Potensi</a><a data-l="risiko">Risiko</a><a data-l="pelan">Pelan 30 hari</a><a data-l="manual">Manual diri</a><a data-l="kawan">Rakan</a><a data-l="kongsi">Kongsi</a></nav>';
  if (z.r) h += '<div class="isi amaran"><b>Baca keputusan ini dengan berhati-hati.</b> Jawapan anda sangat pantas atau terlalu kerap pada kedudukan yang sama. Ulang ujian bila ada masa yang tenang untuk gambaran yang lebih tepat.</div>';
  if (a.julat < 17) h += '<div class="isi amaran"><b>Cahaya anda agak seimbang.</b> Jarak antara lampu kecil, jadi anda mudah menyesuaikan diri. Baca lampu utama sebagai kecenderungan ringan.</div>';
  h += '<section class="terang" id="s-potensi"><div class="isi"><h2>Potensi anda</h2><p class="besar">' + x.kenapa + "</p><div class=\"dua-lajur\"><div><h3>Kekuatan yang orang rasa</h3>" + li(x.kuat) + "<p><b>" + x.beri + "</b></p></div><div><h3>Peranan yang boleh menghidupkan anda</h3>" + li(x.peranan.concat(y.peranan[0])) + '<p class="nota">Cadangan untuk dicuba, bukan had kepada kerjaya anda.</p></div></div>' +
    "<h3>Peta cahaya</h3><p>50 ialah paras tengah diri anda sendiri. Skor ini membandingkan lampu dalam diri anda, bukan anda dengan orang lain.</p>" + palang(p.n, a.ru, "Kecenderungan", "Digunakan sebulan ini") +
    (a.pendam >= 0 ? '<div class="kotak">' + lampu(a.pendam, 84) + "<div><h3>Potensi terpendam: " + LAMPU[a.pendam].n + "</h3><p>Anda cenderung kepada lampu ini, tetapi jarang menggunakannya sebulan ini. " + LAMPU[a.pendam].beri + " Mungkin peranan sekarang belum memberinya ruang. Minggu 2 dalam pelan anda dikhaskan untuk menghidupkannya.</p></div></div>" : "") +
    (a.paksa >= 0 ? '<div class="kotak">' + lampu(a.paksa, 84) + "<div><h3>Lampu yang banyak guna tenaga: " + LAMPU[a.paksa].n + "</h3><p>Anda kerap menggunakannya walaupun ia bukan kecenderungan utama. Anda boleh, tetapi ia mungkin lebih memenatkan. Rancang masa rehat selepasnya, atau kongsi beban itu dengan orang yang kuat di sini.</p></div></div>" : "") + "</div></section>";
  h += '<section class="gelap" id="s-risiko"><div class="isi"><h2>Risiko dan tindakan</h2><div class="dua-lajur"><div>' + foto(a.silau) + "<h3>Bila lampu terlalu silau</h3><p><b>" + sl.silau.n + ".</b> " + (a.silau === a.gelap ? "Lampu ini jarang anda guna dalam keadaan biasa, tetapi muncul bila tertekan. " : "") + sl.silau.k + "</p><blockquote>" + jikaMaka(a.silau) + "</blockquote>" + li(sl.silau.buat) + "</div><div>" + foto(a.gelap) + "<h3>Lampu yang masih malap: " + gl.n + "</h3><p>" + gl.gelap.k + "</p><p><b>Cara menguatkannya:</b></p>" + li(gl.gelap.buat) + "<p>Tidak perlu jadi pakar. Cukup kuat untuk tidak tersandung, dan cari rakan yang terang di sini.</p></div></div></div></section>";
  h += '<section class="kuning" id="s-pelan"><div class="isi"><h2>Pelan 30 hari</h2><p id="siap"></p>' + pl.map(function (m, i) {
    return '<div class="minggu"><h3>' + m[0] + "<span>" + m[1] + "</span></h3>" + m[2].map(function (t, k) { var id = i + "_" + k; return '<label class="semak"><input type="checkbox" data-p="' + id + '"' + (tanda[id] ? " checked" : "") + "><span>" + esc(t) + "</span></label>"; }).join("") + "</div>";
  }).join("") + '<button class="btn" id="salinpelan">Salin pelan saya</button></div></section>';
  if (sj.length > 1) {
    var lm = bacaKod(sj[sj.length - 2].k);
    if (lm) { var ra = relatif(pcs(lm.s).u); h += '<section class="terang"><div class="isi"><h2>Berbanding ujian sebelum ini</h2><p>Penggunaan setiap lampu pada ' + new Date(sj[sj.length - 2].t).toLocaleDateString("ms-MY") + " dan sekarang. Perubahan kecil adalah biasa.</p>" + palang(ra, a.ru, "Sebelum", "Sekarang") + "</div></section>"; }
  }
  var mn = manual(nm, a);
  h += '<section class="terang" id="s-manual"><div class="isi"><h2>Manual diri</h2><p>Hantar kepada ketua, rakan sekerja atau pasangan. Ia menjawab soalan yang orang jarang tanya: bagaimana cara terbaik bekerja dengan anda?</p><pre>' + esc(mn) + '</pre><button class="btn" id="salinmanual">Salin manual diri</button></div></section>' +
    '<section class="gelap" id="s-kawan"><div class="isi"><h2>Berbincang dengan rakan</h2><p>Masukkan kod rakan anda untuk melihat cara membuat perkara jelas bagi kamu berdua.</p><form id="fkawan"><label for="kk">Kod rakan</label><input id="kk" autocomplete="off" placeholder="JL2..."><button class="btn">Bandingkan</button></form><div id="hkawan" aria-live="polite"></div></div></section>' +
    '<section class="terang" id="s-kongsi"><div class="isi"><h2>Kod dan kad anda</h2><p>Beri kod ini kepada fasilitator atau rakan. Kod mengandungi jawapan dan nama panggilan anda, jadi kongsi dengan orang yang dipercayai sahaja.</p><p class="kod">' + esc(z.k) + '</p><div class="butang"><button class="btn" id="salinkod">Salin kod</button><button class="btn dua" id="kad">Buat kad kongsi</button>' + (dalamClaude ? "" : '<button class="btn dua" id="cetak">Cetak atau simpan PDF</button>') + '<a class="btn dua" href="#" id="ulang">Ulang ujian</a></div><div id="gkad"></div></div></section>' +
    '<section class="hikmah"><div class="isi"><p class="besar">' + HIKMAH[0] + "</p><p>" + HIKMAH[1] + '</p><p class="nota">' + PENAFIAN[0] + " " + PENAFIAN[1] + "</p></div></section>" + kaki();
  pasang(h, "Laporan J.E.L.A.S. " + nm);
  function kira() { var n = A.querySelectorAll("[data-p]:checked").length; $("#siap").textContent = n ? n + " daripada " + jum + " tindakan selesai." : "Tanda setiap tindakan yang selesai. Kemajuan disimpan dalam peranti ini."; }
  kira();
  A.querySelectorAll("[data-p]").forEach(function (c) { c.onchange = function () { tanda[c.dataset.p] = c.checked; simpan("pelan_" + z.t, tanda); kira(); }; });
  A.querySelectorAll("[data-l]").forEach(function (l) { l.href = "#laporan"; l.onclick = function (e) { e.preventDefault(); $("#s-" + l.dataset.l).scrollIntoView(); }; });
  $("#salinpelan").onclick = function () { salin("PELAN 30 HARI: " + nm + "\n\n" + pl.map(function (m) { return m[0] + ". " + m[1] + "\n" + m[2].map(function (t) { return "[ ] " + t; }).join("\n"); }).join("\n\n"), "Pelan disalin."); };
  $("#salinmanual").onclick = function () { salin(mn, "Manual diri disalin."); };
  $("#salinkod").onclick = function () { salin("Kod J.E.L.A.S. saya: " + z.k, "Kod disalin."); };
  $("#kad").onclick = function () { kad(nm, a, g); };
  if ($("#cetak")) $("#cetak").onclick = function () { window.print(); };
  $("#fkawan").onsubmit = function (e) {
    e.preventDefault(); var b = bacaKod($("#kk").value);
    if (!b) { $("#hkawan").innerHTML = "<p>Kod tidak lengkap. Minta rakan salin semula kod penuh bermula dengan JL2.</p>"; return; }
    var c = analisis(pcs(b.s)), kx = LAMPU[c.T[0]], bn = esc(b.nm || "Rakan anda"), sama = c.T[0] === a.T[0];
    $("#hkawan").innerHTML = '<div class="dua-lajur"><div>' + foto(c.T[0]) + "<h3>Untuk " + bn + " jadi jelas</h3><p>" + kx.kenapa.replace(/\b[Aa]nda\b/g, function (w) { return w === "Anda" ? "Rakan ini" : "rakan ini"; }) + "</p><p><b>Mulakan dengan bertanya:</b> " + kx.tanya + "</p><p><b>Elakkan:</b> " + kx.jangan + "</p></div><div>" + foto(a.T[0]) + "<h3>Untuk anda jadi jelas</h3><p><b>Beritahu " + bn + ":</b> " + x.arahan + "</p><p><b>Minta elakkan:</b> " + x.jangan + "</p></div></div><blockquote>" +
      (sama ? "Lampu utama kamu sama. Mudah sefaham, tetapi risiko yang sama juga boleh berlaku serentak: " + kecil(x.silau.n) + ". Jemput orang ketiga yang berbeza sebelum keputusan besar." : "Kamu saling melengkapi. " + x.n + " membawa " + kecil(x.d.replace("Jelas bila ada ", "").replace("Jelas bila ", "cara ")) + ", " + kx.n + " membawa " + kecil(kx.d.replace("Jelas bila ada ", "").replace("Jelas bila ", "cara ")) + ". Setuju dahulu siapa memulakan dan siapa menyemak.") + "</blockquote>";
  };
}
function kad(nm, a, g) {
  var c = document.createElement("canvas"), k = c.getContext("2d"), im = new Image(), lg = new Image(); c.width = 1080; c.height = 1350;
  function teks(t, y, sz, w, fnt, wn) { k.font = w + " " + sz + "px " + fnt; k.fillStyle = wn; var b = "", o = []; t.split(" ").forEach(function (s) { if (k.measureText(b + s).width > 900 && b) { o.push(b); b = ""; } b += s + " "; }); o.push(b); o.forEach(function (s, i) { k.fillText(s.trim(), 540, y + i * sz * 1.25); }); return y + o.length * sz * 1.25; }
  function lukis() {
    k.fillStyle = "#0B3B40"; k.fillRect(0, 0, 1080, 1350); if (TETAPAN.GAMBAR) { k.drawImage(im, 0, -40, 1080, 1080); var gr = k.createLinearGradient(0, 380, 0, 640); gr.addColorStop(0, "rgba(11,59,64,0)"); gr.addColorStop(1, "#0B3B40"); k.fillStyle = gr; k.fillRect(0, 380, 1080, 260); k.fillStyle = "#0B3B40"; k.fillRect(0, 639, 1080, 711); } else k.drawImage(im, 290, 90, 500, 500); k.textAlign = "center";
    var y = teks(nm, 680, 44, 600, "Figtree, sans-serif", "#D6E8E4"); y = teks(g[0], y + 50, 100, 800, "Gabarito, sans-serif", "#FFD65C"); y = teks(g[1], y + 5, 42, 500, "Figtree, sans-serif", "#FFFFFF");
    teks(LAMPU[a.T[0]].n + " + " + LAMPU[a.T[1]].n, Math.min(Math.max(y + 30, 1080), 1125), 46, 700, "Figtree, sans-serif", "#FFFFFF");
    if (lg.naturalWidth) { var lw = 250, lh = lw * lg.naturalHeight / lg.naturalWidth; k.drawImage(lg, 540 - lw / 2, 1165, lw, lh); teks("oleh AMPAC", 1318, 28, 600, "Figtree, sans-serif", "#D6E8E4"); } else teks("J.E.L.A.S. oleh AMPAC", 1270, 36, 600, "Figtree, sans-serif", "#D6E8E4");
    var u = c.toDataURL("image/jpeg", .92);
    $("#gkad").innerHTML = '<img class="kadimg" alt="Kad kongsi: ' + esc(nm) + ", " + g[0] + '" src="' + u + '"><p>' + (dalamClaude ? "Tekan lama atau klik kanan pada gambar untuk menyimpannya." : '<a class="btn" download="jelas-' + esc(nm.replace(/[^\p{L}\p{N}]+/gu, "-")) + '.jpg" href="' + u + '">Muat turun kad</a>') + "</p>";
    $("#gkad").scrollIntoView({ block: "nearest" });
  }
  im.onload = function () { if (document.fonts && document.fonts.ready) document.fonts.ready.then(lukis); else lukis(); };
  im.onerror = function () { toast("Kad tidak dapat dibuat dalam pelayar ini."); };
  lg.onload = lg.onerror = function () { im.src = TETAPAN.GAMBAR ? alamatGambar(a.T[0]) : "data:image/svg+xml;charset=utf-8," + encodeURIComponent(lampu(a.T[0], 500)); };
  lg.src = "logo-jelas.svg";
}

/* ---------- Panel fasilitator ---------- */
function pautanProg(p) { return (dalamClaude || location.protocol === "file:" ? TETAPAN.URL : location.origin + location.pathname) + (p ? "?p=" + p : ""); }
function fasilitator() {
  var p = ambil("prog") || "";
  pasang(kepala('<a class="pautan" href="#">Laman utama</a>') + '<section class="wira nipis"><div class="isi"><h1>Panel fasilitator</h1><p class="besar">Dari jawapan peserta kepada pelan pemerkasaan pasukan.</p></div></section>' +
    '<section class="terang"><div class="isi dua-lajur"><div><h2>Jemput peserta</h2><label for="fp">Kod program</label><input id="fp" maxlength="30" value="' + esc(p) + '" placeholder="Contoh: SEMARAK27"><p id="ql" class="kod"></p><button class="btn" id="qs">Salin pautan</button>' + (dalamClaude ? '<p class="nota">QR ini menuju ke alamat portal AMPAC dan hanya berfungsi selepas fail dimuat naik ke sana.</p>' : "") + '</div><div id="qr"></div></div></section>' +
    '<section class="kuning"><div class="isi"><h2>Kumpul keputusan</h2><p>Minta peserta menghantar kod mereka ke kumpulan WhatsApp. Salin semua mesej itu dan tampal di sini. Sistem akan mencari kod dan mengabaikan ayat lain.</p><form id="ft"><label for="tk">Kod peserta</label><textarea id="tk" rows="5"></textarea><div class="butang"><button class="btn">Jana laporan pasukan</button><button type="button" class="btn dua" id="cth">Lihat data contoh</button></div></form>' +
    (TETAPAN.API ? '<form id="fl"><h3>Atau ambil terus daripada peserta yang memberi izin</h3><label for="kf">Kunci fasilitator</label><input id="kf" type="password" autocomplete="off"><button class="btn">Ambil keputusan</button></form>' : "") + '</div></section><div id="lap" aria-live="polite"></div>' + kaki(), "Panel fasilitator J.E.L.A.S.");
  function qr() { var v = kodProg($("#fp").value), u = pautanProg(v), q = qrcode(0, "M"); simpan("prog", v); q.addData(u); q.make(); $("#qr").innerHTML = q.createSvgTag({ cellSize: 8, margin: 16, scalable: true }); $("#qr svg").setAttribute("role", "img"); $("#qr svg").setAttribute("aria-label", "Kod QR ke " + u); $("#ql").textContent = u; }
  qr(); $("#fp").oninput = qr; $("#qs").onclick = function () { salin($("#ql").textContent, "Pautan disalin."); };
  $("#ft").onsubmit = function (e) { e.preventDefault(); var l = semuaKod($("#tk").value); if (!l.length) { toast("Tiada kod JL2 yang sah dijumpai."); return; } pasukan = { l: l, g: agregat(l.map(function (x) { return x.s; })), q: kiraan(l.map(function (x) { return x.j; })) }; papar(); };
  $("#cth").onclick = function () { var l = contoh(); pasukan = { l: l, g: agregat(l.map(function (x) { return x.s; })), c: 1 }; papar(); };
  if ($("#fl")) $("#fl").onsubmit = function (e) {
    e.preventDefault(); var pr = kodProg($("#fp").value); if (!pr) { toast("Isi kod program dahulu."); return; }
    fetch(TETAPAN.API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ a: "graf", p: pr, k: $("#kf").value }) }).then(function (r) { return r.json(); })
      .then(function (r) { if (!r.ok) { toast(r.e || "Keputusan tidak dapat diambil."); return; } pasukan = { l: null, g: r.g, q: r.q }; papar(); }).catch(function () { toast("Pelayan tidak dapat dihubungi. Guna cara tampal kod."); });
  };
  if (pasukan) papar(true);
}
function contoh() { // pasukan rekaan: kuat Aksi dan Sembang, lemah Logik
  var nm = "Aina,Budi,Chong,Devi,Elham,Farah,Ganesh,Hana,Imran,Jaya,Kamal,Lina".split(","), top = [3, 4, 3, 0, 4, 3, 1, 4, 3, 4, 0, 3];
  return nm.map(function (n, i) {
    var a = top[i], b = (a + 1 + i % 3) % 5; if (b === 2) b = (b + 1) % 5; if (b === a) b = (b + 1) % 5;
    var lain = [0, 1, 3, 4].filter(function (x) { return x !== a && x !== b; });
    var j = Q.map(function (q, k) { if (q.b === 2) { var f = function (x) { return x === a ? 3 : x === b ? 2 : x === 2 ? 0 : 1; }, d = f(q.c) - f(q.a); return d > 1 ? 3 : d > 0 ? 2 : d < -1 ? 0 : d < 0 ? 1 : 1 + (k + i) % 2; } return [(k + i) % 3 ? a : b, (k + i) % 4 ? 2 : lain[k % 2]]; });
    return { nm: n, j: j, s: kiraSkor(j) };
  });
}
var ALIRAN = [2, 1, 0, 4, 3];
function papar(senyap) {
  var g = pasukan.g, L = $("#lap");
  if (g.c < MIN_KUMPULAN) { L.innerHTML = '<section class="terang"><div class="isi"><h2>' + g.c + " kod diterima</h2><p>Laporan pasukan dibuka selepas sekurang-kurangnya " + MIN_KUMPULAN + " peserta, supaya tiada individu mudah dikenal pasti.</p></div></section>"; if (!senyap) L.scrollIntoView(); return; }
  var a = analisis(g), t1 = LAMPU[a.T[0]], t2 = LAMPU[a.T[1]], gl = LAMPU[a.gelap], sl = LAMPU[a.silau], mx = Math.max.apply(null, g.top), rata = a.julat < 6;
  var pl = [["Hari 1 hingga 30", "Bina bahasa yang sama", ["Kongsi peta pasukan ini dalam satu sesi 45 minit, tanpa menyebut nama.", "Setiap ahli berkongsi Manual Diri dengan ketua terdekat.", "Setuju dengan satu norma: " + sl.org.norma]],
    ["Hari 31 hingga 60", "Tutup titik lemah", ["Mulakan proses ini dalam satu projek: " + gl.org.proses, "Pasangkan ahli yang kuat dalam " + gl.n + " dengan mereka yang mahu melatihnya. Jika tiada, dapatkan bimbingan luar.", "Semak setiap dua minggu: apa yang jadi lebih jelas, apa yang masih kabur?"]],
    ["Hari 61 hingga 90", "Besarkan kekuatan", [t1.org.peluang, "Jadikan proses yang berkesan sebagai cara kerja tetap.", "Ulang ujian dan bandingkan penggunaan lampu " + gl.n + "."]]];
  var ukur = ["Peratus tugas yang siap pada tarikh dijanjikan", "Bilangan kerja yang perlu dibuat semula", "Jawapan ahli kepada soalan \u201csaya jelas apa yang perlu dibuat minggu ini\u201d (1 hingga 5)"];
  var h = '<section class="gelap" id="laporg"><div class="isi">' + (pasukan.c ? '<p class="contoh">Data contoh. Bukan pasukan sebenar.</p>' : "") + "<h2>Laporan pasukan" + (kodProg($("#fp").value) && !pasukan.c ? " " + kodProg($("#fp").value) : "") + '</h2><p class="besar">' + g.c + " peserta. Pasukan ini paling cepat bergerak dengan <b>" + t1.n + "</b> dan <b>" + t2.n + "</b>, dan perlu sengaja memberi ruang kepada <b>" + gl.n + "</b>.</p>" + (rata ? "<p>Purata kelima-lima lampu hampir sama, jadi baca susunan ini sebagai petunjuk ringan sahaja.</p>" : "") +
    '<h3>Lampu utama ahli</h3><div class="tiang">' + LAMPU.map(function (x, i) { return '<div title="' + x.n + ": " + g.top[i] + ' orang"><b>' + g.top[i] + '</b><i style="height:' + (mx ? g.top[i] / mx * 120 : 0) + 'px"></i>' + lampu(i, 52) + "<span>" + x.n + "</span></div>"; }).join("") + "</div></div></section>" +
    '<section class="terang"><div class="isi"><h2>Peta cahaya pasukan</h2><p>Purata pasukan. 50 ialah paras tengah.</p>' + palang(g.n, a.ru, "Kecenderungan", "Digunakan sebulan ini") +
    '<h2>Aliran kerja pasukan</h2><p>Setiap kerja melalui lima fasa. Kerja biasanya tersekat di fasa yang lampunya paling malap.</p><ol class="aliran">' + ALIRAN.map(function (i) { var k = i === a.gelap ? "lemah" : i === a.T[0] || i === a.T[1] ? "kuat" : ""; return '<li class="' + k + '">' + lampu(i, 60) + "<b>" + LAMPU[i].org.fasa + "</b><span>" + (k === "lemah" ? "Perlu perhatian" : k === "kuat" ? "Kekuatan" : "Sederhana") + "</span></li>"; }).join("") + "</ol></div></section>" +
    '<section class="kuning"><div class="isi"><h2>Potensi dan risiko</h2><div class="dua-lajur"><div><h3>Potensi untuk diperkasakan</h3>' + li([t1.org.peluang, t2.org.peluang]) + "</div><div><h3>Risiko untuk diatasi</h3><p><b>" + gl.org.fasa + ":</b> " + gl.org.risiko + "</p><p><b>Tindakan:</b> " + gl.org.proses + "</p><p><b>Bila tertekan:</b> " + sl.silau.n + ". " + sl.org.norma + "</p></div></div></div></section>" +
    '<section class="terang"><div class="isi"><h2>Pelan pemerkasaan 90 hari</h2>' + pl.map(function (m) { return '<div class="minggu"><h3>' + m[0] + "<span>" + m[1] + "</span></h3>" + li(m[2]) + "</div>"; }).join("") + "<h3>Ukur sebelum dan selepas</h3>" + li(ukur) + '<p class="nota">' + PENAFIAN[2] + " " + PENAFIAN[1] + '</p><div class="butang"><button class="btn" id="slap">Salin laporan</button>' + (dalamClaude ? "" : '<button class="btn dua" id="clap">Cetak atau simpan PDF</button>') + "</div></div></section>";
  if (pasukan.l) h += '<section class="gelap jangan-cetak"><div class="isi"><h2>Kumpulan seimbang</h2><p>Setiap kumpulan mendapat campuran lampu utama. Bahagian ini mengandungi nama, jadi ia tidak dicetak dan tidak disalin bersama laporan.</p><label for="bk">Bilangan kumpulan</label><input id="bk" type="number" min="2" max="' + Math.floor(g.c / 2) + '" value="' + Math.max(2, Math.min(Math.floor(g.c / 2), Math.round(g.c / 5))) + '"><div id="kum" class="kum"></div></div></section>';
  if (pasukan.q && !pasukan.c) {
    var ss = semakSoalan(pasukan.q), tk = ss.filter(function (x) { return x.sama; }), sn = ss.filter(function (x) { return !x.sama && x.sunyi.length; });
    h += '<section class="terang jangan-cetak"><div class="isi"><h2>Semakan soalan</h2><p>Untuk pasukan AMPAC. Soalan yang hampir semua orang jawab sama tidak membezakan sesiapa dan patut ditulis semula.</p>' + (g.c < 20 ? "<p><b>Baru " + g.c + " jawapan.</b> Semakan dibuka selepas 20 peserta supaya tidak tersalah buat kesimpulan.</p>" :
      (tk.length ? "<h3>Terlalu ramai jawab sama</h3><ul>" + tk.map(function (x) { return "<li><b>Soalan " + (x.i + 1) + ":</b> " + esc(x.t) + "<br>" + Math.round(x.pc) + "% memilih \u201c" + esc(x.w.replace(/[\u201c\u201d]/g, "")) + "\u201d</li>"; }).join("") + "</ul>" : "<p><b>Tiada soalan yang dijawab sama oleh kebanyakan orang.</b></p>") +
      (sn.length ? "<h3>Ada pilihan yang hampir tidak disentuh</h3><ul>" + sn.map(function (x) { return "<li><b>Soalan " + (x.i + 1) + ":</b> " + x.sunyi.map(esc).join("; ") + "</li>"; }).join("") + "</ul>" : "")) + "</div></section>";
  }
  L.innerHTML = h;
  if ($("#bk")) { var kk = function () { var n = Math.max(2, Math.min(Math.floor(g.c / 2), +$("#bk").value || 2)); $("#kum").innerHTML = kumpulan(pasukan.l, n).map(function (o, i) { return "<div><h3>Kumpulan " + (i + 1) + "</h3><ul>" + o.map(function (x) { return "<li>" + esc(x.nm) + " <small>" + LAMPU[x.k].n + "</small></li>"; }).join("") + "</ul></div>"; }).join(""); }; kk(); $("#bk").oninput = kk; }
  $("#slap").onclick = function () {
    salin((pasukan.c ? "[DATA CONTOH] " : "") + "LAPORAN PASUKAN J.E.L.A.S.\n" + g.c + " peserta\n\nLampu utama: " + LAMPU.map(function (x, i) { return x.n + " " + g.top[i]; }).join(", ") + "\nKekuatan: " + t1.n + " dan " + t2.n + "\nPerlu dikuatkan: " + gl.n + "\n\nPOTENSI\n- " + t1.org.peluang + "\n- " + t2.org.peluang + "\n\nRISIKO\n- " + gl.org.risiko + "\n- Bila tertekan: " + sl.silau.n + "\n\n" + pl.map(function (m) { return m[0].toUpperCase() + ": " + m[1] + "\n- " + m[2].join("\n- "); }).join("\n\n") + "\n\nUKURAN\n- " + ukur.join("\n- ") + "\n\n" + PENAFIAN[2], "Laporan disalin.");
  };
  if ($("#clap")) $("#clap").onclick = function () { window.print(); };
  if (!senyap) L.scrollIntoView();
}
function penafian() {
  pasang(kepala('<a class="pautan" href="#">Laman utama</a>') + '<section class="terang"><div class="isi"><h1>Cara guna dan penafian</h1>' + li(PENAFIAN) + "<h2>Cara skor dikira</h2><p>Bahagian 1 mengira kecenderungan: satu mata ditambah untuk pilihan \u201cpaling kena\u201d dan satu mata ditolak untuk \u201cpaling tidak kena\u201d. Bahagian 2 membandingkan setiap lampu dengan setiap lampu lain mengikut penggunaan sebulan ini. Bahagian 3 mengenal pasti tanda bila tertekan. Semua bahagian memerlukan pilihan, jadi tidak mungkin semua lampu mendapat skor tinggi. Skor membandingkan lima lampu dalam diri orang yang sama, bukan seorang dengan seorang yang lain.</p><h2>Data anda</h2><p>Jawapan dan laporan disimpan dalam pelayar peranti ini. Kod keputusan mengandungi jawapan dan nama panggilan. " + (TETAPAN.API ? "Jika anda memberi izin, jawapan dihantar tanpa nama kepada AMPAC untuk laporan pasukan." : "Versi ini tidak menghantar skor ke mana-mana pelayan.") + ' Laporan pasukan hanya dibuka dengan sekurang-kurangnya 5 peserta.</p><button class="btn dua" id="padam">Padam data saya dari peranti ini</button><h2>Hak cipta</h2><p>Model, soalan, laporan dan ilustrasi J.E.L.A.S. dibina khas untuk AMPAC Human Development Sdn Bhd. J.E.L.A.S. tiada kaitan dengan mana-mana ujian atau jenama lain.</p></div></section>' + kaki(), "Penafian J.E.L.A.S.");
  $("#padam").onclick = function () { try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf(KUNCI) === 0) localStorage.removeItem(k); }); } catch (e) {} buang("jawab", S); ambilMem = null; pasukan = null; toast("Data dalam peranti ini sudah dipadam."); };
}
function laluan() { var h = location.hash.replace("#", ""); if (h !== "ujian") sementara = null; ({ ujian: ujian, laporan: laporan, fasilitator: fasilitator, penafian: penafian }[h] || utama)(); }
window.addEventListener("hashchange", laluan); laluan();
})();
