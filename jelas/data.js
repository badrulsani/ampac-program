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

/* PRINSIP SOALAN: tiada jawapan yang nampak "paling bagus". Setiap pilihan sama munasabah (atau sama kurang manis),
   jadi peserta terpaksa memilih. Selepas rintis, semak bahagian "Semakan soalan" dalam panel fasilitator.
   Pilihan sentiasa ditulis dalam urutan J, E, L, A, S. Paparan digaul oleh app. */
/* Bahagian 1: 12 situasi, pilih paling dan paling tidak. */
var SITUASI = [
  ["Anda dapat tugas baharu dengan arahan dua baris sahaja. Apa yang anda buat dalam 30 minit pertama?", ["Tulis senarai kerja dan susun turutannya", "Lakar dua tiga bentuk hasil yang mungkin", "Selongkar fail lama untuk faham latarnya", "Buat contoh kasar untuk ditunjukkan", "Singgah ke meja rakan untuk dengar tafsirannya"]],
  ["Mesyuarat tersangkut antara dua pilihan. Ayat mana yang paling hampir dengan apa yang anda mahu kata?", ["\u201cKita selesaikan satu perkara dahulu.\u201d", "\u201cKalau ada pilihan ketiga?\u201d", "\u201cKita guna angka yang mana?\u201d", "\u201cCuba seminggu, kemudian kita tengok.\u201d", "\u201cApa yang merisaukan kamu berdua?\u201d"]],
  ["Anda baru dapat telefon baharu. Apa yang paling mungkin berlaku?", ["Susun aplikasi dan folder seperti telefon lama", "Cuba ciri pelik yang belum pernah ada", "Teliti tetapan dan beza dengan model lama", "Terus guna, belajar sambil jalan", "Tanya kawan yang pakai model sama"]],
  ["Keluarga merancang percutian. Bahagian mana yang anda paling suka pegang?", ["Jadual perjalanan dan tempahan", "Mencari tempat yang orang jarang pergi", "Membanding harga, ulasan dan jarak", "Memandu dan mengurus apa yang timbul di jalan", "Mencari titik temu antara kehendak semua orang"]],
  ["Penerbangan anda lewat tiga jam. Apa yang anda buat?", ["Susun semula jadual selepas mendarat", "Fikirkan rancangan lain yang lebih menarik", "Cari tahu punca dan anggaran masa sebenar", "Buka komputer dan siapkan sesuatu", "Berbual dengan orang yang turut menunggu"]],
  ["Teguran mana yang paling biasa anda dengar tentang diri anda?", ["\u201cAwak ni ikut jadual sangat.\u201d", "\u201cIdea awak bercabang-cabang.\u201d", "\u201cBanyaknya soalan awak.\u201d", "\u201cSabarlah sekejap.\u201d", "\u201cAwak fikir sangat perasaan orang.\u201d"]],
  ["Perkara mana yang paling cepat membuat anda jengkel?", ["Tarikh yang dipersetujui tiba-tiba bertukar", "Jawapan \u201cmemang dari dulu begini\u201d", "Dakwaan besar tanpa apa-apa angka", "Mesyuarat untuk menetapkan mesyuarat", "Berita penting yang disampaikan melalui mesej sahaja"]],
  ["Anda mahu memasak hidangan yang belum pernah dibuat. Bagaimana caranya?", ["Ikut resipi satu demi satu", "Ubah resipi dengan bahan yang menarik hati", "Fahamkan dahulu kenapa setiap teknik digunakan", "Masak terus, baiki pada cubaan kedua", "Masak bersama orang yang sudah biasa"]],
  ["Anda diberi RM5,000 untuk pasukan anda. Ke mana wang itu pergi?", ["Mengemaskan sistem kerja yang berterabur", "Projek kecil yang belum pernah dicuba", "Kajian tentang masalah sebenar pelanggan", "Alat yang boleh terus digunakan esok", "Satu hari di luar bersama seluruh pasukan"]],
  ["Hari kerja yang bagaimana paling memuaskan anda?", ["Semua dalam senarai sudah bertanda", "Terjumpa idea yang tidak disangka", "Akhirnya faham punca satu masalah", "Banyak perkara bergerak dalam sehari", "Ada perbualan yang merapatkan hubungan"]],
  ["Seorang kawan mahu memulakan bisnes tetapi buntu. Apa yang anda buat dahulu?", ["Bantu susun tiga bulan pertamanya", "Lambungkan beberapa konsep luar biasa", "Tanya tentang kos, pasaran dan pesaing", "Cabar dia menjual kepada lima orang minggu ini", "Tanya kenapa bisnes itu bermakna baginya"]],
  ["Kalau orang membuka aplikasi nota anda, apa yang paling banyak ada di situ?", ["Senarai semak dan tarikh", "Idea rawak yang belum jadi apa-apa", "Fakta, pautan dan perkara untuk disemak", "Catatan pendek untuk kerja hari ini", "Perkara yang orang lain cerita atau minta"]]
];

