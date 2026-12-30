/* ===== BANK FAKTA =====
   Satu-satunya tempat untuk kemas kini fakta. Sumber: laman rasmi mysalam.com.my.
   Bila syarat 2027 diumumkan: tukar CONFIG.year, CONFIG.checked, teks fakta dan nilai RULES. */
const BASE='https://www.mysalam.com.my/mys/info/?url=';
const CONFIG={
  name:'BENANG', tagline:'Content Studio Krew mySalam', version:'0.1',
  checked:'30 Disember 2026', year:'2026',
  yearNote:'Syarat kelayakan 2027 belum ada di laman rasmi mySalam semasa fakta ini disemak. Semua fakta di sini ialah untuk tahun kelayakan 2026.',
  hotline:'1-300-88-8938', site:'www.mysalam.com.my', key:'benang.mysalam.v1'
};
/* Nilai yang dibenarkan oleh Semak Fakta */
const RULES={daily:50,maxDays:14,yearMax:700,critical:8000,illnesses:50,groups:12,ages:[[18,65],[21,65]],hotline:'1300888938',domain:'mysalam.com.my'};

const FACTS={
  apa:{t:'mySalam ialah skim perlindungan takaful percuma yang disediakan oleh Kerajaan Malaysia untuk golongan B40 yang layak.',s:'faq_soalan-am',g:'Tentang mySalam'},
  urus:{t:'mySalam di bawah Kementerian Kewangan Malaysia melalui Tabung Amanah mySalam, dan diuruskan oleh Great Eastern Takaful Berhad.',s:'intro',g:'Tentang mySalam'},
  syariah:{t:'mySalam ialah skim takaful keluarga yang patuh Syariah.',s:'faq_soalan-am',g:'Tentang mySalam'},
  layak:{t:'Kelayakan 2026 ditentukan berdasarkan penerimaan Sumbangan Tunai Rahmah (STR), berdasarkan data daripada Lembaga Hasil Dalam Negeri (LHDN).',s:'faq_kelayakan',g:'Kelayakan',y:1},
  auto:{t:'Penerima bantuan tunai rakyat yang menepati kriteria umur layak menjadi ahli mySalam secara automatik.',s:'intro',g:'Kelayakan'},
  mohonstr:{t:'Individu bujang yang belum memohon STR digalakkan mendaftar sebagai penerima STR di pejabat LHDN terdekat.',s:'faq_kelayakan',g:'Kelayakan'},
  umur:{t:'Kriteria umur: berkahwin 18 hingga 65 tahun dan pasangan; bujang 21 hingga 65 tahun; OKU 18 hingga 65 tahun. Umur dikira pada 1 Januari tahun berkenaan.',s:'intro',g:'Kelayakan'},
  pasangan:{t:'Penerima STR dan pasangannya dikira sebagai dua Orang yang Dilindungi.',s:'faq_kelayakan',g:'Kelayakan'},
  sms:{t:'Individu yang layak dimaklumkan melalui SMS. Kelayakan juga boleh disemak di laman rasmi www.mysalam.com.my.',s:'faq_lain_lain',g:'Kelayakan'},
  wad:{t:'Manfaat Hospitalisasi ialah RM50 sehari, maksimum 14 hari atau RM700 setahun.',s:'hb',g:'Manfaat Hospitalisasi'},
  malam:{t:'Penerima mesti bermalam sekurang-kurangnya satu malam di wad. Tarikh keluar mesti selepas tarikh masuk. Masuk dan keluar pada hari yang sama tidak dibayar.',s:'faq_tuntutan',g:'Manfaat Hospitalisasi'},
  kira:{t:'Contoh rasmi: masuk wad 1 Januari dan keluar 3 Januari dikira 2 hari, iaitu RM100, tertakluk kepada terma dan syarat.',s:'faq_tuntutan',g:'Manfaat Hospitalisasi'},
  ed:{t:'Bermalam di Unit Kecemasan tidak dikira kerana ia dikategorikan sebagai rawatan pesakit luar.',s:'faq_tuntutan',g:'Manfaat Hospitalisasi'},
  panel:{t:'Manfaat Hospitalisasi hanya untuk hospital kerajaan, hospital universiti dan hospital angkatan tentera yang tersenarai sebagai hospital panel.',s:'faq_tuntutan',g:'Manfaat Hospitalisasi'},
  baharu:{t:'Had Manfaat Hospitalisasi diperbaharui pada setiap tahun perlindungan.',s:'faq_tuntutan',g:'Manfaat Hospitalisasi'},
  kecuali:{t:'Ada senarai pengecualian bagi kedua-dua manfaat. Kelulusan tuntutan tertakluk kepada terma dan syarat.',s:'hb',g:'Manfaat Hospitalisasi'},
  ci:{t:'Manfaat Penyakit Kritikal ialah RM8,000, dibayar sekali seumur hidup.',s:'ci',g:'Manfaat Penyakit Kritikal'},
  ci50:{t:'Senarai mySalam meliputi 50 penyakit kritikal dalam 12 kumpulan. Penyakit mesti menepati definisi yang ditetapkan.',s:'ci',g:'Manfaat Penyakit Kritikal'},
  kanser:{t:'Kanser dilindungi pada keterukan tertentu. Kanser tahap awal tidak dilindungi.',s:'ci-CI-01',g:'Manfaat Penyakit Kritikal'},
  lima:{t:'Lima penyakit ditambah mulai 1 Januari 2025: Penyakit Rheumatoid, Penyakit Kulit Kronik, Penyakit Darah, Penyakit Mental dan Penyakit Jarang Jumpa.',s:'faq_tuntutan',g:'Manfaat Penyakit Kritikal'},
  swastaci:{t:'Jika penyakit kritikal didiagnos di hospital swasta, tuntutan masih boleh dibuat dengan syarat rawatan susulan dibuat di hospital panel dan borang dilengkapkan oleh doktor yang merawat di hospital panel.',s:'faq_tuntutan',g:'Manfaat Penyakit Kritikal'},
  discaj:{t:'Surat discaj mesti ada: nama penuh pesakit, nombor kad pengenalan, tarikh masuk dan keluar wad, diagnosis, serta cop rasmi dan tandatangan doktor.',s:'hb',g:'Cara tuntut'},
  sedia:{t:'Bagi penerima yang mula layak pada 2025 dan seterusnya, penyakit sedia ada sebelum 1 Januari 2025 masih boleh dituntut dengan syarat. Hospitalisasi: masuk wad pada atau selepas 1 Januari 2025. Penyakit kritikal: keadaan itu belum mencapai peringkat teruk seperti dalam definisi sebelum 1 Januari 2025.',s:'faq_tuntutan',g:'Manfaat Penyakit Kritikal'},
  kemas:{t:'Maklumat akaun bank perlu dikemas kini di portal dalam masa 30 hari dari tarikh notifikasi SMS. Jika tidak, tuntutan akan ditarik balik.',s:'faq_bayaran_tuntutan',g:'Cara tuntut'},
  dokumen:{t:'Dokumen tuntutan hospitalisasi: salinan kad pengenalan depan dan belakang, dan surat discaj.',s:'hb',g:'Cara tuntut'},
  borang:{t:'Tuntutan penyakit kritikal perlukan salinan kad pengenalan dan borang Penyakit Kritikal yang dilengkapkan oleh doktor yang merawat. Ada 12 jenis borang, dimuat turun di portal.',s:'faq_tuntutan',g:'Cara tuntut'},
  portal:{t:'Tuntutan dibuat di portal www.mysalam.com.my: log masuk, pilih Tuntutan, Penyerahan Tuntutan, muat naik dokumen dalam format PDF atau JPEG, kemudian Hantar.',s:'faq_tuntutan',g:'Cara tuntut'},
  tempoh:{t:'Anggaran proses ialah 10 hari bekerja selepas dokumen lengkap diterima. Selepas diluluskan, kredit ke akaun mengambil 2 hingga 3 hari bekerja.',s:'faq_bayaran_tuntutan',g:'Cara tuntut'},
  tutup:{t:'Tuntutan bagi tahun kelayakan 2026 dibuka sehingga 30 Jun 2027. Tempoh bagi tahun kelayakan 2025 sudah tamat pada 30 Jun 2026.',s:'faq_kelayakan',g:'Cara tuntut',y:1},
  akaun:{t:'Bayaran hanya dibuat ke akaun bank milik penerima mySalam sendiri. Akaun pasangan atau ahli keluarga akan ditolak. Akaun bersama diterima hanya jika penerima ialah pemegang utama.',s:'faq_bayaran_tuntutan',g:'Cara tuntut'},
  gagal:{t:'Antara sebab bayaran gagal: akaun bukan milik penerima, akaun tidak aktif, atau penerima ialah penama kedua dalam akaun bersama.',s:'faq_bayaran_tuntutan',g:'Cara tuntut'},
  bantu:{t:'Bantuan: talian 1-300-88-8938 (24 jam), e-mel info@mysalam.com.my, atau kios mySalam di hospital.',s:'faq_lain_lain',g:'Bantuan rasmi'},
  kios:{t:'Kios mySalam beroperasi Isnin hingga Jumaat, 9 pagi hingga 5.30 petang. Senarai hospital yang ada kios boleh disemak di laman rasmi.',s:'faq_senarai_hospital',g:'Bantuan rasmi'},
  bw:{t:'Bijak Wang ialah inisiatif pendidikan kewangan mySalam untuk membantu rakyat memahami pengurusan kewangan yang praktikal.',s:'bijakwang',g:'Celik kewangan'},
  bwscam:{t:'RM2.7 bilion ialah jumlah kerugian akibat scam (dipaparkan di laman Bijak Wang mySalam, sumber asal Astro Awani 2025).',s:'bijakwang',g:'Celik kewangan'},
  bwdana:{t:'61% tidak mempunyai dana kecemasan (dipaparkan di laman Bijak Wang mySalam, sumber asal BNM Survey 2024).',s:'bijakwang',g:'Celik kewangan'},
  bwbnpl:{t:'RM121 juta ialah jumlah hutang BNPL belum dibayar (dipaparkan di laman Bijak Wang mySalam, sumber asal BNM FSR25H1).',s:'bijakwang',g:'Celik kewangan'},
  bwbankrap:{t:'18 individu bankrap setiap hari (dipaparkan di laman Bijak Wang mySalam, sumber asal The Star 2025).',s:'bijakwang',g:'Celik kewangan'}
};

