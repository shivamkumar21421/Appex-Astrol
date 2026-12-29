import { useState } from "react";
import { X, ShoppingBag, Heart, ChevronRight } from "lucide-react";
import { categories, products } from "../data/products";
import ShopSidebar from "./ShopSidebar";
import ShopProducts from "./ShopProducts";
import "./Shop.css";

function Shop({
  initialCategory,
  onGoHome,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
}) {
  const [selectedCategory, setSelectedCategory] = useState(
    initialCategory || "All Products"
  );
  const [priceRange, setPriceRange] = useState("all");
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(null);

  // Build unique product type list directly from the central products array
  const productTypes = [...new Set(products.map((item) => item.productType))];

  // Toggle product type checkbox on/off
  function handleToggleType(type) {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  }

  function handleClearAll() {
    setSelectedCategory("All Products");
    setPriceRange("all");
    setSelectedTypes([]);
    setInStockOnly(false);
    setSearchQuery("");
  }

  const hasActiveFilters =
    selectedCategory !== "All Products" ||
    priceRange !== "all" ||
    selectedTypes.length > 0 ||
    inStockOnly ||
    searchQuery.trim() !== "";

  // 1. Filter products using basic JavaScript filter()
  const filteredProducts = products.filter((item) => {
    const matchesCategory =
      selectedCategory === "All Products" || item.category === selectedCategory;

    const matchesPrice =
      priceRange === "all" ||
      (priceRange === "under-500" && item.price < 500) ||
      (priceRange === "500-1000" && item.price >= 500 && item.price <= 1000) ||
      (priceRange === "1000-2500" && item.price > 1000 && item.price <= 2500) ||
      (priceRange === "above-2500" && item.price > 2500);

    const matchesType =
      selectedTypes.length === 0 || selectedTypes.includes(item.productType);

    const matchesAvailability = !inStockOnly || item.inStock;

    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);

    return (
      matchesCategory &&
      matchesPrice &&
      matchesType &&
      matchesAvailability &&
      matchesSearch
    );
  });

  // 2. Sort a copy of the filtered array using basic JavaScript sort()
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "name-az") return a.name.localeCompare(b.name);
    // Default "featured": keep bestsellers first, then original order
    return Number(b.isBestseller) - Number(a.isBestseller);
  });

  return (
    <section className="shop-page">
      {/* Store Header */}
      <div className="shop-header">
        <div className="shop-header-inner">
          <nav className="shop-breadcrumb" aria-label="Breadcrumb">
            <button type="button" onClick={onGoHome}>
              Home
            </button>
            <ChevronRight size={14} />
            <span>Shop</span>
          </nav>

          <div className="shop-header-row">
            <div>
              <h1>
                Shop <span>Spiritual Essentials</span>
              </h1>
              <p>
                Browse our complete frontend demo collection of Rudraksha,
                sacred malas, natural stones, yantras, and daily puja items.
              </p>
            </div>

            <div className="shop-total-pill">
              <strong>{products.length}</strong> Products
            </div>
          </div>
        </div>
      </div>

      {/* Main Store Layout: Left Sidebar + Right Product Listing */}
      <div className="shop-layout">
        {mobileFiltersOpen && (
          <div
            className="sidebar-backdrop"
            onClick={() => setMobileFiltersOpen(false)}
          />
        )}

        <ShopSidebar
          categories={categories}
          products={products}
          productTypes={productTypes}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          priceRange={priceRange}
          onPriceRangeChange={setPriceRange}
          selectedTypes={selectedTypes}
          onToggleType={handleToggleType}
          inStockOnly={inStockOnly}
          onInStockChange={setInStockOnly}
          onClearAll={handleClearAll}
          hasActiveFilters={hasActiveFilters}
          mobileOpen={mobileFiltersOpen}
          onCloseMobile={() => setMobileFiltersOpen(false)}
        />

        <ShopProducts
          products={sortedProducts}
          totalCatalogCount={products.length}
          sortBy={sortBy}
          onSortChange={setSortBy}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenMobileFilters={() => setMobileFiltersOpen(true)}
          onClearAll={handleClearAll}
          hasActiveFilters={hasActiveFilters}
          wishlistIds={wishlistIds}
          onToggleWishlist={onToggleWishlist}
          onAddToCart={onAddToCart}
          onViewDetails={setActiveProduct}
        />
      </div>

      {/* Product Details Modal */}
      {activeProduct && (
        <div
          className="details-modal-overlay"
          onClick={() => setActiveProduct(null)}
        >
          <div
            className="details-modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={activeProduct.name}
          >
            <button
              type="button"
              className="details-modal-close"
              onClick={() => setActiveProduct(null)}
              aria-label="Close product details"
            >
              <X size={20} />
            </button>

            <div className="details-modal-image">
              <img src={activeProduct.image} alt={activeProduct.name} />
            </div>

            <div className="details-modal-body">
              <span className="details-modal-cat">
                {activeProduct.category} • {activeProduct.productType}
              </span>
              <h2>{activeProduct.name}</h2>

              <div className="details-modal-price">
                <strong>₹{activeProduct.price}</strong>
                {activeProduct.oldPrice &&
                  activeProduct.oldPrice > activeProduct.price && (
                    <del>₹{activeProduct.oldPrice}</del>
                  )}
                <span
                  className={`details-stock-tag ${
                    activeProduct.inStock ? "in-stock" : "out-stock"
                  }`}
                >
                  {activeProduct.inStock ? "In Stock (Demo)" : "Out of Stock (Demo)"}
                </span>
              </div>

              <p className="details-modal-text">{activeProduct.details}</p>

              <p className="details-modal-note">
                Frontend demo item — prices and availability are illustrative
                sample data only.
              </p>

              <div className="details-modal-actions">
                <button
                  type="button"
                  className="details-add-btn"
                  disabled={!activeProduct.inStock}
                  onClick={() => {
                    onAddToCart(activeProduct);
                    setActiveProduct(null);
                  }}
                >
                  <ShoppingBag size={17} />
                  {activeProduct.inStock ? "Add to Cart" : "Unavailable"}
                </button>

                <button
                  type="button"
                  className={`details-wish-btn ${
                    wishlistIds.includes(activeProduct.id) ? "saved" : ""
                  }`}
                  onClick={() => onToggleWishlist(activeProduct.id)}
                >
                  <Heart
                    size={17}
                    fill={
                      wishlistIds.includes(activeProduct.id)
                        ? "#6f1d24"
                        : "none"
                    }
                  />
                  {wishlistIds.includes(activeProduct.id) ? "Saved" : "Wishlist"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Shop;
