function ProductDetails({ product, onAddToCart, onContinueShopping }) {
  if (!product) {
    return (
      <section className="product-details-section">
        <h2>Product Not Found!</h2>
        <button onClick={onContinueShopping}>
          Continue Shopping
        </button>
      </section>
    );
  }

  return (
    <section className="product-details-section">
      <div className="product-details-container">

        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-details-info">

          <span className="product-category">
            {product.category}
          </span>

          <h1>{product.name}</h1>

          <p className="product-rating">
            ⭐ {product.rating} / 5
          </p>

          <div className="product-details-price">
            <span className="current-price">
              ₹{product.price.toLocaleString("en-IN")}
            </span>

            <span className="old-price">
              ₹{product.oldPrice.toLocaleString("en-IN")}
            </span>

            <span className="discount">
              {product.discount}% OFF
            </span>
          </div>

          <p className="product-description">
            Experience premium quality with {product.name}.
            This product offers excellent value, great design
            and a wonderful shopping experience.
          </p>

          <button
            className="details-add-btn"
            onClick={() => onAddToCart(product)}
          >
            🛒 Add to Cart
          </button>

          <button
            className="continue-shopping-btn"
            onClick={onContinueShopping}
          >
            ← Continue Shopping
          </button>

        </div>
      </div>
    </section>
  );
}

export default ProductDetails;