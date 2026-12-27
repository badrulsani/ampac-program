/* Lukisan lima lampu. Semua lampu berkongsi satu warna cahaya; bentuk yang membezakannya. */
var LUKIS = [
  /* Lampu Jalan */
  '<path d="M0 166h200v34H0z" fill="#062A2E"/><path d="M78 62 38 172h112L112 62z" fill="#FFD65C" opacity=".34"/><ellipse cx="94" cy="172" rx="57" ry="9" fill="#FFE9A3" opacity=".8"/><path d="M152 176V58c0-18-12-26-30-26h-18" fill="none" stroke="#EAF4F1" stroke-width="8" stroke-linecap="round"/><path d="M72 58c0-18 10-28 23-28s23 10 23 28z" fill="#FF6F4E"/><path d="M78 58h34c0 11-7 16-17 16s-17-5-17-16z" fill="#FFF3C4"/><path d="M140 176h24v8h-24z" fill="#EAF4F1"/>',
  /* Bunga Api */
  (function () { var o = ""; for (var i = 0; i < 16; i++) { var a = i * Math.PI / 8, r = i % 2 ? 48 : 70, x = 104 + Math.cos(a) * r, y = 78 + Math.sin(a) * r * .92; o += '<path d="M' + (104 + Math.cos(a) * 17).toFixed(1) + " " + (78 + Math.sin(a) * 17).toFixed(1) + "L" + x.toFixed(1) + " " + y.toFixed(1) + '" stroke="' + (i % 2 ? "#FF6F4E" : "#FFD65C") + '" stroke-width="' + (i % 2 ? 5 : 6) + '" stroke-linecap="round"/><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (i % 2 ? 4 : 6) + '" fill="#FFF3C4"/>'; } return '<path d="M100 94 74 186" stroke="#EAF4F1" stroke-width="7" stroke-linecap="round"/>' + o + '<circle cx="104" cy="78" r="13" fill="#FFF3C4"/>'; })(),
  /* Lampu Suluh */
  '<path d="M104 84 198 14v124l-70-24z" fill="#FFD65C" opacity=".45"/><g transform="rotate(-28 84 122)"><rect x="8" y="106" width="86" height="34" rx="9" fill="#EAF4F1"/><path d="M94 104l26-12v62l-26-12z" fill="#FF6F4E"/><rect x="118" y="90" width="9" height="66" rx="4" fill="#FFF3C4"/><rect x="42" y="112" width="24" height="10" rx="5" fill="#0B3B40"/><path d="M18 108v30M26 108v30" stroke="#9FC4BF" stroke-width="3"/></g><circle cx="170" cy="74" r="9" fill="#FFF3C4"/>',
  /* Lampu Basikal */
  '<path d="M0 168h200v32H0z" fill="#062A2E"/><path d="M152 78l48-22v66z" fill="#FFD65C" opacity=".6"/><g fill="none" stroke="#EAF4F1" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><circle cx="48" cy="138" r="30"/><circle cx="144" cy="138" r="30"/><path d="M48 138 74 92h54l-34 46zM94 138 70 80M144 138 126 72h-16" /></g><path d="M56 78h28" stroke="#FF6F4E" stroke-width="10" stroke-linecap="round"/><circle cx="94" cy="138" r="8" fill="#FF6F4E"/><rect x="128" y="68" width="16" height="20" rx="5" fill="#FF6F4E"/><path d="M144 66c9 2 9 22 0 24z" fill="#FFF3C4"/>',
  /* Pelita */
  '<circle cx="100" cy="72" r="62" fill="#FFD65C" opacity=".2"/><circle cx="100" cy="74" r="42" fill="#FFD65C" opacity=".28"/><path d="M100 24c22 26 28 38 28 52a28 28 0 0 1-56 0c0-14 6-26 28-52z" fill="#FFD65C"/><path d="M100 54c11 13 14 20 14 27a14 14 0 0 1-28 0c0-7 3-14 14-27z" fill="#FFF9E0"/><path d="M92 100h16v16H92z" fill="#EAF4F1"/><path d="M76 114h48l10 14H66z" fill="#EAF4F1"/><path d="M58 128h84l-9 48a8 8 0 0 1-8 7H75a8 8 0 0 1-8-7z" fill="#FF6F4E"/><path d="M62 146h76" stroke="#FFF3C4" stroke-width="5"/>'
];
function alamatGambar(i) { return "gambar/" + LAMPU[i].n.toLowerCase() + ".jpg"; }
function lampu(i, z, bulat) { // satu tingkap malam
  if (TETAPAN.GAMBAR) return '<img class="lmp" alt="" src="' + (z && z <= 100 ? alamatGambar(i).replace(".jpg", "-kecil.jpg") : alamatGambar(i)) + '" width="' + (z || 72) + '" height="' + (z || 72) + '" style="object-fit:cover;object-position:' + ["67% 5%", "50% 25%", "28% 50%", "57% 8%", "50% 45%"][i] + ";border-radius:" + (bulat === 0 ? 0 : z > 100 ? "22px" : "20%") + '">';
  return '<svg class="lmp" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="' + (z || 72) + '" height="' + (z || 72) + '" aria-hidden="true"><clipPath id="k' + (lampu.id = (lampu.id || 0) + 1) + '"><rect width="200" height="200" rx="' + (bulat === 0 ? 0 : 40) + '"/></clipPath><g clip-path="url(#k' + lampu.id + ')"><rect width="200" height="200" fill="#0E4A50"/>' + LUKIS[i] + "</g></svg>";
}
function foto(i) { // gambar lebar penuh lajur
  return '<div class="foto">' + lampu(i, TETAPAN.GAMBAR ? 1000 : 110, TETAPAN.GAMBAR ? 0 : 1) + "</div>";
}
