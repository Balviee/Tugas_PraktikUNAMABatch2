# Materi 07 · JavaScript dasar

**Proyek — Kasir kantin.** Buat program yang dijalankan dengan `node kasir.js` menggunakan data transaksi dummy.

- Simpan minimal lima produk sebagai array object. Gunakan konstanta untuk katalog dan variabel untuk nilai yang berubah. Contoh keranjang berisi roti Rp20.000 dengan kuantitas string `"2"` dan susu Rp15.000 dengan kuantitas `"1"`.
- Konversi kuantitas ke angka. Tolak input kosong, nonangka, pecahan, nol, dan negatif. Gunakan percabangan dan operator logika untuk memberi diskon 10% jika pembeli anggota dan subtotal minimal Rp50.000.
- Gunakan `push` dan `splice` untuk menambah atau menghapus item, `map` untuk menghitung total tiap baris, `filter` untuk menampilkan produk yang tersedia, `reduce` untuk subtotal, serta loop untuk mencetak struk.
- Cetak item, kuantitas, subtotal, diskon, dan total akhir.

**Uji.** Dengan data contoh, subtotal Rp55.000. Anggota membayar Rp49.500 dan nonanggota Rp55.000. Setelah susu dihapus, subtotal dan total menjadi Rp40.000.

## File yang dibuat

kasir.js

## Panduan pengerjaan

1. Definisikan katalog dan keranjang contoh.
2. Validasi kuantitas sebelum menghitung total per baris.
3. Hitung subtotal dengan reduce, terapkan aturan anggota, lalu cetak struk.
4. Ubah data dummy untuk menjalankan skenario di bawah.

## Cara menjalankan

Jalankan `node kasir.js`.

Lihat [contoh output](contoh-output.txt) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Anggota, roti 2 dan susu 1 | subtotal 55000 dan total 49500. | Isi setelah diuji |
| 2 | Nonanggota dengan keranjang sama | total 55000. | Isi setelah diuji |
| 3 | Hapus susu | total 40000 tanpa diskon. | Isi setelah diuji |
| 4 | Coba kosong, abc, 0, -1 dan 1.5 | semua ditolak sebelum dihitung. | Isi setelah diuji |

## Bukti pengumpulan

Simpan bukti aktual di `bukti/output.txt`. Catat minimal dua hasil uji aktual di README utama, lalu tautkan ke bukti tersebut.
