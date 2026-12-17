/*
=========================================
MATERI 08 - FUNCTION, SCOPE, HOISTING,
CLOSURE, DAN THIS
PROYEK: PENGHITUNG TIKET WORKSHOP
=========================================
*/

// 1. FUNCTION EXPRESSION UNTUK VALIDASI JUMLAH
const validasiJumlah = function (jumlah) {
  return Number.isInteger(jumlah) && jumlah > 0;
};

// 2. FUNCTION DECLARATION UNTUK MEMBUAT SESI
function buatSesi(namaSesi, kuotaAwal) {
  // Scope lokal: kuota tidak bisa diakses langsung dari luar.
  let kuota = kuotaAwal;

  // Object sesi
  const sesi = {
    nama: namaSesi,

    // Method biasa menggunakan this
    lihatNama: function () {
      return this.nama;
    },

    // Method untuk memesan tiket
    pesan: function (jumlah) {
      if (!validasiJumlah(jumlah)) {
        console.log(
          `${this.lihatNama()} - Jumlah tiket harus bilangan bulat positif.`,
        );
        return false;
      }

      if (jumlah > kuota) {
        console.log(
          `${this.lihatNama()} - Pemesanan ${jumlah} tiket ditolak. Sisa ${kuota}.`,
        );
        return false;
      }

      kuota -= jumlah;

      console.log(
        `${this.lihatNama()} - ${jumlah} tiket dipesan. Sisa ${kuota}.`,
      );

      return true;
    },

    // Mengakses kuota melalui closure
    lihatSisa: function () {
      return kuota;
    },
  };

  return sesi;
}

// 3. ARROW FUNCTION UNTUK FORMAT RINGKASAN
const formatRingkasan = (sesi) => {
  return `${sesi.nama}: sisa ${sesi.lihatSisa()} tiket`;
};

// 4. DEMO HOISTING
function demoHoisting() {
  console.log("\n========== DEMO HOISTING ==========");

  // Function declaration bisa dipanggil sebelum deklarasi.
  console.log("Declaration:", sapaWorkshop());

  function sapaWorkshop() {
    return "Function declaration berhasil dipanggil.";
  }

  // Function expression dalam const tidak bisa dipanggil
  // sebelum inisialisasi selesai.
  try {
    console.log(salamWorkshop());
  } catch (error) {
    console.log(
      "Expression:",
      error.name,
      "- Function expression belum diinisialisasi.",
    );
  }

  const salamWorkshop = function () {
    return "Function expression berhasil dipanggil.";
  };

  // Setelah inisialisasi, function expression dapat dipanggil.
  console.log("Setelah deklarasi:", salamWorkshop());
}

// =========================================
// 5. PROGRAM UTAMA
// =========================================

console.log("========== PEMESANAN TIKET ==========");

// Membuat dua sesi dengan kuota independen.
const sesiA = buatSesi("Sesi A", 5);
const sesiB = buatSesi("Sesi B", 3);

// Memesan 2 tiket untuk sesi A.
sesiA.pesan(2);

// Memeriksa sisa kuota kedua sesi.
console.log(formatRingkasan(sesiA));
console.log(formatRingkasan(sesiB));

// Mencoba memesan 4 tiket pada sesi A.
sesiA.pesan(4);

// Menguji jumlah yang tidak valid.
console.log("\n========== UJI VALIDASI ==========");
sesiA.pesan(0);
sesiA.pesan(1.5);

// Memastikan kuota tidak berubah akibat input invalid.
console.log(formatRingkasan(sesiA));

// Menjalankan demo hoisting.
demoHoisting();

console.log("\n========== PROGRAM SELESAI ==========");