const CATS=[['salah','Salah faham'],['manfaat','Manfaat'],['tuntut','Cara tuntut'],['wang','Celik kewangan'],['kisah','Kisah krew']];
/* q = soalan rakyat, p = satu perkara yang audiens mesti faham */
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
 {id:'dana',c:'wang',q:'Gaji cukup-cukup. Macam mana nak ada dana kecemasan?',p:'Mula dengan jumlah kecil yang mampu dan konsisten.',f:['bwdana','bw']},
 {id:'wscam',c:'wang',q:'Macam mana nak kenal mesej scam bantuan?',p:'Berhenti, semak saluran rasmi, jangan kongsi kata laluan atau OTP.',f:['bwscam','bantu']},
 {id:'bnpl',c:'wang',q:'Beli sekarang bayar kemudian. Apa bahayanya?',p:'Ansuran kecil yang banyak tetap jadi hutang besar.',f:['bwbnpl','bw']},
 {id:'bincang',c:'wang',q:'Macam mana nak bincang duit tanpa bergaduh?',p:'Senaraikan komitmen dahulu, jangan mula dengan menyalahkan.',f:['bw']},
 {id:'catat',c:'wang',q:'Duit habis tapi tak tahu ke mana. Nak mula di mana?',p:'Catat belanja tujuh hari sebelum buat bajet.',f:['bw']},
 {id:'hutang',c:'wang',q:'Hutang makin banyak. Apa langkah pertama?',p:'Senaraikan semua hutang dan dapatkan bantuan lebih awal.',f:['bwbankrap','bw']},
 {id:'booth',c:'kisah',q:'Satu soalan di booth yang saya tak boleh lupa',p:'Satu penjelasan yang jelas boleh meringankan beban orang.',f:['apa','bantu'],real:1},
 {id:'kenapa',c:'kisah',q:'Kenapa saya jadi krew mySalam',p:'Kerja ini tentang membantu orang mendapat haknya.',f:['apa'],real:1}
];

