/* Tetapan portal. Ubah di sini sahaja.
   API : pautan Google Apps Script (berakhir dengan /exec). Biar kosong jika belum dipasang.
         Tanpa API, ujian dan laporan tetap berfungsi; hanya graf dewan secara langsung yang tidak aktif.
   Jangan letak kunci fasilitator di sini. Kunci disimpan dalam Script Properties sahaja. */
var TETAPAN = {
  API: "",
  URL: /^https?:$/.test(location.protocol) && !/claude/.test(location.hostname)
    ? location.origin + location.pathname.replace(/[^\/]*$/, "") // ikut alamat tempat portal dipasang
    : "https://akademiampac.com/sayang/"
};
