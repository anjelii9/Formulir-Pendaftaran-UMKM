# Dokumentasi Pengerjaan Misi Pengembangan Web

## Pendahuluan

Dokumentasi ini berisi proses pengerjaan tiga misi pengembangan web yang diterapkan pada project pendaftaran UMKM berbasis Google Apps Script.

Pengerjaan dilakukan dengan memperbaiki struktur HTML, meningkatkan validasi formulir, dan menyesuaikan tampilan agar responsif pada berbagai ukuran layar.

Dalam prosesnya, saya menggunakan AI sebagai alat bantu untuk menganalisis kode, memberikan saran perbaikan, serta membantu memahami konsep yang diterapkan. Setiap hasil tetap diperiksa dan disesuaikan dengan kebutuhan project.

---

# Misi 1 — Kerangka Halaman (C1)

## Tujuan

Memperbaiki struktur halaman HTML agar lebih terorganisasi dengan menggunakan elemen semantic HTML.

## Proses Pengerjaan

Pemeriksaan dan perbaikan dilakukan pada file:

- `Index.html`
- `Admin.html`

Beberapa elemen semantic yang digunakan:

| Elemen | Fungsi |
|---|---|
| `<header>` | Bagian kepala halaman |
| `<nav>` | Area navigasi |
| `<main>` | Konten utama halaman |
| `<section>` | Mengelompokkan konten berdasarkan bagian |
| `<footer>` | Bagian penutup halaman |

Selain itu, dilakukan perbaikan pada susunan heading agar lebih terstruktur dan mudah dipahami.

## Penggunaan AI

AI digunakan untuk:

1. Membantu memeriksa struktur HTML pada halaman.
2. Memberikan saran penggunaan elemen semantic.
3. Membantu memperbaiki hierarki heading.
4. Menjelaskan perbedaan elemen semantic dengan `<div>`.
5. Membantu mengevaluasi struktur halaman agar lebih mudah dibaca dan dipelihara.

## Hasil Pengerjaan

Struktur halaman diperbaiki agar lebih terorganisasi, memiliki pembagian konten yang jelas, dan lebih mudah dipahami oleh developer maupun browser.

## Bukti Pengerjaan

Simpan screenshot hasil pengerjaan pada folder `dokumentasi/misi-1/`.

