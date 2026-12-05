function ProductCard({ product }) {
  return (
    <div className="product-card">

      {/* Product Image */}
      <div className="product-image">
        <img
          src={product.image}
          alt={product.name}
        />

        {/* Discount Badge */}
        <span className="discount-badge">
          {product.discount}% OFF
        </span>
      </div>

      {/* Product Details */}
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

        <button className="add-cart-btn">
          Add to Cart +
        </button>

      </div>
    </div>
  );
}

export default ProductCard;