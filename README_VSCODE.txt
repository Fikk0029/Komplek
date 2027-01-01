PAKET VS CODE - GOOGLE APPS SCRIPT
Puri Asri 3 - Sukamanah RT 026

Tujuan
------
Paket ini membuat kode Apps Script bisa diedit dari VS Code. Penghubungnya
adalah clasp, yaitu command-line interface resmi untuk mengelola project
Google Apps Script dari komputer.

Isi folder
----------
apps-script/Code.gs          Kode gabungan API publik dan admin.
apps-script/appsscript.json  Manifest Apps Script.
stages/                      Kode bertahap untuk debugging awal.
website/                     Contoh fungsi JavaScript website.
.clasp.json.example          Template koneksi ke Script ID.
.claspignore                Daftar file lokal yang tidak dikirim ke Google.
package.json                Shortcut command VS Code.

SOURCE WEBSITE
--------------
Folder website/ berisi source website mandiri:
- index.html: shell portal warga.
- base.css, portal.css, v2.css, v21.css, plus.css, v3.css, banner.css: tema,
  layout, dashboard, galeri, loading, dan responsive mobile.
- base.js, portal.js, v2.js, v21.js, plus.js, v3.js, banner.js: fitur portal,
  data demo, artikel, chart, admin demo, dan localStorage.
- config.js: tempat URL Apps Script /exec.
- README_WEBSITE.txt: cara menjalankan di localhost dan Hostinger.

Jalankan website di localhost:

   cd website
   python -m http.server 5500

Kemudian buka http://localhost:5500.

PERSIAPAN DI KOMPUTER
---------------------
1. Install Node.js versi LTS terbaru (clasp saat ini membutuhkan Node.js 20+).
2. Buka VS Code.
3. Buka folder Puri_Asri_3_VSCode.
4. Buka Terminal -> New Terminal.
5. Jalankan:

   npm install -g @google/clasp

6. Cek instalasi:

   clasp --version

7. Login ke akun Google yang memiliki Google Sheet/Apps Script:

   clasp login

Browser Google akan terbuka. Pilih akun Gmail yang benar.

AKTIFKAN IZIN CLASP
-------------------
Jika muncul pesan Apps Script API belum aktif:
1. Buka https://script.google.com/home/usersettings
2. Aktifkan Google Apps Script API.
3. Jalankan kembali clasp login.

PILIHAN A - SAMBUNGKAN PROJECT APPS SCRIPT YANG SUDAH ADA
---------------------------------------------------------
Gunakan ini jika project Apps Script sudah dibuat di Google Sheet.

1. Buka Apps Script project.
2. Klik Project Settings.
3. Di bagian IDs, copy Script ID.
4. Buat salinan .clasp.json.example menjadi .clasp.json.
5. Buka .clasp.json dan isi:

   {
     "scriptId": "SCRIPT_ID_KAMU",
     "rootDir": "apps-script"
   }

6. Di terminal VS Code jalankan:

   clasp pull

Perintah ini mengambil file project online ke folder apps-script.

7. Edit apps-script/Code.gs di VS Code.
8. Kirim perubahan ke Apps Script:

   clasp push

9. Buka project online jika perlu:

   clasp open-script

PILIHAN B - BUAT PROJECT TERIKAT KE GOOGLE SHEET DARI VS CODE
-------------------------------------------------------------
Gunakan ini jika belum ada project Apps Script sama sekali.

1. Ambil ID Google Sheet dari URL:
   https://docs.google.com/spreadsheets/d/ID_SHEET/edit

2. Di terminal VS Code, dari folder utama, jalankan:

   clasp create --title "API Puri Asri 3 Sukamanah" --type sheets --parentId ID_SHEET

3. Clasp akan membuat .clasp.json dan appsscript.json.
4. Jika file Code.gs baru dibuat, ganti isinya dengan apps-script/Code.gs.
5. Jika project dibuat di folder utama, pastikan .clasp.json memiliki:

   {
     "scriptId": "SCRIPT_ID_HASIL_CREATE",
     "rootDir": "apps-script"
   }

6. Jalankan:

   clasp push

JANGAN PUSH SEMUA STAGE SEKALIGUS
---------------------------------
Folder stages berisi contoh kode bertahap. Jangan copy 01, 02, dan 03
bersamaan ke Apps Script karena semuanya punya function doGet yang berbeda.
Untuk project VS Code, hanya apps-script/Code.gs yang dikirim melalui clasp.

ALUR EDIT HARIAN
----------------
1. Buka folder di VS Code.
2. Edit apps-script/Code.gs.
3. Simpan Ctrl+S.
4. Jalankan clasp push.
5. Di Apps Script, buat New version/deployment jika URL Web App belum memakai
   versi terbaru.
6. Tes URL /exec?action=health.

SHORTCUT TERMINAL
-----------------
npm run pull       mengambil versi online ke lokal.
npm run push       mengirim versi lokal ke online.
npm run open       membuka Apps Script di browser.
npm run deploy     membuat version baru dengan clasp.

KEAMANAN
--------
- Jangan upload .clasp.json ke GitHub karena berisi Script ID project.
- Jangan upload file kredensial clasp atau .clasprc.json.
- API token di Code.gs hanya untuk prototype.
- Jangan commit data warga, token, password, atau OTP.
- Buat backup Google Sheet sebelum push perubahan besar.

Catatan
-------
VS Code tidak login langsung ke Gmail pengguna. Clasp membuka proses login Google
sekali, lalu menyimpan otorisasi lokal di komputer. Jika pindah komputer, login
clasp perlu diulang.
