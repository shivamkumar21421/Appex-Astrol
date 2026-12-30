import { useState, useEffect } from "react";
import { ShoppingBag, Heart, Search, X, Gem } from "lucide-react";
import "./Navbar.css";
import logo from "../assets/AstroSanataniOfficialLogo.png";

function Navbar({
  onNavigate,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
selectedType,
onTypeChange,

}) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 12);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function scrollToStore() {
    const store = document.getElementById("store");

    if (store) {
      const scrollPosition =
        store.getBoundingClientRect().top + window.scrollY + 50;

      window.scrollTo({
        top: scrollPosition,
        behavior: "smooth",
      });
    }
  }

  function selectCategory(category, type = "") {
  onCategoryChange(category);
  onTypeChange(type);
  scrollToStore();
}


  return (
    <header className={`navbar-wrapper ${isScrolled ? "scrolled" : ""}`}>
      <nav className="navbar" aria-label="Main navigation">
        {/* Brand Logo */}
        <a
          href="#home"
          className="nav-logo"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("home", "home");
          }}>
          <img src={logo} alt="AstroSanatani Logo" />

          <div className="brand__text notranslate" translate="no">
            <span className="brand__name">ASTROSANATANI</span>

            <div className="brand__sub-wrap">
              <span className="brand__line"></span>
              <span className="brand__sub">LIFESTYLE</span>
              <span className="brand__line"></span>
            </div>
          </div>
        </a>

        <form
          className="nav-search"
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            scrollToStore();
          }}>
          <button
            type="submit"
            className="nav-search-submit"
            aria-label="Search products">
            <Search size={19} strokeWidth={1.8} />
          </button>
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => {
              const nextQuery = event.target.value;
              if (!searchQuery.trim() && nextQuery.trim()) {
                const store = document.getElementById("store");
                const bounds = store?.getBoundingClientRect();
                const stickyHeaderEdge = 180;
                const storeIsVisible =
                  bounds &&
                  bounds.top <= stickyHeaderEdge &&
                  bounds.bottom > stickyHeaderEdge;
                if (!storeIsVisible) scrollToStore();
              }
              onSearchChange(nextQuery);
            }}
            placeholder="Search Rudraksha, Gems & Products..."
            aria-label="Search Rudraksha, Gems and products"
          />
          {searchQuery && (
            <button
              type="button"
              className="nav-search-clear"
              onClick={() => onSearchChange("")}
              aria-label="Clear search">
              <X size={15} />
            </button>
          )}
        </form>

        {/* Wishlist and Cart */}
        <div className="nav-icons">
          <button
            type="button"
            className="nav-icon-btn"
            onClick={onOpenWishlist}
            aria-label={`Open wishlist (${wishlistCount} saved)`}
            title="Wishlist">
            <Heart size={21} strokeWidth={1.7} />

            {wishlistCount > 0 && (
              <span className="nav-badge">{wishlistCount}</span>
            )}
          </button>

          <button
            type="button"
            className="nav-icon-btn"
            onClick={onOpenCart}
            aria-label={`Open shopping bag (${cartCount} items)`}
            title="Shopping Bag">
            <ShoppingBag size={21} strokeWidth={1.7} />

            {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
          </button>
        </div>
      </nav>
      
<nav className="category-nav" aria-label="Shop categories">
  <button
    type="button"
    className={`category-nav-link ${selectedCategory === "Rudraksha" ? "active" : ""}`}
    onClick={() => selectCategory("Rudraksha")}
    aria-pressed={selectedCategory === "Rudraksha"}>
    {/* <svg
      xmlns="http://www.w3.org/2000/svg"
      width="30"
      height="81"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true">
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M24 11c-4.499 7.793-4.499 12.21 0 20m-4.75-10c-2.5-3-5.75-3.5-9.25-4c1.5 6.5 3.75 10.5 11.75 13M15.5 16.75C15.5 13.25 17 12 17 12s2 1.25 3.5 3.25M9.75 21c-2.75-1-4.5.25-4.5.25s.25 2 3.75 6m4.75.25C7.5 28.581 4.5 31 4.5 31s8.107 7.939 19.5 0m-2 3c.5 1 1.25 2.5 2 3m0-26c4.499 7.793 4.499 12.21 0 20m4.75-10c2.5-3 5.75-3.5 9.25-4c-1.5 6.5-3.75 10.5-11.75 13m6.25-13.25C32.5 13.25 31 12 31 12s-2 1.25-3.5 3.25M38.25 21c2.75-1 4.5.25 4.5.25s-.25 2-3.75 6m-4.75.25C40.5 28.581 43.5 31 43.5 31s-8.107 7.939-19.5 0m2 3c-.5 1-1.25 2.5-2 3"
      />
    </svg> */}
    <span>RUDRAKSHA</span>
  </button>

  <button
    type="button"
    onClick={() => selectCategory("Rudraksha", "Pendant")}
className={`category-nav-link ${selectedCategory === "Rudraksha" && selectedType === "Pendant" ? "active" : ""}`}
aria-pressed={selectedCategory === "Rudraksha" && selectedType === "Pendant"}>
    <span>PENDANT</span>
  </button>

  <button
    type="button"
    className={`category-nav-link ${selectedCategory === "Rudraksha Bracelet" ? "active" : ""}`}
    onClick={() => selectCategory("Rudraksha", "Bracelet")}
    aria-pressed={selectedCategory === "Rudraksha" && selectedType === "BRACELET"}>
    <span>BRACELET</span>
  </button>

  <button
    type="button"
    className={`category-nav-link ${selectedCategory === "Single Beads" ? "active" : ""}`}
    onClick={() => selectCategory("Rudraksha", "Single Beads")}
    aria-pressed={selectedCategory === "Rudraksha" && selectedType === "SINGLE BEADS"}>
    <span>SINGLE BEADS</span>
  </button>

  <button
    type="button"
    className={`category-nav-link ${selectedCategory === "Mala" ? "active" : ""}`}
    onClick={() => selectCategory("Rudraksha", "Mala")}
    aria-pressed={selectedCategory === "Rudraksha" && selectedType === "MALA"}>
    <span>MALA</span>
  </button>

  <button
    type="button"
    className={`category-nav-link ${selectedCategory === "Gems" ? "active" : ""}`}
    onClick={() => selectCategory("Gems")}
    aria-pressed={selectedCategory === "Rudraksha" && selectedType === "GEMS"}>
    {/* <Gem size={20} strokeWidth={1.7} /> */}
    <span>GEMS</span>
  </button>

  <button
    type="button"
    className={`category-nav-link ${selectedCategory === "Gemstone" ? "active" : ""}`}
    onClick={() => selectCategory("Gems", "Gemstone")}
    aria-pressed={selectedCategory === "Rudraksha" && selectedType === "GEMSTONE"}>
    <span>GEMSTONE</span>
  </button>

  <button
    type="button"
    className={`category-nav-link ${selectedCategory === "Gems Bracelet" ? "active" : ""}`}
    onClick={() => selectCategory("Gems", "Bracelet")}
    aria-pressed={selectedCategory === "Rudraksha" && selectedType === "BRACELET"}>
    <span>BRACELET</span>
  </button>

  <button
    type="button"
    className={`category-nav-link ${selectedCategory === "Ring" ? "active" : ""}`}
    onClick={() => selectCategory("Gems", "Ring")}
    aria-pressed={selectedCategory === "Rudraksha" && selectedType === "RING"}>
    <span>RING</span>
  </button>
</nav>


    </header>
  );
}

export default Navbar;
