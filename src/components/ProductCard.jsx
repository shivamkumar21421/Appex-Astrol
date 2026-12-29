import { useState } from "react";
import { ShoppingBag, Heart, Check, Eye } from "lucide-react";
import "./ProductCard.css";

function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onViewDetails,
}) {
  const [justAdded, setJustAdded] = useState(false);

  const hasDiscount = product.oldPrice && product.oldPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;

  function formatINR(amount) {
    return `₹${amount.toLocaleString("en-IN")}`;
  }

  function handleAddClick() {
    onAddToCart(product);
    setJustAdded(true);

    setTimeout(() => {
      setJustAdded(false);
    }, 1200);
  }

  return (
    <article className="shop-product-card">
      <div className="shop-product-image">
        <img src={product.image} alt={product.name} loading="lazy" />

        {discountPercent && (
          <span className="shop-discount-badge">{discountPercent}% OFF</span>
        )}

        {/* Wishlist Heart */}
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
          <Heart size={18} fill={isWishlisted ? "#6f1d24" : "none"} />
        </button>
      </div>

      <div className="shop-product-info">
        <div className="shop-product-meta">
          <span>{product.category}</span>
          <span>{product.productType}</span>
        </div>

        <h3>{product.name}</h3>

        {product.description && (
          <p className="shop-product-desc">{product.description}</p>
        )}

        <div className="shop-price-wrap">
          <div className="shop-product-price">
            <strong className="shop-current-price">
              {formatINR(product.price)}
            </strong>
            {hasDiscount && (
              <del className="shop-old-price">{formatINR(product.oldPrice)}</del>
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
          >
            {justAdded ? (
              <>
                <Check size={16} />
                Added
              </>
            ) : (
              <>
                <ShoppingBag size={16} />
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
            <Eye size={16} />
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
