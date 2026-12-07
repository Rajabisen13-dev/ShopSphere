function CategoryCard({ category, onCategoryClick }) {
  return (
    <div
      className="category-card"
      onClick={() => onCategoryClick(category.name)}
    >
      <img
        src={category.image}
        alt={category.name}
      />

      <div className="category-overlay">
        <h3>{category.name}</h3>
        <span>Explore Now →</span>
      </div>
    </div>
  );
}

export default CategoryCard;