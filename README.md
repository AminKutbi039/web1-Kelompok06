# FIXCARE SERVICE — Jasa Servis Laptop dan Komputer

Proyek tugas akhir mata kuliah **Pemrograman Web 1 (TIF1303)** dengan tema 6: layanan atau jasa servis laptop dan komputer. FIXCARE adalah organisasi/layanan fiktif; seluruh nama pelanggan dan data dashboard merupakan ilustrasi.

## Anggota kelompok

`[Muhammad Amin Kutbi]` - `[2510010066]`
`[Angga Kurniawan]` - `[2510010218]`
`[Miracle Yuanita Molek]` - `[2510010013]`

## Peta halaman

| Bagian | Halaman | Isi |
|---|---|---|
| Website publik | `index.html` | Beranda dan galeri ilustrasi |
| Website publik | `tentang.html` | Profil, visi, misi, pelanggan |
| Website publik | `layanan.html` | Jenis Layanan, alur servis, tabel, video dan transkrip |
| Website publik | `kontak.html` | Formulir servis, kalkulasi biaya otomatis berdasarkan jenis layanan, dan validasi |
| Dashboard | `admin/index.html` | Ringkasan, statistik dan grafik SVG |
| Dashboard | `admin/data.html` | Tabel perangkat, pencarian, filter, tambah, detail, hapus |
| Dashboard | `admin/riwayat.html` | Riwayat servis, kode servis, pencarian, filter status perbaikan, rekap estimasi biaya |
| Dashboard | `admin/laporan.html` | Rekap jenis layanan dan catatan laporan |

Website publik dan dashboard saling terhubung melalui navigasi dan tautan kembali.

## Cara menjalankan

1. Ekstrak folder proyek.
2. Buka folder `fixcare-service` di Visual Studio Code.
3. Jalankan `index.html` menggunakan ekstensi Live Server, atau buka file tersebut di browser.
4. Buka dashboard melalui menu **Admin**.
5. Data formulir permintaan servis tersimpan pada `localStorage` dengan kunci `fixcare-registrations` dan ditampilkan pada `admin/riwayat.html`; data hanya tersedia pada browser/perangkat yang sama. Biaya servis pada formulir adalah simulasi: Instalasi software Rp75.000/perangkat, perbaikan hardware mulai Rp150.000/perangkat, dan perawatan perangkat Rp100.000/perangkat. Nominal dapat disesuaikan; website tidak memproses pembayaran sungguhan. Fitur dashboard berjalan di sisi klien. Data perubahan disimpan di `localStorage` bila browser mengizinkan; gunakan tombol tema pada menu Admin Demo untuk mengganti tema.

Dashboard menggunakan Bootstrap 5.3.3 dari CDN sehingga koneksi internet diperlukan untuk memuat Bootstrap. Website publik menggunakan HTML5, CSS3, dan JavaScript tanpa framework.

## Struktur folder

```text
fixcare/
├── index.html
├── tentang.html
├── layanan.html
├── kontak.html
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   ├── img/                 # Ilustrasi SVG buatan untuk proyek
│   └── media/fixcare-intro.mp4
├── admin/
│   ├── index.html
│   ├── riwayat.html
│   ├── data.html
│   ├── laporan.html
│   ├── css/admin.css
│   └── js/                  # admin.js, dashboard.js, data.js
├── docs/
│   ├── logbook.md
│   ├── proposal-catatan.txt
│   └── checklist-pengujian.md
└── README.md
```

## Teknologi dan fitur

- HTML5 semantik, CSS Grid/Flexbox, dua breakpoint responsif, dan JavaScript `addEventListener`.
- Formulir servis dengan label, tipe input sesuai, `required`, pesan validasi, kode servis, dan penyimpanan riwayat lokal.
- Halaman Riwayat Servis pada dashboard dengan ringkasan total permintaan, permintaan menunggu, total estimasi biaya, pencarian, dan filter status.
- Video lokal dengan kontrol pemutar dan transkrip.
- Dashboard Bootstrap 5.3.3: navbar collapse, dropdown, sidebar `offcanvas-lg`, kartu statistik, list group, tabel responsif, pencarian dan filter gabungan, modal Tambah/Detail/Hapus, alert, toast, serta penghitung hasil `aria-live`.
- Modal Detail dan Hapus membaca tombol pemicu melalui `event.relatedTarget`. Teks dinamis ditampilkan menggunakan `textContent`.
- Penyimpanan data demo dengan `localStorage` dan penanganan bila penyimpanan tidak tersedia.
- Grafik SVG disertai deskripsi dan alternatif teks.

## Sumber aset

- Ilustrasi SVG di `assets/img/` dibuat khusus untuk proyek FIXCARE.
- Video `assets/media/fixcare-intro.mp4` dibuat ulang untuk memperkenalkan FIXCARE SERVICE dan alur pemeriksaan, perbaikan, serta perawatan perangkat.
- Font Inter dimuat dari Google Fonts.
- Bootstrap 5.3.3 dimuat dari jsDelivr CDN pada dashboard.

## Sebelum dikumpulkan

- Ganti placeholder nama/NIM anggota.
- Perbarui tanggal kegiatan bila kelompok/dosen menetapkan tanggal lain.
- Uji semua halaman di lebar 375, 768, dan 1280 px.
- Jalankan W3C Markup Validator dan Lighthouse Mobile; masukkan hasil aktual serta tangkapan layar ke laporan. Skor Lighthouse harus diisi berdasarkan hasil pengujian aktual, bukan perkiraan.
- Periksa Console dan alur keyboard di seluruh halaman.
- Isi `docs/logbook.md`, proposal, laporan PDF, pembagian kerja, jumlah commit, refleksi individu, tautan repository, tautan GitHub Pages, dan video presentasi YouTube Unlisted.
- Setiap anggota harus melakukan commit dari akun GitHub masing-masing. Jangan mengklaim commit anggota lain.

## Catatan akademik

Proyek ini adalah antarmuka front-end demonstrasi. Tidak ada server, basis data, autentikasi, atau pengiriman data servis sungguhan. Kode hasil bantuan AI harus dipelajari, diuji, disesuaikan, dan dapat dijelaskan oleh anggota yang mengerjakannya. Cantumkan penggunaan alat bantu AI secara jujur di laporan sesuai instruksi dosen.


### Alur verifikasi servis

- Permintaan Servis baru disimpan dengan status `Menunggu` pada Riwayat Servis.
- Admin dapat mengubah status permintaan dari `Menunggu` menjadi `Diproses`, lalu `Selesai`, atau `Ditolak`.
- Saat status menjadi `Diproses` atau `Selesai`, perangkat otomatis disinkronkan ke halaman Antrean Servis.
- Permintaan yang ditolak tidak dimasukkan ke daftar pengerjaan.
- Sinkronisasi ini menggunakan `localStorage`, sehingga berlaku pada browser/perangkat yang sama dan belum tersambung ke server.

# Link Pengumpulan Tugas Kelompok
- https://youtu.be/BxZcZ_UzX8k?si=U1jlr5IqNxglixKb (YouTube)
- https://aminkutbi039.github.io/web1-Kelompok06/ (GitHub Pages)
- https://github.com/AminKutbi039/web1-Kelompok06 (Repository GitHub)
