import { useState } from "react";

function Navbar({ theme, toggleTheme, onSearch }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");


const handleSearch = (e) => {
  e.preventDefault();

  onSearch(searchText.trim());
  setSearchOpen(false);
};

    if (searchText.trim() === "") {
      alert("Please enter a product name");
      return;
    }

    alert("You searched for: " + searchText);
  };

  return (
    <nav className="navbar">
      <h2 className="logo">
        Shop<span>Sphere.</span>
      </h2>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#products" onClick={() => setMenuOpen(false)}>Products</a>
        <a href="#categories" onClick={() => setMenuOpen(false)}>Categories</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
      </div>

      <div className="nav-actions">
        <button
          className="search-btn"
          onClick={() => setSearchOpen(!searchOpen)}
        >
          🔍
        </button>

        <button className="theme-btn" onClick={toggleTheme}>
          {theme === "dark" ? "☀️" : "🌙"}
        </button>

        <button className="login-btn">Login</button>
        <button className="cart-btn">🛒 Cart (0)</button>
      </div>

      {searchOpen && (
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search products..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      )}

      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>
    </nav>
  );


export default Navbar;