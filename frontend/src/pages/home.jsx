import { useState } from "react";
import products from "../data/products";
import categories from "../data/categories";
import ProductCard from "../components/ProductCard";
import CategoryCard from "../components/CategoryCard";

function Home({
  searchQuery = "",
  selectedCategory,
  onCategorySelect,
  onAddToCart,
  onViewDetails,
  onAddToWishlist,
  wishlistItems = [],
  getProductRating,
  onSearch,
  getAvailableStock,
  cartItems = []
}) {
  const [sortBy, setSortBy] = useState("default");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  // Filter Products
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      !selectedCategory || product.category === selectedCategory;

    const matchesMinPrice =
      minPrice === "" || product.price >= Number(minPrice);

    const matchesMaxPrice =
      maxPrice === "" || product.price <= Number(maxPrice);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesMinPrice &&
      matchesMaxPrice
    );
  });

  // Sort Products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;

      case "price-high":
        return b.price - a.price;

      case "rating":
        return (
          Number(getProductRating?.(b)?.average ?? b.rating) -
          Number(getProductRating?.(a)?.average ?? a.rating)
        );

      case "name":
        return a.name.localeCompare(b.name);

      default:
        return 0;
    }
  });

  // Clear All Filters
  const handleClearFilters = () => {
    setSortBy("default");
    setMinPrice("");
    setMaxPrice("");
    onCategorySelect("");
    onSearch?.("");
  };

  return (
    <>
      {/* HERO SECTION */}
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
            <button
              className="shop-btn"
              onClick={() =>
                document.getElementById("products")?.scrollIntoView({
                  behavior: "smooth"
                })
              }
            >
              Shop Now →
            </button>

            <button
              className="explore-btn"
              onClick={() =>
                document.getElementById("categories")?.scrollIntoView({
                  behavior: "smooth"
                })
              }
            >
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

      {/* CATEGORIES SECTION */}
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

      {/* PRODUCTS SECTION */}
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
            {sortedProducts.length} Products
          </span>
        </div>

        {/* ADVANCED FILTERS */}
        <div className="advanced-filters">

          <div className="filter-group">
            <label>Sort Products</label>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Default Sorting</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>

          <div className="filter-group price-filter">
            <label>Minimum Price (₹)</label>

            <input
              type="number"
              min="0"
              placeholder="Min Price"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
          </div>

          <div className="filter-group price-filter">
            <label>Maximum Price (₹)</label>

            <input
              type="number"
              min="0"
              placeholder="Max Price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>

          <button
            className="clear-all-filters"
            onClick={handleClearFilters}
          >
            Clear All ✕
          </button>

        </div>

        {/* ACTIVE CATEGORY */}
        {selectedCategory && (
          <div className="active-filter">
            Category: {selectedCategory}

            <button onClick={() => onCategorySelect("")}>
              ✕
            </button>
          </div>
        )}

        {/* PRODUCT GRID */}
        <div className="products-grid">

          {sortedProducts.length > 0 ? (

            sortedProducts.map((product) => {
              const productRating = getProductRating
                ? getProductRating(product)
                : { average: product.rating, count: 0 };

              const cartQuantity =
                cartItems.find((item) => item.id === product.id)
                  ?.quantity || 0;

              const availableStock = getAvailableStock
                ? getAvailableStock(product.id)
                : Math.max(0, (product.stock || 0) - cartQuantity);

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
                  cartQuantity={cartQuantity}
                  availableStock={availableStock}
                />
              );
            })

          ) : (

            <h3 className="no-results">
              No products found! Try changing your filters.
            </h3>

          )}

        </div>
      </section>
    </>
  );
}

export default Home;