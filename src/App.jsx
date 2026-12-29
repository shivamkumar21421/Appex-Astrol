import { useState } from "react";
import { products } from "./data/products";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import BestSelling from "./components/BestSelling";
// import ProductFinder from "./components/ProductFinder";
// import RudrakshaGuide from "./components/RudrakshaGuide";
// import JaapCounter from "./components/JaapCounter";
// import WhyChooseUs from "./components/WhyChooseUs";
// import About from "./components/About";
import Footer from "./components/Footer";
import Shop from "./components/Shop";
import CartDrawer from "./components/CartDrawer";
import WishlistDrawer from "./components/WishlistDrawer";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [shopInitialCategory, setShopInitialCategory] =
    useState("All Products");
  const [shopKey, setShopKey] = useState(0);
  const [cartItems, setCartItems] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  // Switch between Home and Shop (and optionally scroll to a homepage section)
  function handleNavigate(page, sectionId) {
    setIsCartOpen(false);
    setIsWishlistOpen(false);

    if (page === "shop") {
      setShopInitialCategory("All Products");
      setShopKey((prev) => prev + 1);
      setCurrentPage("shop");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setCurrentPage("home");
    setTimeout(() => {
      if (sectionId) {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 0);
  }

  // Open the full Shop page pre-filtered to a chosen category
  function handleOpenShopCategory(categoryName) {
    setShopInitialCategory(categoryName || "All Products");
    setShopKey((prev) => prev + 1);
    setCurrentPage("shop");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Add a product to cart (or increase quantity if already in cart)
  function handleAddToCart(product) {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === product.id);
      if (existing) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  }

  // Update item quantity (+1 or -1); remove item if quantity drops to 0
  function handleUpdateQuantity(productId, change) {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleRemoveFromCart(productId) {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  }

  function handleClearCart() {
    setCartItems([]);
  }

  // Add or remove a product ID from the wishlist
  function handleToggleWishlist(productId) {
    setWishlistIds((prevIds) =>
      prevIds.includes(productId)
        ? prevIds.filter((id) => id !== productId)
        : [...prevIds, productId]
    );
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistItems = products.filter((item) => wishlistIds.includes(item.id));

  return (
    <>
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => {
          setIsWishlistOpen(false);
          setIsCartOpen(true);
        }}
        onOpenWishlist={() => {
          setIsCartOpen(false);
          setIsWishlistOpen(true);
        }}
      />

      <main>
        {currentPage === "shop" ? (
          <Shop
            key={shopKey}
            initialCategory={shopInitialCategory}
            onGoHome={() => handleNavigate("home")}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
          />
        ) : (
          <>
            <Hero onOpenShopCategory={handleOpenShopCategory} />

            {/* <Categories
              onSelectCategory={setSelectedCategory}
              onOpenShopCategory={handleOpenShopCategory}
            /> */}

            {/* <BestSelling  
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onOpenShop={() => handleNavigate("shop")}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onAddToCart={handleAddToCart}
            /> */}

            <Shop
            key={shopKey}
            initialCategory={shopInitialCategory}
            onGoHome={() => handleNavigate("home")}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
          />

            {/* <ProductFinder
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onAddToCart={handleAddToCart}
            /> */}

            {/* <RudrakshaGuide /> */}

            {/* <JaapCounter /> */}

            {/* <WhyChooseUs /> */}

            {/* <About /> */}
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onBrowseShop={() => handleNavigate("shop")}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistItems={wishlistItems}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onBrowseShop={() => handleNavigate("shop")}
      />
    </>
  );
}

export default App;
