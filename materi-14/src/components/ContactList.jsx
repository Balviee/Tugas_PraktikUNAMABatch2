import { useTheme } from "../context/ThemeContext";

function ContactList({ contacts, onEdit, onDelete }) {
  const { theme } = useTheme();

  return (
    <section className={`contact-card theme-${theme}`}>
      <div className="list-heading">
        <h2>Daftar Kontak</h2>
        <span>{contacts.length} kontak</span>
      </div>

      {contacts.length === 0 ? (
        <p className="empty-message">Belum ada kontak.</p>
      ) : (
        <div className="contact-list">
          {contacts.map((contact) => (
            <article className="contact-item" key={contact.id}>
              <div className="contact-avatar">
                {contact.nama.charAt(0).toUpperCase()}
              </div>

              <div className="contact-info">
                <h3>{contact.nama}</h3>
                <p>{contact.email}</p>
                <span className="category-label">{contact.kategori}</span>
              </div>

              <div className="contact-actions">
                <button
                  type="button"
                  className="btn-edit"
                  onClick={() => onEdit(contact)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="btn-delete"
                  onClick={() => onDelete(contact.id)}
                >
                  Hapus
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default ContactList;
