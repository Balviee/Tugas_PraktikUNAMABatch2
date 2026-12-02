# Materi 11 · DOM dan event

**Proyek — Checklist persiapan workshop.** Buat halaman yang dapat menambah, menandai, dan menghapus item.

- Pilih elemen dengan `querySelector` dan daftarkan event submit melalui `addEventListener`. Cegah reload halaman, trim input, dan tolak judul kosong.
- Buat elemen baru dengan `createElement` dan isi judulnya dengan `textContent`. Gunakan class untuk gaya item selesai dan atribut `aria-pressed` pada tombol yang mengubah status.
- Tampilkan jumlah item aktif dan pesan saat daftar kosong. Perbarui keduanya setelah penambahan, perubahan status, atau penghapusan.

**Uji.** Tambah dua item, tandai satu selesai, tandai kembali aktif, lalu hapus keduanya. Jumlah aktif mengikuti perubahan dan pesan daftar kosong muncul kembali.

## File yang dibuat

index.html, script.js, style.css jika dipakai

## Panduan pengerjaan

1. Susun form, daftar, penghitung, dan pesan kosong.
2. Tangani submit, buat elemen secara dinamis, dan pasang handler pada tombol status serta hapus.
3. Perbarui penghitung dan pesan kosong pada setiap perubahan.

## Cara menjalankan

Buka `index.html` di browser.

Lihat [contoh output](contoh-output.md) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Muat halaman | 0 aktif dan pesan kosong. | Isi setelah diuji |
| 2 | Submit spasi saja | jumlah tetap 0. | Isi setelah diuji |
| 3 | Tambah Siapkan laptop dan Cek proyektor | 2 aktif. | Isi setelah diuji |
| 4 | Tandai satu selesai lalu aktifkan kembali | jumlah 1 lalu 2 dan aria-pressed berubah. | Isi setelah diuji |
| 5 | Hapus keduanya | pesan kosong muncul. | Isi setelah diuji |

## Bukti pengumpulan

Simpan bukti aktual di `bukti/tampilan.png`. Catat minimal dua hasil uji aktual di README utama, lalu tautkan ke bukti tersebut.
