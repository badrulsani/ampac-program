/* J.E.L.A.S. : semua kandungan. Ubah ayat di sini sahaja, tidak perlu sentuh app.js.
   Urutan lima lampu sentiasa: 0 Jejak, 1 Eksplorasi, 2 Logik, 3 Aksi, 4 Sembang. */

var LAMPU = [
  { h: "J", n: "Jejak", l: "Lampu Jalan", d: "Jelas bila ada susunan",
    kenapa: "Lampu jalan menerangi laluan selang demi selang. Anda jadi jelas bila nampak langkah pertama, langkah seterusnya dan garisan penamat.",
    kuat: ["Menukar kerja yang berserabut menjadi langkah yang boleh diikut", "Menjaga tarikh, turutan dan perkara kecil yang orang lain terlepas", "Memberi rasa tenang kerana orang tahu apa yang akan berlaku"],
    beri: "Anda membuat rancangan besar boleh disiapkan.",
    peranan: ["Menyelaras projek atau acara", "Membina SOP dan senarai semak", "Menguruskan peralihan sistem"],
    arahan: "Beri saya urutan, tarikh siap dan apa maksud \u201csiap\u201d.", jangan: "Jangan tukar rancangan tanpa beritahu sebab dan langkah baharunya.",
    tanya: "Apa langkah pertama, dan bila setiap bahagian perlu siap?",
    kuasa: ["Pilih satu kerja yang berserabut dan pecahkan kepada lima langkah.", "Kongsi satu senarai semak yang boleh memudahkan orang lain.", "Tawarkan diri untuk menyusun satu perkara yang pasukan selalu terlepas."],
    silau: { n: "Terlalu terikat pada susunan", k: "Pelan jadi lebih penting daripada tujuan. Anda lambat bermula atau sukar berganjak bila keadaan berubah.", bila: "rancangan berubah di saat akhir", maka: "tanya \u201capa tujuan yang masih sama?\u201d dan ubah satu langkah sahaja dahulu",
      buat: ["Hadkan masa merancang kepada 20 minit, kemudian mulakan langkah pertama.", "Sediakan satu pelan B yang ringkas untuk kerja paling penting minggu ini."] },
    gelap: { k: "Kerja boleh bermula dengan baik tetapi terlepas tarikh, tertinggal langkah atau tidak siap sepenuhnya.",
      buat: ["Setiap pagi, tulis tiga perkara yang mesti siap mengikut turutan.", "Letak tarikh pada setiap janji sebelum menamatkan perbualan.", "Sebelum menghantar kerja, semak dengan senarai lima perkara."] },
    org: { fasa: "Merancang", risiko: "Kerja bermula dengan semangat, tetapi tarikh dan tanggungjawab mudah hilang di tengah jalan.", proses: "Setiap mesyuarat ditutup dengan tiga baris: siapa, buat apa, bila siap.", peluang: "Beri ahli yang kuat dalam Jejak kuasa untuk menyusun aliran satu projek yang selalu lewat.", norma: "Bila keadaan berubah, bincang tujuan dahulu sebelum mempertahankan pelan asal." } },
  { h: "E", n: "Eksplorasi", l: "Bunga Api", d: "Jelas bila nampak kemungkinan",
    kenapa: "Bunga api memercik ke banyak arah serentak. Anda jadi jelas bila fikiran dibenarkan meneroka, menghubungkan dan membayangkan.",
    kuat: ["Nampak pilihan bila orang lain nampak jalan mati", "Menghubungkan perkara yang nampak tidak berkaitan", "Menghidupkan suasana dengan gambaran masa depan"],
    beri: "Anda membuka pintu yang orang lain tidak perasan wujud.",
    peranan: ["Membangunkan produk, kempen atau program", "Memimpin sesi idea", "Mencari cara baharu untuk masalah lama"],
    arahan: "Tunjukkan gambaran besar dan beri saya ruang untuk mencuba cara lain.", jangan: "Jangan tolak idea saya dalam sepuluh saat pertama.",
    tanya: "Apa hasil akhir yang kita mahu, dan bahagian mana yang saya bebas ubah?",
    kuasa: ["Untuk satu masalah minggu ini, tulis sepuluh pilihan sebelum memilih.", "Bawa satu idea bersama cara murah untuk mengujinya.", "Jumpa seorang dari bidang lain dan pinjam satu cara kerjanya."],
    silau: { n: "Terlalu banyak percikan", k: "Idea baharu datang sebelum idea lama siap. Orang di sekeliling jadi keliru tentang apa yang sebenarnya penting.", bila: "satu idea baharu muncul ketika kerja lama belum siap", maka: "simpan idea itu dalam \u201cBank Idea\u201d dan sambung kerja asal selama 25 minit",
      buat: ["Pilih satu idea sahaja untuk minggu ini dan rehatkan yang lain.", "Sebelum berkongsi idea, ringkaskan dalam satu ayat: masalah, cadangan, langkah pertama."] },
    gelap: { k: "Cara lama diulang walaupun sudah kurang berkesan, dan peluang baharu lambat dikesan.",
      buat: ["Sebelum memutuskan, paksa diri menulis pilihan ketiga.", "Tanya \u201ckalau cara biasa tidak dibenarkan, apa kita buat?\u201d", "Ubah satu rutin kerja minggu ini dan perhatikan kesannya."] },
    org: { fasa: "Mencari idea", risiko: "Pasukan cepat memilih cara lama, jadi masalah yang sama kembali dengan wajah berbeza.", proses: "Untuk keputusan penting, minta tiga pilihan sebelum sesi memilih dibuka.", peluang: "Beri ahli yang kuat dalam Eksplorasi satu masalah sebenar dan dua jam seminggu untuk mengujinya.", norma: "Setiap idea baharu mesti datang dengan satu perkara yang akan dihentikan." } },
  { h: "L", n: "Logik", l: "Lampu Suluh", d: "Jelas bila ada bukti",
    kenapa: "Lampu suluh memberi cahaya yang tajam pada satu titik. Anda jadi jelas bila tahu sebabnya, faktanya dan apa yang masih belum terbukti.",
    kuat: ["Mengesan kelemahan sebelum ia menjadi masalah besar", "Mengasingkan fakta daripada andaian", "Membuat keputusan yang boleh dipertahankan"],
    beri: "Anda melindungi pasukan daripada kesilapan yang mahal.",
    peranan: ["Menilai risiko dan cadangan", "Menganalisis prestasi atau data", "Menjaga mutu sebelum pelancaran"],
    arahan: "Beri saya sebab, maklumat lengkap dan ukuran kejayaan.", jangan: "Jangan jawab \u201cikut sahaja\u201d bila saya bertanya kenapa.",
    tanya: "Kenapa ini penting, dan apa bukti yang kita sudah ada?",
    kuasa: ["Cari punca sebenar satu masalah berulang dengan bertanya \u201ckenapa\u201d lima kali.", "Ringkaskan satu isu rumit menjadi tiga fakta yang semua orang faham.", "Semak satu keputusan penting dan nyatakan satu risiko bersama cadangan."],
    silau: { n: "Terlalu lama menyuluh", k: "Keputusan tertangguh kerana maklumat terasa belum cukup, dan teguran yang betul kedengaran terlalu tajam.", bila: "anda rasa maklumat masih belum cukup", maka: "tanya \u201capa satu fakta yang boleh mengubah keputusan ini?\u201d dan cari yang itu sahaja",
      buat: ["Tetapkan waktu akhir untuk membuat keputusan sebelum mula mengkaji.", "Mulakan setiap teguran dengan perkara yang sudah betul."] },
    gelap: { k: "Keputusan mudah dibuat berdasarkan rasa atau suara paling kuat, dan kesilapan yang sama berulang.",
      buat: ["Sebelum bersetuju, tanya \u201cdari mana kita tahu?\u201d", "Tulis dua lajur: fakta dan andaian. Semak satu andaian.", "Pilih satu angka sahaja untuk dipantau setiap minggu."] },
    org: { fasa: "Memahami masalah", risiko: "Pasukan sibuk menyelesaikan perkara yang salah kerana punca sebenar belum disahkan.", proses: "Setiap cadangan wajib menjawab: apa buktinya, apa andaiannya, apa ukurannya.", peluang: "Beri ahli yang kuat dalam Logik ruang untuk mengkaji satu masalah berulang dan membentangkan puncanya.", norma: "Tetapkan tarikh keputusan. Selepas itu, bergerak dengan maklumat terbaik yang ada." } },
  { h: "A", n: "Aksi", l: "Lampu Basikal", d: "Jelas bila mula bergerak",
    kenapa: "Lampu dinamo basikal hanya menyala bila kita mengayuh. Anda jadi jelas selepas mencuba, bukan sebelum mencuba.",
    kuat: ["Memecahkan kebuntuan dengan langkah pertama", "Belajar pantas daripada hasil sebenar", "Memberi tenaga bila orang lain mula lemah"],
    beri: "Anda mengubah perbincangan menjadi pergerakan.",
    peranan: ["Memulakan projek rintis", "Mengendalikan situasi mendesak", "Menggerakkan jualan dan kerja lapangan"],
    arahan: "Beri saya matlamat, had dan keizinan untuk mula.", jangan: "Jangan panjangkan mesyuarat bila langkah pertama sudah jelas.",
    tanya: "Apa yang boleh saya cuba hari ini, dan apa hadnya?",
    kuasa: ["Mulakan satu kerja tertangguh selama 15 minit hari ini.", "Uji satu idea pada skala kecil dan catat apa yang berlaku.", "Bantu seorang rakan memecahkan kebuntuannya dengan satu langkah pertama."],
    silau: { n: "Terlalu laju mengayuh", k: "Kerja terpaksa dibuat semula, dan orang yang perlukan masa untuk berfikir rasa ditinggalkan.", bila: "anda mahu terus bertindak", maka: "berhenti dua minit dan tanya \u201csiapa yang terkesan, dan apa yang boleh silap?\u201d",
      buat: ["Buat semakan akhir dua minit sebelum menekan hantar.", "Tanya seorang rakan \u201cawak perlukan apa sebelum kita mula?\u201d"] },
    gelap: { k: "Idea dan perancangan kekal di atas kertas, dan peluang diambil oleh orang yang bermula dahulu.",
      buat: ["Pilih satu perkara dan ambil langkah pertama dalam masa lima minit.", "Hantar draf pertama walaupun baru 70 peratus siap.", "Tamatkan setiap perbincangan dengan \u201capa kita buat dalam 24 jam?\u201d"] },
    org: { fasa: "Melaksanakan", risiko: "Banyak perkara dibincang dan dirancang, tetapi sedikit yang benar-benar bergerak.", proses: "Setiap keputusan mesti ada satu tindakan yang bermula dalam 24 jam.", peluang: "Beri ahli yang kuat dalam Aksi satu projek rintis 14 hari dengan had bajet yang jelas.", norma: "Semak dua minit sebelum melancarkan: siapa terkesan, apa risikonya, siapa perlu tahu." } },
  { h: "S", n: "Sembang", l: "Pelita", d: "Jelas bila berbincang",
    kenapa: "Pelita menghimpunkan orang di sekelilingnya. Anda jadi jelas bila bercakap, mendengar dan memahami orang yang terlibat.",
    kuat: ["Mendengar perkara yang tidak disebut", "Menyatukan pandangan yang berbeza", "Membina kepercayaan supaya orang berani bersuara"],
    beri: "Anda memastikan tiada siapa tertinggal di belakang.",
    peranan: ["Membimbing ahli baharu", "Mengurus hubungan pelanggan atau rakan kerjasama", "Memudahkan perbincangan yang sukar"],
    arahan: "Duduk dengan saya sekejap dan beri saya ruang untuk bertanya.", jangan: "Jangan hantar perkara penting melalui mesej ringkas sahaja.",
    tanya: "Siapa yang terlibat, dan boleh kita berbincang sepuluh minit?",
    kuasa: ["Ajak seorang yang jarang bersuara dan minta pandangannya.", "Terangkan satu masalah kepada rakan, kemudian catat apa yang jadi jelas.", "Rapatkan dua orang yang sepatutnya bekerjasama."],
    silau: { n: "Terlalu menjaga keserasian", k: "Keputusan lambat kerana menunggu semua bersetuju, dan perkara yang perlu ditegur dibiarkan.", bila: "anda mengelak daripada menegur demi menjaga hati", maka: "guna ayat ini: \u201cSaya hargai awak, dan ada satu perkara yang perlu kita baiki\u201d",
      buat: ["Buat satu keputusan kecil hari ini tanpa meminta pengesahan.", "Selesaikan satu perbualan sukar yang tertangguh, secara berdepan."] },
    gelap: { k: "Keputusan mungkin betul, tetapi orang tidak faham, tidak setuju atau rasa tidak dihargai.",
      buat: ["Sebelum memutuskan, tanya pandangan dua orang yang akan terkesan.", "Ulang semula apa yang anda dengar sebelum memberi jawapan.", "Ucapkan satu penghargaan yang spesifik setiap hari."] },
    org: { fasa: "Menyelaraskan orang", risiko: "Keputusan dibuat tetapi kefahaman tidak sama, jadi kerja bertindih dan orang terasa hati.", proses: "Selepas setiap taklimat, minta seorang ahli menerangkan semula dengan ayatnya sendiri.", peluang: "Beri ahli yang kuat dalam Sembang peranan sebagai penghubung antara dua jabatan.", norma: "Dengar semua pandangan, kemudian seorang yang dinamakan membuat keputusan." } }
];

