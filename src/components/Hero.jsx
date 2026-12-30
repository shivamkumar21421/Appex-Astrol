import { ArrowRight, Sparkles } from "lucide-react";
import heroBg from "../assets/hero-bg.jpg";
import "./Hero.css";

function Hero({ onOpenShopCategory }) {
  function handleCategoryNavigate(e, categoryName) {
    if (!onOpenShopCategory) return;
    e.preventDefault();
    onOpenShopCategory(categoryName);
  }

  function handleShopClick(e, category) {
  e.preventDefault();
  handleCategoryNavigate(e, category);

  requestAnimationFrame(() => {
    const store = document.getElementById("store");
    if (!store) return;
    window.scrollTo({
      top: store.getBoundingClientRect().top + window.scrollY,
      behavior: "smooth",
    });
  });
}


  return (
    <section
  className="hero"
  id="home"
  style={{
    backgroundColor: "#421e20",
    backgroundImage: `url(${heroBg})`,
  }}>

      {/* Subtle left-side gradient overlay so headline text stays crisp */}
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-content">
          <p className="hero-tagline">
            <Sparkles size={15} />
            AstroSanatani Lifestyle
          </p>

          <h1>
            Sacred Rudraksha &amp; Gems
          </h1>

          <p className="hero-description">
            Explore AstroSanatani&apos;s curated collection of natural Jyotish
            Ratnas and traditional Rudraksha—rooted in timeless Sanatan culture.
          </p>

          <div className="hero-buttons">
            <a
              href="#store"
              className="hero-btn"
              onClick={(e) => {
  e.preventDefault();
  onOpenShopCategory("Gems");
}}
>
              Shop Gems
              <ArrowRight size={18} />
            </a>

            <a
              href="#store"
              className="hero-link"
              onClick={(e) => onOpenShopCategory("Rudraksha")}>
              Explore Rudraksha
            </a>
          </div>

          {/* <p className="hero-bottom-text">
            Rooted in Tradition. Curated for Your Journey.
          </p> */}
        </div>
      </div>
    </section>
  );
}

export default Hero;
