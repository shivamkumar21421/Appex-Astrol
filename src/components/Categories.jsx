import { ArrowUpRight } from "lucide-react";
import { categories, products } from "../data/products";
import "./Categories.css";

function Categories({ onSelectCategory, onOpenShopCategory }) {
  function getCountLabel(categoryName) {
    const count = products.filter((item) => item.category === categoryName).length;
    if (count === 0) return "Coming Soon";
    return `${count} ${count === 1 ? "Product" : "Products"}`;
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
        <p className="categories-subtitle">OUR COLLECTIONS</p>

        <h2>
          Explore <span>Rudraksha &amp; Gems</span>
        </h2>

        <p className="categories-description">
          AstroSanatani specializes in two signature collections—select a
          category below to browse in our store.
        </p>
      </div>

      <div className="categories-grid">
        {categories.map((category) => (
          <button
            type="button"
            className="category-card"
            key={category.name}
            onClick={() => handleCategoryClick(category.name)}
            aria-label={`Explore ${category.name} collection`}
          >
            <div
              className={`category-image-wrap ${
                category.imageFit === "contain" ? "contain-mode" : ""
              }`}
            >
              <img src={category.image} alt={category.name} loading="lazy" />
            </div>

            <span className="category-count-badge">
              {getCountLabel(category.name)}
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
        ))}
      </div>
    </section>
  );
}

export default Categories;
