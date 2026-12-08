# Sistem Pendaftaran UMKM Event Kampus

Sistem Pendaftaran UMKM Event Kampus merupakan aplikasi berbasis web yang dibuat menggunakan Google Apps Script untuk memudahkan pelaku UMKM melakukan pendaftaran sebagai peserta bazar atau event kampus. Sistem ini menyediakan formulir pendaftaran online, pembayaran biaya pendaftaran, pengecekan status, serta dashboard admin untuk mengelola data peserta.

Aplikasi ini terintegrasi dengan Google Sheets sebagai database, Google Drive untuk menyimpan bukti pembayaran, dan Gmail untuk mengirimkan notifikasi secara otomatis.

## Fitur Utama

### 1. Halaman Pendaftaran UMKM
<img width="955" height="751" alt="image" src="https://github.com/user-attachments/assets/e8e319bb-c2b0-41cd-9af8-372f5eac8565" />
<img width="958" height="891" alt="image" src="https://github.com/user-attachments/assets/c3e37ba9-ac7d-4914-9431-8a79dc5fff0c" />
<img width="947" height="845" alt="image" src="https://github.com/user-attachments/assets/14fad569-b560-46cc-8077-9d26321cd24c" />
<img width="938" height="737" alt="image" src="https://github.com/user-attachments/assets/84394d3c-d872-4fc6-8cf5-b087e10081f6" />

- Menampilkan informasi event, tanggal, waktu, lokasi, dan biaya pendaftaran.
- Menampilkan rundown acara, persiapan stand, dan peraturan event.
- Menyediakan formulir pendaftaran UMKM.
- Memungkinkan peserta memilih fasilitas stand.
- Menyediakan informasi rekening pembayaran.
- Mengunggah bukti pembayaran dalam format JPG, PNG, atau PDF dengan ukuran maksimal 5 MB.
- Mengirimkan kode pendaftaran setelah formulir berhasil dikirim.

### 2. Pengecekan Status Pendaftaran
<img width="956" height="512" alt="image" src="https://github.com/user-attachments/assets/f34cd181-b95c-413a-9ac7-023c6f1c39ae" />
<img width="960" height="602" alt="image" src="https://github.com/user-attachments/assets/787e078d-e46d-47d8-a1d5-e4469b44fd12" />

- Peserta dapat mengecek status menggunakan kode pendaftaran dan email.
- Menampilkan status pembayaran dan status pendaftaran.
- Menampilkan nomor stand jika pendaftaran disetujui.
- Menampilkan alasan penolakan jika pembayaran atau pendaftaran ditolak.
- Memungkinkan peserta mengunggah ulang bukti pembayaran apabila sebelumnya ditolak.

### 3. Dashboard Admin
<img width="940" height="521" alt="image" src="https://github.com/user-attachments/assets/c7c5f391-de43-4294-8661-bfe920a7a5f9" />
<img width="943" height="691" alt="image" src="https://github.com/user-attachments/assets/c5db232b-d1a7-4454-abb8-76e8291aa311" />

- Login menggunakan email dan password admin yang terdaftar.
- Menampilkan jumlah seluruh pendaftar berdasarkan status.
- Menampilkan daftar pendaftaran UMKM.
- Mencari dan memfilter data berdasarkan nama, kode pendaftaran, email, dan status.
- Melihat detail informasi peserta.
- Melihat bukti pembayaran.
- Menerima atau menolak pembayaran.
- Menyetujui atau menolak pendaftaran UMKM.
- Menentukan nomor stand untuk peserta yang disetujui.
- Mengelola informasi event dan rekening pembayaran.
- Melihat daftar nomor stand yang telah digunakan.
- Melihat riwayat aktivitas admin.

### 4. Notifikasi Email
<img width="746" height="1600" alt="image" src="https://github.com/user-attachments/assets/89a82aed-d220-4d64-8f27-f4b66f79dce3" />

Sistem mengirimkan email otomatis kepada peserta ketika:
- Pendaftaran berhasil dikirim.
- Pembayaran diterima.
- Pembayaran ditolak.
- Pendaftaran disetujui.
- Pendaftaran ditolak.

Email persetujuan juga memuat informasi nomor stand, waktu dan lokasi acara, rundown, persiapan, serta peraturan event.

## Teknologi yang Digunakan

| Teknologi | Fungsi |
|---|---|
| HTML | Membuat struktur halaman website. |
| CSS | Mengatur tampilan dan desain website. |
| JavaScript | Mengatur interaksi dan proses pada halaman. |
| Google Apps Script | Menjalankan logika aplikasi dan menghubungkan layanan Google. |
| Google Sheets | Menyimpan data pendaftaran, admin, pembayaran, event, stand, dan aktivitas. |
| Google Drive | Menyimpan file bukti pembayaran. |
| Gmail / MailApp | Mengirimkan notifikasi email otomatis. |

