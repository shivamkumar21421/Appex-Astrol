import { useState } from "react";
import { ShoppingBag, Heart, Check, Search, X, ArrowRight } from "lucide-react";
import { categories, products } from "../data/products";
import "./BestSelling.css";

function BestSelling({
  selectedCategory,
  onSelectCategory,
  onOpenShop,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  // Briefly show "Added" feedback on the clicked product button
  const [recentlyAddedId, setRecentlyAddedId] = useState(null);

  const filterTabs = ["All", ...categories.map((cat) => cat.name)];
  const trimmedQuery = searchQuery.trim().toLowerCase();

  // Keep homepage Best Selling compact: show bestsellers when viewing "All" without search
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch =
      !trimmedQuery || product.name.toLowerCase().includes(trimmedQuery);
    const isFeaturedView =
      selectedCategory !== "All" || trimmedQuery || product.isBestseller;

    return matchesCategory && matchesSearch && isFeaturedView;
  });

  function handleAddClick(product) {
    onAddToCart(product);
    setRecentlyAddedId(product.id);

    setTimeout(() => {
      setRecentlyAddedId((currentId) =>
        currentId === product.id ? null : currentId
      );
    }, 1200);
  }

  function handleResetFilters() {
    setSearchQuery("");
    onSelectCategory("All");
  }

  function getDiscountPercent(price, oldPrice) {
    if (!oldPrice || oldPrice <= price) return null;
    return Math.round(((oldPrice - price) / oldPrice) * 100);
  }

  return (
    <section className="bestselling-section" id="products">
      <div className="bestselling-inner">
        <div className="bestselling-heading">
          <p className="bestselling-subtitle">CURATED COLLECTION</p>
          <h2>
            Best Selling <span>Products</span>
          </h2>
          <p className="bestselling-description">
            Simple, traditional essentials arranged clearly so you can search,
            filter by category, save to your wishlist, or add to your bag.
          </p>
        </div>

        {/* Search Input Near Products */}
        <div className="products-search-wrap">
          <div className="products-search-box">
            <Search size={18} className="products-search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products by name (e.g. Rudraksha, Mala, Diya)..."
              aria-label="Search products by name"
            />
            {searchQuery && (
              <button
                type="button"
                className="products-search-clear"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="filter-bar" role="tablist" aria-label="Filter products">
          {filterTabs.map((tab) => (
            <button
              type="button"
              key={tab}
              role="tab"
              aria-selected={selectedCategory === tab}
              className={`filter-pill ${selectedCategory === tab ? "active" : ""}`}
              onClick={() => onSelectCategory(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Active Result Count */}
        {(trimmedQuery || selectedCategory !== "All") &&
          filteredProducts.length > 0 && (
            <p className="results-summary">
              Showing {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
              {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
              {trimmedQuery ? ` for "${searchQuery.trim()}"` : ""}
            </p>
          )}

        {filteredProducts.length === 0 ? (
          <div className="no-products">
            <p>No products found matching your search and category filter.</p>
            <button
              type="button"
              className="filter-pill active"
              onClick={handleResetFilters}
            >
              Reset Search &amp; Filters
            </button>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((product) => {
              const isWishlisted = wishlistIds.includes(product.id);
              const isAdded = recentlyAddedId === product.id;
              const discount = getDiscountPercent(
                product.price,
                product.oldPrice
              );

              return (
                <article className="product-card" key={product.id}>
                  <div className="product-image">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />

                    {product.isBestseller && (
                      <span className="bestseller-badge">Bestseller</span>
                    )}

                    <button
                      type="button"
                      className={`wishlist-btn ${isWishlisted ? "saved" : ""}`}
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={
                        isWishlisted
                          ? `Remove ${product.name} from wishlist`
                          : `Add ${product.name} to wishlist`
                      }
                      title={
                        isWishlisted
                          ? "Remove from Wishlist"
                          : "Save to Wishlist"
                      }
                    >
                      <Heart
                        size={18}
                        fill={isWishlisted ? "#6f1d24" : "none"}
                      />
                    </button>
                  </div>

                  <div className="product-details">
                    <span className="product-category">{product.category}</span>

                    <h3>{product.name}</h3>

                    <p className="product-short-desc">{product.description}</p>

                    <div className="product-price">
                      <span className="current-price">₹{product.price}</span>
                      {product.oldPrice && (
                        <del className="old-price">₹{product.oldPrice}</del>
                      )}
                      {discount && (
                        <span className="discount-tag">{discount}% off</span>
                      )}
                    </div>

                    <button
                      type="button"
                      className={`add-cart-btn ${isAdded ? "added" : ""}`}
                      onClick={() => handleAddClick(product)}
                    >
                      {isAdded ? (
                        <>
                          <Check size={17} />
                          Added to Cart
                        </>
                      ) : (
                        <>
                          <ShoppingBag size={17} />
                          Add to Cart
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {onOpenShop && (
          <div className="bestselling-footer-cta">
            <button
              type="button"
              className="view-store-btn"
              onClick={onOpenShop}
            >
              View All {products.length} Products in Store
              <ArrowRight size={17} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default BestSelling;
