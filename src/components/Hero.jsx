import { ArrowRight, Sparkles } from "lucide-react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      {/* Subtle dark warm overlay for crisp text readability */}
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-inner">
        {/* Left Content */}
        <div className="hero-content">
          <p className="hero-tagline">
            <Sparkles size={16} />
            Discover The Spiritual Side Of Life
          </p>

          <h1>
            Bring Home The
            <span>Divine Energy</span>
          </h1>

          <p className="hero-description">
            Explore sacred Rudraksha, spiritual essentials, and traditional
            products that connect you with the beauty of Sanatan Dharma.
          </p>

          <div className="hero-buttons">
            <a href="#products" className="hero-btn">
              Explore Collection
              <ArrowRight size={18} />
            </a>

            <a href="#about" className="hero-link">
              Discover Our Story
            </a>
          </div>

          <div className="hero-bottom-text">
            Rooted in Tradition. Made for Your Journey.
          </div>
        </div>

        {/* Right Visual Emblem */}
        <div className="hero-visual">
          <div className="hero-circle">
            <div className="hero-inner-circle">
              <span>ॐ</span>
            </div>
          </div>

          <div className="hero-floating-card">
            <Sparkles size={18} />
            <div>
              <h4>Embrace Tradition</h4>
              <p>Celebrate Sanatan Culture</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
