SOURCE WEBSITE PURI ASRI 3 - SUKAMANAH

Folder ini adalah website utama untuk localhost dan Hostinger.

Menjalankan localhost
---------------------
Jalankan dari folder utama project:

    cd website
    python -m http.server 5500

Buka http://localhost:5500.

Isi utama
---------
- index.html       halaman portal warga
- base.css         gaya dasar dan layout
- portal.css       tampilan portal
- v2.css/v21.css   fitur dashboard dan galeri
- plus.css         loading intro dan fitur tambahan
- banner.css       hero slider
- base.js sampai v3.js  logika portal dan data demo
- assets/          gambar, logo, font, dan peta lokal
- config.js        titik konfigurasi URL API Apps Script

Data demo bersifat fiktif. Panel admin referensi menggunakan fallback lokal
ketika endpoint server tidak tersedia.

Upload Hostinger
----------------
Upload seluruh isi folder website ke public_html. Jangan upload folder
apps-script ke public_html.