const OUTS={
 threads:{n:'Threads: satu posting',d:'Pendek, terus menjawab satu soalan',i:'1'},
 bersiri:{n:'Threads: bersiri',d:'5 posting bersambung',i:'5'},
 balas:{n:'Balas komen',d:'Jawab soalan netizen dengan sopan',i:'↩'},
 talking:{n:'Video head talking',d:'Skrip untuk anda rakam sendiri',i:'▶'},
 motion:{n:'Video motion graphic',d:'Claude bina video animasi',i:'✦'},
 pek:{n:'Pek FB, IG dan TikTok',d:'Satu video, tiga kapsyen berbeza',i:'3'}
};
const AUD=['Pesakit dan keluarga di hospital','Penerima STR','Anak yang uruskan mak ayah','Suami isteri','Belia dan pekerja muda','Masyarakat umum'];
const TONE=['Santai dan mesra','Tenang dan empati','Lucu tapi sopan','Tegas dan jelas'];
const CTA=['Semak kelayakan di www.mysalam.com.my','Datang ke kios mySalam','Kongsi dengan ahli keluarga','Simpan untuk rujukan','Tanya soalan di komen','Tanpa ajakan'];
const LANG=['Bahasa Melayu santai','Bahasa Melayu standard','Campuran BM dan English'];
