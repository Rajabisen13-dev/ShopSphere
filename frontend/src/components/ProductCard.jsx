function ProductCard({
  product,
  onAddToCart,
  onViewDetails,
  onAddToWishlist,
  isWishlisted
}) {
  return (
    <div className="product-card">

      {/* Product Image */}
      <div className="product-image">

        <img src={product.image} alt={product.name} />

        {/* Discount Badge */}
        <span className="discount-badge">
          {product.discount}% OFF
        </span>

        {/* Wishlist Heart Button */}
        <button
          className={`wishlist-heart-btn ${isWishlisted ? "active" : ""}`}
          onClick={() => onAddToWishlist(product)}
          title={isWishlisted ? "Already in Wishlist" : "Add to Wishlist"}
          aria-label="Add to Wishlist"
        >
          {isWishlisted ? "❤️" : "🤍"}
        </button>

      </div>

      {/* Product Information */}
      <div className="product-info">

        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        {/* Rating */}
        <div className="product-rating">
          ⭐ {product.rating} / 5
        </div>

        {/* Price */}
        <div className="product-price">

          <span className="new-price">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          <span className="old-price">
            ₹{product.oldPrice.toLocaleString("en-IN")}
          </span>

        </div>

        {/* View Details */}
        <button
          className="view-details-btn"
          onClick={() => onViewDetails(product)}
        >
          View Details
        </button>

        {/* Add to Cart */}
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