# Whyu's Corner ☁️

Website pribadi Wahyu — versi kode yang sudah dipisah menjadi beberapa file agar lebih mudah dibaca, dirawat, dan diperbarui.

## 1. Gambaran proyek

Proyek ini tetap menggunakan **HTML, CSS, dan JavaScript biasa**. Tidak membutuhkan React, Node.js, npm, bundler, atau proses build.

- `index.html` berisi struktur halaman dan konten.
- `css/style.css` berisi seluruh aturan tampilan.
- `js/` berisi JavaScript yang dipisahkan menurut fitur.
- `assets/` berisi file gambar, sprite chibi, dan backsound.
- Urutan pemanggilan JavaScript di `index.html` sengaja dipertahankan seperti urutan script pada versi HTML tunggal.

Beberapa aset yang sebelumnya tertanam sebagai Base64 sudah dipindahkan menjadi file terpisah di `assets/`. Ini memudahkan mengganti foto, musik, dan sprite tanpa mengedit string Base64 yang panjang.

## 2. Struktur folder

```text
whyu-corner-split/
├── index.html
├── README.md
├── assets/
│   ├── audio/
│   │   └── backsound.mp3
│   ├── chibi/
│   │   ├── sprite-01.webp ... sprite-10.webp
│   └── images/
│       ├── profile.jpg
│       └── minecraft-skin.png
├── assets/
│   ├── audio/
│   │   └── backsound.mp3
│   ├── chibi/
│   │   └── sprite-01.webp ... sprite-10.webp
│   └── images/
│       ├── profile.jpg
│       └── minecraft-skin.png
├── css/
│   └── style.css
└── js/
    ├── core.js
    ├── interactions.js
    ├── ambient-effects.js
    ├── sidebar-shape.js
    ├── intro-typing.js
    ├── about-me.js
    ├── menu-accessibility.js
    ├── glass-navigation.js
    ├── game-corner.js
    └── chibi-companion.js
```

### Fungsi setiap file

| File | Isi / kegunaan |
|---|---|
| `index.html` | Susunan halaman, teks, tombol, section, modal, dan elemen HTML. |
| `css/style.css` | Semua desain: warna, ukuran, layout, glass effect, responsive, dan animasi CSS. |
| `assets/images/profile.jpg` | Foto profil utama di halaman beranda. |
| `assets/images/minecraft-skin.png` | Gambar skin Minecraft di Game Corner. |
| `assets/audio/backsound.mp3` | File musik latar situs. |
| `assets/chibi/` | Sepuluh sprite ekspresi chibi companion. |
| `js/core.js` | Logika inti situs, perpindahan halaman, tema, navigasi, serta pemutar backsound. |
| `js/interactions.js` | Interaksi tambahan, termasuk efek suara klik dan perilaku UI pendukung. |
| `js/ambient-effects.js` | Efek partikel latar seperti orb, kilau, dan kelopak. |
| `js/sidebar-shape.js` | Menggambar bentuk tepi/sidebar kaca agar mengikuti ukuran elemen. |
| `js/intro-typing.js` | Efek mengetik pada bagian perkenalan. |
| `js/about-me.js` | Interaksi khusus bagian profil / THE REAL ME. |
| `js/menu-accessibility.js` | Sinkronisasi label aksesibilitas tombol menu. |
| `js/glass-navigation.js` | Animasi buka-tutup navigasi glass sidebar. |
| `js/game-corner.js` | Kartu, detail, dan popup Game Corner. |
| `js/chibi-companion.js` | Logika chibi companion, ekspresi, dialog, posisi, dan sprite yang tertanam. |

## 3. File mana yang harus diedit?

Gunakan panduan cepat ini sebelum mengubah kode.

| Mau mengubah... | Buka file |
|---|---|
| Tulisan perkenalan, nama, label, link, susunan section | `index.html` |
| Warna biru, putih, dark mode, font, ukuran teks | `css/style.css` |
| Tampilan HP / tablet | `css/style.css` — cari bagian `@media` |
| Glassmorphism, blur, transparansi, bayangan | `css/style.css` |
| Animasi CSS dan transisi visual | `css/style.css` |
| Tema terang/gelap, backsound, navigasi utama | `js/core.js` |
| Suara klik dan interaksi tombol tambahan | `js/interactions.js` |
| Partikel latar | `js/ambient-effects.js` |
| Bentuk sidebar | `js/sidebar-shape.js` |
| Efek teks perkenalan | `js/intro-typing.js` |
| Foto profil utama | `assets/images/profile.jpg` |
| Musik latar | `assets/audio/backsound.mp3` |
| Gambar ekspresi chibi | File di `assets/chibi/` |
| Interaksi profil / THE REAL ME | `js/about-me.js` |
| Animasi menu glass | `js/glass-navigation.js` |
| Daftar game, kartu game, popup game | `js/game-corner.js` |
| Chibi companion, dialog, ekspresi, sprite | `js/chibi-companion.js` |

