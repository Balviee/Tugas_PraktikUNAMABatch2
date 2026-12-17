// mock-fetch.js

async function mockFetch(url) {
  // Simulasi gangguan jaringan
  if (process.env.MOCK_MODE === "offline") {
    throw new TypeError("Simulasi gangguan jaringan: fetch failed");
  }

  const id = Number(url.split("/").pop());

  // Data pengguna contoh
  const pengguna = {
    id: 1,
    name: "Leanne Graham",
    email: "Sincere@april.biz",
  };

  // Simulasi pengguna tidak ditemukan
  if (id !== 1) {
    return {
      ok: false,
      status: 404,
      async json() {
        return {
          message: "Pengguna tidak ditemukan",
        };
      },
    };
  }

  // Simulasi respons berhasil
  return {
    ok: true,
    status: 200,
    async json() {
      return pengguna;
    },
  };
}

module.exports = mockFetch;
