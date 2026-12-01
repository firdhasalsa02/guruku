# Sistem Informasi Pengolahan Nilai & E-Rapor Siswa Berbasis Web (SIPENARI)

Aplikasi web modern, responsif, dan siap pakai untuk mengelola data siswa, mata pelajaran, konfigurasi bobot penilaian, pengolahan nilai otomatis (Formatif, STS, SAS), hingga penerbitan dan pencetakan lembar **E-Rapor Digital** resmi sesuai standar kurikulum pendidikan nasional (Kurikulum Merdeka / K13).

---

## 🔐 Sistem Login Multi-Peran (Admin & Siswa)

Aplikasi dilengkapi modul autentikasi dan manajemen hak akses berbasis peran (*Role-Based Access Control*):

| Peran Akun | Kredensial Bawaan (Default) | Hak Akses & Fitur |
| :--- | :--- | :--- |
| **👨‍🏫 Admin / Guru** | **Username:** `admin` atau `guru`<br>**Password:** `admin123` | Akses penuh: Dashboard kelas, Manajemen Data Siswa (CRUD), Pengaturan Bobot & Mapel, Input & Olah Nilai seluruh siswa, Cetak Rapor semua siswa, serta Ekspor & Reset data. |
| **👨‍🎓 Siswa (Portal Rapor)** | **Pilihan:** Pilih Nama / NISN Siswa<br>(Contoh: Ahmad Fauzan - `0061245890`)<br>**Password:** `siswa123` | Akses mandiri & privat: Dashboard statistik pribadi (Rata-rata pribadi, peringkat kelas, mapel tuntas), grafik perbandingan capaian vs KKM, dan melihat/mencetak E-Rapor pribadi tanpa izin mengubah nilai. |

> **⚡ Fitur Login Demo Cepat (1-Klik):** Pada modal login, tersedia tombol pintas demo untuk langsung masuk sebagai Admin atau Siswa tanpa perlu mengetik manual.

---

## 🌟 Fitur Unggulan

1. **Dashboard & Analisis Akademik Dinamis**
   - **Mode Admin:** Menampilkan statistik seluruh kelas (Total Siswa, Total Mapel, Rerata Kelas, Ketuntasan Klasikal) dan grafik rata-rata per mapel.
   - **Mode Siswa:** Menampilkan ringkasan pribadi (Rata-rata Nilai Saya, Peringkat Saya di Kelas, Jumlah Mapel Tuntas) dan grafik nilai pribadi terhadap KKM.
   - Widget papan peringkat siswa berprestasi (*Top Ranking*).

2. **Manajemen Data Siswa (CRUD - Khusus Admin)**
   - Tambah, lihat, ubah, dan hapus data peserta didik (NISN, Nama Lengkap, Jenis Kelamin, Kelas, Tempat/Tanggal Lahir).
   - Fitur pencarian instan berdasarkan Nama atau NISN serta filter per kelas/rombel.

3. **Manajemen Mata Pelajaran & Konfigurasi Bobot Penilaian (Khusus Admin)**
   - Pengaturan fleksibel bobot penilaian:
     $$\text{Nilai Akhir (NA)} = (\text{Tugas/Formatif} \times \%) + (\text{STS/UTS} \times \%) + (\text{SAS/UAS} \times \%)$$
   - Manajemen daftar mata pelajaran (Umum, Peminatan, Muatan Lokal), KKM (Kriteria Ketuntasan Minimal), dan guru pengampu.
   - Tabel interval konversi predikat (A, B, C, D) dan deskripsi capaian pembelajaran.

4. **Input & Pengolahan Nilai Siswa (Live Calculation - Khusus Admin)**
   - Pemilihan mata pelajaran dan kelas yang dinamis.
   - Perhitungan Nilai Akhir (NA), Predikat, dan status (Tuntas / Remedial) secara **otomatis dan real-time** saat guru mengetikkan nilai tanpa perlu reload.
   - Otomatisasi pembuatan deskripsi capaian kompetensi yang dapat disesuaikan secara manual oleh guru pengampu.

