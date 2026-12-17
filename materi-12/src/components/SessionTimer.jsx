import { useEffect, useState } from "react";
import CustomButton from "./CustomButton";

function SessionTimer() {
  const [detik, setDetik] = useState(0);
  const [aktif, setAktif] = useState(false);

  // Interval berjalan hanya ketika timer aktif
  useEffect(() => {
    if (!aktif) {
      return;
    }

    const interval = setInterval(() => {
      setDetik((sebelumnya) => sebelumnya + 1);
    }, 1000);

    // Membersihkan interval saat jeda atau komponen dilepas
    return () => {
      clearInterval(interval);
    };
  }, [aktif]);

  // Mengubah detik menjadi format MM:SS
  function formatWaktu(totalDetik) {
    const menit = Math.floor(totalDetik / 60);
    const sisaDetik = totalDetik % 60;

    return `${String(menit).padStart(2, "0")}:${String(sisaDetik).padStart(
      2,
      "0",
    )}`;
  }

  function mulaiTimer() {
    setAktif(true);
  }

  function jedaTimer() {
    setAktif(false);
  }

  function resetTimer() {
    setAktif(false);
    setDetik(0);
  }

  return (
    <section className="timer-card">
      <p className="timer-label">Waktu sesi</p>

      <h2 className="timer-display">{formatWaktu(detik)}</h2>

      <p className="timer-status">
        Status: {aktif ? "Sedang berjalan" : "Berhenti"}
      </p>

      <div className="timer-actions">
        <CustomButton onClick={mulaiTimer} disabled={aktif}>
          Mulai
        </CustomButton>

        <CustomButton
          onClick={jedaTimer}
          disabled={!aktif}
          className="button-secondary"
        >
          Jeda
        </CustomButton>

        <CustomButton onClick={resetTimer} className="button-danger">
          Reset
        </CustomButton>
      </div>
    </section>
  );
}

export default SessionTimer;
