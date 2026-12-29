# fendiard.github.io

Website portofolio Fendi Ardana Riadi: https://fendiard.github.io

HTML, CSS, dan JavaScript biasa. Tidak ada proses build dan tidak ada library dari luar.

## Mengubah isi

Semua teks, proyek, keahlian, dan tautan ada di `assets/content.js`. Setiap teks punya versi `id` (Indonesia) dan `en` (English).

| Yang ingin diubah | Bagian di `assets/content.js` |
|---|---|
| Email dan WhatsApp untuk form pesan | `kontak` |
| LinkedIn, Instagram, dan tautan lain | `tautan` |
| Riwayat pendidikan dan kerja | `perjalanan` |
| Keahlian | `keahlian` |
| Proyek | `proyek` |
| Prestasi | `prestasi` |
| Sertifikat | `sertifikat` |
| Teks tombol dan judul | `teks` |

### Menambah proyek

1. Simpan gambar 686 x 1423 piksel sebagai `images/proyek/nama-proyek.webp`.
2. Salin satu entri di `proyek`, lalu isi `id` dengan `nama-proyek`.

### Menambah sertifikat

1. Tutup tanda tangan, NIP, dan kode QR pada gambarnya.
2. Simpan sebagai `images/sertifikat/nama-sertifikat.webp`, sisi terpanjang 1200 piksel.
3. Salin satu entri di `sertifikat`, lalu isi `id` dengan `nama-sertifikat` dan `rasio` dengan lebar dibagi tinggi gambar.

## File lain

| File | Isi |
|---|---|
| `index.html` | Kerangka halaman |
| `style.css` | Tampilan. Warna ada di bagian paling atas |
| `assets/app.js` | Bahasa, warna, filter, dan jendela detail |
| `assets/pemindai.js` | Animasi pemindai sertifikat |
| `assets/robot.js` | Lapangan robot dan kinematika tiga roda omni |
| `head-pompa/` | Kalkulator head pompa, berdiri sendiri: https://fendiard.github.io/head-pompa/ |

## Melihat di komputer sendiri

```
python3 -m http.server 8000
```

Lalu buka http://localhost:8000. Tambahkan `?lang=en` atau `?lang=id` di alamat untuk memilih bahasa.

Font Saira dan Hanken Grotesk memakai lisensi SIL Open Font License. Lisensinya ada di `assets/fonts`.
