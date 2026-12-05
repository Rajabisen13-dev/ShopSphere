function ProductCard({ product }) {
  return (
    <div className="product-card">

      <img
        src={product.image}
        alt={product.name}
      />

      <div className="product-info">
        <span>{product.category}</span>

        <h3>{product.name}</h3>

        <p>₹{product.price.toLocaleString("en-IN")}</p>

        <button>Add to Cart</button>
      </div>

    </div>
  );
}

export default ProductCard;