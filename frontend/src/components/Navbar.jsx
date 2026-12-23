import { useState } from "react";

function Navbar({
  theme,
  toggleTheme,
  onSearch,
  cartCount = 0,
  wishlistCount = 0,
  onWishlistClick,
  onCartClick,
  onOrdersClick,
  onLoginClick,
  onProfileClick,
  onAdminClick,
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

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <h2 className="logo" onClick={closeMenu}>
        Shop<span>Sphere.</span>
      </h2>

      {/* Desktop Navigation */}
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#products" onClick={closeMenu}>Products</a>
        <a href="#categories" onClick={closeMenu}>Categories</a>
        <a href="#about" onClick={closeMenu}>About</a>

        {/* Mobile Navigation Actions */}
        <div className="mobile-nav-actions">

          <button onClick={() => {
            onLoginClick?.();
            closeMenu();
          }}>
            🔐 Login
          </button>

          <button onClick={() => {
            onProfileClick?.();
            closeMenu();
          }}>
            👤 My Profile
          </button>

          <button onClick={() => {
            onWishlistClick?.();
            closeMenu();
          }}>
            ❤️ Wishlist ({wishlistCount})
          </button>

          <button onClick={() => {
            onCartClick?.();
            closeMenu();
          }}>
            🛒 Cart ({cartCount})
          </button>

          <button onClick={() => {
            onOrdersClick?.();
            closeMenu();
          }}>
            📦 My Orders
          </button>

          <button onClick={() => {
            onAdminClick?.();
            closeMenu();
          }}>
            ⚙️ Admin Dashboard
          </button>

        </div>
      </div>

      {/* Desktop Actions */}
      <div className="nav-actions">

        <button
          className="search-btn"
          onClick={() => setSearchOpen(!searchOpen)}
          aria-label="Search"
        >
          🔍
        </button>

        <button
          className="theme-btn"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>

        <button className="login-btn" onClick={onLoginClick}>
          Login
        </button>

        <button className="login-btn" onClick={onProfileClick}>
          👤 My Profile
        </button>

        <button
          className="wishlist-nav-btn"
          onClick={onWishlistClick}
        >
          ❤️ Wishlist ({wishlistCount})
        </button>

        <button className="cart-btn" onClick={onCartClick}>
          🛒 Cart ({cartCount})
        </button>

        <button className="orders-btn" onClick={onOrdersClick}>
          📦 My Orders
        </button>

        <button
          className="admin-nav-btn"
          onClick={onAdminClick}
        >
          ⚙️ Admin
        </button>

      </div>

      {/* Search Form */}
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

      {/* Mobile Menu Button */}
      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

    </nav>
  );
}

export default Navbar;