/* ===== FAKTA DAN TOPIK =====
   Satu-satunya tempat untuk kemas kini fakta. Sumber: website rasmi mysalam.com.my.
   Bila syarat 2027 diumumkan: tukar CONFIG.checked, teks FACTS dan nilai RULES di sini. */
const BASE='https://www.mysalam.com.my/mys/info/?url=';
const CONFIG={
  name:'mySalam Creator Hub', version:'1.4', checked:'30 Disember 2026',
  hotline:'1-300-88-8938', site:'www.mysalam.com.my', key:'mysalam.creatorhub.v2'
};
/* Nilai yang dibenarkan oleh Semak Fakta */
const RULES={daily:50,maxDays:14,yearMax:700,critical:8000,illnesses:50,groups:12,ages:[[18,65],[21,65]],hotline:'1300888938',domain:'mysalam.com.my'};

const FACTS={
  apa:{t:'mySalam ialah skim perlindungan takaful percuma yang disediakan oleh Kerajaan Malaysia untuk golongan B40 yang layak.',s:'faq_soalan-am'},
  urus:{t:'mySalam di bawah Kementerian Kewangan Malaysia melalui Tabung Amanah mySalam, dan diuruskan oleh Great Eastern Takaful Berhad.',s:'intro'},
  syariah:{t:'mySalam ialah skim takaful keluarga yang patuh Syariah.',s:'faq_soalan-am'},
  layak:{t:'Kelayakan 2026 ditentukan berdasarkan penerimaan Sumbangan Tunai Rahmah (STR), berdasarkan data daripada Lembaga Hasil Dalam Negeri (LHDN).',s:'faq_kelayakan'},
  auto:{t:'Penerima bantuan tunai rakyat yang menepati kriteria umur layak menjadi ahli mySalam secara automatik.',s:'intro'},
  mohonstr:{t:'Individu bujang yang belum memohon STR digalakkan mendaftar sebagai penerima STR di pejabat LHDN terdekat.',s:'faq_kelayakan'},
  umur:{t:'Kriteria umur: berkahwin 18 hingga 65 tahun dan pasangan; bujang 21 hingga 65 tahun; OKU 18 hingga 65 tahun. Umur dikira pada 1 Januari tahun berkenaan.',s:'intro'},
  pasangan:{t:'Penerima STR dan pasangannya dikira sebagai dua Orang yang Dilindungi.',s:'faq_kelayakan'},
  sms:{t:'Individu yang layak dimaklumkan melalui SMS. Kelayakan juga boleh disemak di laman rasmi www.mysalam.com.my.',s:'faq_lain_lain'},
  wad:{t:'Manfaat Hospitalisasi ialah RM50 sehari, maksimum 14 hari atau RM700 setahun.',s:'hb'},
  malam:{t:'Penerima mesti bermalam sekurang-kurangnya satu malam di wad. Tarikh keluar mesti selepas tarikh masuk. Masuk dan keluar pada hari yang sama tidak dibayar.',s:'faq_tuntutan'},
  kira:{t:'Contoh rasmi: masuk wad 1 Januari dan keluar 3 Januari dikira 2 hari, iaitu RM100, tertakluk kepada terma dan syarat.',s:'faq_tuntutan'},
  ed:{t:'Bermalam di Unit Kecemasan tidak dikira kerana ia dikategorikan sebagai rawatan pesakit luar.',s:'faq_tuntutan'},
  panel:{t:'Manfaat Hospitalisasi hanya untuk hospital kerajaan, hospital universiti dan hospital angkatan tentera yang tersenarai sebagai hospital panel.',s:'faq_tuntutan'},
  baharu:{t:'Had Manfaat Hospitalisasi diperbaharui pada setiap tahun perlindungan.',s:'faq_tuntutan'},
  kecuali:{t:'Ada senarai pengecualian bagi kedua-dua manfaat. Kelulusan tuntutan tertakluk kepada terma dan syarat.',s:'hb'},
  ci:{t:'Manfaat Penyakit Kritikal ialah RM8,000, dibayar sekali seumur hidup.',s:'ci'},
  ci50:{t:'Senarai mySalam meliputi 50 penyakit kritikal dalam 12 kumpulan. Penyakit mesti menepati definisi yang ditetapkan.',s:'ci'},
  kanser:{t:'Kanser dilindungi pada keterukan tertentu. Kanser tahap awal tidak dilindungi.',s:'ci-CI-01'},
  lima:{t:'Lima penyakit ditambah mulai 1 Januari 2025: Penyakit Rheumatoid, Penyakit Kulit Kronik, Penyakit Darah, Penyakit Mental dan Penyakit Jarang Jumpa.',s:'faq_tuntutan'},
  swastaci:{t:'Jika penyakit kritikal didiagnos di hospital swasta, tuntutan masih boleh dibuat dengan syarat rawatan susulan dibuat di hospital panel dan borang dilengkapkan oleh doktor yang merawat di hospital panel.',s:'faq_tuntutan'},
  discaj:{t:'Surat discaj mesti ada: nama penuh pesakit, nombor kad pengenalan, tarikh masuk dan keluar wad, diagnosis, serta cop rasmi dan tandatangan doktor.',s:'hb'},
  sedia:{t:'Bagi penerima yang mula layak pada 2025 dan seterusnya, penyakit sedia ada sebelum 1 Januari 2025 masih boleh dituntut dengan syarat. Hospitalisasi: masuk wad pada atau selepas 1 Januari 2025. Penyakit kritikal: keadaan itu belum mencapai peringkat teruk seperti dalam definisi sebelum 1 Januari 2025.',s:'faq_tuntutan'},
  kemas:{t:'Maklumat akaun bank perlu dikemas kini di portal dalam masa 30 hari dari tarikh notifikasi SMS. Jika tidak, tuntutan akan ditarik balik.',s:'faq_bayaran_tuntutan'},
  dokumen:{t:'Dokumen tuntutan hospitalisasi: salinan kad pengenalan depan dan belakang, dan surat discaj.',s:'hb'},
  borang:{t:'Tuntutan penyakit kritikal perlukan salinan kad pengenalan dan borang Penyakit Kritikal yang dilengkapkan oleh doktor yang merawat. Ada 12 jenis borang, dimuat turun di portal.',s:'faq_tuntutan'},
  portal:{t:'Tuntutan dibuat di portal www.mysalam.com.my: log masuk, pilih Tuntutan, Penyerahan Tuntutan, muat naik dokumen dalam format PDF atau JPEG, kemudian Hantar.',s:'faq_tuntutan'},
  tempoh:{t:'Anggaran proses ialah 10 hari bekerja selepas dokumen lengkap diterima. Selepas diluluskan, kredit ke akaun mengambil 2 hingga 3 hari bekerja.',s:'faq_bayaran_tuntutan'},
  tutup:{t:'Tuntutan bagi tahun kelayakan 2026 dibuka sehingga 30 Jun 2027. Tempoh bagi tahun kelayakan 2025 sudah tamat pada 30 Jun 2026.',s:'faq_kelayakan'},
  akaun:{t:'Bayaran hanya dibuat ke akaun bank milik penerima mySalam sendiri. Akaun pasangan atau ahli keluarga akan ditolak. Akaun bersama diterima hanya jika penerima ialah pemegang utama.',s:'faq_bayaran_tuntutan'},
  gagal:{t:'Antara sebab bayaran gagal: akaun bukan milik penerima, akaun tidak aktif, atau penerima ialah penama kedua dalam akaun bersama.',s:'faq_bayaran_tuntutan'},
  bantu:{t:'Bantuan: talian 1-300-88-8938 (24 jam), e-mel info@mysalam.com.my, atau kios mySalam di hospital.',s:'faq_lain_lain'},
  kios:{t:'Kios mySalam beroperasi Isnin hingga Jumaat, 9 pagi hingga 5.30 petang. Senarai hospital yang ada kios boleh disemak di laman rasmi.',s:'faq_senarai_hospital'},
  bwtakaful:{t:'19.54% ialah kadar penembusan takaful (dipaparkan di laman Bijak Wang mySalam, sumber asal Bernama 2025).',s:'bijakwang'},
  bwscam:{t:'RM2.7 bilion ialah jumlah kerugian akibat scam (dipaparkan di laman Bijak Wang mySalam, sumber asal Astro Awani 2025).',s:'bijakwang'},
  bwdana:{t:'61% tidak mempunyai dana kecemasan (dipaparkan di laman Bijak Wang mySalam, sumber asal BNM Survey 2024).',s:'bijakwang'},
  bwbnpl:{t:'RM121 juta ialah jumlah hutang BNPL belum dibayar (dipaparkan di laman Bijak Wang mySalam, sumber asal BNM FSR25H1).',s:'bijakwang'},
  bwbankrap:{t:'18 individu bankrap setiap hari (dipaparkan di laman Bijak Wang mySalam, sumber asal The Star 2025).',s:'bijakwang'}
};

