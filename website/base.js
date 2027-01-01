"use strict";
// Adapted from the supplied portal. Keep public reference material separate from the editable demo.
const paths={home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1z"/>',
  chart:'<path d="M3 3v18h18M7 16v-5m5 5V7m5 9v-7"/>',
  wallet:'<path d="M20 8V4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14v-4M4 8h16v4m-2 0a2 2 0 0 0 0 4h4v-4z"/>',
  heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
  file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8"/>',
  calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h1m3 0h4m-8 4h1m3 0h4"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  trend:'<path d="m2 17 7-7 5 5 8-10m-6 0h6v6"/>',
  split:'<path d="M12 22V14L3 3m0 5V3h5m8 0h5v5m-6 1 6-6"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="1.5"/><path d="m21 15-5-5L5 21"/>',
  box:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V3h8v4m-6 7h4m-2-2v4"/>',
  book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5V20a2 2 0 0 0 2 2h14"/>',
  map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/>',
  archive:'<rect x="3" y="3" width="18" height="5" rx="1"/><path d="M5 8v13h14V8m-10 4h6"/>',
  users:'<circle cx="9" cy="7" r="4"/><path d="M1 21v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2M16 3a4 4 0 0 1 0 8m4 10v-2a4 4 0 0 0-3-4"/>',
  arrow:'<path d="m9 5 7 7-7 7"/>',
  back:'<path d="m15 5-7 7 7 7"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M3 15v6h18v-6"/>',
  help:'<circle cx="12" cy="12" r="10"/><path d="M9 9a3 3 0 0 1 6 0c0 2-3 2-3 4m0 4h.01"/>',
  refresh:'<path d="M20 7v5h-5M4 17v-5h5M6 7a7 7 0 0 1 12-1l2 3M4 15l2 3a7 7 0 0 0 12-1"/>',
  print:'<path d="M6 8V3h12v5M6 17H3V8h18v9h-3M6 13h12v8H6z"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="m9 3-1 3-3 1-2 5 2 5 3 1 1 3h6l1-3 3-1 2-5-2-5-3-1-1-3z"/>',
  search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  whatsapp:'<path d="M21 11.5a9 9 0 0 1-13 8L2 21l1.5-6A9 9 0 1 1 21 11.5z"/><path d="M8 7c0 5 3 8 8 8l1-2-3-1-1 1-2-2 1-1-2-3z"/>',
  shield:'<path d="m12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6zM8 12l3 3 5-6"/>',
  link:'<path d="m10 13 4-4M8 16l-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 1 1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0"/>',
  camera:'<rect x="2" y="6" width="20" height="15" rx="2"/><circle cx="12" cy="13" r="4"/><path d="m7 6 2-3h6l2 3"/>'};
