# SIS-DAYA SUSILA — Frontend GitHub Pages

## Isi folder
- index.html
- assets/css/style.css
- assets/js/config.js
- assets/js/api.js
- assets/js/app.js

## Cara memasang ke GitHub
1. Buat atau buka repository GitHub untuk website SIS-DAYA SUSILA.
2. Upload `index.html` dan folder `assets` ke direktori utama repository (root).
3. Buka `assets/js/config.js`.
4. Ganti `ISI_URL_WEB_APP_APPS_SCRIPT` dengan URL deployment Web App Google Apps Script.
5. Untuk uji tampilan, biarkan `DEMO_MODE: true`.
6. Setelah backend dan autentikasi benar-benar siap diuji, ubah `DEMO_MODE: false`.
7. Buka Settings > Pages, pilih Deploy from a branch, pilih branch `main` dan folder `/ (root)`, lalu Save.

## Catatan penting
Paket ini adalah kerangka frontend awal. Navigasi dan tampilan dasar sudah tersedia, tetapi beberapa halaman modul masih berupa placeholder. Form input, edit, hapus, tabel data, dan cetak belum diaktifkan. Jangan memasukkan data siswa sungguhan sebelum endpoint backend, autentikasi, hak akses, dan keamanan diuji.

Jangan mengunggah file rahasia, token, password, atau data pribadi siswa ke repository publik.