/* Bahagian 2: 10 pasangan. Setiap lampu bertemu setiap lampu lain sekali. [lampu kiri, lampu kanan, ayat kiri, ayat kanan] */
var PASANG = [
  [0, 1, "Saya habiskan apa yang sudah dirancang", "Saya ubah rancangan kerana ada idea lain"],
  [2, 3, "Saya semak dua kali, walaupun lambat", "Saya hantar dahulu, kemudian baiki"],
  [4, 0, "Kerja saya berubah selepas berbual dengan orang", "Kerja saya berjalan ikut senarai sendiri"],
  [1, 2, "Saya menambah pilihan", "Saya menapis pilihan"],
  [3, 4, "Saya buat sendiri supaya cepat", "Saya tunggu yang lain supaya seiring"],
  [2, 0, "Masa saya banyak untuk mengkaji", "Masa saya banyak untuk mengatur"],
  [1, 3, "Saya banyak membayangkan cara baharu", "Saya banyak menyiapkan dengan cara yang ada"],
  [4, 2, "Saya putuskan ikut keadaan orang, walaupun data belum cukup", "Saya putuskan ikut data, walaupun ada yang kurang senang"],
  [0, 3, "Saya tunggu susunan siap sebelum mula", "Saya mula sebelum susunan siap"],
  [4, 1, "Saya melayan cerita orang", "Saya melayan idea dalam kepala"]
];
/* Bahagian 3: 6 situasi tertekan. Semua pilihan sengaja kurang manis. */
var TEKAN = [
  ["Tiga tugas perlu siap hari ini. Apa yang paling mungkin tersilap?", ["Terlalu lama menyusun semula senarai", "Melompat dari satu tugas ke tugas lain", "Tersangkut pada butiran satu tugas", "Hantar cepat, ada yang tertinggal", "Terganggu kerana melayan permintaan orang"]],
  ["Cadangan anda dikritik di depan orang. Apa reaksi pertama anda?", ["Mempertahankan rancangan asal", "Terus melompat kepada cadangan lain", "Berhujah sampai suasana jadi tegang", "Memotong cakap dan ajak teruskan", "Kata setuju walaupun hati tidak"]],
  ["Rakan lewat menghantar bahagiannya. Apa yang anda cenderung buat?", ["Menghantar peringatan berkali-kali", "Mengubah konsep supaya bahagian itu tidak perlu", "Menyenaraikan di mana silapnya", "Mengambil alih kerjanya", "Diam dan pendam rasa terkilan"]],
  ["Keputusan penting perlu dibuat dalam sepuluh minit. Apa kelemahan anda?", ["Berpegang pada cara biasa walaupun keadaan lain", "Masih menambah pilihan di saat akhir", "Meminta masa lagi untuk menyemak", "Memilih apa yang mula-mula terlintas", "Menunggu orang lain bersuara dahulu"]],
  ["Selepas minggu yang memenatkan, apa yang paling biasa anda kesalkan?", ["Terlalu kaku dengan jadual", "Banyak yang dimulakan, sedikit yang siap", "Terlalu lama berfikir", "Terlalu cepat bertindak", "Terlalu banyak berkata \u201cya\u201d"]],
  ["Bila anda letih di rumah, apa yang keluarga paling perasan?", ["Mudah marah bila sesuatu tidak teratur", "Badan di rumah, fikiran di tempat lain", "Suka membetulkan perkara kecil", "Tidak boleh duduk diam", "Terasa hati bila tidak dipedulikan"]]
];
var SKALA = ["Memang yang pertama", "Lebih kepada yang pertama", "Lebih kepada yang kedua", "Memang yang kedua"];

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
