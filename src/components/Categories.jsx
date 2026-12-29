import { ArrowUpRight } from "lucide-react";
import { categories, products } from "../data/products";
import "./Categories.css";

function Categories({ onSelectCategory, onOpenShopCategory }) {
  // Count how many sample products belong to each category
  function getItemCount(categoryName) {
    return products.filter((item) => item.category === categoryName).length;
  }

  function handleCategoryClick(categoryName) {
    if (onOpenShopCategory) {
      onOpenShopCategory(categoryName);
      return;
    }

    if (onSelectCategory) {
      onSelectCategory(categoryName);
    }

    const productsSection = document.getElementById("products");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <section className="categories-section" id="shop">
      <div className="categories-heading">
        <p className="categories-subtitle">EXPLORE OUR COLLECTION</p>

        <h2>
          Discover Your <span>Spiritual Essentials</span>
        </h2>

        <p className="categories-description">
          Explore carefully organized collections inspired by the timeless
          traditions of Sanatan Dharma. Select a category to view items.
        </p>
      </div>

      <div className="categories-grid">
        {categories.map((category) => {
          const itemCount = getItemCount(category.name);

          return (
            <button
              type="button"
              className="category-card"
              key={category.name}
              onClick={() => handleCategoryClick(category.name)}
              aria-label={`Explore ${category.name} collection`}
            >
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
              />

              <span className="category-count-badge">
                {itemCount} {itemCount === 1 ? "Item" : "Items"}
              </span>

              <div className="category-overlay">
                <div className="category-text">
                  <span className="category-tagline">{category.tagline}</span>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                </div>

                <span className="category-link">
                  Explore <ArrowUpRight size={18} />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default Categories;
