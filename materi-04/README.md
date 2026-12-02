# Materi 04 · CSS layout dan responsif

**Proyek — Galeri proyek mahasiswa.** Buat enam kartu berisi gambar, judul, kategori, dan tautan detail.

- Gunakan Grid untuk galeri dan Flexbox untuk header halaman atau isi kartu. Atur tampilan menjadi satu kolom di bawah 640 px, dua kolom mulai 640 px, dan tiga kolom mulai 1024 px.
- Seragamkan gambar dengan `aspect-ratio` dan `object-fit`. Gunakan `calc()` untuk lebar kontainer dikurangi ruang di sisi kiri dan kanan.
- Gunakan pseudo-element untuk garis aksen dan pseudo-class untuk hover serta fokus keyboard. Gunakan transform dan transition pada interaksi kartu, serta satu animasi masuk dengan `@keyframes`.

**Uji.** Pada lebar 375, 768, dan 1280 px, galeri menampilkan 1, 2, dan 3 kolom. Gambar tidak gepeng, fokus tautan terlihat, dan halaman tidak bergulir horizontal.

## File yang dibuat

index.html, style.css, assets/

## Panduan pengerjaan

1. Tulis enam kartu dan samakan rasio gambar.
2. Atur Grid, Flexbox, breakpoint, dan lebar kontainer.
3. Tambahkan gaya hover, fokus, dan animasi; periksa dengan DevTools dan keyboard.

## Cara menjalankan

Buka `index.html` di browser.

Lihat [contoh output](contoh-output.md) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | 375 px | 1 kolom, enam kartu. | Isi setelah diuji |
| 2 | 768 px | 2 kolom, enam kartu. | Isi setelah diuji |
| 3 | 1280 px | 3 kolom, enam kartu. | Isi setelah diuji |
| 4 | Tekan Tab | fokus jelas pada tautan. | Isi setelah diuji |
| 5 | Arahkan pointer | transisi berjalan, gambar tidak gepeng dan tidak ada scroll horizontal. | Isi setelah diuji |

## Bukti pengumpulan

Simpan bukti aktual di `bukti/tampilan.png`. Catat minimal dua hasil uji aktual di README utama, lalu tautkan ke bukti tersebut.
