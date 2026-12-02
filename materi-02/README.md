# Materi 02 · HTML semantik dan form

**Proyek — Pendaftaran workshop kampus.** Buat halaman informasi dan formulir pendaftaran.

- Gunakan `header`, `nav`, `main`, `section`, dan `footer`. Isi tabel jadwal dengan minimal tiga sesi serta gunakan `caption` dan header kolom.
- Pasang satu audio dan satu video pendek dengan kontrol pemutar, memakai media buatan sendiri atau aset berizin.
- Buat form nama, email, pilihan kelas, pilihan tipe peserta dengan radio, dan checkbox persetujuan. Hubungkan label dengan input dan gunakan validasi bawaan HTML pada isian wajib.
- Gunakan halaman HTML sederhana sebagai tujuan submit dengan metode GET dan data dummy.

**Uji.** Email yang salah atau persetujuan kosong menahan submit. Isian valid membuka halaman tujuan. Audio dan video dapat diputar.

## File yang dibuat

index.html, terima-kasih.html, assets/

## Panduan pengerjaan

1. Isi tabel dengan tiga sesi dan letakkan audio serta video dalam bagian media.
2. Buat form dengan label, atribut name, dan isian wajib.
3. Hubungkan action form ke terima-kasih.html dengan GET dan gunakan data dummy.

## Cara menjalankan

Buka `index.html` di browser.

Lihat [contoh output](contoh-output.md) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Masukkan andi@ | browser menahan submit. | Isi setelah diuji |
| 2 | Isi semua field kecuali persetujuan | submit tertahan. | Isi setelah diuji |
| 3 | Isi data valid | halaman terima kasih terbuka. | Isi setelah diuji |
| 4 | Putar dan jeda kedua media | kontrol berfungsi. | Isi setelah diuji |
| 5 | Periksa tabel | tiga sesi muncul di bawah header yang benar. | Isi setelah diuji |

## Bukti pengumpulan

Simpan bukti aktual di `bukti/tampilan.png`. Catat minimal dua hasil uji aktual di README utama, lalu tautkan ke bukti tersebut.
