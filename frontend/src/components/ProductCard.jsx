function ProductCard({ product, onAddToCart, onViewDetails }) {
  return (
    <div className="product-card">

      <div className="product-image">
        <img src={product.image} alt={product.name} />

        <span className="discount-badge">
          {product.discount}% OFF
        </span>
      </div>

      <div className="product-info">

        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <div className="product-rating">
          ⭐ {product.rating} / 5
        </div>

        <div className="product-price">
          <span className="new-price">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          <span className="old-price">
            ₹{product.oldPrice.toLocaleString("en-IN")}
          </span>
        </div>

        <button
          className="view-details-btn"
          onClick={() => onViewDetails(product)}
        >
          View Details
        </button>

        <button
          className="add-cart-btn"
          onClick={() => onAddToCart(product)}
        >
          Add to Cart +
        </button>

      </div>
    </div>
  );
}

export default ProductCard;