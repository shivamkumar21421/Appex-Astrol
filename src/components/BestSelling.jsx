import { useState } from "react";
import { ShoppingBag, Heart, Check, Search, X, ArrowRight } from "lucide-react";
import { products } from "../data/products";
import "./BestSelling.css";

function BestSelling({
  onOpenShop,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [recentlyAddedId, setRecentlyAddedId] = useState(null);

  const trimmedQuery = searchQuery.trim().toLowerCase();

  // Show the 4 featured Gems on the homepage when not searching,
  // or filter across all 18 real Gems products when searching by name.
  const displayedProducts = trimmedQuery
    ? products.filter((product) =>
        product.name.toLowerCase().includes(trimmedQuery)
      )
    : products.filter((product) => product.featured);

  function handleAddClick(product) {
    onAddToCart(product);
    setRecentlyAddedId(product.id);

    setTimeout(() => {
      setRecentlyAddedId((currentId) =>
        currentId === product.id ? null : currentId
      );
    }, 1200);
  }

  function formatINR(amount) {
    return `₹${amount.toLocaleString("en-IN")}`;
  }

  function getDiscountPercent(price, oldPrice) {
    if (!oldPrice || oldPrice <= price) return null;
    return Math.round(((oldPrice - price) / oldPrice) * 100);
  }

  return (
    <section className="bestselling-section" id="products">
      <div className="bestselling-inner">
        <div className="bestselling-heading">
          <p className="bestselling-subtitle">FROM ASTROSANATANI LIFESTYLE</p>
          <h2>
            Featured <span>Gemstones</span>
          </h2>
          <p className="bestselling-description">
            Explore real Jyotish Ratnas from our Gems collection, with live
            pricing and quick wishlist or cart actions.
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
              placeholder="Search Gems by name (e.g. Pukhraj, Neelam, Ruby, Moti)..."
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

        {trimmedQuery && displayedProducts.length > 0 && (
          <p className="results-summary">
            Showing {displayedProducts.length}{" "}
            {displayedProducts.length === 1 ? "result" : "results"} for &ldquo;
            {searchQuery.trim()}&rdquo;
          </p>
        )}

        {displayedProducts.length === 0 ? (
          <div className="no-products">
            <p>No Gems found matching &ldquo;{searchQuery.trim()}&rdquo;.</p>
            <button
              type="button"
              className="reset-search-btn"
              onClick={() => setSearchQuery("")}
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="products-grid">
            {displayedProducts.map((product) => {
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
                    <span className="product-category">
                      {product.category} • {product.productType}
                    </span>

                    <h3>{product.name}</h3>

                    {product.description && (
                      <p className="product-short-desc">
                        {product.description}
                      </p>
                    )}

                    <div className="product-price-wrap">
                      <div className="product-price">
                        <span className="current-price">
                          {formatINR(product.price)}
                        </span>
                        {product.oldPrice && (
                          <del className="old-price">
                            {formatINR(product.oldPrice)}
                          </del>
                        )}
                        {discount && (
                          <span className="discount-tag">{discount}% off</span>
                        )}
                      </div>
                      <span className="product-tax-note">{product.taxNote}</span>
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
              View All {products.length} Gems in Store
              <ArrowRight size={17} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default BestSelling;
