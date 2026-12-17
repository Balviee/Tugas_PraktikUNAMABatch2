import { useTheme } from "../context/ThemeContext";

function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={`header theme-${theme}`}>
      <div>
        <span className="badge">CONTACT MANAGER</span>
        <h1>Buku Kontak</h1>
        <p>Kelola kontak teman, keluarga, dan rekan kampus.</p>
      </div>

      <button type="button" className="theme-button" onClick={toggleTheme}>
        {theme === "light" ? "Mode gelap" : "Mode terang"}
      </button>
    </header>
  );
}

export default Header;