**1. Struktur HTML halaman pendaftaran**
 <!-- HALAMAN PENDAFTARAN -->
    <section id="v-daftar" class="hide" aria-labelledby="judulDaftar">

      <section class="glass pad" style="margin-top:0">

        <div id="formBox">

          <h1 id="judulDaftar">Formulir Pendaftaran UMKM</h1>

          <form id="fReg" novalidate autocomplete="off">

            <!-- DATA UMKM -->
            <div class="grid g2">

              <div>
                <label for="pemilik">Nama Pemilik Usaha</label>
                <input
                  type="text"
                  id="pemilik"
                  name="pemilik"
                  maxlength="100"
                  autocomplete="name"
                  required
                >
              </div>

              <div>
                <label for="umkm">Nama UMKM</label>
                <input
                  type="text"
                  id="umkm"
                  name="umkm"
                  maxlength="100"
                  required
                >
              </div>

              <div>
                <label for="jenis">Jenis Usaha</label>
                <select id="jenis" name="jenis" required>
                  <option value="">Pilih jenis usaha</option>
                  <option>Kuliner</option>
                  <option>Fashion</option>
                  <option>Kerajinan</option>
                  <option>Jasa</option>
                  <option>Pertanian</option>
                  <option>Lainnya</option>
                </select>
              </div>

              <div>
                <label for="pj">Nama Penanggung Jawab</label>
                <input
                  type="text"
                  id="pj"
                  name="pj"
                  maxlength="100"
                  required
                >
              </div>

              <div>
                <label for="wa">Nomor WhatsApp</label>
                <input
                  type="tel"
                  id="wa"
                  name="wa"
                  inputmode="tel"
                  autocomplete="tel"
                  placeholder="081234567890"
                  required
                >
              </div>

              <div>
                <label for="email">Email Aktif</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  maxlength="120"
                  autocomplete="email"
                  placeholder="contoh@email.com"
                  required
                >
              </div>

            </div>

            <!-- DESKRIPSI USAHA -->
            <label for="deskripsi">Deskripsi Usaha</label>
            <textarea
              id="deskripsi"
              name="deskripsi"
              maxlength="1000"
              required
              placeholder="Produk, keunggulan, dan lama usaha"
            ></textarea>

            <!-- FASILITAS STAND -->
            <label>Kebutuhan Fasilitas Stand (opsional)</label>

            <div
              class="chk"
              id="fasil"
              role="group"
              aria-label="Pilihan fasilitas stand"
            ></div>

            <!-- HONEYPOT ANTI-SPAM -->
            <input
              type="text"
              name="website"
              tabindex="-1"
              autocomplete="off"
              style="position:absolute;left:-9999px"
              aria-hidden="true"
            >

            <!-- PEMBAYARAN -->
            <section aria-labelledby="judulPembayaran">

              <h2 id="judulPembayaran" style="margin-top:26px">
                Pembayaran
              </h2>

              <div class="pay">
                <div class="mut small">
                  Total yang harus ditransfer
                </div>

                <div class="amt" id="payAmt">-</div>

                <div style="margin-top:8px">
                  <b id="payBank"></b> &middot;
                  <b id="payNo" style="letter-spacing:1px"></b>
                </div>

                <div class="mut small">
                  a.n. <span id="payAn"></span>
                </div>

                <div
                  class="small"
                  id="payNote"
                  style="margin-top:8px"
                ></div>
              </div>

              <!-- UPLOAD BUKTI PEMBAYARAN -->
              <label
                class="drop"
                id="drop"
                for="proof"
                style="margin-top:12px"
              >
                <span id="dropTxt" aria-live="polite">
                  Klik untuk memilih file bukti pembayaran
                </span>

                <input
                  type="file"
                  id="proof"
                  accept="image/jpeg,image/png,application/pdf"
                  aria-label="Unggah bukti pembayaran"
                  required
                >
              </label>

              <p class="mut small" style="margin-top:8px">
                Format JPG, PNG, atau PDF dengan ukuran maksimal 5 MB.
                Pembayaran baru dianggap sah setelah diverifikasi admin.
              </p>

            </section>

            <!-- TOMBOL PENDAFTARAN -->
            <div style="margin-top:20px">
              <button class="btn" id="btnReg" type="submit">
                Kirim Pendaftaran
              </button>
            </div>

          </form>
        </div>

        <!-- HASIL PENDAFTARAN -->
        <section
          id="okBox"
          class="hide"
          style="text-align:center"
          aria-labelledby="judulBerhasil"
        >

          <h2 id="judulBerhasil">Pendaftaran Terkirim</h2>

          <p class="mut">
            Simpan kode ini untuk Cek Status.
            Salinannya juga dikirim ke email Anda.
          </p>

          <div class="code" id="kode" aria-live="polite"></div>

          <p class="small">
            Status:
            <span class="badge b-wait">
              Menunggu Verifikasi Pembayaran
            </span>
          </p>

          <div class="row" style="justify-content:center;margin-top:16px">

            <button
              class="btn ghost sm"
              id="btnCopy"
              type="button"
            >
              Salin Kode
            </button>

            <button class="btn sm" type="button" data-go="status">
              Cek Status
            </button>

          </div>
        </section>

      </section>
    </section>

**2. Struktur HTML halaman admin**

  <!-- 2. DASHBOARD ADMIN                  -->
  <!-- ================================== -->
  <div id="app" class="hide">

    <!-- HEADER DASHBOARD -->
    <header class="glass pad row"
      style="justify-content:space-between;margin-bottom:16px">

      <div>
        <h1 style="font-size:18px;margin:0">
          Dashboard Admin UMKM
        </h1>
        <p class="mut small" id="who" aria-live="polite"></p>
      </div>

      <div class="row">
        <button type="button" class="btn ghost sm" id="btnRef">
          Muat Ulang
        </button>

        <button type="button" class="btn no sm" id="btnOut">
          Keluar
        </button>
      </div>
    </header>


    <!-- NAVIGASI DASHBOARD -->
    <nav class="tabs" id="tabs" aria-label="Navigasi dashboard">

      <button type="button" class="tab on"
        data-t="t1" aria-controls="t1" aria-current="page">
        Pendaftaran
      </button>

      <button type="button" class="tab"
        data-t="t2" aria-controls="t2">
        Event & Pembayaran
      </button>

      <button type="button" class="tab"
        data-t="t3" aria-controls="t3">
        Stand
      </button>

      <button type="button" class="tab"
        data-t="t4" aria-controls="t4">
        Riwayat
      </button>

    </nav>


