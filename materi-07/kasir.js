// ========================================
// MATERI 07 - JAVASCRIPT DASAR
// PROYEK: KASIR KANTIN
// ========================================

// 1. KATALOG PRODUK
const katalogProduk = [
  { id: 1, nama: "Roti", harga: 20000, tersedia: true },
  { id: 2, nama: "Susu", harga: 15000, tersedia: true },
  { id: 3, nama: "Air Mineral", harga: 5000, tersedia: true },
  { id: 4, nama: "Nasi Goreng", harga: 18000, tersedia: true },
  { id: 5, nama: "Mie Goreng", harga: 12000, tersedia: false },
];

// 2. DATA TRANSAKSI
let keranjang = [
  { idProduk: 1, kuantitas: "2" },
  { idProduk: 2, kuantitas: "1" },
];

let anggota = false;
let subtotal = 0;
let diskon = 0;
let totalAkhir = 0;

// 3. VALIDASI KUANTITAS
function validasiKuantitas(input) {
  const nilai = String(input);

  // Tolak kosong dan karakter selain angka bulat positif
  if (nilai.trim() === "" || !/^\d+$/.test(nilai)) {
    throw new Error(`Kuantitas "${nilai}" tidak valid.`);
  }

  const angka = Number(nilai);

  if (!Number.isSafeInteger(angka) || angka <= 0) {
    throw new Error(`Kuantitas "${nilai}" harus bilangan bulat positif.`);
  }

  return angka;
}

// 4. MENAMBAHKAN PRODUK KE KERANJANG MENGGUNAKAN PUSH
function tambahKeKeranjang(idProduk, kuantitas) {
  const produk = katalogProduk.find((item) => item.id === idProduk);

  if (!produk || !produk.tersedia) {
    console.log("Produk tidak ditemukan atau sedang tidak tersedia.");
    return;
  }

  // Validasi sebelum dimasukkan ke keranjang
  const jumlah = validasiKuantitas(kuantitas);

  keranjang.push({
    idProduk: idProduk,
    kuantitas: String(jumlah),
  });
}

// 5. MENGHAPUS PRODUK DENGAN SPLICE
function hapusDariKeranjang(idProduk) {
  const indeks = keranjang.findIndex((item) => item.idProduk === idProduk);

  if (indeks !== -1) {
    keranjang.splice(indeks, 1);
    console.log("Produk berhasil dihapus dari keranjang.");
  } else {
    console.log("Produk tidak ditemukan di keranjang.");
  }
}

// 6. MENAMPILKAN PRODUK YANG TERSEDIA DENGAN FILTER
function tampilkanProdukTersedia() {
  const produkTersedia = katalogProduk.filter(
    (produk) => produk.tersedia === true,
  );

  console.log("\nDAFTAR PRODUK TERSEDIA");

  produkTersedia.forEach((produk) => {
    console.log(`${produk.nama} - Rp${produk.harga.toLocaleString("id-ID")}`);
  });
}

// 7. MENGHITUNG TOTAL SETIAP BARIS DENGAN MAP
function hitungTransaksi() {
  const daftarBelanja = keranjang.map((item) => {
    const produk = katalogProduk.find((produk) => produk.id === item.idProduk);

    if (!produk || !produk.tersedia) {
      throw new Error("Produk dalam keranjang tidak tersedia.");
    }

    const jumlah = validasiKuantitas(item.kuantitas);

    return {
      nama: produk.nama,
      harga: produk.harga,
      kuantitas: jumlah,
      total: produk.harga * jumlah,
    };
  });

  // 8. MENGHITUNG SUBTOTAL DENGAN REDUCE
  subtotal = daftarBelanja.reduce((total, item) => total + item.total, 0);

  // 9. ATURAN DISKON ANGGOTA
  if (anggota === true && subtotal >= 50000) {
    diskon = subtotal * 0.1;
  } else {
    diskon = 0;
  }

  totalAkhir = subtotal - diskon;

  return daftarBelanja;
}

// 10. MENCETAK STRUK DENGAN LOOP
function cetakStruk() {
  const daftarBelanja = hitungTransaksi();

  console.log("\n================================");
  console.log("          STRUK KANTIN");
  console.log("================================");

  for (const item of daftarBelanja) {
    console.log(
      `${item.nama.padEnd(12)} x${item.kuantitas}  Rp${item.total.toLocaleString("id-ID")}`,
    );
  }

  console.log("--------------------------------");
  console.log(`Subtotal              Rp${subtotal.toLocaleString("id-ID")}`);
  console.log(`Diskon                Rp${diskon.toLocaleString("id-ID")}`);
  console.log("--------------------------------");
  console.log(`Total                 Rp${totalAkhir.toLocaleString("id-ID")}`);
  console.log("--------------------------------");
  console.log(`Status anggota: ${anggota ? "Ya" : "Tidak"}`);
  console.log("================================\n");
}

// 11. PENGUJIAN VALIDASI
function ujiValidasi() {
  const dataUji = ["", "abc", "0", "-1", "1.5"];

  console.log("\nPENGUJIAN VALIDASI KUANTITAS");

  for (const nilai of dataUji) {
    try {
      validasiKuantitas(nilai);
      console.log(`"${nilai}" : DITERIMA`);
    } catch (error) {
      console.log(`"${nilai}" : DITOLAK - ${error.message}`);
    }
  }
}

// ========================================
// PROGRAM UTAMA
// ========================================

tampilkanProdukTersedia();

// Cetak transaksi contoh: anggota
hapusDariKeranjang(2);
anggota = true;
tambahKeKeranjang(3, "2");
cetakStruk();

// Uji input yang tidak valid
ujiValidasi();
