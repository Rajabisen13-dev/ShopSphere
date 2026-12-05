import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Home({ searchQuery }) {

  const filteredProducts = products.filter((product) => {
    return (
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <>
      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">

          <span className="tagline">
            NEW COLLECTION 2026
          </span>

          <h1>
            Discover Your
            <span> Perfect Style.</span>
          </h1>

          <p>
            Explore premium products with amazing quality
            and the best shopping experience.
          </p>

          <div className="hero-buttons">
            <button className="shop-btn">
              Shop Now →
            </button>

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

      {/* Products Section */}
      <section className="products-section" id="products">

        <h2>
          {searchQuery ? "Search Results" : "Featured Products"}
        </h2>

        <p>
          {searchQuery
            ? `Results for "${searchQuery}"`
            : "Explore our latest collection"}
        </p>

        <p className="product-count">
  {filteredProducts.length} products found
</p>

        <div className="products-grid">

          {filteredProducts.length > 0 ? (

            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))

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