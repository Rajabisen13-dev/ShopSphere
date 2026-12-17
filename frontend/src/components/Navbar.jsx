import { useState } from "react";

function Navbar({
  theme,
  toggleTheme,
  onSearch,
  cartCount,
  wishlistCount,
  onWishlistClick,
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
  };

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

      {/* Navigation Actions */}
      <div className="nav-actions">

        <button
          className="search-btn"
          onClick={() => setSearchOpen(!searchOpen)}
        >
          🔍
        </button>

        <button
          className="theme-btn"
          onClick={toggleTheme}
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>

        <button
          className="login-btn"
          onClick={onLoginClick}
        >
          Login
        </button>

        <button
          className="login-btn"
          onClick={onProfileClick}
        >
          👤 My Profile
        </button>

        {/* Wishlist Button */}
        <button
          className="wishlist-nav-btn"
          onClick={onWishlistClick}
        >
          ❤️ Wishlist ({wishlistCount})
        </button>

        {/* Cart Button */}
        <button
          className="cart-btn"
          onClick={onCartClick}
        >
          🛒 Cart ({cartCount})
        </button>

        {/* Orders Button */}
        <button
          className="orders-btn"
          onClick={onOrdersClick}
        >
          📦 My Orders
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