---

# Misi 2 — Formulir yang Menolong (C4)

## Tujuan

Meningkatkan kualitas formulir agar mudah digunakan, memiliki petunjuk yang jelas, dan mampu memberikan pesan kesalahan ketika pengguna memasukkan data yang tidak sesuai.

## Proses Pengerjaan

Perbaikan dilakukan pada formulir pendaftaran dan bagian administrasi.

Beberapa perubahan yang diterapkan:

- Menambahkan `<label>` pada input agar setiap kolom memiliki keterangan.
- Menyesuaikan tipe input seperti `text`, `tel`, `email`, dan `password`.
- Menghubungkan label dengan input menggunakan atribut `for` dan `id`.
- Menambahkan validasi input wajib.
- Memberikan pesan kesalahan ketika data tidak sesuai.
- Membatasi format dan ukuran file yang diunggah.

Contoh validasi file:

```javascript
function checkFile(file) {
  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'application/pdf'
  ];

  const maxSize = 5 * 1024 * 1024;

  if (!file) {
    return 'File wajib dipilih.';
  }

  if (!allowedTypes.includes(file.type)) {
    return 'Format file tidak didukung.';
  }

  if (file.size > maxSize) {
    return 'Ukuran file maksimal 5 MB.';
  }

  return '';
}
```

Validasi di atas merupakan contoh pemeriksaan pada sisi pengguna. Validasi server juga perlu diterapkan agar pembatasan file tidak hanya bergantung pada browser.

## Penggunaan AI

AI digunakan untuk:

1. Membantu mengevaluasi struktur formulir.
2. Memberikan saran penggunaan label dan tipe input yang sesuai.
3. Membantu membuat validasi input.
4. Memberikan contoh validasi format dan ukuran file.
5. Membantu menyusun pesan kesalahan agar mudah dipahami pengguna.

## Skenario Pengujian

| No. | Pengujian | Hasil yang Diharapkan |
|---|---|---|
| 1 | Input wajib dikosongkan | Muncul pesan kesalahan |
| 2 | Email menggunakan format salah | Email ditolak |
| 3 | Mengunggah format file tidak didukung | File ditolak |
| 4 | Mengunggah file lebih dari 5 MB | File ditolak |
| 5 | Mengisi data dengan benar | Formulir dapat diproses |

## Bukti Pengerjaan

Simpan screenshot hasil pengujian pada folder `dokumentasi/misi-2/`.

**1. Pengujian input kosong**
<img width="926" height="721" alt="image" src="https://github.com/user-attachments/assets/6be42f50-ce27-435e-9a89-861cb5d25eec" />

<img width="557" height="95" alt="image" src="https://github.com/user-attachments/assets/74da43be-3605-42e4-ba0a-dc20ca4b0819" />


**2. Pengujian email tidak valid**

<img width="568" height="77" alt="image" src="https://github.com/user-attachments/assets/bf3e8a0d-1944-48e1-b8bc-92685dc44d53" />
<img width="457" height="137" alt="image" src="https://github.com/user-attachments/assets/7da2c7dc-ad3d-45f9-9c71-bbedee3173c9" />



**3. Pengujian format file tidak diisi**

<img width="902" height="418" alt="image" src="https://github.com/user-attachments/assets/8bffc2ba-bb28-4ba8-9532-decc2f4fb9d4" />

**4. Pengujian formulir berhasil**

<img width="962" height="852" alt="image" src="https://github.com/user-attachments/assets/dc034d3e-0513-495e-af0b-cfb4374931a5" />



# Misi 3 — Enak di HP (C3)

## Tujuan

Menyesuaikan tampilan website agar tetap nyaman digunakan pada perangkat desktop maupun mobile.

## Proses Pengerjaan

Perbaikan dilakukan pada file `Style.html`.

Beberapa aspek yang diperhatikan:

- Menggunakan CSS Grid untuk mengatur susunan elemen.
- Menggunakan Flexbox untuk mengatur navigasi dan komponen.
- Menambahkan media query untuk menyesuaikan ukuran layar.
- Memastikan tombol dan formulir tetap mudah digunakan.
- Mengatur tabel agar tidak merusak lebar halaman pada perangkat kecil.
- Memeriksa jarak, ukuran teks, dan tata letak komponen.