function icon(a,e=22){return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[a]||paths.file}</svg>`}const S={route:"beranda",filters:{},chart:{},slide:0};
const p=a=>String(a??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);
const V=a=>Number.isFinite(Number(a))?"Rp "+Math.round(Number(a)).toLocaleString("id-ID"):"—";
const fa=a=>Number(a||0).toLocaleString("id-ID");
const ke=a=>{const e=new Date(String(a).slice(0,10)+"T12:00:00");return Number.isNaN(e.getTime())?"—":e.toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"})};
function readData(a,e){try{return JSON.parse(localStorage.getItem(a))??e}catch{return e}}
function writeData(a,e){try{return localStorage.setItem(a,JSON.stringify(e)),!0}catch{return!1}}
const info = {
  "program": [
    {
      "id": 1,
      "bidang": "Lingkungan",
      "program": "Kerja Bakti Rutin",
      "uraian": "Membersihkan saluran air dan fasilitas umum setiap Minggu pertama.",
      "status": "Berjalan"
    },
    {
      "id": 2,
      "bidang": "Keamanan",
      "program": "Ronda Malam Warga",
      "uraian": "Jadwal ronda bergilir untuk menjaga keamanan lingkungan.",
      "status": "Berjalan"
    },
    {
      "id": 3,
      "bidang": "Sosial",
      "program": "Dana Sosial & Kepedulian",
      "uraian": "Pendampingan warga sakit dan bantuan untuk keluarga yang membutuhkan.",
      "status": "Berjalan"
    },
    {
      "id": 4,
      "bidang": "Kesehatan",
      "program": "Posyandu & Pemeriksaan Kesehatan",
      "uraian": "Pelayanan kesehatan balita dan lansia bersama kader warga.",
      "status": "Berjalan"
    },
    {
      "id": 5,
      "bidang": "Infrastruktur",
      "program": "Perbaikan Penerangan Jalan",
      "uraian": "Pendataan titik gelap dan penggantian lampu lingkungan.",
      "status": "Direncanakan"
    },
    {
      "id": 6,
      "bidang": "Lingkungan",
      "program": "Bank Sampah Warga",
      "uraian": "Pemilahan sampah dan pengumpulan barang daur ulang.",
      "status": "Direncanakan"
    },
    {
      "id": 7,
      "bidang": "Kegiatan Warga",
      "program": "Peringatan HUT RI ke-81",
      "uraian": "Lomba antarblok dan malam syukuran bersama warga.",
      "status": "Selesai"
    }
  ],
  "rapat": [
    {
      "id": 1,
      "tahun": 2025,
      "rapat": 1,
      "tanggal": "2025-03-02",
      "kategori": "Organisasi",
      "judul": "Pembentukan kepengurusan warga",
      "ringkasan": "Musyawarah awal dan pembagian tanggung jawab pengurus.",
      "dampak": "Terbentuk kepengurusan dan jalur komunikasi warga.",
      "link": ""
    },
    {
      "id": 2,
      "tahun": 2025,
      "rapat": 2,
      "tanggal": "2025-06-08",
      "kategori": "Keuangan",
      "judul": "Kesepakatan iuran dan dana sosial",
      "ringkasan": "Penetapan iuran rutin serta mekanisme laporan keuangan.",
      "dampak": "Laporan kas diterbitkan secara berkala.",
      "link": ""
    },
    {
      "id": 3,
      "tahun": 2026,
      "rapat": 3,
      "tanggal": "2026-02-15",
      "kategori": "Keamanan",
      "judul": "Penguatan ronda dan keamanan lingkungan",
      "ringkasan": "Penyusunan jadwal ronda dan evaluasi penerangan jalan.",
      "dampak": "Jadwal ronda disepakati untuk seluruh blok.",
      "link": ""
    },
    {
      "id": 4,
      "tahun": 2026,
      "rapat": 4,
      "tanggal": "2026-07-12",
      "kategori": "Kegiatan",
      "judul": "Persiapan peringatan 17 Agustus",
      "ringkasan": "Pembentukan panitia, rencana lomba, dan pembahasan anggaran.",
      "dampak": "Panitia dan rencana anggaran disepakati.",
      "link": ""
    },
    {
      "id": 5,
      "tahun": 2026,
      "rapat": 5,
      "tanggal": "2026-09-20",
      "kategori": "Organisasi",
      "judul": "Musyawarah pemekaran RT",
      "ringkasan": "Pembahasan cakupan wilayah dan jumlah KK aktif.",
      "dampak": "Pendataan blok dan simulasi pembagian wilayah dimulai.",
      "link": ""
    }
  ],
  "progres": [
    {
      "id": 1,
      "nama_urusan": "Rencana Pemekaran RT",
      "kategori": "Administrasi",
      "tanggal_mulai": "2026-09-20",
      "status": "Proses",
      "progres_terakhir": "Pendataan rumah dan KK aktif selesai. Pembagian wilayah sedang dimusyawarahkan.",
      "rencana_lanjutan": "Koordinasi dengan RW dan perwakilan masing-masing blok.",
      "rapat_terkait": "Rapat warga ke-5",
      "link_dokumen": ""
    },
    {
      "id": 2,
      "nama_urusan": "Perbaikan Saluran Drainase",
      "kategori": "Infrastruktur",
      "tanggal_mulai": "2026-10-04",
      "status": "Proses",
      "progres_terakhir": "Titik saluran tersumbat sudah didata bersama warga.",
      "rencana_lanjutan": "Kerja bakti dan penyusunan kebutuhan bahan.",
      "rapat_terkait": "Koordinasi pengurus",
      "link_dokumen": ""
    },
    {
      "id": 3,
      "nama_urusan": "Transparansi Laporan Kas",
      "kategori": "Keuangan",
      "tanggal_mulai": "2026-06-01",
      "status": "Selesai",
      "progres_terakhir": "Portal laporan tersedia dan bisa dibuka melalui HP.",
      "rencana_lanjutan": "Pembaruan data kas setiap bulan.",
      "rapat_terkait": "Rapat warga ke-4",
      "link_dokumen": ""
    },
    {
      "id": 4,
      "nama_urusan": "Penambahan Lampu Jalan",
      "kategori": "Infrastruktur",
      "tanggal_mulai": "2026-08-10",
      "status": "Selesai",
      "progres_terakhir": "Lampu tambahan sudah terpasang di tiga titik.",
      "rencana_lanjutan": "Pemantauan kondisi lampu secara berkala.",
      "rapat_terkait": "Rapat warga ke-4",
      "link_dokumen": ""
    }
  ],
  "inventaris": [
    {
      "id": 1,
      "nama": "Kursi lipat",
      "jumlah": 60,
      "kategori": "Perlengkapan Acara",
      "kondisi": "Baik"
    },
    {
      "id": 2,
      "nama": "Meja lipat",
      "jumlah": 8,
      "kategori": "Perlengkapan Acara",
      "kondisi": "Baik"
    },
    {
      "id": 3,
      "nama": "Tenda kegiatan",
      "jumlah": 3,
      "kategori": "Perlengkapan Acara",
      "kondisi": "Baik"
    },
    {
      "id": 4,
      "nama": "Speaker aktif",
      "jumlah": 2,
      "kategori": "Elektronik",
      "kondisi": "Baik"
    },
    {
      "id": 5,
      "nama": "Mikrofon wireless",
      "jumlah": 2,
      "kategori": "Elektronik",
      "kondisi": "Baik"
    },
    {
      "id": 6,
      "nama": "Mesin potong rumput",
      "jumlah": 1,
      "kategori": "Kebersihan",
      "kondisi": "Perawatan"
    },
    {
      "id": 7,
      "nama": "Gerobak sampah",
      "jumlah": 2,
      "kategori": "Kebersihan",
      "kondisi": "Baik"
    },
    {
      "id": 8,
      "nama": "Sekop & cangkul",
      "jumlah": 10,
      "kategori": "Kebersihan",
      "kondisi": "Baik"
    },
    {
      "id": 9,
      "nama": "Rompi petugas ronda",
      "jumlah": 12,
      "kategori": "Keamanan",
      "kondisi": "Baik"
    }
  ]
};
