import { useState, useRef, useMemo, useCallback } from "react";

import TaskItem from "./components/TaskItem";
import "./style.css";

function App() {
  // State daftar tugas
  const [tugas, setTugas] = useState([]);

  // State input dan pencarian
  const [judul, setJudul] = useState("");
  const [pencarian, setPencarian] = useState("");

  // Referensi input
  const inputRef = useRef(null);

  // ===================================
  // 1. MENAMBAHKAN TUGAS MANUAL
  // ===================================

  function tambahTugas(event) {
    event.preventDefault();

    const judulBersih = judul.trim();

    if (!judulBersih) {
      inputRef.current?.focus();
      return;
    }

    const tugasBaru = {
      id: crypto.randomUUID(),
      judul: judulBersih,
      selesai: false,
    };

    setTugas((sebelumnya) => [...sebelumnya, tugasBaru]);

    setJudul("");

    // Mengembalikan fokus ke input
    inputRef.current?.focus();
  }

  // ===================================
  // 2. TAMBAH TIGA TUGAS CONTOH
  // ===================================

  function tambahTigaContoh() {
    // Buat ID sebelum updater dipanggil
    const contohTugas = [
      {
        id: crypto.randomUUID(),
        judul: "Latihan DOM",
        selesai: false,
      },
      {
        id: crypto.randomUUID(),
        judul: "Belajar React Hooks",
        selesai: false,
      },
      {
        id: crypto.randomUUID(),
        judul: "Membuat komponen React",
        selesai: false,
      },
    ];

    // Tiga pemanggilan functional updater
    setTugas((sebelumnya) => [...sebelumnya, contohTugas[0]]);

    setTugas((sebelumnya) => [...sebelumnya, contohTugas[1]]);

    setTugas((sebelumnya) => [...sebelumnya, contohTugas[2]]);
  }

  // ===================================
  // 3. MENGUBAH STATUS TUGAS
  // ===================================

  const ubahStatus = useCallback((id) => {
    setTugas((sebelumnya) =>
      sebelumnya.map((item) =>
        item.id === id ? { ...item, selesai: !item.selesai } : item,
      ),
    );
  }, []);

  // ===================================
  // 4. MENGHITUNG HASIL PENCARIAN
  // ===================================

  const hasilFilter = useMemo(() => {
    const kataKunci = pencarian.trim().toLowerCase();

    if (!kataKunci) {
      return tugas;
    }

    return tugas.filter((item) => item.judul.toLowerCase().includes(kataKunci));
  }, [tugas, pencarian]);

  // ===================================
  // 5. MENGHITUNG JUMLAH TUGAS
  // ===================================

  const jumlahSelesai = tugas.filter((item) => item.selesai).length;

  const jumlahAktif = tugas.length - jumlahSelesai;

  // ===================================
  // 6. TAMPILAN APLIKASI
  // ===================================

  return (
    <main className="container">
      <header className="header">
        <span className="badge">LEARNING TASK MANAGER</span>

        <h1>Pengelola Tugas</h1>

        <p>Atur dan pantau perkembangan tugas belajar kamu.</p>
      </header>

      <section className="task-card">
        {/* Form tambah tugas */}
        <form onSubmit={tambahTugas}>
          <label htmlFor="judul-tugas">Tambahkan tugas baru</label>

          <div className="input-group">
            <input
              ref={inputRef}
              id="judul-tugas"
              type="text"
              placeholder="Contoh: Belajar JavaScript"
              value={judul}
              onChange={(event) => setJudul(event.target.value)}
            />

            <button type="submit" className="btn-primary">
              + Tambah
            </button>
          </div>
        </form>

        {/* Tombol tambah tiga contoh */}
        <button
          type="button"
          className="btn-example"
          onClick={tambahTigaContoh}
        >
          Tambah 3 Contoh
        </button>

        {/* Informasi jumlah tugas */}
        <div className="task-summary">
          <div>
            <strong>{tugas.length}</strong>
            <span>Total tugas</span>
          </div>

          <div>
            <strong>{jumlahAktif}</strong>
            <span>Aktif</span>
          </div>

          <div>
            <strong>{jumlahSelesai}</strong>
            <span>Selesai</span>
          </div>
        </div>

        {/* Input pencarian */}
        <div className="search-section">
          <label htmlFor="pencarian">Cari tugas</label>

          <input
            id="pencarian"
            type="search"
            placeholder="Cari nama tugas..."
            value={pencarian}
            onChange={(event) => setPencarian(event.target.value)}
          />
        </div>

        {/* Daftar tugas */}
        <section className="list-section">
          <h2>Daftar Tugas</h2>

          {/* Kondisi 1: daftar benar-benar kosong */}
          {tugas.length === 0 ? (
            <p className="empty-message">
              Belum ada tugas. Silakan tambahkan tugas pertama!
            </p>
          ) : hasilFilter.length === 0 ? (
            /* Kondisi 2: daftar ada, tetapi pencarian tidak cocok */
            <p className="empty-message">Tidak ada tugas yang cocok.</p>
          ) : (
            /* Kondisi 3: menampilkan hasil tugas */
            <>
              <p className="result-info">
                Filter menampilkan {hasilFilter.length} hasil.
              </p>

              <ul className="task-list">
                {hasilFilter.map((item) => (
                  <TaskItem key={item.id} tugas={item} onToggle={ubahStatus} />
                ))}
              </ul>
            </>
          )}
        </section>
      </section>

      <footer>
        <p>Materi 13 - React Hooks dan Rendering</p>
      </footer>
    </main>
  );
}

export default App;
