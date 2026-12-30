import { useState, useEffect, useMemo } from "react";
import {
  X,
  ShoppingBag,
  Heart,
  ChevronRight,
  ExternalLink,
  // selectedType,
  // onTypeChange,
} from "lucide-react";
import { categories, products, rudrakshaStatus } from "../data/products";
import {
  rudrakshaTypes,
  getRudrakshaType,
  countRudrakshaByType,
} from "../data/rudrakshaGuide";
import ShopSidebar from "./ShopSidebar";
import ShopProducts from "./ShopProducts";
import "./Shop.css";

const PRICE_LABELS = {
  "under-2500": "Under ₹2,500",
  "2500-5000": "₹2,500 – ₹5,000",
  "5000-10000": "₹5,000 – ₹10,000",
  "above-10000": "Above ₹10,000",
};

// Non-destructive filter metadata resolver so original 18 Gems objects remain untouched.
function getProductAttributes(item) {
  if (item.category === "Rudraksha") {
    return {
      subCategory: item.subCategory || "Rudraksha",
      gender: item.gender || "Unisex",
      sizeRange: item.sizeRange || "Medium (9–14 mm)",
      material: item.material || "Natural Bead",
      availability: item.availability || "In Stock",
      taxType: item.taxNote || "",
    };
  }

  return {
    subCategory: item.productType || "Gemstone",
    gender: "Unisex",
    sizeRange:
      item.productType === "Ring"
        ? "Adjustable Ring"
        : item.productType === "Bracelet"
          ? "Free Size"
          : "Standard Loose Gem",
    material:
      item.productType === "Ring"
        ? "Stone with Ring"
        : item.productType === "Bracelet"
          ? "Natural Beaded Bracelet"
          : "Natural Gemstone",
    availability: "In Stock",
    taxType: item.taxNote || "GST inclusive",
  };
}

function buildFacetOptions(list, key) {
  const counts = new Map();
  list.forEach((item) => {
    const val = getProductAttributes(item)[key];
    if (!val) return;
    counts.set(val, (counts.get(val) || 0) + 1);
  });
  return Array.from(counts.entries()).map(([value, count]) => ({
    value,
    label: value,
    count,
  }));
}

