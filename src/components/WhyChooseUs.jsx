import {
  ShieldCheck,
  PackageCheck,
  HeartHandshake,
  Headphones,
} from "lucide-react";
import "./WhyChooseUs.css";

function WhyChooseUs() {
  const features = [
    {
      icon: <ShieldCheck size={28} />,
      title: "Quality Products",
      description: "Carefully selected products for your spiritual journey.",
    },
    {
      icon: <PackageCheck size={28} />,
      title: "Safe Packaging",
      description: "Every order is packed with care and attention.",
    },
    {
      icon: <HeartHandshake size={28} />,
      title: "Customer Support",
      description: "We are here to help you with your queries.",
    },
    {
      icon: <Headphones size={28} />,
      title: "Easy Assistance",
      description: "Get support whenever you need help.",
    },
  ];

  return (
    <section className="why-section">
      <div className="why-heading">
        <p className="why-subtitle">THE ASTROSANATANI PROMISE</p>
        <h2>
          Why Choose <span>Us?</span>
        </h2>
        <p className="why-description">
          Bringing tradition, devotion, and convenience together in one place.
        </p>
      </div>

      <div className="why-grid">
        {features.map((feature) => (
          <div className="why-card" key={feature.title}>
            <div className="why-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;
