import { useState } from "react";

function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      {/* Logo */}
      <h2 className="logo">
        Shop<span>Sphere.</span>
      </h2>

      {/* Navigation Links */}
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#products" onClick={() => setMenuOpen(false)}>Products</a>
        <a href="#categories" onClick={() => setMenuOpen(false)}>Categories</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
      </div>

      {/* Buttons */}
      <div className="nav-actions">

        <button className="search-btn">
          🔍
        </button>

        <button className="theme-btn" onClick={toggleTheme}>
          {theme === "dark" ? "☀️" : "🌙"}
        </button>

        <button className="login-btn">
          Login
        </button>

        <button className="cart-btn">
          🛒 Cart (0)
        </button>

      </div>

      {/* Mobile Menu */}
      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

    </nav>
  );
}

export default Navbar;