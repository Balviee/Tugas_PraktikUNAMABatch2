# Materi 08 · Function, scope, hoisting, closure, dan this

**Proyek — Penghitung tiket workshop.** Buat program konsol yang mengelola kuota dua sesi secara independen.

- Gunakan function declaration untuk membuat sesi. Simpan kuota di scope fungsi dan kembalikan method `pesan(jumlah)` serta `lihatSisa()` yang mengakses kuota melalui closure. Tolak jumlah yang bukan bilangan bulat positif atau melebihi sisa kuota.
- Gunakan function expression untuk memvalidasi jumlah dan arrow function untuk memformat ringkasan.
- Simpan nama sesi pada object. Buat method biasa yang menggunakan `this` untuk membaca nama sesi.
- Buat demo hoisting terpisah yang menunjukkan hasil memanggil function declaration sebelum deklarasi, lalu membandingkannya dengan function expression yang disimpan dalam `const`. Tangani error agar demo bisa selesai.

**Uji.** Sesi A berkuota 5 dan sesi B berkuota 3. Setelah memesan 2 tiket A, sisanya 3 untuk A dan 3 untuk B. Pemesanan 4 tiket A ditolak dan sisa tetap 3.

## File yang dibuat

tiket.js

## Panduan pengerjaan

1. Buat fungsi pembentuk sesi dan letakkan kuota dalam scope lokal.
2. Validasi jumlah sebelum mengurangi kuota; panggil sesi sebagai object agar this merujuk sesi yang benar.
3. Letakkan demo hoisting dalam blok terpisah dan tangani ReferenceError.

## Cara menjalankan

Jalankan `node tiket.js`.

Lihat [contoh output](contoh-output.txt) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Buat A=5 dan B=3, pesan 2 tiket A | A=3, B=3. | Isi setelah diuji |
| 2 | Pesan 4 tiket A | ditolak, A tetap 3. | Isi setelah diuji |
| 3 | Pesan 0 atau 1.5 | ditolak. | Isi setelah diuji |
| 4 | Panggil declaration sebelum definisi | berhasil; function expression const → ReferenceError tertangani. | Isi setelah diuji |

## Bukti pengumpulan

Simpan bukti aktual di `bukti/output.txt`. Catat minimal dua hasil uji aktual di README utama, lalu tautkan ke bukti tersebut.