/* Bahagian 1: 12 situasi. Pilihan sentiasa ditulis dalam urutan J, E, L, A, S. Paparan digaul oleh app. */
var SITUASI = [
  ["Anda diberi tugas baharu, tetapi arahannya kabur. Apa yang paling membantu anda jadi jelas?", ["Menyusun tugas itu mengikut langkah", "Memikirkan beberapa cara berbeza untuk melakukannya", "Mencari maklumat dan contoh sebenar", "Membuat satu versi kecil dan melihat hasilnya", "Berbincang dengan orang yang memberi tugas"]],
  ["Mesyuarat sudah satu jam, tetapi belum ada keputusan. Apa yang terlintas di fikiran anda?", ["Kita perlukan urutan perbincangan yang jelas", "Mungkin ada pilihan yang kita belum nampak", "Mana maklumat yang menyokong semua ini?", "Pilih satu dan cuba dahulu", "Ada orang yang belum sempat bersuara"]],
  ["Anda perlu belajar menggunakan sistem baharu. Bagaimana anda biasa bermula?", ["Mengikut panduan satu demi satu", "Meneroka semua fungsi untuk melihat apa yang boleh dibuat", "Memahami cara sistem itu berfungsi", "Terus menggunakannya untuk kerja sebenar", "Meminta seseorang tunjukkan sambil berbual"]],
  ["Rancangan berubah di saat akhir. Apa tindakan pertama anda?", ["Menyusun semula jadual dan tugas", "Mencari peluang dalam perubahan itu", "Menyemak punca dan kesannya", "Menyelesaikan perkara paling mendesak", "Menghubungi semua orang yang terlibat"]],
  ["Biasanya, orang mencari anda untuk apa?", ["Mengemaskan kerja yang berserabut", "Memberi idea bila mereka buntu", "Menyemak sama ada sesuatu itu betul", "Menggerakkan kerja yang tersangkut", "Mendengar dan merapatkan orang"]],
  ["Anda perlu membuat keputusan besar, contohnya bertukar kerja. Apa yang anda buat?", ["Menyediakan pelan dengan tarikh", "Membayangkan beberapa masa depan yang berbeza", "Membandingkan fakta, angka dan risiko", "Mencuba secara kecil-kecilan dahulu", "Berbincang dengan orang yang dipercayai"]],
  ["Suasana kerja mana yang paling memenatkan anda?", ["Kerja tanpa susunan dan selalu bertukar", "Kerja yang sama setiap hari tanpa ruang idea", "Keputusan dibuat tanpa alasan yang kukuh", "Banyak perbincangan tetapi tiada tindakan", "Bekerja sendirian tanpa teman berbincang"]],
  ["Anda perlu menerangkan perkara yang susah kepada orang lain. Cara anda?", ["Menerangkan dari mula sampai akhir", "Menggunakan gambaran atau perumpamaan", "Memberi sebab, fakta dan butiran", "Menunjukkan cara dan biar dia mencuba", "Bertanya apa yang dia faham, kemudian menyesuaikan"]],
  ["Satu projek tidak menjadi. Apa yang anda mahu buat dahulu?", ["Menyemak langkah yang terlepas", "Memikirkan pendekatan yang langsung berbeza", "Mengkaji maklumat untuk mencari punca", "Membaiki dan mencuba semula", "Mendengar pandangan semua yang terlibat"]],
  ["Anda ada satu pagi yang lapang di tempat kerja. Apa yang paling menarik untuk anda?", ["Mengemas kini pelan dan senarai tugas", "Melakar idea baharu", "Mendalami satu topik", "Menyiapkan sesuatu yang nampak hasilnya", "Berjumpa rakan dan bertukar pandangan"]],
  ["Bagi anda, taklimat yang baik ialah taklimat yang...", ["Tersusun dan ada tarikh", "Menunjukkan gambaran besar", "Lengkap dengan sebab dan butiran", "Ringkas dan boleh terus bermula", "Memberi ruang untuk bertanya"]],
  ["Fikiran anda serabut dan susah untuk tidur. Apa yang paling melegakan?", ["Menulis dan menyusun semuanya", "Melihat keadaan itu dari sudut yang baharu", "Mengasingkan fakta daripada andaian", "Membuat satu perkara kecil supaya keadaan bergerak", "Meluahkannya kepada seseorang"]]
];

