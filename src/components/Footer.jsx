import { useState } from "react";
import { Mail, MapPin, Phone, CheckCircle2 } from "lucide-react";
import logo from "../assets/SanataniLogo.png";
import "./Footer.css";

function Footer({ onNavigate }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleQuickLink(e, page, sectionId) {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(page, sectionId);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <footer className="footer-section" id="contact">
      <div className="footer-grid">
        {/* Brand Column */}
        <div className="footer-brand">
          <div className="footer-logo">
            <img src={logo} alt="AstroSanatani Logo" />
            <span>AstroSanatani</span>
          </div>
          <p>
            Traditional spiritual essentials, simple guides, and everyday tools
            inspired by Sanatan Dharma.
          </p>

          <ul className="footer-contact-list">
            <li>
              <Mail size={16} />
              <span>support@astrosanatani.example</span>
            </li>
            <li>
              <Phone size={16} />
              <span>+91 00000 00000 (Demo)</span>
            </li>
            <li>
              <MapPin size={16} />
              <span>India (Frontend Demo Store)</span>
            </li>
          </ul>
        </div>

        {/* Quick Links Column */}
        <div className="footer-links-col">
          <h4>Quick Links</h4>
          <a href="#home" onClick={(e) => handleQuickLink(e, "home", "home")}>
            Home
          </a>
          <a href="#store" onClick={(e) => handleQuickLink(e, "shop")}>
            Shop Full Store
          </a>
          <a
            href="#products"
            onClick={(e) => handleQuickLink(e, "home", "products")}
          >
            Best Selling
          </a>
          <a
            href="#finder"
            onClick={(e) => handleQuickLink(e, "home", "finder")}
          >
            Product Finder
          </a>
          <a
            href="#astrology"
            onClick={(e) => handleQuickLink(e, "home", "astrology")}
          >
            Rudraksha Guide
          </a>
          <a href="#jaap" onClick={(e) => handleQuickLink(e, "home", "jaap")}>
            Daily Jaap Counter
          </a>
          <a href="#about" onClick={(e) => handleQuickLink(e, "home", "about")}>
            About Us
          </a>
        </div>

        {/* Contact Form Column */}
        <div className="footer-form-col">
          <h4>Send a Message</h4>
          <p className="footer-form-note">
            Frontend-only demo form (no messages are sent to a server yet).
          </p>

          {submitted ? (
            <div className="footer-success">
              <CheckCircle2 size={20} />
              <div>
                <strong>Thank you!</strong>
                <p>Your sample inquiry was recorded locally in this demo.</p>
                <button
                  type="button"
                  className="footer-reset-btn"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another
                </button>
              </div>
            </div>
          ) : (
            <form className="footer-form" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <textarea
                rows="3"
                placeholder="How can we help?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
              <button type="submit" className="footer-submit-btn">
                Submit Message
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} AstroSanatani. Demo frontend project.</p>
      </div>
    </footer>
  );
}

export default Footer;
