// pengguna.js

const mockFetch = require("./mock-fetch");

// ===================================
// 1. DEMO CALLBACK
// ===================================

function demoCallback() {
  console.log("\n========== DEMO CALLBACK ==========");

  console.log("1. Program dimulai");

  setTimeout(() => {
    console.log("3. Callback dijalankan setelah 1 detik");
  }, 1000);

  console.log("2. Program melanjutkan proses");
}

// ===================================
// 2. DEMO PROMISE
// ===================================

function demoPromise() {
  console.log("\n========== DEMO PROMISE ==========");

  // Promise resolve
  Promise.resolve("Data berhasil diterima")
    .then((hasil) => {
      console.log("Resolve:", hasil);
    })
    .catch((error) => {
      console.log("Error:", error.message);
    })
    .finally(() => {
      console.log("Promise resolve selesai.");
    });

  // Promise reject
  Promise.reject(new Error("Data gagal diproses"))
    .then((hasil) => {
      console.log("Hasil:", hasil);
    })
    .catch((error) => {
      console.log("Reject:", error.message);
    })
    .finally(() => {
      console.log("Promise reject selesai.");
    });
}

// ===================================
// 3. VALIDASI ID
// ===================================

function validasiID(id) {
  return /^\d+$/.test(id) && Number(id) > 0;
}

// ===================================
// 4. PENCARIAN PENGGUNA
// ===================================

async function cariPengguna() {
  console.log("\n========== PENCARIAN PENGGUNA ==========");

  const id = process.argv[2];

  // Validasi sebelum request
  if (!id || !validasiID(id)) {
    console.log("Input tidak valid!");
    console.log("ID harus berupa integer positif.");
    console.log("Request tidak dikirim.");
    console.log("Proses pencarian selesai.");
    return;
  }

  const url = `https://contoh-api.local/users/${id}`;

  try {
    console.log(`Mencari pengguna dengan ID ${id}...`);

    // Menggunakan mock fetch
    const response = await mockFetch(url);

    // Memeriksa status respons
    if (!response.ok) {
      if (response.status === 404) {
        console.log("Pengguna tidak ditemukan (404).");
        return;
      }

      throw new Error(`Request gagal: ${response.status}`);
    }

    const data = await response.json();

    console.log("\nPengguna ditemukan!");
    console.log("ID    :", data.id);
    console.log("Nama  :", data.name);
    console.log("Email :", data.email);
  } catch (error) {
    console.log("Terjadi gangguan request!");
    console.log("Pesan:", error.message);
  } finally {
    console.log("Proses pencarian selesai.");
  }
}

// ===================================
// 5. MENJALANKAN PROGRAM
// ===================================

async function main() {
  demoCallback();
  demoPromise();

  await cariPengguna();
}

main();
