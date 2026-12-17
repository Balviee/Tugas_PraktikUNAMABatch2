import { useState } from "react";

import useContacts from "./hooks/useContacts";
import Header from "./components/Header";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

import "./style.css";

function App() {
  const { state, dispatch, retry } = useContacts();

  const [editingContact, setEditingContact] = useState(null);

  // Menambah atau mengedit kontak
  function handleSave(data) {
    if (editingContact) {
      dispatch({
        type: "EDIT_CONTACT",
        payload: {
          ...data,
          id: editingContact.id,
        },
      });

      setEditingContact(null);
      return;
    }

    dispatch({
      type: "ADD_CONTACT",
      payload: {
        ...data,
        id: crypto.randomUUID(),
      },
    });
  }

  // Menghapus kontak
  function handleDelete(id) {
    const konfirmasi = window.confirm(
      "Apakah kamu yakin ingin menghapus kontak ini?",
    );

    if (!konfirmasi) {
      return;
    }

    dispatch({
      type: "DELETE_CONTACT",
      payload: id,
    });

    if (editingContact?.id === id) {
      setEditingContact(null);
    }
  }

  return (
    <main className="app-container">
      <Header />

      <div className="content-grid">
        <ContactForm
          editingContact={editingContact}
          onSave={handleSave}
          onCancel={() => setEditingContact(null)}
        />

        <section className="data-section">
          {state.loading ? (
            <div className="status-card">
              <div className="loader"></div>
              <p>Sedang memuat kontak...</p>
            </div>
          ) : state.error ? (
            <div className="status-card error-card">
              <h2>Gagal memuat kontak.</h2>
              <p>{state.error}</p>

              <button type="button" className="btn-primary" onClick={retry}>
                Coba lagi
              </button>
            </div>
          ) : (
            <ContactList
              contacts={state.contacts}
              onEdit={setEditingContact}
              onDelete={handleDelete}
            />
          )}
        </section>
      </div>

      <footer>
        <p>Materi 14 - React Pengelolaan Data dan State</p>
        <span>Data hanya disimpan selama aplikasi aktif.</span>
      </footer>
    </main>
  );
}

export default App;
