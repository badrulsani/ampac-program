# Panduan pasang Portal S.A.Y.A.N.G.

## A. Naikkan portal (cPanel)
1. Buka File Manager, masuk ke `public_html` bagi akademiampac.com.
2. Muat naik `sayang.zip` dan tekan Extract. Folder `sayang` akan muncul.
3. Buka `https://akademiampac.com/sayang/`.

Pada tahap ini ujian, laporan, kad, padanan kod dan QR sudah berfungsi.

## B. Aktifkan graf dewan secara langsung (Google Sheet)
1. Cipta satu Google Sheet baharu, contohnya "SAYANG Skor".
2. Extensions > Apps Script. Padam kod sedia ada dan tampal isi `Code.gs`. Simpan.
3. Project Settings > Script Properties > Add. Nama: `KUNCI`. Nilai: kunci rahsia pilihan sendiri.
4. Deploy > New deployment > Web app. Execute as: **Me**. Who has access: **Anyone**. Benarkan akses.
5. Salin pautan yang berakhir dengan `/exec`.
6. Dalam cPanel, edit `sayang/config.js` dan tampal pautan itu: `API: "https://script.google.com/.../exec"`.

Bila `Code.gs` diubah kemudian hari: Deploy > Manage deployments > Edit > **New version**.

## C. Guna dalam program
1. Panel fasilitator: `https://akademiampac.com/sayang/#fasilitator`
2. Pilih edisi dan tulis kod program baharu, contohnya `KELUARGA2712`. Paparkan QR.
3. Peserta imbas QR dan jawab. Skor masuk ke graf secara automatik, tanpa nama. Hal ini dinyatakan dalam kotak persetujuan sebelum ujian bermula. Yang masuk tanpa QR atau kod program tidak dikira.
4. Isi kunci dan tekan Muat graf. Graf keluar selepas 5 orang menjawab.
5. Tanpa Google Sheet: kumpul kod peserta (SYG...) dan tampal di panel.

## D. Ubah ayat atau soalan
Semua soalan, skrip dan pelan berada dalam `sayang/data.js`.
