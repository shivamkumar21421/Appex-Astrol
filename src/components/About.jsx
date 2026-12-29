import { Compass, Heart, Sparkles } from "lucide-react";
import "./About.css";

function About() {
  const pillars = [
    {
      icon: <Sparkles size={20} />,
      title: "Rooted in Tradition",
      text: "Inspired by everyday Indian spiritual routines—presented in a calm, approachable way.",
    },
    {
      icon: <Compass size={20} />,
      title: "Simple Discovery",
      text: "Clear categories, honest descriptions, and helpful guides so you can browse without confusion.",
    },
    {
      icon: <Heart size={20} />,
      title: "Thoughtful Experience",
      text: "Designed for mindful browsing—whether you are choosing a mala, setting up a home altar, or learning.",
    },
  ];

  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-text">
          <p className="about-subtitle">OUR STORY</p>
          <h2>
            About <span>AstroSanatani</span>
          </h2>
          <p className="about-description">
            AstroSanatani brings together traditional spiritual essentials—from
            Rudraksha and prayer malas to daily puja items—in one clean,
            easy-to-explore space.
          </p>
          <p className="about-description">
            Whether you are beginning a simple daily routine or looking for a
            meaningful gift for family, our goal is to make traditional Indian
            items easy to understand and discover.
          </p>

          <div className="about-links">
            <a href="#finder" className="about-btn-primary">
              Try Product Finder
            </a>
            <a href="#astrology" className="about-btn-link">
              Read Rudraksha Guide
            </a>
          </div>
        </div>

        <div className="about-pillars">
          {pillars.map((pillar) => (
            <div className="about-pillar-card" key={pillar.title}>
              <div className="about-pillar-icon">{pillar.icon}</div>
              <div>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
