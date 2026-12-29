import { X, RotateCcw } from "lucide-react";
import "./ShopSidebar.css";

const priceRangeOptions = [
  { value: "all", label: "All Prices" },
  { value: "under-500", label: "Under ₹500" },
  { value: "500-1000", label: "₹500 – ₹1,000" },
  { value: "1000-2500", label: "₹1,000 – ₹2,500" },
  { value: "above-2500", label: "Above ₹2,500" },
];

function ShopSidebar({
  categories,
  products,
  productTypes,
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  selectedTypes,
  onToggleType,
  inStockOnly,
  onInStockChange,
  onClearAll,
  hasActiveFilters,
  mobileOpen,
  onCloseMobile,
}) {
  const categoryList = ["All Products", ...categories.map((cat) => cat.name)];

  function getCategoryCount(categoryName) {
    if (categoryName === "All Products") return products.length;
    return products.filter((item) => item.category === categoryName).length;
  }

  return (
    <aside
      className={`shop-sidebar ${mobileOpen ? "open" : ""}`}
      aria-label="Product categories and filters"
    >
      {/* Mobile Header */}
      <div className="sidebar-mobile-header">
        <h3>Filter Products</h3>
        <button
          type="button"
          className="sidebar-close-btn"
          onClick={onCloseMobile}
          aria-label="Close filters"
        >
          <X size={20} />
        </button>
      </div>

      {/* Categories */}
      <div className="sidebar-block">
        <div className="sidebar-block-head">
          <h4>Categories</h4>
        </div>

        <ul className="sidebar-category-list">
          {categoryList.map((categoryName) => {
            const isActive = selectedCategory === categoryName;
            return (
              <li key={categoryName}>
                <button
                  type="button"
                  className={`sidebar-category-btn ${isActive ? "active" : ""}`}
                  onClick={() => onCategoryChange(categoryName)}
                >
                  <span>{categoryName}</span>
                  <span className="sidebar-count">
                    {getCategoryCount(categoryName)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Price Range */}
      <div className="sidebar-block">
        <h4>Price Range</h4>
        <div className="sidebar-radio-list">
          {priceRangeOptions.map((option) => (
            <label className="sidebar-option" key={option.value}>
              <input
                type="radio"
                name="price-range"
                value={option.value}
                checked={priceRange === option.value}
                onChange={() => onPriceRangeChange(option.value)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Product Type Checkboxes */}
      <div className="sidebar-block">
        <h4>Product Type</h4>
        <div className="sidebar-check-list">
          {productTypes.map((type) => (
            <label className="sidebar-option" key={type}>
              <input
                type="checkbox"
                checked={selectedTypes.includes(type)}
                onChange={() => onToggleType(type)}
              />
              <span>{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div className="sidebar-block">
        <h4>Availability</h4>
        <label className="sidebar-option">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => onInStockChange(e.target.checked)}
          />
          <span>In Stock Only</span>
        </label>
      </div>

      {/* Clear All Filters */}
      <button
        type="button"
        className="sidebar-clear-btn"
        onClick={onClearAll}
        disabled={!hasActiveFilters}
      >
        <RotateCcw size={15} />
        Clear All Filters
      </button>

      {/* Mobile Apply Button */}
      <button
        type="button"
        className="sidebar-apply-btn"
        onClick={onCloseMobile}
      >
        View Results
      </button>
    </aside>
  );
}

export default ShopSidebar;
