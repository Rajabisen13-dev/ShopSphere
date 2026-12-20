import { useState } from "react";

function ProductDetails({
  product,
  onAddToCart,
  onContinueShopping,
  reviews = [],
  onAddReview,
  availableStock
}) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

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

  // Stock Management
  const stockLeft = Math.max(
    0,
    availableStock ?? (product.stock || 0)
  );

  const isOutOfStock = stockLeft <= 0;
  const isLimitedStock = stockLeft > 0 && stockLeft <= 5;

  // Average Rating
  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce(
            (total, review) =>
              total + Number(review.rating),
            0
          ) / reviews.length
        ).toFixed(1)
      : product.rating;

  // Submit Review
  const handleSubmitReview = (e) => {
    e.preventDefault();

    if (!name.trim() || !comment.trim()) {
      alert("Please fill all review fields!");
      return;
    }

    onAddReview?.(product.id, {
      name: name.trim(),
      rating,
      comment: comment.trim(),
    });

    setName("");
    setRating(5);
    setComment("");

    alert("Your review has been submitted! ⭐");
  };

  return (
    <section className="product-details-section">

      <div className="product-details-container">

        {/* Product Image */}
        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
        </div>

        {/* Product Information */}
        <div className="product-details-info">

          <span className="product-category">
            {product.category}
          </span>

          <h1>{product.name}</h1>

          {/* Rating */}
          <p className="product-rating">
            ⭐ {averageRating} / 5
            <span> ({reviews.length} Reviews)</span>
          </p>

          {/* Price */}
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

          {/* Description */}
          <p className="product-description">
            Experience premium quality with {product.name}.
            This product offers excellent value, great design
            and a wonderful shopping experience.
          </p>

          {/* Stock Status */}
          <div className="details-stock-info">

            {isOutOfStock ? (

              <span className="stock-badge out-stock">
                Out of Stock
              </span>

            ) : isLimitedStock ? (

              <span className="stock-badge limited-stock">
                ⚠️ Only {stockLeft} Left!
              </span>

            ) : (

              <span className="stock-badge in-stock">
                ✓ In Stock
              </span>

            )}

            <p>
              {isOutOfStock
                ? "Currently unavailable. Please check back later."
                : `${stockLeft} items available`}
            </p>

          </div>

          {/* Add to Cart */}
          <button
            className="details-add-btn"
            disabled={isOutOfStock}
            onClick={() => onAddToCart?.(product)}
          >
            {isOutOfStock
              ? "Out of Stock"
              : "🛒 Add to Cart"}
          </button>

          {/* Continue Shopping */}
          <button
            className="continue-shopping-btn"
            onClick={onContinueShopping}
          >
            ← Continue Shopping
          </button>

        </div>

      </div>

      {/* Customer Reviews */}
      <div className="reviews-section">

        <div className="reviews-heading">

          <span>CUSTOMER FEEDBACK</span>

          <h2>Customer Reviews ⭐</h2>

          <p>
            {reviews.length > 0
              ? `${reviews.length} customers reviewed this product`
              : "Be the first to review this product!"}
          </p>

        </div>

        {/* Review Form */}
        <form
          className="review-form"
          onSubmit={handleSubmitReview}
        >

          <h3>Write Your Review ✍️</h3>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={40}
            required
          />

          <div className="review-star-select">

            <span>Your Rating:</span>

            {[1, 2, 3, 4, 5].map((star) => (

              <button
                type="button"
                key={star}
                onClick={() => setRating(star)}
                className={star <= rating ? "selected" : ""}
              >
                ★
              </button>

            ))}

          </div>

          <textarea
            placeholder="Write your experience..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            maxLength={500}
            rows="4"
            required
          />

          <button
            type="submit"
            className="submit-review-btn"
          >
            Submit Review →
          </button>

        </form>

        {/* Review List */}
        <div className="reviews-list">

          {reviews.length === 0 ? (

            <div className="no-reviews">

              <span>💬</span>

              <h3>No Reviews Yet</h3>

              <p>
                Share your experience with this product.
              </p>

            </div>

          ) : (

            [...reviews].reverse().map((review) => (

              <div className="review-card" key={review.id}>

                <div className="review-card-top">

                  <div>

                    <h3>👤 {review.name}</h3>

                    <span className="review-date">
                      {review.date}
                    </span>

                  </div>

                  <div className="review-card-stars">
                    {"★".repeat(Number(review.rating))}
                    {"☆".repeat(5 - Number(review.rating))}
                  </div>

                </div>

                <p>{review.comment}</p>

              </div>

            ))

          )}

        </div>

      </div>

    </section>
  );
}

export default ProductDetails;