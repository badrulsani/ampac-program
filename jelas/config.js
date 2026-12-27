/* Tetapan portal. Ubah di sini sahaja.
   API : pautan Google Apps Script (berakhir dengan /exec). Biar kosong jika belum dipasang.
         Tanpa API, ujian, laporan dan panel (cara tampal kod) tetap berfungsi.
   Jangan letak kunci fasilitator di sini. Kunci disimpan dalam Script Properties sahaja. */
var TETAPAN = {
  API: "https://script.google.com/macros/s/AKfycbw0QSfxuH0v-c2QmwBphnp1hkt8skN2ER-n4QfTNMzWxn96CD88e59JCsx1bJ4hHkG0/exec",
  URL: "https://akademiampac.com/jelas/",
  /* Gambar dalam folder gambar/ : nama.jpg (1000 x 1000) dan nama-kecil.jpg (240 x 240, potongan dekat).
     Tukar kepada false untuk guna lukisan ringkas dalam lampu.js. */
  GAMBAR: true,
  /* Logo untuk latar gelap. Biar kosong untuk nama bertulis. */
  LOGO: "logo-jelas.svg"
};
