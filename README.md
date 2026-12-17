# Template Pengumpulan Praktik UNAMA Batch 2

Nama: [Muhammad Iqbal]

NIM: [8020230010]

Kelas: [isi kelas]

Buka README di folder materi, kerjakan source sesuai brief, lalu bandingkan hasil dengan contoh output. Folder bukti diisi setelah menjalankan pengujian.

| Folder    | Materi                                       | Panduan                            |
| --------- | -------------------------------------------- | ---------------------------------- |
| materi-01 | HTML dasar                                   | [Buka README](materi-01/README.md) |
| materi-02 | HTML semantik dan form                       | [Buka README](materi-02/README.md) |
| materi-03 | CSS dasar                                    | [Buka README](materi-03/README.md) |
| materi-04 | CSS layout dan responsif                     | [Buka README](materi-04/README.md) |
| materi-05 | Tailwind CSS dasar                           | [Buka README](materi-05/README.md) |
| materi-06 | Tailwind CSS lanjutan                        | [Buka README](materi-06/README.md) |
| materi-07 | JavaScript dasar                             | [Buka README](materi-07/README.md) |
| materi-08 | Function, scope, hoisting, closure, dan this | [Buka README](materi-08/README.md) |
| materi-09 | Prototype dan OOP                            | [Buka README](materi-09/README.md) |
| materi-10 | JavaScript asynchronous                      | [Buka README](materi-10/README.md) |
| materi-11 | DOM dan event                                | [Buka README](materi-11/README.md) |
| materi-12 | React dasar dan lifecycle                    | [Buka README](materi-12/README.md) |
| materi-13 | React hooks dan rendering                    | [Buka README](materi-13/README.md) |
| materi-14 | React pengelolaan data dan state             | [Buka README](materi-14/README.md) |

## Pengumpulan

Kumpulkan **satu repositori Git atau satu file ZIP** berisi 14 folder tugas. Gunakan nama `unama-batch-2-nim-nama`, misalnya `unama-batch-2-23100123-andi`.

### Struktur project

```text
unama-batch-2-nim-nama/
├── README.md
├── .gitignore
├── materi-01/        # HTML — Profil mahasiswa
├── materi-02/        # HTML — Pendaftaran workshop
├── materi-03/        # CSS — Kartu profil mentor
├── materi-04/        # CSS — Galeri proyek responsif
├── materi-05/        # Tailwind — Katalog kelas
├── materi-06/        # Tailwind — Form terang/gelap
├── materi-07/        # JavaScript — Kasir kantin
├── materi-08/        # JavaScript — Penghitung tiket
├── materi-09/        # JavaScript — Peminjaman buku
├── materi-10/        # JavaScript — Pencarian pengguna
├── materi-11/        # DOM — Checklist workshop
├── materi-12/        # React — Panel sesi belajar
├── materi-13/        # React — Pengelola tugas
└── materi-14/        # React — Buku kontak
```

### Isi tiap folder

| Folder                  | File yang dikumpulkan                                                                                                                     | Cara menjalankan                                                                                      |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `materi-01`–`materi-04` | `index.html`, halaman HTML pendukung, stylesheet untuk tugas CSS, serta aset yang dipakai                                                 | Buka `index.html` di browser                                                                          |
| `materi-05`–`materi-06` | `package.json`, `package-lock.json`, `src/index.html`, `src/input.css`, dan aset yang dipakai                                             | Jalankan `npm ci` lalu `npm start` dari folder tugas. Setelah CSS terbentuk, buka `src/index.html`    |
| `materi-07`–`materi-10` | File JavaScript utama dan file data atau mock jika dipakai                                                                                | Jalankan `node <nama-file>.js`. Untuk materi 10, sertakan contoh argumen seperti `node pengguna.js 1` |
| `materi-11`             | `index.html`, `script.js`, dan CSS jika dipakai                                                                                           | Buka `index.html` di browser                                                                          |
| `materi-12`–`materi-14` | `package.json`, `package-lock.json`, `index.html`, `src/`, dan konfigurasi Vite jika dipakai. Sertakan fixture JSON lokal untuk materi 14 | Jalankan `npm ci` lalu `npm run dev` dari folder tugas                                                |

Simpan satu tangkapan layar di `bukti/tampilan.png` untuk setiap tugas antarmuka dan satu contoh keluaran di `bukti/output.txt` untuk setiap tugas konsol. Tambahkan `node_modules/` dan `dist/` ke `.gitignore`. Jika mengumpulkan ZIP, keluarkan kedua folder tersebut dari arsip.

### Isi README.md utama

Cantumkan **nama, NIM, dan kelas**. Buat satu bagian untuk setiap tugas yang berisi cara menjalankan, minimal dua skenario uji dengan hasil aktual, dan tautan relatif ke bukti. Untuk materi 10 dan 14, sertakan langkah untuk mengulang kondisi fetch berhasil dan gagal.

Contoh entri pengumpulan.

```markdown
## Materi 07 — Kasir Kantin

Masuk ke folder `materi-07` dan jalankan `node kasir.js`.

| Skenario uji                                | Hasil aktual                      |
| ------------------------------------------- | --------------------------------- |
| Pembeli anggota dengan subtotal Rp55.000    | Diskon Rp5.500 dan total Rp49.500 |
| Pembeli nonanggota dengan subtotal Rp55.000 | Total Rp55.000                    |

[Bukti output](materi-07/bukti/output.txt)
```

## Rubrik per tugas

| Aspek                            | Bobot | Yang diperiksa                                                             |
| -------------------------------- | ----: | -------------------------------------------------------------------------- |
| Kelengkapan dan hasil            |   40% | Fitur wajib berjalan dan hasil sesuai brief                                |
| Penerapan konsep materi          |   30% | Konsep pertemuan terlihat jelas di source                                  |
| Pengujian dan ketepatan perilaku |   20% | Skenario utama teruji, termasuk input salah atau state kosong jika relevan |
| Kerapian dan cara menjalankan    |   10% | Struktur, penamaan, dan README mudah diikuti                               |
