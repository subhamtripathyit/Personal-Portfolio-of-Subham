const links = ["Home", "About", "Experience", "Projects", "Skills", "Contact"];
export function Header({ theme, setTheme, menuOpen, setMenuOpen }) {
  const closeMenu = () => setMenuOpen(false);
  return (
    <header className="nav-wrap">
      <nav className="nav container" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu}>
          S<span>.</span>
        </a>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i></i>
          <i></i>
        </button>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {links.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
        </div>
        <button
          className="theme-toggle"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          <span>{theme === "dark" ? "Sun" : "Moon"}</span>
          {/* TODO: add emoji of sun and moon instead of plain text */}
        </button>
      </nav>
    </header>
  );
}
