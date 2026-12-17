import { useEffect, useState } from "react";

const formAwal = {
  nama: "",
  email: "",
  kategori: "Teman",
};

function ContactForm({ editingContact, onSave, onCancel }) {
  const [form, setForm] = useState(formAwal);
  const [errors, setErrors] = useState({});

  // Mengisi form saat memilih edit
  useEffect(() => {
    if (editingContact) {
      setForm({
        nama: editingContact.nama,
        email: editingContact.email,
        kategori: editingContact.kategori,
      });
    } else {
      setForm(formAwal);
    }

    setErrors({});
  }, [editingContact]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((sebelumnya) => ({
      ...sebelumnya,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validasi = {};

    if (!form.nama.trim()) {
      validasi.nama = "Nama tidak boleh kosong.";
    }

    const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!polaEmail.test(form.email.trim())) {
      validasi.email = "Masukkan alamat email yang valid.";
    }

    setErrors(validasi);

    if (Object.keys(validasi).length > 0) {
      return;
    }

    onSave({
      nama: form.nama.trim(),
      email: form.email.trim(),
      kategori: form.kategori,
    });

    setForm(formAwal);
    setErrors({});
  }

  function handleCancel() {
    setForm(formAwal);
    setErrors({});
    onCancel();
  }

  return (
    <section className="form-card">
      <h2>{editingContact ? "Edit Kontak" : "Tambah Kontak"}</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="nama">Nama</label>

          <input
            id="nama"
            name="nama"
            type="text"
            placeholder="Masukkan nama"
            value={form.nama}
            onChange={handleChange}
          />

          {errors.nama && <p className="error-text">{errors.nama}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>

          <input
            id="email"
            name="email"
            type="email"
            placeholder="nama@example.com"
            value={form.email}
            onChange={handleChange}
          />

          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="kategori">Kategori</label>

          <select
            id="kategori"
            name="kategori"
            value={form.kategori}
            onChange={handleChange}
          >
            <option value="Teman">Teman</option>
            <option value="Kampus">Kampus</option>
            <option value="Keluarga">Keluarga</option>
            <option value="Kerja">Kerja</option>
            <option value="Lainnya">Lainnya</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {editingContact ? "Simpan Perubahan" : "Simpan Kontak"}
          </button>

          {editingContact && (
            <button type="button" className="btn-cancel" onClick={handleCancel}>
              Batal
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default ContactForm;
