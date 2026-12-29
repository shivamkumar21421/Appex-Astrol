import { SlidersHorizontal, Search, X } from "lucide-react";
import ProductCard from "./ProductCard";
import "./ShopProducts.css";

function ShopProducts({
  products,
  totalCatalogCount,
  sortBy,
  onSortChange,
  searchQuery,
  onSearchChange,
  onOpenMobileFilters,
  onClearAll,
  hasActiveFilters,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onViewDetails,
}) {
  return (
    <div className="shop-products-area">
      {/* Toolbar: Search, Mobile Filter Trigger, Count & Sort */}
      <div className="shop-toolbar">
        <div className="shop-toolbar-left">
          <button
            type="button"
            className="mobile-filter-trigger"
            onClick={onOpenMobileFilters}
          >
            <SlidersHorizontal size={16} />
            Filters
          </button>

          <p className="shop-showing-count">
            Showing <strong>{products.length}</strong> of{" "}
            <strong>{totalCatalogCount}</strong> products
          </p>
        </div>

        <div className="shop-toolbar-right">
          <div className="shop-search-box">
            <Search size={16} className="shop-search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search in store..."
              aria-label="Search store products"
            />
            {searchQuery && (
              <button
                type="button"
                className="shop-search-clear"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <label className="shop-sort-wrap">
            <span>Sort by:</span>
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

      {/* Product Grid or Empty State */}
      {products.length === 0 ? (
        <div className="shop-empty-state">
          <h3>No matching products found</h3>
          <p>
            Try adjusting your category, price range, product type, or search
            text.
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
      ) : (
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
      )}
    </div>
  );
}

export default ShopProducts;