Contoh responsive CSS:

```css
@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
  }

  .row {
    flex-wrap: wrap;
  }

  .scroll {
    overflow-x: auto;
  }

  button {
    max-width: 100%;
  }
}
```

## Penggunaan AI

AI digunakan untuk:

1. Membantu mengevaluasi CSS pada `Style.html`.
2. Memberikan saran penggunaan CSS Grid dan Flexbox.
3. Membantu menyesuaikan tampilan untuk perangkat mobile.
4. Memberikan saran perbaikan navigasi, tabel, formulir, dan tombol.
5. Membantu menemukan kemungkinan masalah tampilan pada ukuran layar berbeda.

## Proses Pengujian

Pengujian dilakukan dengan membandingkan tampilan website pada desktop dan mobile.

Langkah pengujian:

1. Membuka website melalui browser.
2. Menggunakan tampilan desktop sebagai pembanding.
3. Membuka Developer Tools dengan menekan `F12`.
4. Mengaktifkan fitur Toggle Device Toolbar.
5. Memilih ukuran perangkat mobile.
6. Memeriksa navigasi, formulir, tombol, dan tabel.
7. Mengambil screenshot hasil pengujian.

## Hasil yang Diharapkan

Website dapat menyesuaikan ukuran layar sehingga konten tetap terbaca, navigasi tetap nyaman digunakan, dan elemen halaman tidak keluar dari area tampilan.

## Bukti Pengerjaan

Simpan screenshot hasil pengujian pada folder `dokumentasi/misi-3/`.

**1. Tampilan website pada desktop**

<img width="1897" height="846" alt="image" src="https://github.com/user-attachments/assets/02d0f33c-5914-4560-99c9-1a1a89ad9bff" />


**2. Tampilan website pada mobile**

<img width="412" height="772" alt="image" src="https://github.com/user-attachments/assets/6019ed64-90b6-4b75-9e82-58bcaaf248c6" />

---

# Dokumentasi Penggunaan AI

AI digunakan sebagai pendamping dalam proses pengerjaan ketiga misi, bukan sebagai pengganti proses pemeriksaan dan pengujian.

| Misi | Bagian yang Dibantu AI | Bentuk Bantuan |
|---|---|---|
| Misi 1 | Struktur HTML | Analisis semantic HTML dan heading |
| Misi 2 | Formulir | Label, tipe input, dan validasi |
| Misi 3 | CSS | Responsive design, Grid, dan Flexbox |

Setiap saran dari AI diperiksa kembali dan disesuaikan dengan struktur project agar tidak mengganggu fungsi yang sudah tersedia.

# Kesimpulan

Melalui pengerjaan ketiga misi ini, saya mempelajari pentingnya struktur HTML yang baik, validasi formulir yang membantu pengguna, serta tampilan website yang responsif.

Penggunaan AI membantu mempercepat proses analisis dan memberikan referensi perbaikan. Namun, pemeriksaan kode dan pengujian tetap diperlukan untuk memastikan setiap perubahan sesuai dengan kebutuhan project.

---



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

Halaman pengguna dapat dibuka melalui URL Web App, dan halaman admin:

Halaman pengguna
[LINK PENGGUNA](https://script.google.com/https://script.google.com/macros/ys/AKfycbz88UlmoVvk4QKKHY6ogUPxQA10GAiWr8Xc6sAgpo75drbakTBcAfelujvlvddJnSSu/exec).

Halaman Admin
[LINK ADMIN](https://script.google.com/https://script.google.com/macros/ys/AKfycbz88UlmoVvk4QKKHY6ogUPxQA10GAiWr8Xc6sAgpo75drbakTBcAfelujvlvddJnSSu/exec?page=admin).
Akun Demo
Username= admin@email.com
Passworrd= iniadmin123

[LINK VIDIO DOKUMENTASI C4&C3](https://youtu.be/Lpb-tKw8gU0?si=aS8THqrJfl9sDHyj)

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

## Penutup

Sistem Pendaftaran UMKM Event Kampus dibuat untuk membantu proses pendaftaran peserta menjadi lebih praktis, terstruktur, dan efisien. Dengan memanfaatkan Google Apps Script dan layanan Google lainnya, proses pengelolaan pendaftaran, pembayaran, verifikasi, hingga penentuan nomor stand dapat dilakukan melalui satu aplikasi terintegrasi.
