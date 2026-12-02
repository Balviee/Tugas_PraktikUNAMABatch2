# Materi 14 · React pengelolaan data dan state

**Proyek — Buku kontak interaktif.** Buat aplikasi yang membaca kontak awal dan mendukung tambah, edit, serta hapus kontak secara lokal.

- Gunakan custom hook `useContacts` untuk memuat data dengan `useEffect` dan `fetch`. Tampilkan loading, error beserta tombol coba lagi, daftar kosong, dan daftar berisi kontak. Sediakan fixture JSON lokal agar bisa didemokan tanpa API publik.
- Render daftar memakai `.map()` dengan ID stabil sebagai `key`. Buat controlled form untuk nama, email, dan kategori. Tampilkan error untuk nama kosong dan email tidak valid. Isi form ketika pengguna memilih edit.
- Gunakan `useReducer` dengan action pemuatan, tambah, edit, dan hapus. Gunakan `useContext` melalui provider untuk tema terang/gelap yang dibaca oleh header dan daftar kontak. Perubahan kontak cukup disimpan selama aplikasi aktif.

**Uji.** Peragakan loading, kegagalan dan retry, respons daftar kosong, submit invalid, penambahan valid, edit tanpa mengubah ID, penghapusan kontak terakhir, dan pengalih tema yang bekerja di kedua komponen.

## File yang dibuat

package.json, package-lock.json, index.html, src/, public/contacts.json

## Panduan pengerjaan

1. Isi fixture kontak dengan ID, nama, email, dan kategori.
2. Modelkan loading, sukses, error dan operasi kontak di reducer.
3. Panggil fetch dari custom hook dan hubungkan retry.
4. Buat controlled form untuk tambah/edit dan provider tema untuk dua komponen.
5. Dokumentasikan cara mengganti fixture menjadi array kosong dan cara mensimulasikan request gagal.

## Cara menjalankan

Dari folder tugas, jalankan `npm ci` lalu `npm run dev`. Buka alamat lokal yang dicetak Vite.

Lihat [contoh output](contoh-output.md) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Network throttling dan reload | loading terlihat. | Isi setelah diuji |
| 2 | Blokir URL contacts.json lalu reload | pesan error; buka blokir dan klik Coba lagi → daftar tampil. | Isi setelah diuji |
| 3 | Ubah fixture menjadi [] dan reload | kondisi kosong muncul. | Isi setelah diuji |
| 4 | Submit nama kosong atau email andi@ | pesan validasi. | Isi setelah diuji |
| 5 | Tambah lalu edit kontak | jumlah tetap saat edit dan ID stabil. | Isi setelah diuji |
| 6 | Hapus kontak terakhir | daftar kosong. | Isi setelah diuji |
| 7 | Ubah tema | header dan daftar mengikuti. | Isi setelah diuji |

## Bukti pengumpulan

Simpan bukti aktual di `bukti/tampilan.png`. Catat minimal dua hasil uji aktual di README utama, lalu tautkan ke bukti tersebut.
