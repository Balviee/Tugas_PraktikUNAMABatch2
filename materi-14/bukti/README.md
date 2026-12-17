# Bukti pengerjaan

Simpan bukti aktual peserta sebagai `tampilan.png` di folder ini.

### Materi 14 - React Pengelolaan Data dan State

| No. | Langkah Pengujian                        | Hasil yang Diharapkan                               | Hasil Aktual      |
| --- | ---------------------------------------- | --------------------------------------------------- | ----------------- |
| 1   | Memuat halaman dengan throttling         | Loading terlihat sebelum daftar tampil.             | Isi setelah diuji |
| 2   | Memblokir contacts.json dan mencoba lagi | Error muncul, retry berhasil setelah blokir dibuka. | Isi setelah diuji |
| 3   | Menggunakan fixture kosong               | Pesan Belum ada kontak tampil.                      | Isi setelah diuji |
| 4   | Submit form tidak valid                  | Pesan validasi nama atau email tampil.              | Isi setelah diuji |
| 5   | Tambah dan edit kontak                   | Kontak bertambah dan ID tidak berubah saat edit.    | Isi setelah diuji |
| 6   | Hapus kontak terakhir                    | Pesan daftar kosong tampil.                         | Isi setelah diuji |
| 7   | Mengubah tema                            | Header dan daftar kontak mengikuti tema.            | Isi setelah diuji |

**Bukti Pengujian:**

![Bukti tampilan Materi 14](materi-14/bukti/tampilan.png)

**Catatan:**

- Data awal berasal dari `public/contacts.json`.
- Untuk menguji daftar kosong, isi fixture dengan `[]`.
- Untuk menguji request gagal, blokir request `contacts.json` melalui Chrome DevTools Network request blocking.
- Data tambah, edit, dan hapus hanya tersimpan selama aplikasi aktif.