## Struktur Project

```text
Formulir-Pendaftaran-UMKM/
│
├── Code.gs
├── Admin.gs
├── Mail.gs
├── Index.html
├── Admin.html
├── Style.html
├── Common.html
└── README.md
```

### Penjelasan File

| File | Keterangan |
|---|---|
| `Code.gs` | Mengatur sistem utama, pendaftaran, pengecekan status, pembayaran, autentikasi, dan koneksi database. |
| `Admin.gs` | Mengatur API khusus admin, verifikasi pembayaran, keputusan pendaftaran, pengelolaan event, stand, dan riwayat aktivitas. |
| `Mail.gs` | Mengatur template dan pengiriman email otomatis kepada peserta. |
| `Index.html` | Menampilkan halaman utama, formulir pendaftaran, dan pengecekan status. |
| `Admin.html` | Menampilkan halaman login dan dashboard admin. |
| `Style.html` | Mengatur desain, warna, tata letak, komponen, dan responsivitas website. |
| `Common.html` | Menyediakan fungsi JavaScript umum yang digunakan pada halaman aplikasi. |

## Struktur Database

Database menggunakan Google Sheets dengan enam sheet utama:

| Nama Sheet | Fungsi |
|---|---|
| Pendaftaran | Menyimpan identitas UMKM, informasi pemilik, kontak, fasilitas, dan status pendaftaran. |
| Admin | Menyimpan email admin, nama, password hash, salt, dan status akun. |
| Pembayaran | Menyimpan data bukti pembayaran dan hasil verifikasi. |
| Event | Menyimpan informasi event, biaya, rekening, rundown, dan peraturan. |
| Stand | Menyimpan nomor stand yang telah ditetapkan untuk UMKM. |
| Riwayat Aktivitas | Mencatat aktivitas admin dan perubahan data penting. |

## Alur Kerja Sistem

1. Peserta membuka halaman pendaftaran UMKM.
2. Peserta mengisi formulir dan memilih fasilitas stand jika diperlukan.
3. Peserta melakukan pembayaran sesuai informasi rekening yang tersedia.
4. Peserta mengunggah bukti pembayaran.
5. Sistem menyimpan data pendaftaran ke Google Sheets dan bukti pembayaran ke Google Drive.
6. Sistem membuat kode pendaftaran dan mengirimkannya melalui email.
7. Admin memeriksa bukti pembayaran melalui dashboard.
8. Jika pembayaran diterima, pendaftaran masuk ke tahap keputusan admin.
9. Admin menyetujui atau menolak pendaftaran.
10. Jika disetujui, admin menentukan nomor stand.
11. Sistem mengirimkan hasil keputusan melalui email kepada peserta.

## Struktur HTML Semantik

Dalam pengembangan website ini, elemen HTML digunakan berdasarkan fungsi kontennya agar struktur halaman lebih terorganisasi, mudah dipahami, dan mudah dikembangkan.

### Penerapan Elemen Struktur

- **`<nav>`** digunakan pada halaman pendaftaran untuk menampung navigasi Beranda, Daftar, dan Cek Status agar pengguna dapat berpindah bagian dengan mudah.
- **`<header>`** digunakan pada bagian hero halaman beranda untuk menampilkan judul dan informasi utama event.
- **`<section>`** digunakan untuk mengelompokkan konten berdasarkan fungsi, seperti informasi event, rundown acara, formulir pendaftaran, dan pengecekan status.
- **`<form>`** digunakan untuk mengelompokkan input dan proses pengiriman data pendaftaran maupun pengecekan status.
- **`<ol>` dan `<ul>`** digunakan untuk menampilkan daftar rundown acara, persiapan stand, dan peraturan event.
- **`<h1>` dan `<h2>`** digunakan untuk membentuk hierarki judul dan subjudul.

### Hierarki Heading

Heading disusun berdasarkan tingkat kepentingan informasi. Elemen `<h1>` digunakan sebagai judul utama halaman, sedangkan `<h2>` digunakan untuk judul bagian seperti formulir pendaftaran, pembayaran, rundown acara, dan pengecekan status.

### Alasan Pemilihan Elemen

Elemen semantik dipilih karena memiliki fungsi yang lebih jelas dibandingkan elemen umum seperti `<div>`. Contohnya, `<nav>` lebih sesuai untuk navigasi karena secara khusus menunjukkan bagian yang berisi menu perpindahan halaman. Begitu juga `<header>` untuk bagian pengantar halaman dan `<section>` untuk mengelompokkan konten berdasarkan topik.

