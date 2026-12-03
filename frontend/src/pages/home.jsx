function Home() {
  return (
    <section className="hero">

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
  );
}

export default Home;