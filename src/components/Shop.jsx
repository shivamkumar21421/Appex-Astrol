import { useState } from "react";
import {
  X,
  ShoppingBag,
  Heart,
  ChevronRight,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { categories, products, rudrakshaStatus } from "../data/products";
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
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(null);

  const productTypes = [...new Set(products.map((item) => item.productType))];

  function formatINR(amount) {
    return `₹${amount.toLocaleString("en-IN")}`;
  }

  function handleToggleType(type) {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  }

  function handleClearAll() {
    setSelectedCategory("All Products");
    setPriceRange("all");
    setSelectedTypes([]);
    setSearchQuery("");
  }

  const hasActiveFilters =
    selectedCategory !== "All Products" ||
    priceRange !== "all" ||
    selectedTypes.length > 0 ||
    searchQuery.trim() !== "";

  // 1. Filter products using basic JavaScript filter()
  const filteredProducts = products.filter((item) => {
    const matchesCategory =
      selectedCategory === "All Products" || item.category === selectedCategory;

    const matchesPrice =
      priceRange === "all" ||
      (priceRange === "under-2500" && item.price < 2500) ||
      (priceRange === "2500-5000" && item.price >= 2500 && item.price <= 5000) ||
      (priceRange === "5000-10000" && item.price > 5000 && item.price <= 10000) ||
      (priceRange === "above-10000" && item.price > 10000);

    const matchesType =
      selectedTypes.length === 0 || selectedTypes.includes(item.productType);

    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);

    return matchesCategory && matchesPrice && matchesType && matchesSearch;
  });

  // 2. Sort a copy of the filtered array using basic JavaScript sort()
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "name-az") return a.name.localeCompare(b.name);
    return Number(b.featured) - Number(a.featured);
  });

  return (
    <section className="shop-page">
      {/* Store Header */}
      <div className="shop-header">
        <div className="shop-header-inner">
          {/* <nav className="shop-breadcrumb" aria-label="Breadcrumb">
            <button type="button" onClick={onGoHome}>
              Home
            </button>
            <ChevronRight size={14} />
            <span>Shop</span>
            {selectedCategory !== "All Products" && (
              <>
                <ChevronRight size={14} />
                <span>{selectedCategory}</span>
              </>
            )}
          </nav> */}

          <div className="shop-header-row">
            <div>
              <h1>
                Shop <span>Rudraksha &amp; Gems</span>
              </h1>
              <p>
                Actual product catalogue imported from AstroSanatani Lifestyle—
                browse natural Jyotish Ratnas and check updates on our upcoming
                Rudraksha collection.
              </p>
            </div>

            <div className="shop-total-pill">
              <strong>{products.length}</strong> Live Gems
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
          onClearAll={handleClearAll}
          hasActiveFilters={hasActiveFilters}
          mobileOpen={mobileFiltersOpen}
          onCloseMobile={() => setMobileFiltersOpen(false)}
        />

        {selectedCategory === "Rudraksha" ? (
          <div className="rudraksha-coming-card">
            <div className="rudraksha-coming-image">
              <img
                src={rudrakshaStatus.showcaseImage}
                alt={rudrakshaStatus.showcaseTitle}
              />
            </div>

            <div className="rudraksha-coming-body">
              <span className="rudraksha-coming-tag">
                <Sparkles size={14} />
                Rudraksha Collection
              </span>
              <h2>{rudrakshaStatus.title}</h2>
              <p>{rudrakshaStatus.message}</p>
              <p className="rudraksha-coming-sub">
                Showcase item on homepage:{" "}
                <strong>{rudrakshaStatus.showcaseTitle}</strong> (no active
                online price is listed on the live Rudraksha collection page
                yet).
              </p>

              <div className="rudraksha-coming-actions">
                <button
                  type="button"
                  className="rudraksha-primary-btn"
                  onClick={() => setSelectedCategory("Gems")}
                >
                  Explore {products.length} Live Gems
                </button>
                <a
                  href={rudrakshaStatus.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rudraksha-external-link"
                >
                  View Official Page <ExternalLink size={15} />
                </a>
              </div>
            </div>
          </div>
        ) : (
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
        )}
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
                <strong>{formatINR(activeProduct.price)}</strong>
                {activeProduct.oldPrice &&
                  activeProduct.oldPrice > activeProduct.price && (
                    <del>{formatINR(activeProduct.oldPrice)}</del>
                  )}
                <span className="details-tax-pill">{activeProduct.taxNote}</span>
              </div>

              {activeProduct.description ? (
                <p className="details-modal-text">
                  {activeProduct.description}
                </p>
              ) : (
                <p className="details-modal-text">
                  No additional description is listed on the source product card
                  for this item.
                </p>
              )}

              {activeProduct.sourceUrl && (
                <a
                  href={activeProduct.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="details-source-link"
                >
                  View on AstroSanatani Lifestyle <ExternalLink size={14} />
                </a>
              )}

              <div className="details-modal-actions">
                <button
                  type="button"
                  className="details-add-btn"
                  onClick={() => {
                    onAddToCart(activeProduct);
                    setActiveProduct(null);
                  }}
                >
                  <ShoppingBag size={17} />
                  Add to Cart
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
