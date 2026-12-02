# Materi 06 · Tailwind CSS lanjutan

**Proyek — Form pendaftaran bertema terang dan gelap.** Buat form nama, email, pilihan kelas, serta checkbox persetujuan.

- Gunakan `@tailwindcss/forms`. Definisikan minimal dua token warna di `@theme` dan gunakan token tersebut pada komponen.
- Gunakan varian `hover:`, `focus-visible:` pada elemen yang relevan, `invalid:` pada input email, serta `disabled:` pada satu pilihan yang kuotanya penuh. Sediakan pesan bantuan di dekat input email.
- Gunakan `@custom-variant dark` berbasis class dan `dark:` pada latar, teks, dan bidang form. Pengujian boleh dilakukan dengan menambah atau menghapus class `dark` pada elemen `html`. Tombol pengalih tema bersifat opsional.

**Uji.** Kedua tema terbaca, fokus terlihat saat menekan Tab, opsi penuh tidak bisa dipilih, dan email yang salah mendapat gaya invalid.

## File yang dibuat

package.json, package-lock.json, src/index.html, src/input.css

## Panduan pengerjaan

1. Salin pola setup Tailwind dari materi-6, termasuk plugin forms.
2. Buat token warna, susun field, dan terapkan state variants.
3. Definisikan varian dark berbasis class dan uji dengan menambah serta menghapus class dark pada html.

## Cara menjalankan

Dari folder tugas, jalankan `npm ci` lalu `npm start`. Biarkan watcher aktif dan buka `src/index.html` setelah `src/output.css` terbentuk.

Lihat [contoh output](contoh-output.md) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Tanpa class dark | mode terang. | Isi setelah diuji |
| 2 | Dengan class dark | mode gelap pada label, latar, dan input. | Isi setelah diuji |
| 3 | Tekan Tab | ring fokus terlihat. | Isi setelah diuji |
| 4 | Isi andi@ | input email memakai gaya invalid. | Isi setelah diuji |
| 5 | Pilih kelas penuh | pilihan tidak bisa diaktifkan. | Isi setelah diuji |

## Bukti pengumpulan

Simpan bukti aktual di `bukti/tampilan.png`. Catat minimal dua hasil uji aktual di README utama, lalu tautkan ke bukti tersebut.
