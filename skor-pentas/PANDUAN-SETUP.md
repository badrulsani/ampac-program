# Skor Pentas: Panduan Setup (sekali sahaja, kira-kira 10 minit)

Lebih mudah dibuat di komputer atau laptop.

## 1. Cipta projek
1. Buka **script.google.com**, log masuk dengan akaun Google Abg Badr.
2. Klik **New project**. Namakan projek: `Skor Pentas`.

## 2. Tampal kod
1. Buka link ini dan salin semua teks:
   https://raw.githubusercontent.com/badrulsani/ampac-program/claude/serene-rubin-of5x7h/skor-pentas/apps-script/Code.gs
2. Dalam editor, padam semua isi `Code.gs`, kemudian tampal.
3. Di baris atas, tukar `TUKAR-KUNCI-INI` kepada kunci rahsia Abg Badr sendiri (minimum 8 aksara). Contoh: `const KUNCI_PANEL = 'Pentas@Badr83';`
4. Tekan ikon **Save**.

## 3. Jalankan persediaan
1. Di bar atas editor, pilih fungsi **persediaan**, kemudian tekan **Run**.
2. Google akan minta kebenaran. Klik **Review permissions**, pilih akaun, **Advanced**, **Go to Skor Pentas (unsafe)**, kemudian **Allow**. Ini normal untuk skrip peribadi.
3. Log akan tunjuk "Stor data sedia". Google Sheet bernama *Skor Pentas · Data Penilaian (Abg Badr)* dicipta dalam Drive sebagai sandaran. Abg Badr tak perlu membukanya.

## 4. Deploy sebagai website
1. Klik **Deploy**, kemudian **New deployment**.
2. Ikon gear: pilih **Web app**.
3. *Execute as*: **Me**. *Who has access*: **Anyone**.
4. Klik **Deploy** dan salin **Web app URL**. Inilah website Skor Pentas.

## 5. Cara guna
- **Panel Abg Badr**: buka URL, kemudian **tap logo Abg Badr 5 kali**. Boleh juga tambah `?v=panel` di hujung URL. Masukkan kunci.
- **Jemput fasilitator**: dalam panel, pergi ke tab *Jemput fasilitator*, taip nama program, kemudian **Jana link dan QR**. Kongsi link atau QR kepada fasilitator.
- **Laporan dan slip**: tab *Laporan* atau *Slip peserta*, kemudian **Cetak atau simpan PDF**.

## Nota
- Rekaan halaman dikemas kini secara automatik dari repo (dalam masa 30 minit). Untuk paksa segera, jalankan fungsi `segarkanHalaman` dalam editor.
- Jika `Code.gs` ditukar: **Deploy**, **Manage deployments**, ikon pensel, **Version: New version**, kemudian **Deploy**. URL kekal sama.
- Jika kunci terlupa, buka editor dan lihat baris `KUNCI_PANEL`.
- Jika talian di dewan lemah, borang fasilitator simpan penilaian dalam telefon dan hantar semula secara automatik bila talian pulih.
