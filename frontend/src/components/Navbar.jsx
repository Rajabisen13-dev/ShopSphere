
import { useState } from "react";

function Navbar({
  theme,
  toggleTheme,
  onSearch,
  cartCount,
  onCartClick,
  onOrdersClick,
  onLoginClick,
  onProfileClick
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    onSearch(searchText.trim());
    setSearchOpen(false);
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <h2 className="logo">
        Shop<span>Sphere.</span>
      </h2>

      {/* Navigation Links */}
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#home" onClick={() => setMenuOpen(false)}>
          Home
        </a>

        <a href="#products" onClick={() => setMenuOpen(false)}>
          Products
        </a>

        <a href="#categories" onClick={() => setMenuOpen(false)}>
          Categories
        </a>

        <a href="#about" onClick={() => setMenuOpen(false)}>
          About
        </a>
      </div>

      {/* Navigation Actions */}
      <div className="nav-actions">

        {/* Search */}
        <button
          className="search-btn"
          onClick={() => setSearchOpen(!searchOpen)}
          title="Search Products"
        >
          🔍
        </button>

        {/* Theme Toggle */}
        <button
          className="theme-btn"
          onClick={toggleTheme}
          title="Change Theme"
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>

        {/* Login */}
        <button
          className="login-btn"
          onClick={onLoginClick}
        >
          Login
        </button>

        {/* My Profile */}
        <button
          className="login-btn"
          onClick={onProfileClick}
        >
          👤 My Profile
        </button>

        {/* Cart */}
        <button
          className="cart-btn"
          onClick={onCartClick}
        >
          🛒 Cart ({cartCount})
        </button>

        {/* Orders */}
        <button
          className="orders-btn"
          onClick={onOrdersClick}
        >
          📦 My Orders
        </button>

      </div>

      {/* Search Form */}
      {searchOpen && (
        <form
          className="search-form"
          onSubmit={handleSearch}
        >
          <input
            type="text"
            placeholder="Search products..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />

          <button type="submit">
            Search
          </button>
        </form>
      )}

      {/* Mobile Menu */}
      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

    </nav>
  );
}

export default Navbar;
