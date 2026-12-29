import { useState } from "react";
import { BookOpen, Droplets, Sun, Sparkles } from "lucide-react";
import { rudrakshaTypes } from "../data/products";
import "./RudrakshaGuide.css";

function RudrakshaGuide() {
  const [selectedMukhi, setSelectedMukhi] = useState(rudrakshaTypes[2].mukhi);

  const activeInfo =
    rudrakshaTypes.find((item) => item.mukhi === selectedMukhi) ||
    rudrakshaTypes[0];

  const careTips = [
    {
      icon: <Droplets size={22} />,
      title: "Gentle Cleaning",
      text: "Wipe with a soft damp cloth occasionally and dry fully before storing in a cotton pouch.",
    },
    {
      icon: <Sun size={22} />,
      title: "Avoid Harsh Products",
      text: "Keep natural beads away from soap, perfume, chlorine water, and chemical sprays.",
    },
    {
      icon: <Sparkles size={22} />,
      title: "Starting Simply",
      text: "Many beginners start with a 5 Mukhi bead or mala, as it is widely available and easy to wear.",
    },
  ];

  return (
    <section className="rudraksha-section" id="astrology">
      <div className="rudraksha-heading">
        <p className="rudraksha-subtitle">
          <BookOpen size={15} />
          RUDRAKSHA KNOWLEDGE CENTER &amp; TRADITIONAL GUIDANCE
        </p>
        <h2>
          Learn About <span>Rudraksha</span>
        </h2>
        <p className="rudraksha-description">
          Rudraksha beads are dried seeds of the <em>Elaeocarpus ganitrus</em>{" "}
          tree, traditionally used in Indian prayer and meditation practices.
          Select a variety below to read a short overview.
        </p>
      </div>

      <div className="rudraksha-layout">
        {/* Mukhi Selector Buttons */}
        <div className="mukhi-tabs" role="tablist" aria-label="Rudraksha types">
          {rudrakshaTypes.map((item) => (
            <button
              type="button"
              role="tab"
              aria-selected={selectedMukhi === item.mukhi}
              key={item.mukhi}
              className={`mukhi-tab ${selectedMukhi === item.mukhi ? "active" : ""}`}
              onClick={() => setSelectedMukhi(item.mukhi)}
            >
              <strong>{item.mukhi}</strong>
              <span>{item.subtitle}</span>
            </button>
          ))}
        </div>

        {/* Active Mukhi Details */}
        <div className="mukhi-detail-card">
          <span className="mukhi-label">{activeInfo.subtitle}</span>
          <h3>{activeInfo.mukhi} Rudraksha</h3>
          <p className="mukhi-overview">{activeInfo.overview}</p>

          <div className="mukhi-info-grid">
            <div className="mukhi-info-box">
              <h4>Common Usage</h4>
              <p>{activeInfo.usage}</p>
            </div>
            <div className="mukhi-info-box">
              <h4>General Care</h4>
              <p>{activeInfo.care}</p>
            </div>
          </div>

          <a href="#shop" className="mukhi-explore-link">
            Browse Rudraksha Collection
          </a>
        </div>
      </div>

      {/* Care & Beginner Tips */}
      <div className="care-grid">
        {careTips.map((tip) => (
          <div className="care-card" key={tip.title}>
            <div className="care-icon">{tip.icon}</div>
            <div>
              <h4>{tip.title}</h4>
              <p>{tip.text}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="rudraksha-note">
        Note: This guide shares general cultural and care information only.
        Rudraksha items are traditional spiritual accessories and are not a
        substitute for medical, financial, or professional advice.
      </p>
    </section>
  );
}

export default RudrakshaGuide;
