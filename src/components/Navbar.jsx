// import { useState, useEffect } from "react";
// import { ShoppingBag, Heart, Menu, X } from "lucide-react";
// import "./Navbar.css";
// import logo from "../assets/SanataniLogo.png";

// function Navbar({
//   currentPage,
//   onNavigate,
//   cartCount,
//   wishlistCount,
//   onOpenCart,
//   onOpenWishlist,
// }) {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);

//   // Add a subtle shadow once the visitor scrolls past the top
//   useEffect(() => {
//     function handleScroll() {
//       setIsScrolled(window.scrollY > 12);
//     }

//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   function closeMenu() {
//     setMenuOpen(false);
//   }

//   function handleNavClick(e, page, sectionId) {
//     e.preventDefault();
//     closeMenu();
//     onNavigate(page, sectionId);
//   }

//   return (
//     <header className={`navbar-wrapper ${isScrolled ? "scrolled" : ""}`}>
//       <nav className="navbar" aria-label="Main navigation">
//         {/* Brand Logo */}
//         <a
//           href="#home"
//           className="nav-logo"
//           onClick={(e) => handleNavClick(e, "home", "home")}
//         >
//           <img src={logo} alt="AstroSanatani Logo" />
//           <span>AstroSanatani</span>
//         </a>

//         {/* Navigation Links */}
//         <div className={`nav-links ${menuOpen ? "active" : ""}`}>
//           <a
//             href="#home"
//             className={currentPage === "home" ? "active" : ""}
//             onClick={(e) => handleNavClick(e, "home", "home")}
//           >
//             Home
//           </a>
//           <a
//             href="#store"
//             className={currentPage === "shop" ? "active" : ""}
//             onClick={(e) => handleNavClick(e, "shop")}
//           >
//             Shop
//           </a>
//           <a
//             href="#astrology"
//             onClick={(e) => handleNavClick(e, "home", "astrology")}
//           >
//             Astrology
//           </a>
//           <a
//             href="#about"
//             onClick={(e) => handleNavClick(e, "home", "about")}
//           >
//             About Us
//           </a>
//           <a
//             href="#contact"
//             onClick={(e) => handleNavClick(e, "home", "contact")}
//           >
//             Contact
//           </a>
//         </div>

//         {/* Wishlist, Shopping Bag & Mobile Menu */}
//         <div className="nav-icons">
//           <button
//             type="button"
//             className="nav-icon-btn"
//             onClick={() => {
//               closeMenu();
//               onOpenWishlist();
//             }}
//             aria-label={`Open wishlist (${wishlistCount} saved)`}
//             title="Wishlist"
//           >
//             <Heart size={20} />
//             {wishlistCount > 0 && (
//               <span className="nav-badge">{wishlistCount}</span>
//             )}
//           </button>

//           <button
//             type="button"
//             className="nav-icon-btn"
//             onClick={() => {
//               closeMenu();
//               onOpenCart();
//             }}
//             aria-label={`Open shopping bag (${cartCount} items)`}
//             title="Shopping Bag"
//           >
//             <ShoppingBag size={20} />
//             {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
//           </button>

//           <button
//             type="button"
//             className="menu-button"
//             onClick={() => setMenuOpen((prev) => !prev)}
//             aria-label={menuOpen ? "Close menu" : "Open menu"}
//             aria-expanded={menuOpen}
//           >
//             {menuOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>
//       </nav>
//     </header>
//   );
// }

// export default Navbar;









// import { useState, useEffect } from "react";
// import { ShoppingBag, Heart } from "lucide-react";
// import "./Navbar.css";
// import logo from "../assets/SanataniLogo.png";

// function Navbar({
//   cartCount,
//   wishlistCount,
//   onOpenCart,
//   onOpenWishlist,
// }) {
//   const [isScrolled, setIsScrolled] = useState(false);

//   useEffect(() => {
//     function handleScroll() {
//       setIsScrolled(window.scrollY > 12);
//     }

//     window.addEventListener("scroll", handleScroll, { passive: true });

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   return (
//     <header className={`navbar-wrapper ${isScrolled ? "scrolled" : ""}`}>
//       <nav className="navbar" aria-label="Main navigation">

//         {/* Brand */}
//         <a href="#home" className="nav-logo">
//           <img src={logo} alt="AstroSanatani Logo" />

//           <span className="nav-brand-name">
//             AstroSanatani
//             <small>DIVINE COLLECTION</small>
//           </span>
//         </a>

//         {/* Action Icons */}
//         <div className="nav-icons">

//           <button
//             type="button"
//             className="nav-icon-btn"
//             onClick={onOpenWishlist}
//             aria-label={`Open wishlist (${wishlistCount} saved)`}
//             title="Wishlist"
//           >
//             <Heart size={21} strokeWidth={1.7} />

//             {wishlistCount > 0 && (
//               <span className="nav-badge">{wishlistCount}</span>
//             )}
//           </button>

//           <button
//             type="button"
//             className="nav-icon-btn"
//             onClick={onOpenCart}
//             aria-label={`Open shopping bag (${cartCount} items)`}
//             title="Shopping Bag"
//           >
//             <ShoppingBag size={21} strokeWidth={1.7} />

//             {cartCount > 0 && (
//               <span className="nav-badge">{cartCount}</span>
//             )}
//           </button>

//         </div>
//       </nav>
//     </header>
//   );
// }

// export default Navbar;







import { useState, useEffect } from "react";
import { ShoppingBag, Heart } from "lucide-react";
import "./Navbar.css";
import logo from "../assets/SanataniLogo.png";

function Navbar({
  currentPage,
  onNavigate,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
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
  }}
>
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

        {/* Wishlist and Cart */}
        <div className="nav-icons">

          <button
            type="button"
            className="nav-icon-btn"
            onClick={onOpenWishlist}
            aria-label={`Open wishlist (${wishlistCount} saved)`}
            title="Wishlist"
          >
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
            title="Shopping Bag"
          >
            <ShoppingBag size={21} strokeWidth={1.7} />

            {cartCount > 0 && (
              <span className="nav-badge">{cartCount}</span>
            )}
          </button>

        </div>
      </nav>
    </header>
  );
}

export default Navbar;
