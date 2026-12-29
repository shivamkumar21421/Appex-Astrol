// Actual product catalog imported from https://www.astrosanatanilifestyle.com/
// Only 2 main categories are used: Rudraksha and Gems.

import rudrakshaShowcaseImg from "../assets/products/rudraksha-showcase.jpg";
import yellowTigerEyeImg from "../assets/products/yellow-tiger-eye-bracelet.jpg";
import fireOpalImg from "../assets/products/fire-opal-agni-opal.jpg";
import sulemaniHakikImg from "../assets/products/sulemani-hakik.png";
import moongaWithRingImg from "../assets/products/moonga-with-ring.jpg";
import firozaImg from "../assets/products/firoza-turquoise.png";
import zirconImg from "../assets/products/zircon.png";
import opalImg from "../assets/products/opal-doodhiya-ratna.png";
import amethystImg from "../assets/products/amethyst-jamunia.png";
import whiteSapphireImg from "../assets/products/white-sapphire-safed-pukhraj.png";
import catsEyeImg from "../assets/products/cats-eye-lehsunia.png";
import hessoniteImg from "../assets/products/hessonite-gomed.png";
import diamondImg from "../assets/products/diamond-heera.webp";
import emeraldImg from "../assets/products/emerald-panna.png";
import redCoralImg from "../assets/products/red-coral-moonga.png";
import blueSapphireImg from "../assets/products/blue-sapphire-neelam.png";
import pearlImg from "../assets/products/pearl-moti.png";
import rubyImg from "../assets/products/ruby-manik.png";
import yellowSapphireImg from "../assets/products/yellow-sapphire-pukhraj.png";

// Only TWO product categories on AstroSanatani
export const categories = [
  { name: "Rudraksha" },
  { name: "Gems" },
];

// Status notice directly matching https://www.astrosanatanilifestyle.com/collection/rudraksha
export const rudrakshaStatus = {
  title: "Divine Treasures Awaited",
  message:
    "Our sacred inventory for the Rudraksha collection is currently being energized on AstroSanatani Lifestyle. Please explore our Gems collection or check back soon for new arrivals.",
  showcaseTitle: "Blessed Rudraksha Bracelet",
  showcaseImage: rudrakshaShowcaseImg,
  sourceUrl: "https://www.astrosanatanilifestyle.com/collection/rudraksha",
};

