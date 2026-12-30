import { useState } from "react";
import {
  SlidersHorizontal,
  Search,
  X,
  ChevronDown,
  Info,
  Sun,
  Orbit,
} from "lucide-react";
import ProductCard from "./ProductCard";
import "./ShopProducts.css";

function ShopProducts({
  products,
  scopedCount,
  selectedCategory,
  activeMukhiInfo,
  onSelectMukhi,
  hasDemoItemsVisible,
  demoNotice,
  sortBy,
  onSortChange,
  searchQuery,
  onSearchChange,
  activeChips,
  onOpenMobileFilters,
  onClearAll,
  hasActiveFilters,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onViewDetails,
}) {
  const [expandedMukhiId, setExpandedMukhiId] = useState(null);

  const isSignificanceOpen =
    Boolean(activeMukhiInfo) && expandedMukhiId === activeMukhiInfo.id;

  const countContextLabel =
    selectedCategory === "Rudraksha"
      ? activeMukhiInfo
        ? `${activeMukhiInfo.key} products`
        : "Rudraksha products"
      : selectedCategory === "Gems"
      ? "Gems"
      : "products";

  return (
    <div className="shop-products-area">
      {/* Toolbar: Mobile Filter Trigger, Live Count, Search & Sort */}
      <div className="shop-toolbar">
        <div className="shop-toolbar-left">
          <button
            type="button"
            className="mobile-filter-trigger"
            onClick={onOpenMobileFilters}
          >
            <SlidersHorizontal size={14} aria-hidden="true" />
            Filters
            {activeChips.length > 0 && (
              <span className="mobile-filter-badge">{activeChips.length}</span>
            )}
          </button>

          <p className="shop-showing-count" aria-live="polite">
            Showing <strong>{products.length}</strong> of{" "}
            <strong>{scopedCount}</strong> {countContextLabel}
          </p>
        </div>

        <div className="shop-toolbar-right">
          <div className="shop-search-box">
            <Search size={14} className="shop-search-icon" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={
                selectedCategory === "Rudraksha"
                  ? activeMukhiInfo
                    ? `Search ${activeMukhiInfo.key}...`
                    : "Search Rudraksha..."
                  : selectedCategory === "Gems"
                  ? "Search Gems..."
                  : "Search products..."
              }
              aria-label="Search store products"
            />
            {searchQuery && (
              <button
                type="button"
                className="shop-search-clear"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
              >
                <X size={12} />
              </button>
            )}
          </div>

          <label className="shop-sort-wrap">
            <span>Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name-az">Name: A to Z</option>
            </select>
          </label>
        </div>
      </div>

      {/* Removable Active Filter Chips */}
      {activeChips.length > 0 && (
        <div className="shop-active-chips" aria-label="Active filters">
          {activeChips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              className="shop-filter-chip"
              onClick={chip.onRemove}
              aria-label={`Remove filter ${chip.label}`}
            >
              <span>{chip.label}</span>
              <X size={11} aria-hidden="true" />
            </button>
          ))}
          <button
            type="button"
            className="shop-chips-clear"
            onClick={onClearAll}
          >
            Clear all
          </button>
        </div>
      )}

      {/* Compact Rudraksha Mukhi Banner (Slim height, expandable significance) */}
      {selectedCategory === "Rudraksha" && activeMukhiInfo && (
        <div className="mukhi-compact-banner">
          <div className="mukhi-compact-main">
            <div className="mukhi-compact-emblem" aria-hidden="true">
              <strong>{activeMukhiInfo.mukhi}</strong>
              <span>Mukhi</span>
            </div>

            <div className="mukhi-compact-info">
              <div className="mukhi-compact-top">
                <h2>{activeMukhiInfo.name}</h2>
                <div className="mukhi-compact-meta">
                  {activeMukhiInfo.deity && (
                    <span className="mukhi-inline-meta">
                      <Sun size={12} aria-hidden="true" />
                      <small>Deity:</small> {activeMukhiInfo.deity}
                    </span>
                  )}
                  {activeMukhiInfo.planet && (
                    <span className="mukhi-inline-meta">
                      <Orbit size={12} aria-hidden="true" />
                      <small>Planet:</small> {activeMukhiInfo.planet}
                    </span>
                  )}
                </div>
              </div>
              <p className="mukhi-compact-short">{activeMukhiInfo.short}</p>
            </div>

            <div className="mukhi-compact-actions">
              {activeMukhiInfo.description && (
                <button
                  type="button"
                  className="mukhi-expand-btn"
                  onClick={() =>
                    setExpandedMukhiId(
                      isSignificanceOpen ? null : activeMukhiInfo.id
                    )
                  }
                  aria-expanded={isSignificanceOpen}
                  aria-controls="mukhi-significance-detail"
                >
                  <span>
                    {isSignificanceOpen ? "Hide Significance" : "Significance"}
                  </span>
                  <ChevronDown
                    size={13}
                    className={`mukhi-expand-icon ${
                      isSignificanceOpen ? "open" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              )}
              <button
                type="button"
                className="mukhi-all-link"
                onClick={() => onSelectMukhi("all")}
              >
                All Mukhi
              </button>
            </div>
          </div>

          {activeMukhiInfo.description && (
            <div
              className={`mukhi-significance-collapse ${
                isSignificanceOpen ? "open" : ""
              }`}
              id="mukhi-significance-detail"
            >
              <div className="mukhi-significance-inner">
                <p>
                  <strong>Traditional Significance:</strong>{" "}
                  {activeMukhiInfo.description}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Honest, compact notice when demo Rudraksha records are shown */}
      {hasDemoItemsVisible && (
        <div className="shop-demo-banner" role="note">
          <Info size={14} aria-hidden="true" />
          <span>{demoNotice}</span>
        </div>
      )}

      {/* Product Grid or Empty Filter State */}
      <div className="shop-products-content">
        {products.length > 0 ? (
          <div className="shop-products-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        ) : (
          <div className="shop-empty-state">
            <h3>No matching products found</h3>
            <p>
              Try adjusting your active filters, price range, or search query to
              view available products.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                className="shop-empty-reset-btn"
                onClick={onClearAll}
              >
                Clear All Filters
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ShopProducts;
