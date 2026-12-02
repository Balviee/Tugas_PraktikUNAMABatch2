# Materi 05 · Tailwind CSS dasar

**Proyek — Katalog kelas.** Buat hero dan enam kartu kelas, masing-masing berisi judul, deskripsi, durasi, dan tautan ke informasi pendaftaran.

- Gunakan Tailwind CSS v4 dengan proses build seperti contoh `materi-5`. Tautkan CSS hasil build ke HTML.
- Terapkan utility spacing, sizing, typography, background, border, radius, dan shadow. Susun metadata kartu dengan Flexbox dan daftar kelas dengan Grid.
- Buat layout mobile-first dengan satu kolom sebagai default, dua pada `sm`, dan tiga pada `lg`.

**Uji.** Enam kartu muncul pada ketiga lebar layar. Perubahan utility pada HTML tercermin setelah CSS dibangun ulang.

## File yang dibuat

package.json, package-lock.json, src/index.html, src/input.css, assets jika dipakai

## Panduan pengerjaan

1. Gunakan setup Tailwind v4 dari materi-5 dan hubungkan output.css ke HTML.
2. Buat hero serta enam kartu dengan utility spacing, typography, warna dan sizing.
3. Susun metadata kartu dengan Flexbox dan katalog dengan Grid responsif.

## Cara menjalankan

Dari folder tugas, jalankan `npm ci` lalu `npm start`. Biarkan watcher aktif dan buka `src/index.html` setelah `src/output.css` terbentuk.

Lihat [contoh output](contoh-output.md) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | 375 px | 1 kolom. | Isi setelah diuji |
| 2 | 768 px | 2 kolom. | Isi setelah diuji |
| 3 | 1280 px | 3 kolom. | Isi setelah diuji |
| 4 | Ubah utility latar lalu simpan | gaya berubah setelah build mendeteksi perubahan. | Isi setelah diuji |
| 5 | Klik tautan pendaftaran | bagian tujuan tampil. | Isi setelah diuji |

## Bukti pengumpulan

Simpan bukti aktual di `bukti/tampilan.png`. Catat minimal dua hasil uji aktual di README utama, lalu tautkan ke bukti tersebut.