// All 18 real Gems products from https://www.astrosanatanilifestyle.com/gems
// No invented prices, discounts, ratings, or descriptions.
export const products = [
  {
    id: 1,
    name: "Yellow Sapphire (Pukhraj)",
    category: "Gems",
    productType: "Gemstone",
    price: 4500,
    oldPrice: 9000,
    taxNote: "GST inclusive",
    featured: true,
    description: "The Gem of Wisdom, Prosperity & Divine Blessings",
    image: yellowSapphireImg,
    sourceUrl:
      "https://www.astrosanatanilifestyle.com/product/yellow-sapphire-pukhraj-1786088224094",
  },
  {
    id: 2,
    name: "Blue Sapphire (Neelam)",
    category: "Gems",
    productType: "Gemstone",
    price: 11000,
    oldPrice: 21000,
    taxNote: "GST inclusive",
    featured: true,
    description: "The Gem of Discipline, Protection & Spiritual Strength",
    image: blueSapphireImg,
    sourceUrl:
      "https://www.astrosanatanilifestyle.com/product/blue-sapphire-neelam-1786089236068",
  },
  {
    id: 3,
    name: "Ruby (Manik)",
    category: "Gems",
    productType: "Gemstone",
    price: 2100,
    oldPrice: 9500,
    taxNote: "GST inclusive",
    featured: true,
    description: "The Gem of Passion, Vitality & Royal Radiance",
    image: rubyImg,
    sourceUrl:
      "https://www.astrosanatanilifestyle.com/product/ruby-manik-1786088498463",
  },
  {
    id: 4,
    name: "Pearl (Moti)",
    category: "Gems",
    productType: "Gemstone",
    price: 1101,
    oldPrice: 3500,
    taxNote: "GST inclusive",
    featured: true,
    description: "The Gem of Peace, Purity & Emotional Harmony",
    image: pearlImg,
    sourceUrl:
      "https://www.astrosanatanilifestyle.com/product/pearl-moti-1786089005247",
  },
  {
    id: 5,
    name: "Emerald (Panna)",
    category: "Gems",
    productType: "Gemstone",
    price: 8500,
    oldPrice: 9100,
    taxNote: "GST inclusive",
    featured: false,
    description: "The Gem of Wisdom, Communication & Growth",
    image: emeraldImg,
    sourceUrl:
      "https://www.astrosanatanilifestyle.com/product/emerald-panna-1786090151662",
  },
  {
    id: 6,
    name: "Red Coral (Moonga)",
    category: "Gems",
    productType: "Gemstone",
    price: 3600,
    oldPrice: 4500,
    taxNote: "GST inclusive",
    featured: false,
    description: "The Gem of Courage, Energy & Inner Strength",
    image: redCoralImg,
    sourceUrl:
      "https://www.astrosanatanilifestyle.com/product/red-coral-moonga-1786089837795",
  },
  {
    id: 7,
    name: "Yellow Tiger Eye Bracelet",
    category: "Gems",
    productType: "Bracelet",
    price: 2000,
    oldPrice: 2500,
    taxNote: "+ 18% GST",
    featured: false,
    description: "",
    image: yellowTigerEyeImg,
    sourceUrl:
      "https://www.astrosanatanilifestyle.com/product/yellow-tiger-eye-bracelet-1795263243576",
  },
  {
    id: 8,
    name: "Fire Opal (Agni Opal)",
    category: "Gems",
    productType: "Gemstone",
    price: 13000,
    oldPrice: 20000,
    taxNote: "GST inclusive",
    featured: false,
    description: "A Gemstone of Radiant Beauty, Vibrant Colours & Timeless Elegance",
    image: fireOpalImg,
    sourceUrl:
      "https://www.astrosanatanilifestyle.com/product/fire-opal-agni-opal-1792671182456",
  },
  {
    id: 9,
    name: "Sulemani Hakik",
    category: "Gems",
    productType: "Gemstone",
    price: 6000,
    oldPrice: 7100,
    taxNote: "+ 18% GST",
    featured: false,
    description: "",
    image: sulemaniHakikImg,
    sourceUrl:
      "https://www.astrosanatanilifestyle.com/product/sulemani-hakik-1789212044727",
  },
  {
    id: 10,
    name: "Moonga with Ring",
    category: "Gems",
    productType: "Ring",
    price: 4000,
    oldPrice: 7100,
    taxNote: "GST inclusive",
    featured: false,
    description: "",
    image: moongaWithRingImg,
    sourceUrl:
      "https://www.astrosanatanilifestyle.com/product/moonga-with-ring-1787751901612",
  },
  {
    id: 11,
    name: "Firoza (Turquoise)",
    category: "Gems",
    productType: "Gemstone",
    price: 3101,
    oldPrice: 9500,
    taxNote: "GST inclusive",
    featured: false,
    description: "The Gem of Protection, Positivity & Inner Peace",
    image: firozaImg,
    sourceUrl:
      "https://www.astrosanatanilifestyle.com/product/firoza-turquoise-1786094845994",
  },
  {
    id: 12,
    name: "Zircon",
    category: "Gems",
    productType: "Gemstone",
    price: 2101,
    oldPrice: 6500,
    taxNote: "GST inclusive",
    featured: false,
    description: "The Gem of Elegance, Confidence & Positive Energy",
    image: zirconImg,
    sourceUrl:
      "https://www.astrosanatanilifestyle.com/product/zircon-zircon-1786094578177",
  },
  {
    id: 13,
    name: "Opal (Doodhiya Ratna)",
    category: "Gems",
    productType: "Gemstone",
    price: 2100,
    oldPrice: 6500,
    taxNote: "GST inclusive",
    featured: false,
    description: "The Gem of Love, Creativity & Emotional Harmony",
    image: opalImg,
    sourceUrl:
      "https://www.astrosanatanilifestyle.com/product/opal-doodhiya-ratna-1786094354244",
  },
  {
    id: 14,
    name: "Amethyst (Jamunia)",
    category: "Gems",
    productType: "Gemstone",
    price: 1300,
    oldPrice: 4500,
    taxNote: "GST inclusive",
    featured: false,
    description: "The Gem of Calmness, Clarity & Spiritual Awareness",
    image: amethystImg,
    sourceUrl:
      "https://www.astrosanatanilifestyle.com/product/amethyst-jamunia-1786094161837",
  },
  {
    id: 15,
    name: "White Sapphire (Safed Pukhraj)",
    category: "Gems",
    productType: "Gemstone",
    price: 4101,
    oldPrice: 12000,
    taxNote: "GST inclusive",
    featured: false,
    description: "The Gem of Purity, Harmony & Divine Grace",
    image: whiteSapphireImg,
    sourceUrl:
      "https://www.astrosanatanilifestyle.com/product/white-sapphire-safed-pukhraj-1786093962826",
  },
  {
    id: 16,
    name: "Cat's Eye (Lehsunia)",
    category: "Gems",
    productType: "Gemstone",
    price: 2101,
    oldPrice: 6500,
    taxNote: "GST inclusive",
    featured: false,
    description: "The Gem of Protection, Intuition & Spiritual Awareness",
    image: catsEyeImg,
    sourceUrl:
      "https://www.astrosanatanilifestyle.com/product/cat-s-eye-lehsunia-1786093779264",
  },
  {
    id: 17,
    name: "Hessonite (Gomed)",
    category: "Gems",
    productType: "Gemstone",
    price: 8500,
    oldPrice: 11500,
    taxNote: "GST inclusive",
    featured: false,
    description: "The Gem of Focus, Stability & Transformation",
    image: hessoniteImg,
    sourceUrl:
      "https://www.astrosanatanilifestyle.com/product/hessonite-gomed-1786093547320",
  },
  {
    id: 18,
    name: "Diamond (Heera)",
    category: "Gems",
    productType: "Gemstone",
    price: 4100,
    oldPrice: 9500,
    taxNote: "GST inclusive",
    featured: false,
    description: "The Gem of Clarity, Strength & Timeless Elegance",
    image: diamondImg,
    sourceUrl:
      "https://www.astrosanatanilifestyle.com/product/diamond-heera-1786093319045",
  },
];
