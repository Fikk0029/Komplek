# Portal Warga Puri Asri 3

Website komplek Puri Asri 3 - Sukamanah RT 026.

## Struktur

- `website/` — website aktif untuk localhost dan Hostinger.
- `database/` — template database berisi data fiktif.
- `apps-script/` — kode API lama/opsional, tidak diperlukan untuk website lokal.
- `stages/` — contoh tahapan Apps Script.
- `archive/` — backup dan snapshot referensi, tidak ikut GitHub.

## Menjalankan website

```powershell
cd website
python -m http.server 5500
```

Buka `http://localhost:5500`.

## Upload ke Hostinger

Upload **isi folder `website/`** ke `public_html`. Jangan upload `apps-script/`,
`stages/`, atau `archive/` ke `public_html`.

Website saat ini menggunakan data demo lokal dan fallback lokal. Semua data
contoh bersifat fiktif.

## GitHub

Repository GitHub disarankan tetap **Private**. File rahasia seperti `.env`,
`.clasp.json`, `.clasprc.json`, credentials, password, dan token sudah diabaikan
oleh `.gitignore`.
