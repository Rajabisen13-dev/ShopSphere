
function ProductCard({
  product,
  onAddToCart,
  onViewDetails,
  onAddToWishlist,
  isWishlisted,
  averageRating,
  reviewCount
}) {
  return (
    <div className="product-card">

      <div className="product-image">
        <img src={product.image} alt={product.name} />

        <span className="discount-badge">
          {product.discount}% OFF
        </span>

        <button
          className={`wishlist-heart-btn ${isWishlisted ? "active" : ""}`}
          onClick={() => onAddToWishlist(product)}
          title={isWishlisted ? "Already in Wishlist" : "Add to Wishlist"}
          aria-label="Add to Wishlist"
        >
          {isWishlisted ? "❤️" : "🤍"}
        </button>
      </div>

      <div className="product-info">

        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <div className="product-rating">
          ⭐ {averageRating}
          <span>
            {reviewCount > 0
              ? ` (${reviewCount} Reviews)`
              : " (No Reviews)"}
          </span>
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