**Tips:** kalau hanya ingin mengganti teks yang terlihat di halaman, periksa `index.html` terlebih dahulu. Jangan mengubah JavaScript untuk hal yang sebenarnya hanya berupa tulisan HTML.

## 4. Cara menjalankan di komputer

Karena ini situs statis, tidak perlu instalasi package.

1. Ekstrak folder proyek.
2. Buka folder `whyu-corner-split`.
3. Jalankan `index.html` di browser.

Untuk pengujian yang lebih konsisten, gunakan server lokal sederhana:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

Jika perintah Python tidak tersedia, gunakan ekstensi server lokal pada editor kode yang kamu pakai.

## 5. Cara menjalankan di Android

1. Ekstrak ZIP ke folder yang mudah ditemukan.
2. Pastikan `index.html`, folder `css`, dan folder `js` berada dalam satu folder proyek.
3. Buka folder menggunakan editor kode atau aplikasi server lokal yang mendukung website statis.
4. Jalankan melalui alamat server lokal yang diberikan aplikasi.

Jangan memindahkan `index.html` sendirian. Folder `css` dan `js` harus ikut berada di lokasi yang sama.

## 6. Cara update melalui GitHub

1. Buka repository GitHub proyek.
2. Unggah folder dan file dengan struktur yang sama seperti di ZIP.
3. Jika mengganti file yang sudah ada, pastikan nama dan lokasi file tepat.
4. Commit perubahan.
5. Periksa tab **Actions** atau status deployment jika repository terhubung ke layanan hosting.

Saat mengunggah, jangan hanya mengunggah `index.html`. Semua file CSS dan JavaScript yang dirujuk harus ikut diunggah.

## 7. Deployment ke Vercel

Untuk proyek HTML statis ini:

1. Hubungkan repository GitHub ke Vercel.
2. Pilih repository Whyu's Corner.
3. Gunakan root directory proyek.
4. Tidak perlu build command.
5. Biarkan output directory kosong/default untuk static site, kecuali konfigurasi proyek Vercel kamu memang menentukan nilai lain.
6. Deploy.

Setelah repository terhubung, perubahan yang di-commit ke branch produksi akan memicu deployment otomatis sesuai pengaturan Vercel.

Pastikan `index.html` berada di root proyek, bukan di dalam folder tambahan yang tidak dijadikan root directory.

## 8. Aturan penting agar situs tidak rusak

- Jangan menghapus file yang masih dipanggil oleh `index.html`.
- Jangan mengganti nama file tanpa memperbarui alamat pemanggilnya.
- Pertahankan urutan tag `<script>` di bagian bawah `index.html`. Beberapa fitur bergantung pada elemen atau kode yang dimuat lebih dahulu.
- Pertahankan tag kecil di bagian `<head>` yang menambahkan class `js` dan `is-loading`.
- Jangan menaruh tag `<script>` di dalam file JavaScript eksternal.
- Jangan menambahkan tag `<style>` di dalam `style.css`.
- Setelah mengubah satu fitur, uji halaman terkait sebelum mengubah fitur lain.
- Jika mengubah ID elemen di HTML, cari ID yang sama di file JavaScript. Banyak fungsi mengambil elemen berdasarkan ID.
- Aset gambar, sprite, dan musik sekarang berada di `assets/`. Jangan menghapus atau mengganti nama file aset tanpa memperbarui path yang memakainya.

## 9. Troubleshooting

### Halaman tampil tanpa desain
Periksa apakah file `css/style.css` ada dan apakah alamat ini di `index.html` benar:

```html
<link rel="stylesheet" href="css/style.css">
```

### Tombol atau fitur tidak bekerja
Periksa:
- Apakah file JavaScript terkait masih ada?
- Apakah nama file dan path di `index.html` benar?
- Apakah urutan tag script berubah?
- Apakah ID elemen HTML yang dipakai JavaScript masih sama?

### Gambar, musik, atau chibi tidak muncul
Pastikan seluruh folder `assets/` ikut diunggah dan nama file tidak berubah. Path aset ditulis relatif terhadap `index.html`, misalnya `assets/audio/backsound.mp3`.

### Perubahan belum terlihat di website
Pastikan commit sudah masuk ke branch yang digunakan Vercel, deployment sudah selesai, lalu muat ulang halaman. Jika perlu, lakukan hard refresh atau bersihkan cache browser.

### Website gagal dibuka dari file manager
Coba jalankan melalui server lokal. Beberapa browser Android membatasi fitur tertentu saat halaman dibuka langsung menggunakan alamat `file://`.

## 10. Catatan pengembangan berikutnya

Struktur ini mempertahankan kode dan urutan fitur dari file HTML sumber, sambil memindahkan aset Base64 utama ke file terpisah. Pemisahan file membuat update lebih mudah, tetapi tidak otomatis menjamin situs bebas lag. Untuk perubahan besar berikutnya, lakukan bertahap dan uji setiap bagian.

---

**Whyu's Corner ☁️**  
Made with ♡ by Wahyu