/* Bahagian 2: apa yang digunakan sebulan ini. Dua soalan bagi setiap lampu. */
var GUNA = [
  ["Saya menyusun kerja mengikut langkah dan tarikh sebelum bermula.", "Saya menyemak kemajuan dan mengemas kini senarai tugas."],
  ["Saya mencadangkan cara baharu walaupun cara lama masih berjalan.", "Saya memikirkan beberapa pilihan sebelum memilih satu."],
  ["Saya mencari bukti sebelum menerima sesuatu kesimpulan.", "Saya mencari punca sebenar, bukan sekadar membaiki kesannya."],
  ["Saya memulakan kerja walaupun belum semuanya sempurna.", "Saya menguji sesuatu secara kecil-kecilan dan belajar daripada hasilnya."],
  ["Saya meminta pandangan orang lain sebelum memuktamadkan sesuatu.", "Saya memastikan semua yang terlibat mempunyai kefahaman yang sama."]
];
/* Bahagian 3: bila tertekan. Dua soalan bagi setiap lampu. */
var TEKAN = [
  ["Saya sukar berganjak bila rancangan perlu diubah.", "Saya terlalu lama menyusun sampai lambat bermula."],
  ["Saya beralih kepada idea baharu sebelum idea lama siap.", "Orang sukar mengikut apa yang saya fikirkan."],
  ["Saya menangguh keputusan kerana rasa maklumat belum cukup.", "Teguran saya kedengaran terlalu tajam walaupun faktanya betul."],
  ["Saya bertindak terlalu cepat sampai kerja perlu dibuat semula.", "Saya hilang sabar dengan orang yang bergerak perlahan."],
  ["Saya sukar membuat keputusan tanpa sokongan orang lain.", "Saya mengelak perkara yang perlu ditegur demi menjaga hati."]
];
var SKALA = ["Tidak pernah", "Jarang", "Kadang-kadang", "Kerap", "Hampir selalu"];

