# Materi 10 · JavaScript asynchronous

**Proyek — Pencarian pengguna.** Buat program Node.js yang membaca ID dari argumen, misalnya `node pengguna.js 1`, lalu menampilkan nama dan email.

- Buat demo singkat callback dengan `setTimeout` untuk memperlihatkan urutan eksekusi, lalu demo Promise yang menangani resolve dan reject dengan `.then()`, `.catch()`, dan `.finally()`.
- Untuk pencarian, gunakan `async/await`, `fetch`, dan `try/catch/finally`. Gunakan endpoint pengguna yang tersedia di kelas atau mock `fetch` yang meniru status dan payload yang sama.
- Validasi ID sebelum mengirim request. Periksa `response.ok`. Tampilkan pesan berbeda untuk input tidak valid, pengguna tidak ditemukan (404), dan gangguan request. Cetak pesan selesai setelah request berhasil maupun gagal.

**Uji.** Gunakan ID 1 untuk data valid, ID yang tidak tersedia untuk 404, `abc` untuk input salah, dan mock reject atau kondisi offline untuk kegagalan jaringan.

## File yang dibuat

pengguna.js, mock-fetch.js jika dipakai

## Panduan pengerjaan

1. Pisahkan demo callback dan Promise dari alur pencarian utama.
2. Baca argumen ID dan validasi sebagai integer positif.
3. Tentukan endpoint atau mock yang memberi sukses, 404, dan reject.
4. Tangani response.ok dan cetak pesan selesai dari finally.

## Cara menjalankan

Gunakan Node.js 18+ dan jalankan `node pengguna.js 1`. Jika menggunakan mock, dokumentasikan cara memilih mode gagal.

Lihat [contoh output](contoh-output.txt) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | node pengguna.js 1 | nama dan email. | Isi setelah diuji |
| 2 | node pengguna.js 9999 | 404 dan pesan pengguna tidak ditemukan. | Isi setelah diuji |
| 3 | node pengguna.js abc | input ditolak sebelum fetch. | Isi setelah diuji |
| 4 | Jalankan mode gagal mock atau putus jaringan | pesan gangguan dan pesan selesai. | Isi setelah diuji |

## Bukti pengumpulan

Simpan bukti aktual di `bukti/output.txt`. Catat minimal dua hasil uji aktual di README utama, lalu tautkan ke bukti tersebut.