5. **Cetak & Preview E-Rapor Resmi (Standar Cetak A4)**
   - Tampilan lembar rapor berformat resmi sekolah:
     - Kop surat instansi / dinas pendidikan.
     - Biodata lengkap peserta didik & semester.
     - Tabel nilai mata pelajaran, KKM, Nilai Akhir, Predikat, dan Deskripsi Capaian Pembelajaran.
     - Nilai kegiatan ekstrakurikuler (Pramuka, PMR, dsb) dan rekapitulasi kehadiran (Sakit, Izin, Alpa).
     - Catatan perkembangan karakter oleh Wali Kelas.
     - Area pengesahan tanda tangan Orang Tua, Kepala Sekolah, dan Wali Kelas.
   - Dilengkapi CSS khusus `@media print` sehingga saat ditekan tombol **"Cetak Dokumen Rapor (PDF)"**, halaman tercetak rapi pada 1 lembar kertas A4 tanpa tombol-tombol antarmuka/sidebar.
   - Pada mode siswa, lembar rapor terkunci secara otomatis hanya untuk siswa yang bersangkutan demi menjaga privasi nilai.

6. **Penyimpanan Lokal & Pencadangan Data**
   - Menggunakan `LocalStorage` browser sehingga data tidak hilang saat halaman di-refresh.
   - Fitur **Cadangkan Data** (Ekspor format JSON) dan tombol **Reset Demo** untuk mengembalikan sampel data awal.

---

## 📁 Struktur Berkas

```text
Pengembangan Aplikasi Pengolahan Nilai dan Rapor Siswa Berbasis Web/
├── index.html       # Berkas utama Single-Page Application (SPA) & Modal Login
├── style.css        # Gaya kustom, animasi, dan aturan cetak (@media print)
├── app.js           # Logika aplikasi, autentikasi multi-role, kalkulasi nilai, dan visualisasi
└── README.md        # Dokumentasi lengkap sistem
```

---

## 🚀 Cara Menjalankan Aplikasi

Aplikasi ini bersifat *client-side* murni berbasis HTML5, CSS3, dan JavaScript standar modern:

1. Buka folder proyek di File Explorer:
   `d:\Pengembangan Aplikasi Pengolahan Nilai dan Rapor Siswa Berbasis Web`
2. Klik ganda pada berkas **`index.html`** untuk langsung membukanya di browser favorit Anda (Google Chrome, Microsoft Edge, Mozilla Firefox, atau Safari).
3. Anda dapat beralih antara akun Admin dan Siswa kapan saja melalui tombol **"Ganti Peran / Login"** di navigasi atas atau menu sidebar.

---

## 🧮 Pedoman Konversi Predikat & Kriteria Ketuntasan

| Rentang Nilai | Predikat | Keterangan Capaian | Status |
| :--- | :---: | :--- | :---: |
| **90 - 100** | **A** | Sangat Baik (Istimewa) | Tuntas |
| **80 - 89** | **B** | Baik (Mencapai Tujuan) | Tuntas |
| **75 - 79** | **C** | Cukup (Perlu Penguatan Latihan) | Tuntas (jika $\ge$ KKM) |
| **< 75** | **D** | Perlu Bimbingan Khusus | Remedial |

---

## 🖨️ Panduan Cetak Rapor ke PDF
1. Buka menu **Cetak E-Rapor** (atau **E-Rapor Saya** jika login sebagai Siswa).
2. Jika login sebagai Admin, pilih nama siswa dari menu *dropdown*. (Jika login sebagai Siswa, rapor pribadi otomatis ditampilkan).
3. Klik tombol hijau **Cetak Dokumen Rapor (PDF)** atau tekan tombol pintas keyboard `Ctrl + P`.
4. Pada jendela pratinjau cetak:
   - Pilih *Destination / Tujuan*: **Save as PDF** (Simpan sebagai PDF).
   - Ukuran Kertas: **A4**.
   - Tata letak: **Portrait**.
   - Centang opsi **Background graphics** agar warna aksen tabel tercetak sempurna.
5. Klik **Save / Simpan**.