/* Gabungan dua lampu paling terang. Kunci = dua nombor lampu, kecil dahulu. */
var GABUNG = {
  "01": ["Arkitek Idea", "Anda boleh membayangkan sesuatu yang baharu, kemudian membina tangga untuk sampai ke sana."],
  "02": ["Penjaga Mutu", "Anda mahu kerja yang tersusun dan betul. Orang mempercayai hasil anda kerana ia sudah disemak."],
  "03": ["Penyiap Kerja", "Anda merancang secukupnya, kemudian bergerak. Kerja di tangan anda biasanya sampai ke garisan penamat."],
  "04": ["Penyelaras", "Anda menyusun kerja tanpa melupakan manusianya. Orang tahu peranan mereka dan rasa dilibatkan."],
  "12": ["Penyelesai Teka-teki", "Anda berani membayangkan, tetapi mahu idea itu tahan diuji. Masalah rumit membuat anda hidup."],
  "13": ["Perintis", "Anda nampak kemungkinan dan terus mencubanya. Anda selalunya orang pertama yang sampai."],
  "14": ["Penyala Semangat", "Idea anda hidup bila dikongsi. Anda membuat orang lain percaya bahawa sesuatu yang baharu boleh berlaku."],
  "23": ["Pembuat Keputusan", "Anda mencari fakta yang penting sahaja, kemudian bertindak. Anda tajam dan pantas."],
  "24": ["Penasihat", "Anda mendengar manusia dan menimbang bukti. Orang datang kepada anda untuk pandangan yang adil."],
  "34": ["Penggerak Pasukan", "Anda memimpin dengan turun padang bersama. Orang bergerak kerana anda bergerak dengan mereka."]
};

var PENAFIAN = [
  "J.E.L.A.S. ialah alat refleksi dan pembangunan diri. Ia bukan diagnosis, ujian kecerdasan atau ujian otak.",
  "Ia belum melalui pengesahan psikometrik bebas. Gunakan keputusan sebagai permulaan perbualan, bukan label tetap.",
  "Jangan gunakan keputusan ini untuk pengambilan, kenaikan pangkat, penilaian prestasi atau tindakan disiplin.",
  "Setiap orang mempunyai kelima-lima lampu. Skor boleh berubah mengikut peranan, latihan dan keadaan."
];
var HIKMAH = ["Bermesyuaratlah dalam urusan. Kemudian apabila sudah berazam, bertawakallah kepada Allah. Kejelasan perlukan perbincangan, keputusan, dan akhirnya keberanian untuk melangkah.", "Renungan daripada Surah Ali Imran, ayat 159"];
