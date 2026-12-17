/*
=========================================
MATERI 09 - PROTOTYPE DAN OOP
PROYEK: PEMINJAMAN BUKU
=========================================
*/

// 1. KELAS DASAR
class Buku {
  // Private field: hanya bisa diakses dari dalam class
  #statusDipinjam = false;

  constructor(kode, judul) {
    this.kode = kode;
    this.judul = judul;
  }

  // Private method untuk validasi perubahan status
  #validasiStatus(aksi) {
    if (aksi === "pinjam" && this.#statusDipinjam) {
      return false;
    }

    if (aksi === "kembali" && !this.#statusDipinjam) {
      return false;
    }

    return true;
  }

  // Static method validasi kode buku
  static validasiKode(kode) {
    return /^BK-\d{3}$/.test(kode);
  }

  // Method publik untuk meminjam buku
  pinjam() {
    if (!this.#validasiStatus("pinjam")) {
      console.log(`"${this.judul}" gagal dipinjam: buku sedang dipinjam.`);
      return false;
    }

    this.#statusDipinjam = true;
    console.log(`"${this.judul}" berhasil dipinjam.`);
    return true;
  }

  // Method publik untuk mengembalikan buku
  kembalikan() {
    if (!this.#validasiStatus("kembali")) {
      console.log(`"${this.judul}" gagal dikembalikan: buku belum dipinjam.`);
      return false;
    }

    this.#statusDipinjam = false;
    console.log(`"${this.judul}" berhasil dikembalikan.`);
    return true;
  }

  // Method untuk mendapatkan durasi peminjaman
  getDurasiPinjam() {
    return 7;
  }

  // Method ringkasan
  tampilkanRingkasan() {
    return `${this.kode} | ${this.judul} | Durasi: ${this.getDurasiPinjam()} hari`;
  }
}

// 2. KELAS TURUNAN BUKU FISIK
class BukuFisik extends Buku {
  constructor(kode, judul) {
    super(kode, judul);
  }

  // Override method durasi
  getDurasiPinjam() {
    return 7;
  }
}

// 3. KELAS TURUNAN BUKU DIGITAL
class BukuDigital extends Buku {
  constructor(kode, judul) {
    super(kode, judul);
  }

  // Override method durasi
  getDurasiPinjam() {
    return 3;
  }
}

// =========================================
// 4. PROGRAM UTAMA
// =========================================

console.log("========== SISTEM PERPUSTAKAAN ==========");

// Membuat instance buku
const buku1 = new BukuFisik("BK-001", "Pemrograman JavaScript");
const buku2 = new BukuFisik("BK-002", "Dasar HTML dan CSS");
const buku3 = new BukuDigital("BK-003", "Belajar React");

// Memasukkan kedua jenis buku ke dalam satu array
const daftarBuku = [buku1, buku2, buku3];

// 5. VALIDASI KODE BUKU
console.log("\n========== VALIDASI KODE ==========");

console.log("BK-001:", Buku.validasiKode("BK-001") ? "Valid" : "Ditolak");

console.log("ABC:", Buku.validasiKode("ABC") ? "Valid" : "Ditolak");

// 6. MENAMPILKAN RINGKASAN DENGAN METHOD YANG SAMA
console.log("\n========== DAFTAR BUKU ==========");

daftarBuku.forEach((buku) => {
  console.log(buku.tampilkanRingkasan());
});

// 7. PENGUJIAN PENGEMBALIAN BUKU YANG BELUM DIPINJAM
console.log("\n========== UJI PENGEMBALIAN ==========");

buku1.kembalikan();

// 8. PENGUJIAN PEMINJAMAN GANDA
console.log("\n========== UJI PEMINJAMAN ==========");

buku1.pinjam();
buku1.pinjam();

// 9. PENGUJIAN PENGEMBALIAN DAN PINJAM ULANG
console.log("\n========== UJI PENGEMBALIAN DAN PINJAM ULANG ==========");

buku1.kembalikan();
buku1.pinjam();

// 10. DEMONSTRASI PROTOTYPE
console.log("\n========== UJI PROTOTYPE ==========");

const bukuFisikLain = new BukuFisik("BK-004", "Algoritma Dasar");

console.log(
  "Method pinjam buku1 dan bukuFisikLain memiliki referensi sama:",
  buku1.pinjam === bukuFisikLain.pinjam,
);

console.log(
  "Method pinjam berasal dari prototype:",
  Object.getPrototypeOf(buku1).hasOwnProperty("pinjam"),
);

console.log("\n========== PROGRAM SELESAI ==========");
