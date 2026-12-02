# Materi 13 · React hooks dan rendering

**Proyek — Panel pengelola tugas belajar.** Buat daftar tugas yang bisa ditambah, dicari, dan ditandai selesai.

- Gunakan conditional rendering untuk membedakan daftar kosong, hasil pencarian kosong, dan daftar berisi item. Gunakan `useRef` untuk mengembalikan fokus ke input judul setelah tugas ditambahkan.
- Gunakan `useMemo` untuk menghitung hasil filter. Gunakan `useCallback` untuk handler perubahan status yang diteruskan ke komponen baris yang dibungkus `memo`. Pastikan handler memakai data terbaru.
- Buat fitur “Tambah 3 contoh” yang memanggil updater state tiga kali dalam satu event. Gunakan bentuk updater fungsional agar ketiganya masuk dengan ID berbeda dan tugas lama tetap ada.

**Uji.** Satu klik “Tambah 3 contoh” menghasilkan tepat tiga tugas baru. Pencarian cocok tanpa membedakan huruf besar dan kecil. Menandai satu tugas selesai hanya mengubah status tugas tersebut, dan fokus kembali ke input setelah penambahan manual.

## File yang dibuat

package.json, package-lock.json, index.html, src/App.jsx, src/components/

## Panduan pengerjaan

1. Buat state daftar dan input pencarian.
2. Gunakan tiga tampilan bersyarat, lalu memo-kan hasil pencarian.
3. Hubungkan useRef ke input dan gunakan callback stabil untuk tombol status pada baris memo.
4. Panggil updater fungsional tiga kali dan buat ID berbeda sebelum meneruskannya ke updater.

## Cara menjalankan

Dari folder tugas, jalankan `npm ci` lalu `npm run dev`. Buka alamat lokal yang dicetak Vite.

Lihat [contoh output](contoh-output.md) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Daftar baru | pesan belum ada tugas. | Isi setelah diuji |
| 2 | Tambah satu tugas | input kembali fokus. | Isi setelah diuji |
| 3 | Klik Tambah 3 contoh | jumlah menjadi 4 dan tugas pertama tetap ada. | Isi setelah diuji |
| 4 | Cari DOM dan dom | hasil sama. | Isi setelah diuji |
| 5 | Cari teks yang tidak cocok | pesan hasil tidak ditemukan. | Isi setelah diuji |
| 6 | Tandai satu tugas | hanya status baris itu berubah. | Isi setelah diuji |

## Bukti pengumpulan

Simpan bukti aktual di `bukti/tampilan.png`. Catat minimal dua hasil uji aktual di README utama, lalu tautkan ke bukti tersebut.