function toggleArrayValue(list, value) {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

function Shop({
  initialCategory,
  selectedCategory: controlledCategory,
  onCategoryChange: setControlledCategory,
  selectedType,
  onTypeChange,
  searchQuery,
  onSearchChange: setSearchQuery,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
}) {

  const selectedCategory =
    controlledCategory || initialCategory || "All Products";
  const [selectedMukhi, setSelectedMukhi] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [selectedSubCategories, setSelectedSubCategories] = useState([]);
  const [selectedGenders, setSelectedGenders] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const [selectedAvailability, setSelectedAvailability] = useState([]);
  const [selectedTaxTypes, setSelectedTaxTypes] = useState([]);
  const [sortBy, setSortBy] = useState("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(null);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setActiveProduct(null);
        setMobileFiltersOpen(false);
      }
    }

    if (activeProduct || mobileFiltersOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeProduct, mobileFiltersOpen]);

  function formatINR(amount) {
    return `₹${amount.toLocaleString("en-IN")}`;
  }

  function resetAttributeFilters() {
    setSelectedSubCategories([]);
    setSelectedGenders([]);
    setSelectedSizes([]);
    setSelectedMaterials([]);
    setSelectedAvailability([]);
    setSelectedTaxTypes([]);
  }

  function handleCategoryChange(categoryName) {
    if (categoryName === selectedCategory) return;
    setControlledCategory(categoryName);
  }

  function handleSelectMukhi(mukhiKey) {
    setControlledCategory("Rudraksha");
    setSelectedMukhi(mukhiKey);
  }

  function handleClearAll() {
  setControlledCategory("All Products");
  onTypeChange("");
  setSelectedMukhi("all");
  setPriceRange("all");
  resetAttributeFilters();
  setSearchQuery("");
}


  // Strictly show only Mukhi types represented in the product catalogue
  const availableMukhiTypes = useMemo(
    () =>
      rudrakshaTypes.filter(
        (type) => countRudrakshaByType(products, type.key) > 0,
      ),
    [],
  );

  // Scope 1: Category filter
  const categoryScopeProducts = useMemo(() => {
    if (selectedCategory === "All Products") return products;
    return products.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  // Scope 2: Mukhi filter (only applies on Rudraksha)
  const scopedProducts = useMemo(() => {
    if (selectedCategory === "Rudraksha" && selectedMukhi !== "all") {
      return categoryScopeProducts.filter(
        (item) => item.productType === selectedMukhi,
      );
    }
    return categoryScopeProducts;
  }, [categoryScopeProducts, selectedCategory, selectedMukhi]);

  const typeScopeProducts = useMemo(() => {
    if (!selectedType) return scopedProducts;
    return scopedProducts.filter(
      (item) => getProductAttributes(item).subCategory === selectedType,
    );
  }, [scopedProducts, selectedType]);

  // Dynamic sidebar facets with real counts scoped to active category
  const filterFacets = useMemo(() => {
    return {
      subCategory: buildFacetOptions(categoryScopeProducts, "subCategory"),
      gender: buildFacetOptions(categoryScopeProducts, "gender"),
      sizeRange: buildFacetOptions(categoryScopeProducts, "sizeRange"),
      material: buildFacetOptions(categoryScopeProducts, "material"),
      availability: buildFacetOptions(categoryScopeProducts, "availability"),
      taxType:
        selectedCategory === "Gems"
          ? buildFacetOptions(categoryScopeProducts, "taxType")
          : [],
    };
  }, [categoryScopeProducts, selectedCategory]);

  // Scope 3: Apply all active filters together
  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return typeScopeProducts.filter((item) => {
      const attrs = getProductAttributes(item);

      const matchesPrice =
        priceRange === "all" ||
        (priceRange === "under-2500" && item.price < 2500) ||
        (priceRange === "2500-5000" &&
          item.price >= 2500 &&
          item.price <= 5000) ||
        (priceRange === "5000-10000" &&
          item.price > 5000 &&
          item.price <= 10000) ||
        (priceRange === "above-10000" && item.price > 10000);

      const matchesSubCategory =
        selectedSubCategories.length === 0 ||
        selectedSubCategories.includes(attrs.subCategory);

      const matchesGender =
        selectedGenders.length === 0 || selectedGenders.includes(attrs.gender);

      const matchesSize =
        selectedSizes.length === 0 || selectedSizes.includes(attrs.sizeRange);

      const matchesMaterial =
        selectedMaterials.length === 0 ||
        selectedMaterials.includes(attrs.material);

      const matchesAvailability =
        selectedAvailability.length === 0 ||
        selectedAvailability.includes(attrs.availability);

      const matchesTax =
        selectedCategory !== "Gems" ||
        selectedTaxTypes.length === 0 ||
        selectedTaxTypes.includes(attrs.taxType);

      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        (item.productType && item.productType.toLowerCase().includes(query)) ||
        attrs.subCategory.toLowerCase().includes(query) ||
        attrs.material.toLowerCase().includes(query) ||
        (item.description && item.description.toLowerCase().includes(query));

      return (
        matchesPrice &&
        matchesSubCategory &&
        matchesGender &&
        matchesSize &&
        matchesMaterial &&
        matchesAvailability &&
        matchesTax &&
        matchesSearch
      );
    });
  }, [
    typeScopeProducts,
    priceRange,
    selectedSubCategories,
    selectedGenders,
    selectedSizes,
    selectedMaterials,
    selectedAvailability,
    selectedTaxTypes,
    selectedCategory,
    searchQuery,
  ]);

  // Scope 4: Sort a copy of the filtered array
  const sortedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "name-az") return a.name.localeCompare(b.name);
      return Number(b.featured) - Number(a.featured);
    });
  }, [filteredProducts, sortBy]);

  const activeMukhiInfo =
    selectedCategory === "Rudraksha" && selectedMukhi !== "all"
      ? getRudrakshaType(selectedMukhi)
      : null;

  const hasDemoItemsVisible = sortedProducts.some((item) => item.isDemo);

  const hasActiveFilters = selectedType !== "" ||
    selectedCategory !== "All Products" ||
    selectedMukhi !== "all" ||
    priceRange !== "all" ||
    selectedSubCategories.length > 0 ||
    selectedGenders.length > 0 ||
    selectedSizes.length > 0 ||
    selectedMaterials.length > 0 ||
    selectedAvailability.length > 0 ||
    selectedTaxTypes.length > 0 ||
    searchQuery.trim() !== "";

  // Build removable active filter chips
  const activeChips = [];
  if (selectedType) {
  activeChips.push({
    id: "type",
    label: selectedType,
    onRemove: () => onTypeChange(""),
  });
}

  if (selectedCategory !== "All Products") {
    activeChips.push({
      id: "cat",
      label: selectedCategory,
      onRemove: () => handleCategoryChange("All Products"),
    });
  }
  if (selectedCategory === "Rudraksha" && selectedMukhi !== "all") {
    activeChips.push({
      id: "mukhi",
      label: selectedMukhi,
      onRemove: () => setSelectedMukhi("all"),
    });
  }
  if (priceRange !== "all") {
    activeChips.push({
      id: "price",
      label: PRICE_LABELS[priceRange],
      onRemove: () => setPriceRange("all"),
    });
  }
  selectedSubCategories.forEach((val) => {
    activeChips.push({
      id: `sub-${val}`,
      label: val,
      onRemove: () =>
        setSelectedSubCategories((prev) => prev.filter((v) => v !== val)),
    });
  });
  selectedGenders.forEach((val) => {
    activeChips.push({
      id: `gen-${val}`,
      label: val,
      onRemove: () =>
        setSelectedGenders((prev) => prev.filter((v) => v !== val)),
    });
  });
  selectedSizes.forEach((val) => {
    activeChips.push({
      id: `size-${val}`,
      label: val,
      onRemove: () => setSelectedSizes((prev) => prev.filter((v) => v !== val)),
    });
  });
  selectedMaterials.forEach((val) => {
    activeChips.push({
      id: `mat-${val}`,
      label: val,
      onRemove: () =>
        setSelectedMaterials((prev) => prev.filter((v) => v !== val)),
    });
  });
  selectedAvailability.forEach((val) => {
    activeChips.push({
      id: `avail-${val}`,
      label: val,
      onRemove: () =>
        setSelectedAvailability((prev) => prev.filter((v) => v !== val)),
    });
  });
  selectedTaxTypes.forEach((val) => {
    activeChips.push({
      id: `tax-${val}`,
      label: val,
      onRemove: () =>
        setSelectedTaxTypes((prev) => prev.filter((v) => v !== val)),
    });
  });
  if (searchQuery.trim() !== "") {
    activeChips.push({
      id: "search",
      label: `"${searchQuery.trim()}"`,
      onRemove: () => setSearchQuery(""),
    });
  }

  const totalLiveGems = products.filter((p) => p.category === "Gems").length;
  const totalRudrakshaItems = products.filter(
    (p) => p.category === "Rudraksha",
  ).length;

  const activeAttrs = activeProduct
    ? getProductAttributes(activeProduct)
    : null;

  return (
    <section className="shop-page" id="store">
      {/* Compact Store Header */}
      <div className="shop-header">
        <div className="shop-header-inner">
          <nav className="shop-breadcrumb" aria-label="Breadcrumb">
            <button
              type="button"
              onClick={() => handleCategoryChange("All Products")}>
              Shop
            </button>
            {selectedCategory !== "All Products" && (
              <>
                <ChevronRight size={13} aria-hidden="true" />
                {activeMukhiInfo ? (
                  <button type="button" onClick={() => setSelectedMukhi("all")}>
                    {selectedCategory}
                  </button>
                ) : (
                  <span aria-current="page">{selectedCategory}</span>
                )}
              </>
            )}
            {activeMukhiInfo && (
              <>
                <ChevronRight size={13} aria-hidden="true" />
                <span aria-current="page">{activeMukhiInfo.key}</span>
              </>
            )}
          </nav>

          <div className="shop-header-row">
            <div className="shop-header-copy">
              <h1>
                {selectedCategory === "Rudraksha" ? (
                  activeMukhiInfo ? (
                    <>
                      {activeMukhiInfo.key} <span>Rudraksha</span>
                    </>
                  ) : (
                    <>
                      Sacred <span>Rudraksha</span>
                    </>
                  )
                ) : selectedCategory === "Gems" ? (
                  <>
                    Natural <span>Jyotish Gems</span>
                  </>
                ) : (
                  <>
                    Sacred <span>Rudraksha &amp; Gems</span>
                  </>
                )}
              </h1>
              <p>
                {selectedCategory === "Rudraksha"
                  ? "Filter by Mukhi (Face), form, material, size, and availability."
                  : selectedCategory === "Gems"
                    ? "Authentic natural gemstones curated from AstroSanatani Lifestyle."
                    : "Browse natural Jyotish gemstones and demo Rudraksha catalogue previews."}
              </p>
            </div>

            <div className="shop-header-stats">
              <div className="shop-total-pill">
                <strong>{totalLiveGems}</strong> Live Gems
              </div>
              <div className="shop-total-pill muted">
                <strong>{totalRudrakshaItems}</strong> Demo Rudraksha
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Split Store Layout: Narrow Isha-style Sidebar + 3-Col Product Grid */}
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
          availableMukhiTypes={availableMukhiTypes}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          selectedMukhi={selectedMukhi}
          onSelectMukhi={handleSelectMukhi}
          priceRange={priceRange}
          onPriceRangeChange={setPriceRange}
          facets={filterFacets}
          selectedSubCategories={selectedSubCategories}
          onToggleSubCategory={(val) =>
            setSelectedSubCategories((prev) => toggleArrayValue(prev, val))
          }
          selectedGenders={selectedGenders}
          onToggleGender={(val) =>
            setSelectedGenders((prev) => toggleArrayValue(prev, val))
          }
          selectedSizes={selectedSizes}
          onToggleSize={(val) =>
            setSelectedSizes((prev) => toggleArrayValue(prev, val))
          }
          selectedMaterials={selectedMaterials}
          onToggleMaterial={(val) =>
            setSelectedMaterials((prev) => toggleArrayValue(prev, val))
          }
          selectedAvailability={selectedAvailability}
          onToggleAvailability={(val) =>
            setSelectedAvailability((prev) => toggleArrayValue(prev, val))
          }
          selectedTaxTypes={selectedTaxTypes}
          onToggleTaxType={(val) =>
            setSelectedTaxTypes((prev) => toggleArrayValue(prev, val))
          }
          onClearAll={handleClearAll}
          hasActiveFilters={hasActiveFilters}
          activeFilterCount={activeChips.length}
          resultCount={sortedProducts.length}
          mobileOpen={mobileFiltersOpen}
          onCloseMobile={() => setMobileFiltersOpen(false)}
        />

        <ShopProducts
          products={sortedProducts}
          scopedCount={typeScopeProducts.length}
          selectedCategory={selectedCategory}
          activeMukhiInfo={activeMukhiInfo}
          onSelectMukhi={handleSelectMukhi}
          hasDemoItemsVisible={hasDemoItemsVisible}
          demoNotice={rudrakshaStatus.demoNotice}
          sortBy={sortBy}
          onSortChange={setSortBy}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeChips={activeChips}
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
          onClick={() => setActiveProduct(null)}>
          <div
            className="details-modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={activeProduct.name}>
            <button
              type="button"
              className="details-modal-close"
              onClick={() => setActiveProduct(null)}
              aria-label="Close product details">
              <X size={18} />
            </button>

            <div className="details-modal-image">
              <img src={activeProduct.image} alt={activeProduct.name} />
            </div>

            <div className="details-modal-body">
              <div className="details-modal-eyebrow">
                <span className="details-modal-cat">
                  {activeProduct.category} &bull; {activeProduct.productType}
                </span>
                {activeProduct.isDemo && (
                  <span className="details-demo-pill">Demo Record</span>
                )}
              </div>

              <h2>{activeProduct.name}</h2>

              <div className="details-modal-price">
                <strong>{formatINR(activeProduct.price)}</strong>
                {activeProduct.oldPrice &&
                  activeProduct.oldPrice > activeProduct.price && (
                    <del>{formatINR(activeProduct.oldPrice)}</del>
                  )}
                {activeProduct.taxNote && (
                  <span className="details-tax-pill">
                    {activeProduct.taxNote}
                  </span>
                )}
              </div>

              {activeProduct.description ? (
                <p className="details-modal-text">
                  {activeProduct.description}
                </p>
              ) : (
                <p className="details-modal-text muted">
                  No additional description is listed on the source product card
                  for this item.
                </p>
              )}

              {activeAttrs && (
                <dl className="details-spec-grid">
                  <div>
                    <dt>Type</dt>
                    <dd>{activeAttrs.subCategory}</dd>
                  </div>
                  <div>
                    <dt>Material</dt>
                    <dd>{activeAttrs.material}</dd>
                  </div>
                  <div>
                    <dt>Size</dt>
                    <dd>{activeAttrs.sizeRange}</dd>
                  </div>
                  <div>
                    <dt>Availability</dt>
                    <dd
                      className={
                        activeAttrs.availability === "Out of Stock"
                          ? "spec-out"
                          : "spec-in"
                      }>
                      {activeAttrs.availability}
                    </dd>
                  </div>
                </dl>
              )}

              {activeProduct.isDemo && (
                <p className="details-demo-note">
                  Development placeholder listing only — not live AstroSanatani
                  inventory, certification, or pricing.
                </p>
              )}

              {activeProduct.sourceUrl && (
                <a
                  href={activeProduct.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="details-source-link">
                  View on AstroSanatani Lifestyle <ExternalLink size={13} />
                </a>
              )}

              <div className="details-modal-actions">
                <button
                  type="button"
                  className="details-add-btn"
                  disabled={activeAttrs?.availability === "Out of Stock"}
                  onClick={() => {
                    onAddToCart(activeProduct);
                    setActiveProduct(null);
                  }}>
                  <ShoppingBag size={16} />
                  {activeAttrs?.availability === "Out of Stock"
                    ? "Out of Stock"
                    : "Add to Cart"}
                </button>

                <button
                  type="button"
                  className={`details-wish-btn ${
                    wishlistIds.includes(activeProduct.id) ? "saved" : ""
                  }`}
                  onClick={() => onToggleWishlist(activeProduct.id)}>
                  <Heart
                    size={16}
                    fill={
                      wishlistIds.includes(activeProduct.id)
                        ? "#6f1d24"
                        : "none"
                    }
                  />
                  {wishlistIds.includes(activeProduct.id)
                    ? "Saved"
                    : "Wishlist"}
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
