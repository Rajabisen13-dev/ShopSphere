function ProductCard({
  product,
  onAddToCart,
  onViewDetails,
  onAddToWishlist,
  isWishlisted = false,
  averageRating,
  reviewCount = 0,
  cartQuantity = 0,
  availableStock
}) {
  // Calculate remaining stock
  const stockLeft = Math.max(
    0,
    availableStock ??
      (product.stock || 0) - cartQuantity
  );

  const isOutOfStock = stockLeft <= 0;
  const isLimitedStock = stockLeft > 0 && stockLeft <= 5;

  return (
    <div
      className={`product-card ${
        isOutOfStock ? "out-of-stock-card" : ""
      }`}
    >
      {/* Product Image */}
      <div className="product-image">
        <img src={product.image} alt={product.name} />

        <span className="discount-badge">
          {product.discount}% OFF
        </span>

        {/* Wishlist Button */}
        <button
          className={`wishlist-heart-btn ${
            isWishlisted ? "active" : ""
          }`}
          onClick={() => onAddToWishlist?.(product)}
          title={
            isWishlisted
              ? "Already in Wishlist"
              : "Add to Wishlist"
          }
          aria-label="Add to Wishlist"
        >
          {isWishlisted ? "❤️" : "🤍"}
        </button>

        {/* Stock Status */}
        {isOutOfStock ? (
          <span className="stock-badge out-stock">
            Out of Stock
          </span>
        ) : isLimitedStock ? (
          <span className="stock-badge limited-stock">
            Only {stockLeft} Left!
          </span>
        ) : (
          <span className="stock-badge in-stock">
            In Stock
          </span>
        )}
      </div>

      {/* Product Information */}
      <div className="product-info">
        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        {/* Rating */}
        <div className="product-rating">
          ⭐ {averageRating ?? product.rating} / 5
          <small> ({reviewCount} Reviews)</small>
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
          onClick={() => onViewDetails?.(product)}
        >
          View Details
        </button>

        {/* Add to Cart */}
        <button
          className="add-cart-btn"
          disabled={isOutOfStock}
          onClick={() => onAddToCart?.(product)}
        >
          {isOutOfStock ? "Out of Stock" : "Add to Cart +"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;