Sementara itu, `<div>` tetap digunakan untuk kebutuhan pengelompokan umum dan pengaturan layout yang tidak memiliki makna semantik khusus, seperti wrapper, grid, dan container.

**Catatan pengembangan:** Pada kode saat ini, elemen `<main>` belum digunakan. Elemen tersebut dapat ditambahkan sebagai pembungkus konten utama agar struktur halaman semakin lengkap dan membedakan konten utama dari navigasi maupun footer.

## Tampilan dan Responsivitas

Website menggunakan kombinasi warna navy, krem, dan oranye sebagai identitas visual aplikasi.

Beberapa penerapan desain meliputi:
- Layout menggunakan CSS Grid dan Flexbox.
- Navigasi dengan posisi sticky.
- Formulir dengan validasi input.
- Tabel dashboard dengan fitur pencarian dan filter.
- Modal untuk menampilkan detail pendaftaran.
- Tampilan responsif untuk perangkat dengan ukuran layar berbeda.
- Notifikasi untuk memberikan informasi keberhasilan atau kesalahan proses.

## Cara Instalasi dan Penggunaan

### 1. Persiapan
Pastikan sudah memiliki:
- Akun Google.
- Google Spreadsheet untuk database.
- Google Apps Script.
- Google Drive untuk penyimpanan bukti pembayaran.

### 2. Membuat Project Google Apps Script

1. Buka [Google Apps Script](https://script.google.com/).
2. Buat project baru.
3. Masukkan seluruh file `.gs` dan `.html` sesuai struktur project.
4. Pastikan nama file sesuai dengan pemanggilan fungsi `include()` di dalam kode.

### 3. Mengatur Database

1. Buat Google Spreadsheet baru.
2. Salin ID Spreadsheet.
3. Masukkan ID tersebut ke variabel `SHEET_ID` pada `Code.gs`.
4. Simpan perubahan.

### 4. Menjalankan Setup

1. Pilih fungsi `setup()` pada editor Apps Script.
2. Klik Run.
3. Berikan izin akses yang diminta Google.
4. Sistem akan membuat sheet database yang diperlukan dan folder Google Drive untuk menyimpan bukti pembayaran.
5. Jalankan fungsi `tambahAdmin()` setelah mengatur email, nama, dan password admin pada kode.

Setelah admin berhasil dibuat, hapus password yang ditulis langsung di kode dan simpan perubahan.

### 5. Deploy Website

1. Klik **Deploy** pada Google Apps Script.
2. Pilih **New deployment**.
3. Pilih jenis deployment **Web app**.
4. Atur akses sesuai kebutuhan penggunaan aplikasi.
5. Klik Deploy.
6. Salin URL Web App yang diberikan Google.

Halaman pengguna dapat dibuka melalui URL Web App, sedangkan halaman admin menggunakan parameter:

```text
? page=admin
```

Contoh format URL admin:

```text
https://script.google.com/macros/s/ID_DEPLOYMENT/exec?page=admin
```

## Keamanan Sistem

Beberapa mekanisme keamanan yang diterapkan dalam aplikasi:

- Password admin disimpan dalam bentuk hash SHA-256 dengan salt.
- Login admin dibatasi setelah beberapa kali percobaan gagal.
- Sesi admin menggunakan token dengan masa berlaku terbatas.
- Akses API admin diperiksa menggunakan fungsi autentikasi.
- Bukti pembayaran disimpan di Google Drive dengan akses privat.
- File pembayaran dibatasi pada format JPG, PNG, dan PDF dengan ukuran maksimal 5 MB.
- Input pengguna dibersihkan untuk mengurangi risiko input berbahaya.
- Penggunaan LockService membantu mencegah konflik ketika beberapa proses mengubah data secara bersamaan.


## Pengembangan Selanjutnya

Beberapa pengembangan yang dapat dilakukan:
- Menambahkan fitur ekspor data pendaftar.
- Menambahkan pencarian dan laporan statistik yang lebih lengkap.
- Meningkatkan pengelolaan akun admin.
- Menambahkan dokumentasi API dan pengujian sistem.
- Menyempurnakan struktur HTML semantik, termasuk penggunaan `<main>` pada halaman pengguna dan admin.

## Penutup

Sistem Pendaftaran UMKM Event Kampus dibuat untuk membantu proses pendaftaran peserta menjadi lebih praktis, terstruktur, dan efisien. Dengan memanfaatkan Google Apps Script dan layanan Google lainnya, proses pengelolaan pendaftaran, pembayaran, verifikasi, hingga penentuan nomor stand dapat dilakukan melalui satu aplikasi terintegrasi.
