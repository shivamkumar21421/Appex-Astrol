import { useState } from "react";
import { Compass, RotateCcw, ArrowLeft, ShoppingBag, Heart } from "lucide-react";
import { products } from "../data/products";
import "./ProductFinder.css";

const purposeOptions = [
  { value: "meditation", label: "Meditation & Calm", hint: "Malas & simple beads" },
  { value: "daily-puja", label: "Daily Puja", hint: "Everyday altar items" },
  { value: "home-space", label: "Home Sacred Space", hint: "Plates, diyas & decor" },
  { value: "gifting", label: "Thoughtful Gift", hint: "Keepsakes & gift boxes" },
];

const categoryOptions = [
  { value: "All", label: "Open to Anything" },
  { value: "Rudraksha", label: "Rudraksha" },
  { value: "Sacred Malas", label: "Sacred Malas" },
  { value: "Gemstones & Crystals", label: "Gemstones & Crystals" },
  { value: "Yantra & Vastu", label: "Yantra & Vastu" },
  { value: "Puja Essentials", label: "Puja Essentials" },
];

const budgetOptions = [
  { value: "under-500", label: "Under ₹500" },
  { value: "500-1000", label: "₹500 – ₹1000" },
  { value: "any", label: "Any Budget" },
];

function ProductFinder({ wishlistIds, onToggleWishlist, onAddToCart }) {
  const [step, setStep] = useState(1);
  const [purpose, setPurpose] = useState("");
  const [category, setCategory] = useState("All");
  const [budget, setBudget] = useState("any");

  function resetQuiz() {
    setStep(1);
    setPurpose("");
    setCategory("All");
    setBudget("any");
  }

  // Filter matching sample products based on quiz answers
  function getRecommendations() {
    let matches = products.filter((item) => {
      const purposeOk = !purpose || item.purposes.includes(purpose);
      const categoryOk = category === "All" || item.category === category;
      const budgetOk =
        budget === "any" ||
        (budget === "under-500" && item.price < 500) ||
        (budget === "500-1000" && item.price >= 500 && item.price <= 1000);

      return purposeOk && categoryOk && budgetOk;
    });

    // If strict filters return nothing, relax to purpose-only matches
    if (matches.length === 0 && purpose) {
      matches = products.filter((item) => item.purposes.includes(purpose));
    }

    return matches.slice(0, 4);
  }

  const recommendations = step === 4 ? getRecommendations() : [];

  return (
    <section className="finder-section" id="finder">
      <div className="finder-heading">
        <p className="finder-subtitle">
          <Compass size={15} />
          GUIDED DISCOVERY
        </p>
        <h2>
          Spiritual <span>Product Finder</span>
        </h2>
        <p className="finder-description">
          Answer three quick questions to browse sample products that match your
          routine, preferred category, and budget.
        </p>
      </div>

      <div className="finder-card">
        {/* Progress Steps */}
        {step <= 3 && (
          <div className="finder-progress">
            <span className={step >= 1 ? "active" : ""}>1. Purpose</span>
            <span className={step >= 2 ? "active" : ""}>2. Category</span>
            <span className={step >= 3 ? "active" : ""}>3. Budget</span>
          </div>
        )}

        {/* Step 1: Purpose */}
        {step === 1 && (
          <div className="finder-step">
            <h3>What are you mainly looking for?</h3>
            <div className="finder-options-grid">
              {purposeOptions.map((option) => (
                <button
                  type="button"
                  key={option.value}
                  className={`finder-option ${purpose === option.value ? "selected" : ""}`}
                  onClick={() => {
                    setPurpose(option.value);
                    setStep(2);
                  }}
                >
                  <strong>{option.label}</strong>
                  <span>{option.hint}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Category */}
        {step === 2 && (
          <div className="finder-step">
            <h3>Which category interests you most?</h3>
            <div className="finder-options-grid three-col">
              {categoryOptions.map((option) => (
                <button
                  type="button"
                  key={option.value}
                  className={`finder-option ${category === option.value ? "selected" : ""}`}
                  onClick={() => {
                    setCategory(option.value);
                    setStep(3);
                  }}
                >
                  <strong>{option.label}</strong>
                </button>
              ))}
            </div>
            <div className="finder-actions">
              <button
                type="button"
                className="finder-back-btn"
                onClick={() => setStep(1)}
              >
                <ArrowLeft size={16} /> Back
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Budget */}
        {step === 3 && (
          <div className="finder-step">
            <h3>Choose your preferred budget</h3>
            <div className="finder-options-grid three-col">
              {budgetOptions.map((option) => (
                <button
                  type="button"
                  key={option.value}
                  className={`finder-option ${budget === option.value ? "selected" : ""}`}
                  onClick={() => {
                    setBudget(option.value);
                    setStep(4);
                  }}
                >
                  <strong>{option.label}</strong>
                </button>
              ))}
            </div>
            <div className="finder-actions">
              <button
                type="button"
                className="finder-back-btn"
                onClick={() => setStep(2)}
              >
                <ArrowLeft size={16} /> Back
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Recommendations */}
        {step === 4 && (
          <div className="finder-results">
            <div className="finder-results-header">
              <div>
                <h3>Suggested For You</h3>
                <p>Based on your selections from our sample catalog.</p>
              </div>
              <button
                type="button"
                className="finder-reset-btn"
                onClick={resetQuiz}
              >
                <RotateCcw size={16} /> Retake Quiz
              </button>
            </div>

            <div className="finder-results-grid">
              {recommendations.map((item) => {
                const isSaved = wishlistIds.includes(item.id);
                return (
                  <div className="finder-result-card" key={item.id}>
                    <img src={item.image} alt={item.name} loading="lazy" />
                    <div className="finder-result-body">
                      <span className="finder-result-cat">{item.category}</span>
                      <h4>{item.name}</h4>
                      <p className="finder-result-price">₹{item.price}</p>
                      <div className="finder-result-btns">
                        <button
                          type="button"
                          className="finder-add-btn"
                          onClick={() => onAddToCart(item)}
                        >
                          <ShoppingBag size={15} /> Add to Cart
                        </button>
                        <button
                          type="button"
                          className={`finder-heart-btn ${isSaved ? "saved" : ""}`}
                          onClick={() => onToggleWishlist(item.id)}
                          aria-label={
                            isSaved
                              ? `Remove ${item.name} from wishlist`
                              : `Save ${item.name} to wishlist`
                          }
                        >
                          <Heart
                            size={16}
                            fill={isSaved ? "#6f1d24" : "none"}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default ProductFinder;
