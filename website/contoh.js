"use strict";
// Semua cerita dan transaksi di sini fiktif, tanpa identitas warga.
const pictures = {
  taman: "Kerja bakti di taman", "bulu-tangkis": "Bulu tangkis", sosial: "Berbagi sembako",
  rapat: "Musyawarah warga", senam: "Senam pagi", sehat: "Pemeriksaan kesehatan", bazar: "Bazar warga"
};
const categories = ["Lingkungan","Olahraga","Sosial","Kesehatan","Musyawarah"];
const funds = {kas:"Kas Umum", kematian:"Dana Kematian"};
const types = {masuk:"Pemasukan",keluar:"Pengeluaran"};
const activities = [
  ["kebun", "Kerja Bakti Bersih Lingkungan", "Lingkungan", "2026-12-13", "Taman Blok A", "taman",
   "Hujan semalam menyisakan daun basah di sepanjang jalan setapak Taman Blok A. Minggu pagi, warga datang membawa sapu lidi, sekop kecil, dan beberapa pot tanaman dari rumah.",
   "Kelompok pertama membuka aliran air yang tertutup daun. Di sisi lain taman, warga menggemburkan tanah dan memindahkan tanaman yang terlalu rapat ke petak kosong dekat bangku. Daun yang terkumpul dipisahkan dari plastik dan dimasukkan ke bak kompos.",
   "Menjelang siang, jalan setapak sudah bersih dan air kembali mengalir. Warga yang tinggal dekat taman bergantian menyiram bibit baru selama dua minggu pertama. Pada kerja bakti berikutnya, mereka akan membuka bak kompos untuk melihat hasilnya."],
  ["lapangan", "Turnamen Bulu Tangkis Warga", "Olahraga", "2026-12-06", "Lapangan Utama", "bulu-tangkis",
   "Lapangan Utama ramai sejak jaring pertama dibentangkan. Dalam turnamen persahabatan kali ini, panitia mengundi pasangan ganda saat peserta tiba. Beberapa tetangga yang biasanya hanya berpapasan akhirnya bermain dalam satu tim.",
   "Setiap pasangan mendapat giliran bermain dua kali. Sambil menunggu, peserta bergantian mencatat skor dan menjaga garis. Satu reli panjang di pertandingan terakhir mengundang tepuk tangan dari kedua sisi lapangan.",
   "Setelah pertandingan, para pemain merapikan net dan mengumpulkan kok yang masih layak pakai. Mereka sepakat menyediakan satu sesi latihan khusus pemula agar lebih banyak warga bisa ikut bermain."],
  ["berbagi", "Berbagi Paket Sembako", "Sosial", "2026-11-29", "Balai Warga", "sosial",
   "Beras, minyak goreng, dan bahan pangan lain memenuhi meja panjang di Balai Warga pada Minggu pagi. Warga menata seluruh titipan berdasarkan jenis barang sebelum mulai mengemas paket.",
   "Satu kelompok memeriksa kondisi kemasan dan tanggal kedaluwarsa. Kelompok lain mencocokkan isi setiap tas dengan daftar yang sama. Tas belanja yang dapat dipakai kembali dipilih untuk mengurangi sampah plastik.",
   "Paket dibagikan secara bertahap agar ruang tunggu tetap nyaman. Panitia menutup kegiatan dengan mendata sisa bahan dan mencatat jumlah paket tanpa mencantumkan identitas penerima."],
  ["musyawarah", "Musyawarah Akhir Tahun", "Musyawarah", "2026-11-21", "Pendopo Blok B", "rapat",
   "Tiga lembar denah dibentangkan di meja pendopo. Peserta musyawarah menandai titik yang perlu penerangan tambahan, tempat air sering menggenang, dan lokasi yang cocok untuk menambah bangku.",
   "Warga memprioritaskan pengecekan lampu di tikungan dekat taman. Untuk usulan bangku, pengurus akan mengukur sisa lebar jalur pejalan kaki agar kereta bayi tetap bisa lewat.",
   "Sebelum pertemuan ditutup, tiap kelompok memilih satu tugas untuk ditindaklanjuti. Hasil pengecekan lapangan dan perkiraan biaya akan dibahas pada pertemuan berikutnya."],
  ["senam", "Senam dan Jalan Pagi Bersama", "Olahraga", "2026-11-15", "Taman Komplek", "senam",
   "Musik mengalun dari sisi taman saat barisan peserta mulai terbentuk. Warga mengikuti gerakan pemanasan bersama, lalu memilih antara jalan santai di jalur pendek atau satu putaran penuh mengelilingi taman.",
   "Di sepanjang rute, penunjuk arah kecil dari kertas warna membantu peserta menemukan jalan kembali ke titik kumpul. Beberapa keluarga berhenti sejenak di bawah pohon sambil menunggu kelompok berikutnya.",
   "Acara berakhir dengan sarapan bekal bersama. Peserta membawa pulang wadah masing-masing dan panitia mengumpulkan kembali semua penunjuk arah untuk dipakai pada sesi berikutnya."],
  ["kesehatan", "Pekan Kesehatan Warga", "Kesehatan", "2026-11-08", "Pos Warga", "sehat",
   "Teras Pos Warga disulap menjadi ruang tunggu teduh untuk kegiatan pemeriksaan kesehatan. Kursi disusun menghadap taman, sementara meja pendaftaran dan area pemeriksaan ditempatkan terpisah.",
   "Peserta mengambil nomor antrean dan menunggu giliran pemeriksaan oleh petugas. Relawan membantu mengatur alur kedatangan serta menyiapkan tempat duduk tambahan untuk warga lanjut usia.",
   "Setiap peserta membawa pulang hasil pemeriksaannya sendiri. Catatan kegiatan hanya memuat evaluasi alur antrean dan kebutuhan perlengkapan untuk pertemuan berikutnya."],
  ["bazar", "Bazar Karya dan Kuliner Warga", "Sosial", "2026-10-25", "Plaza Taman", "bazar",
   "Deretan tenda kecil di Plaza Taman menjadi tempat bertemunya para pembuat kue, perajin, dan penggemar tanaman. Sejak pagi, pengunjung sudah mengantre untuk mencicipi jajanan rumahan.",
   "Di salah satu sudut, pengunjung belajar menyemai tanaman dalam pot bekas. Meja panjang di tengah plaza dipakai bersama untuk menikmati makanan dan bertukar resep.",
   "Setelah tenda diturunkan, peserta mengumpulkan sisa kemasan dan membersihkan plaza. Untuk bazar selanjutnya, panitia mencatat usulan menambah tempat cuci tangan di dekat area makan."]
].map(([id,title,category,date,location,image,...paragraphs])=>({id,title,category,date,location,image,body:paragraphs.join("\n\n")}));
const transactions = [
  ["2026-12-13","kas","keluar","Peralatan kerja bakti",275000],
  ["2026-12-06","kas","keluar","Kok dan sewa net",150000],
  ["2026-12-04","kematian","masuk","Iuran dana kematian Desember",480000],
  ["2026-12-01","kas","masuk","Iuran lingkungan Desember",2200000],
  ["2026-11-29","kas","keluar","Tas untuk paket sembako",340000],
  ["2026-11-28","kas","masuk","Sumbangan kegiatan berbagi",900000],
  ["2026-11-17","kematian","keluar","Santunan duka",500000],
  ["2026-11-08","kas","keluar","Perlengkapan pekan kesehatan",215000],
  ["2026-11-05","kematian","masuk","Iuran dana kematian November",480000],
  ["2026-11-01","kas","masuk","Iuran lingkungan November",2100000],
  ["2026-10-25","kas","masuk","Kontribusi bazar warga",750000],
  ["2026-10-21","kas","keluar","Sewa tenda bazar",325000],
  ["2026-10-04","kematian","masuk","Iuran dana kematian Oktober",510000],
  ["2026-10-01","kas","masuk","Iuran lingkungan Oktober",2050000]
].map(([tanggal,dana,jenis,uraian,jumlah],i)=>({id:"trx"+i,tanggal,dana,jenis,uraian,jumlah}));
