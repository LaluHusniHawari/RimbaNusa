# Rimba Nusa

Website statis, mobile-first, untuk etalase wisata alam dan homestay. Tidak membutuhkan framework atau instalasi dependency.

## Menjalankan

Buka `index.html` langsung di browser, atau jalankan server statis dari folder ini:

```sh
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Sebelum publikasi

- Ganti nama, lokasi, foto contoh, deskripsi, harga, dan konten aktivitas/kamar di `app.js` dengan informasi properti yang sudah diverifikasi.
- Ganti `CONFIG.heroVideoUrl` dan `CONFIG.heroVideoCreditUrl` dengan video serta atribusi milik pengelola. Pemutar saat ini memakai video bunga CC0 dari MDN sebagai contoh dan menampilkan kredit serta tautan lisensinya saat video dibuka.
- Nomor WhatsApp pengelola sudah terisi di `CONFIG.whatsappNumber`; ganti jika nomor belum final. Tambahkan alamat email penerima ke `CONFIG.email` jika ingin pemesanan juga tersedia melalui email.
- Hubungkan formulir ke layanan backend/email/newsletter yang dipilih. Versi statis ini menyiapkan teks inquiry untuk WhatsApp dan tidak menyimpan data form ke server.
- Lengkapi kebijakan privasi dan persetujuan cookie sesuai layanan analitik yang diaktifkan.
- Konten testimoni belum ditampilkan; tambahkan hanya kutipan dari tamu nyata setelah mendapat izin.

## Fitur

- Beranda, Tentang, Aktivitas & Destinasi, Homestay, Galeri, Jurnal, FAQ, Kontak, dan halaman detail.
- Filter aktivitas dan kamar tanpa memuat ulang halaman.
- Form booking/inquiry, pesan WhatsApp terisi otomatis, dan fallback email.
- Bahasa Indonesia/Inggris; preferensi disimpan pada browser.
- Galeri dengan lightbox, FAQ accordion, banner cookie, newsletter UI, tautan peta, dan navigasi mobile.
