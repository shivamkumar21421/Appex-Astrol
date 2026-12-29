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

  function handleAddClick() {
    if (!product.inStock) return;
    onAddToCart(product);
    setJustAdded(true);

    setTimeout(() => {
      setJustAdded(false);
    }, 1200);
  }

  return (
    <article
      className={`shop-product-card ${!product.inStock ? "out-of-stock" : ""}`}
    >
      <div className="shop-product-image">
        <img src={product.image} alt={product.name} loading="lazy" />

        {/* Product Labels */}
        <div className="shop-badges">
          {!product.inStock ? (
            <span className="shop-badge muted">Out of Stock</span>
          ) : product.isBestseller ? (
            <span className="shop-badge bestseller">Bestseller</span>
          ) : product.isNewArrival ? (
            <span className="shop-badge new">New Arrival</span>
          ) : null}
        </div>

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

        <p className="shop-product-desc">{product.description}</p>

        <div className="shop-product-price">
          <strong className="shop-current-price">₹{product.price}</strong>
          {hasDiscount && (
            <del className="shop-old-price">₹{product.oldPrice}</del>
          )}
          {discountPercent && (
            <span className="shop-discount">{discountPercent}% off</span>
          )}
        </div>

        <div className="shop-card-actions">
          <button
            type="button"
            className={`shop-add-btn ${justAdded ? "added" : ""}`}
            onClick={handleAddClick}
            disabled={!product.inStock}
          >
            {!product.inStock ? (
              "Unavailable"
            ) : justAdded ? (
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
