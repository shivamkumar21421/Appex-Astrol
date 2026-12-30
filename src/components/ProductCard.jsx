import { useState, useEffect, useRef } from "react";
import { ShoppingBag, Heart, Check, Eye, Star } from "lucide-react";
import "./ProductCard.css";

function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onViewDetails,
}) {
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const hasDiscount = product.oldPrice && product.oldPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;
  const isOutOfStock = product.availability === "Out of Stock";
  const hasRating = typeof product.rating === "number" && product.rating > 0;

  function formatINR(amount) {
    return `₹${amount.toLocaleString("en-IN")}`;
  }

  function handleAddClick() {
    if (isOutOfStock) return;
    onAddToCart(product);
    setJustAdded(true);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setJustAdded(false);
    }, 1200);
  }

  return (
    <article
      className={`shop-product-card ${isOutOfStock ? "is-out-of-stock" : ""}`}
    >
      <div className="shop-product-image">
        <img src={product.image} alt={product.name} loading="lazy" />

        {discountPercent ? (
          <span className="shop-discount-badge">{discountPercent}% OFF</span>
        ) : product.isDemo ? (
          <span className="shop-demo-badge">DEMO</span>
        ) : null}

        <button
          type="button"
          className={`shop-wishlist-btn ${isWishlisted ? "saved" : ""}`}
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          <Heart
            size={15}
            strokeWidth={1.9}
            fill={isWishlisted ? "#6f1d24" : "none"}
          />
        </button>
      </div>

      <div className="shop-product-info">
        <div className="shop-product-meta">
          <span className="shop-meta-cat">
            {product.category} &bull; {product.productType}
          </span>
          {isOutOfStock && (
            <span className="shop-stock-tag">Out of Stock</span>
          )}
        </div>

        <h3 title={product.name}>{product.name}</h3>

        {hasRating && (
          <div className="shop-product-rating">
            <Star size={12} fill="#c17a24" stroke="#c17a24" aria-hidden="true" />
            <strong>{product.rating.toFixed(1)}</strong>
            {typeof product.reviewCount === "number" && (
              <span>({product.reviewCount})</span>
            )}
          </div>
        )}

        {product.description ? (
          <p className="shop-product-desc">{product.description}</p>
        ) : (
          <p className="shop-product-desc is-empty" aria-hidden="true" />
        )}

        <div className="shop-price-wrap">
          <div className="shop-product-price">
            <strong className="shop-current-price">
              {formatINR(product.price)}
            </strong>
            {hasDiscount && (
              <del className="shop-old-price">
                {formatINR(product.oldPrice)}
              </del>
            )}
          </div>
          {product.taxNote && (
            <span className="shop-tax-note">{product.taxNote}</span>
          )}
        </div>

        <div className="shop-card-actions">
          <button
            type="button"
            className={`shop-add-btn ${justAdded ? "added" : ""}`}
            onClick={handleAddClick}
            disabled={isOutOfStock}
          >
            {isOutOfStock ? (
              "Out of Stock"
            ) : justAdded ? (
              <>
                <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                Added
              </>
            ) : (
              <>
                <ShoppingBag size={14} strokeWidth={2} aria-hidden="true" />
                Add to Cart
              </>
            )}
          </button>

          <button
            type="button"
            className="shop-details-btn"
            onClick={() => onViewDetails(product)}
            aria-label={`View details for ${product.name}`}
          >
            <Eye size={14} strokeWidth={1.9} aria-hidden="true" />
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
