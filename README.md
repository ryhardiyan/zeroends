# ZERO ENDS — Season 6

Website komunitas Minecraft dengan gaya neobrutalism. Dibuat menggunakan HTML, CSS, dan JavaScript murni; tanpa framework, build step, atau backend.

## Menjalankan

Buka `index.html` langsung di browser, atau jalankan server lokal dari folder ini:

```bash
python3 -m http.server 8080
```

Lalu buka `http://localhost:8080`.

## Struktur

- `index.html`: konten, fitur, koneksi, resource, komunitas, FAQ, dan dialog panduan.
- `styles.css`: tema neobrutalism dan layout responsif.
- `script.js`: navigasi mobile, filter, pemilih edisi, salin clipboard, dialog, dan feedback.
- `assets/island.svg`: ilustrasi voxel lokal, tanpa aset gambar pihak ketiga.
- `assets/favicon.svg`: favicon lokal.

Font Google bersifat opsional: jika tidak tersedia, halaman menggunakan font fallback lokal. Semua ilustrasi tetap tersedia tanpa layanan gambar eksternal.

## Informasi server

Java: `zeroends.aternos.me:47457`

Bedrock: `zeroends.aternos.me`, port `19132`.

Tidak ada angka pemain, statistik komunitas, atau status online palsu. Pengumuman Season 6 mengikuti informasi pemilik. Website tidak melakukan polling atau menyalakan server Aternos.

## Mengubah konten

- Edit narasi, link WhatsApp, dan resource di `index.html`.
- Data koneksi untuk tombol dan panduan juga berada dalam objek `editions` di `script.js`. Sinkronkan dengan teks default dan FAQ di HTML jika IP berubah.
- Warna utama berada dalam variabel `:root` pada `styles.css`.
- Command ImageFrame hanya menyalin awalan `/imageframe create`, bukan command lengkap. Tambahkan nama, URL gambar, dan ukuran sesuai bantuan plugin di server.
- Persyaratan versi Minecraft, client voice chat, dan aturan resmi tidak diasumsikan; pemain diarahkan ke admin.

## Publikasi

Upload seluruh isi folder ke hosting statis seperti GitHub Pages, Cloudflare Pages, Netlify, atau Vercel. Tidak diperlukan instalasi dependency produksi. HTTPS direkomendasikan untuk Clipboard API; tersedia fallback penyalinan untuk browser yang mendukungnya.

## Aksesibilitas

Navigasi keyboard, skip link, indikator fokus, state tombol, feedback `aria-live`, elemen FAQ native, dialog native dengan Escape, reduced motion, dan panduan dasar tanpa JavaScript sudah disertakan.
