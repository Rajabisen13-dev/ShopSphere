
function Wishlist({
  wishlistItems,
  onRemove,
  onAddToCart
}) {
  return (
    <section className="wishlist-section">

      <div className="wishlist-container">

        <div className="wishlist-heading">
          <span>YOUR COLLECTION</span>
          <h1>My Wishlist ❤️</h1>
          <p>Your favorite products, all in one place.</p>
        </div>

        {wishlistItems.length === 0 ? (

          <div className="empty-wishlist">
            <div className="empty-icon">💔</div>

            <h2>Your Wishlist is Empty</h2>

            <p>
              You haven't saved any products yet.
              Explore our collection and add your favorites!
            </p>
          </div>

        ) : (

          <div className="wishlist-grid">

            {wishlistItems.map((product) => (

              <div className="wishlist-card" key={product.id}>

                <button
                  className="wishlist-remove"
                  onClick={() => onRemove(product.id)}
                  title="Remove from Wishlist"
                >
                  ❤️
                </button>

                <div className="wishlist-image">
                  {product.image ? (
                    <img src={product.image} alt={product.name} />
                  ) : (
                    <div className="wishlist-placeholder">
                      🛍️
                    </div>
                  )}
                </div>

                <div className="wishlist-details">

                  <span className="wishlist-category">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>

                  <p className="wishlist-price">
                    ₹{product.price}
                  </p>

                  <button
                    className="wishlist-cart-btn"
                    onClick={() => onAddToCart(product)}
                  >
                    🛒 Add to Cart
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </section>
  );
}

export default Wishlist;
