
import products from "../data/products";
import categories from "../data/categories";
import ProductCard from "../components/ProductCard";
import CategoryCard from "../components/CategoryCard";

function Home({
  searchQuery,
  selectedCategory,
  onCategorySelect,
  onAddToCart,
  onViewDetails,
  onAddToWishlist,
  wishlistItems,
  getProductRating
}) {
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      !selectedCategory || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="tagline">NEW COLLECTION 2026</span>

          <h1>
            Discover Your
            <span> Perfect Style.</span>
          </h1>

          <p>
            Explore premium products with amazing quality
            and the best shopping experience.
          </p>

          <div className="hero-buttons">
            <button className="shop-btn">Shop Now →</button>
            <button className="explore-btn">
              Explore Collection
            </button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800"
            alt="Shopping Collection"
          />
        </div>
      </section>

      <section className="categories-section" id="categories">
        <h2>Shop By Categories</h2>
        <p>Explore products by your favourite categories</p>

        <div className="categories-grid">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onCategoryClick={onCategorySelect}
            />
          ))}
        </div>
      </section>

      <section className="products-section" id="products">
        <div className="products-header">
          <div>
            <span className="section-tag">OUR COLLECTION</span>

            <h2>
              {selectedCategory
                ? selectedCategory
                : searchQuery
                ? "Search Results"
                : "Featured Products"}
            </h2>

            <p>
              {searchQuery
                ? `Results for "${searchQuery}"`
                : "Discover our handpicked products."}
            </p>
          </div>

          <span className="product-count">
            {filteredProducts.length} Products
          </span>
        </div>

        {selectedCategory && (
          <button
            className="clear-filter-btn"
            onClick={() => onCategorySelect("")}
          >
            Clear Category Filter ✕
          </button>
        )}

        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => {
              const productRating = getProductRating(product);

              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onViewDetails={onViewDetails}
                  onAddToWishlist={onAddToWishlist}
                  isWishlisted={wishlistItems.some(
                    (item) => item.id === product.id
                  )}
                  averageRating={productRating.average}
                  reviewCount={productRating.count}
                />
              );
            })
          ) : (
            <h3 className="no-results">
              No products found!
            </h3>
          )}
        </div>
      </section>
    </>
  );
}

export default Home;
