// ===================================
// 1. MEMILIH ELEMEN DOM
// ===================================

const form = document.querySelector("#form-checklist");
const input = document.querySelector("#input-item");
const daftar = document.querySelector("#daftar-checklist");
const jumlahAktif = document.querySelector("#jumlah-aktif");
const pesanKosong = document.querySelector("#pesan-kosong");
const pesanError = document.querySelector("#pesan-error");

// ===================================
// 2. MEMPERBARUI JUMLAH DAN PESAN
// ===================================

function perbaruiTampilan() {
  const semuaItem = daftar.querySelectorAll(".item-checklist");

  const itemAktif = daftar.querySelectorAll(".item-checklist:not(.selesai)");

  jumlahAktif.textContent = `${itemAktif.length} item aktif`;

  if (semuaItem.length === 0) {
    pesanKosong.hidden = false;
  } else {
    pesanKosong.hidden = true;
  }
}

// ===================================
// 3. MEMBUAT ITEM CHECKLIST
// ===================================

function tambahItem(judul) {
  const item = document.createElement("li");
  item.classList.add("item-checklist");

  const teks = document.createElement("span");
  teks.classList.add("judul-item");

  // Menggunakan textContent agar input tidak dianggap HTML
  teks.textContent = judul;

  const aksi = document.createElement("div");
  aksi.classList.add("aksi-item");

  // Tombol status
  const tombolStatus = document.createElement("button");
  tombolStatus.type = "button";
  tombolStatus.classList.add("btn-status");
  tombolStatus.textContent = "Selesai";
  tombolStatus.setAttribute("aria-pressed", "false");

  // Tombol hapus
  const tombolHapus = document.createElement("button");
  tombolHapus.type = "button";
  tombolHapus.classList.add("btn-hapus");
  tombolHapus.textContent = "Hapus";

  // Event untuk mengubah status
  tombolStatus.addEventListener("click", function () {
    const sudahSelesai = item.classList.toggle("selesai");

    if (sudahSelesai) {
      tombolStatus.textContent = "Aktifkan";
      tombolStatus.setAttribute("aria-pressed", "true");
    } else {
      tombolStatus.textContent = "Selesai";
      tombolStatus.setAttribute("aria-pressed", "false");
    }

    perbaruiTampilan();
  });

  // Event untuk menghapus item
  tombolHapus.addEventListener("click", function () {
    item.remove();
    perbaruiTampilan();
  });

  // Menyusun elemen
  aksi.append(tombolStatus, tombolHapus);
  item.append(teks, aksi);

  daftar.appendChild(item);

  perbaruiTampilan();
}

// ===================================
// 4. EVENT SUBMIT FORM
// ===================================

form.addEventListener("submit", function (event) {
  // Mencegah halaman reload
  event.preventDefault();

  const judul = input.value.trim();

  // Menolak judul kosong
  if (judul === "") {
    pesanError.textContent = "Judul checklist tidak boleh kosong.";
    input.focus();
    return;
  }

  pesanError.textContent = "";

  tambahItem(judul);

  // Membersihkan input
  input.value = "";
  input.focus();
});

// ===================================
// 5. TAMPILAN AWAL
// ===================================

perbaruiTampilan();