const CATS=[['salah','Salah faham'],['manfaat','Manfaat'],['tuntut','Cara tuntut'],['kisah','Kisah krew'],['own','Tulis sendiri']];
/* q = soalan rakyat, p = perkara yang mesti difahami, f = fakta yang dibawa */
const TOPICS=[
 {id:'ed',c:'salah',q:'Tidur di Unit Kecemasan pun dapat RM50?',p:'Malam di Unit Kecemasan tidak dikira. Kiraan bermula bila masuk wad.',f:['ed','malam','wad']},
 {id:'scam',c:'salah',q:'mySalam ni betul ke scam?',p:'Skim ini daripada kerajaan. Semak melalui saluran rasmi sahaja.',f:['apa','urus','sms','bantu']},
 {id:'daftar',c:'salah',q:'Kena daftar mySalam dulu ke?',p:'Penerima STR yang cukup syarat umur layak secara automatik.',f:['auto','layak','umur','sms']},
 {id:'swasta',c:'salah',q:'Masuk wad hospital swasta boleh claim?',p:'Hospitalisasi hanya untuk hospital panel. Penyakit kritikal ada laluan bersyarat.',f:['panel','swastaci']},
 {id:'akaun',c:'salah',q:'Boleh masukkan duit ke akaun suami atau isteri?',p:'Bayaran hanya ke akaun penerima sendiri.',f:['akaun','gagal']},
 {id:'kanser',c:'salah',q:'Semua jenis kanser dapat RM8,000?',p:'Ada syarat keterukan. Kanser tahap awal tidak dilindungi.',f:['kanser','ci','ci50','bantu']},
 {id:'sekali',c:'salah',q:'RM8,000 tu boleh claim setiap tahun?',p:'Manfaat penyakit kritikal dibayar sekali seumur hidup.',f:['ci','ci50']},
 {id:'balikhari',c:'salah',q:'Masuk wad pagi, keluar petang. Dapat tak?',p:'Mesti bermalam sekurang-kurangnya satu malam.',f:['malam','wad']},
 {id:'ulang',c:'salah',q:'Tahun lepas dah claim penuh. Tahun ni boleh lagi?',p:'Had hospitalisasi diperbaharui setiap tahun perlindungan.',f:['baharu','wad','layak']},
 {id:'dua',c:'manfaat',q:'Apa sebenarnya yang mySalam bagi?',p:'Ada dua manfaat: hospitalisasi dan penyakit kritikal.',f:['apa','wad','ci','kecuali']},
 {id:'kira',c:'manfaat',q:'Macam mana nak kira RM50 sehari tu?',p:'Kira malam, bukan kira hari kalendar.',f:['wad','kira','malam']},
 {id:'siapa',c:'manfaat',q:'Siapa yang layak?',p:'Asasnya ialah STR dan umur.',f:['layak','umur','auto','sms']},
 {id:'bujang',c:'manfaat',q:'Orang bujang layak ke?',p:'Penerima STR bujang berumur 21 hingga 65 tahun layak.',f:['umur','layak','mohonstr']},
 {id:'pasangan',c:'manfaat',q:'Suami terima STR. Isteri dilindungi juga?',p:'Penerima STR dan pasangan dikira dua orang yang dilindungi.',f:['pasangan','umur']},
 {id:'sedia',c:'manfaat',q:'Dah sakit sebelum layak mySalam. Masih boleh claim?',p:'Boleh, tetapi ada syarat tarikh dan tahap penyakit.',f:['sedia','ci50','bantu']},
 {id:'lima',c:'manfaat',q:'Penyakit apa yang baru ditambah?',p:'Lima penyakit ditambah mulai 1 Januari 2025.',f:['lima','ci50','ci']},
 {id:'discaj',c:'tuntut',q:'Apa nak semak sebelum keluar wad?',p:'Semak surat discaj sebelum balik supaya tidak perlu patah balik.',f:['discaj','dokumen']},
 {id:'langkah',c:'tuntut',q:'Macam mana nak claim online?',p:'Tuntutan dibuat di portal rasmi dengan dokumen lengkap.',f:['portal','dokumen','bantu']},
 {id:'lama',c:'tuntut',q:'Berapa lama nak tunggu duit masuk?',p:'Dokumen lengkap mempercepatkan proses.',f:['tempoh','discaj']},
 {id:'tarikh',c:'tuntut',q:'Masuk wad tahun 2026. Sempat claim lagi?',p:'Tuntutan 2026 dibuka sehingga 30 Jun 2027.',f:['tutup','dokumen','portal']},
 {id:'gagal',c:'tuntut',q:'Dah lulus, tapi kenapa duit tak masuk?',p:'Semak butiran akaun bank di portal.',f:['gagal','kemas','akaun','bantu']},
 {id:'kios',c:'tuntut',q:'Mak ayah tak pandai online. Macam mana?',p:'Krew di kios sedia membantu.',f:['kios','bantu']},
 {id:'borang',c:'tuntut',q:'Borang penyakit kritikal siapa yang isi?',p:'Doktor yang merawat perlu lengkapkan borang.',f:['borang','ci']},
 {id:'booth',c:'kisah',q:'Satu soalan di booth yang saya tak boleh lupa',p:'Satu penjelasan yang jelas boleh meringankan beban orang.',f:['apa','bantu'],real:1},
 {id:'kenapa',c:'kisah',q:'Kenapa saya jadi krew mySalam',p:'Kerja ini tentang membantu orang mendapat haknya.',f:['apa'],real:1}
];
/* a = arah kandungan (pendidikan umum) */
const FL=[
 {id:'gaji',q:'Gaji habis sebelum hujung bulan',p:'Tahu dahulu ke mana duit pergi, baru boleh ubah.',a:['Catat semua belanja selama tujuh hari','Cari satu kebocoran yang paling kerap','Asingkan duit wajib sebaik gaji masuk'],f:[]},
 {id:'dana',q:'Mula dana kecemasan walaupun gaji kecil',p:'Mula dengan jumlah kecil, tetapi konsisten.',a:['Pilih jumlah yang tidak menyakitkan','Asingkan sebaik gaji masuk, bukan bila ada baki','Simpan berasingan dan guna hanya untuk kecemasan sebenar'],f:['bwdana']},
 {id:'bajet',q:'Bajet mudah untuk keluarga',p:'Bajet ialah cara beri tugas kepada setiap ringgit.',a:['Senaraikan perkara wajib dahulu','Tetapkan had untuk perkara yang boleh dikawal','Semak bersama keluarga seminggu sekali'],f:[]},
 {id:'perlu',q:'Keperluan lawan kehendak',p:'Bukan tak boleh beli, tetapi tahu yang mana dahulu.',a:['Tanya: apa jadi kalau tak beli hari ini?','Tunggu sehari sebelum beli sesuatu yang tidak dirancang','Beri ruang kecil untuk kehendak supaya bajet boleh bertahan'],f:[]},
 {id:'bnpl',q:'Perangkap beli sekarang, bayar kemudian',p:'Ansuran kecil yang banyak tetap menjadi hutang.',a:['Jumlahkan semua ansuran yang sedang berjalan','Semak tarikh bayaran dan caj lewat','Habiskan yang ada sebelum tambah yang baharu'],f:['bwbnpl']},
 {id:'hutang',q:'Hutang makin banyak, mula dari mana?',p:'Tulis semuanya dahulu. Jangan lari daripada angka.',a:['Senaraikan baki, bayaran bulanan dan tarikh setiap hutang','Utamakan keperluan asas dan elak tambah hutang baharu','Hubungi pihak yang memberi hutang lebih awal sebelum tertunggak'],f:['bwbankrap']},
 {id:'wscam',q:'Kenal scam sebelum terkena',p:'Kalau disuruh cepat dan rahsia, berhenti dahulu.',a:['Tanda biasa: mendesak, menakutkan atau terlalu indah','Jangan kongsi kata laluan atau OTP','Semak sendiri melalui saluran rasmi, bukan pautan yang dihantar'],f:['bwscam']},
 {id:'pasangan2',q:'Bincang duit dengan pasangan tanpa gaduh',p:'Lawan masalah duit bersama, bukan lawan pasangan.',a:['Pilih masa yang tenang','Mula dengan matlamat, bukan salah siapa','Setuju satu langkah kecil sahaja minggu ini'],f:[]},
 {id:'anak',q:'Ajar anak tentang duit',p:'Anak belajar daripada apa yang mereka nampak.',a:['Bawa anak membeli barang dengan had yang jelas','Asingkan duit untuk guna, simpan dan beri','Biar anak buat pilihan kecil dan belajar daripadanya'],f:[]},
 {id:'takaful',q:'Kenapa perlindungan takaful penting?',p:'Satu musibah boleh menghabiskan simpanan bertahun-tahun.',a:['Takaful ialah konsep saling membantu melalui sumbangan bersama','Semak perlindungan yang sudah ada sebelum tambah yang baharu','Faham apa yang dilindungi dan apa yang dikecualikan'],f:['bwtakaful']}
];
const OUTS={
 threads:{n:'Satu posting',d:'Terus menjawab satu topik',g:'Threads'},
 bersiri:{n:'Posting bersiri',d:'5 posting bersambung',g:'Threads'},
 balas:{n:'Balas komen',d:'Jawab netizen dengan sopan',g:'Threads'},
 talking:{n:'Head Talking',d:'Skrip, kemudian Claude edit rakaman anda jadi video',g:'Video'},
 motion:{n:'Motion Graphic',d:'Video animasi penuh bersama skrip voice over',g:'Video'},
 join:{n:'Join Conversation',d:'Komen pada post orang lain',g:'Join'},
 carousel:{n:'Carousel',d:'5 hingga 7 slide saiz 4:5, siap sebagai gambar bersama kapsyen',g:'Carousel'}
};
const SLIDES=['5','6','7'];
const GAYA=[['korporat','Bersih korporat'],['bold','Bold edukasi'],['info','Infografik'],['hangat','Hangat keluarga']];
const AI=[['gpt','ChatGPT'],['claude','Claude']];
const STYLE=[['real','Ultra realistic'],['chibi','3D chibi'],['anime','Anime'],['kartun','Animasi 3D'],['moden','Ilustrasi moden'],['air','Cat air'],['komik','Komik pop'],['clay','Clay 3D']];
const ISI=[['ringkas','Ringkas'],['penuh','Berhurai']];
const MUZIK=[['tiada','Tanpa muzik'],['tenang','Tenang'],['ceria','Ceria'],['inspirasi','Inspirasi'],['korporat','Korporat'],['sendiri','Lagu saya']];
const PARTS={talking:[['skrip','1. Skrip'],['edit','2. Edit jadi video']]};
const AUD=['Pesakit dan keluarga di hospital','Penerima STR','Anak yang uruskan mak ayah','Suami isteri','Belia dan pekerja muda','Masyarakat umum'];
const TONE=['Santai dan mesra','Tenang dan empati','Lucu tapi sopan','Tegas dan jelas'];
const CTA={my:['Semak kelayakan di www.mysalam.com.my','Datang ke kios mySalam','Kongsi dengan ahli keluarga','Simpan untuk rujukan','Tanya soalan di komen','Tanpa ajakan'],
 fl:['Cuba satu langkah hari ini','Kongsi dengan ahli keluarga','Simpan untuk rujukan','Cerita pengalaman di komen','Tanpa ajakan']};
const LINKS=[['auto','Ikut kesesuaian'],['my','mySalam'],['fl','Financial Literacy'],['none','Borak biasa']];
const PLAT=['Threads','Facebook','Instagram','TikTok'];
const LANG=['Bahasa Melayu santai','Bahasa Melayu standard','Campuran BM dan English'];
