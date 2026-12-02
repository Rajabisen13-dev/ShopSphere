function Navbar() {
  return (
    <nav className="navbar">

      <h2 className="logo">ShopSphere.</h2>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/products">Products</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </div>

      <div className="nav-actions">
        <button>Login</button>
        <button className="cart-btn">Cart (0)</button>
      </div>

    </nav>
  );
}

export default Navbar;