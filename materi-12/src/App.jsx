import { useState } from "react";

import Greeting from "./components/Greeting";
import MentorCard from "./components/MentorCard";
import SessionTimer from "./components/SessionTimer";

import "./style.css";

function App() {
  const [timerDitampilkan, setTimerDitampilkan] = useState(true);

  const daftarMentor = [
    {
      id: 1,
      nama: "Dicky Fernando Sitepu",
      bidang: "Pakar Ilmu Web",
      deskripsi: "Dewa Web.",
      className: "mentor-blue",
      style: {
        borderLeft: "5px solid #2563eb",
      },
    },
    {
      id: 2,
      nama: "July Rovica",
      bidang: "Ketua Panitia",
      deskripsi: "Membimbing logika mahasiswa dan interaksi .",
      className: "mentor-purple",
      style: {
        borderLeft: "5px solid #7c3aed",
      },
    },
  ];

  return (
    <main className="app-container">
      <header className="app-header">
        <span className="app-badge">LEARNING DASHBOARD</span>
        <h1>Panel Sesi Belajar</h1>
        <p>Kelola mentor dan waktu belajar dalam satu tempat.</p>
      </header>

      <Greeting />

      <section className="mentor-section">
        <div className="section-heading">
          <h2>Profil Mentor</h2>
          <span>2 Mentor</span>
        </div>

        <div className="mentor-list">
          {daftarMentor.map((mentor) => (
            <MentorCard
              key={mentor.id}
              nama={mentor.nama}
              bidang={mentor.bidang}
              deskripsi={mentor.deskripsi}
              className={mentor.className}
              style={mentor.style}
            />
          ))}
        </div>
      </section>

      <section className="session-section">
        <div className="section-heading">
          <h2>Penghitung Waktu</h2>
        </div>

        <button
          className="toggle-button"
          onClick={() => setTimerDitampilkan((sebelumnya) => !sebelumnya)}
        >
          {timerDitampilkan ? "Sembunyikan Timer" : "Tampilkan Timer"}
        </button>

        {timerDitampilkan && <SessionTimer />}
      </section>

      <footer className="app-footer">
        <p>Materi 12 - React Dasar dan Lifecycle</p>
      </footer>
    </main>
  );
}

export default App;
