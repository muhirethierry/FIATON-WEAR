import { SITE } from "../config/site";
import { products } from "../data/products";
import { chatLink } from "../utils/whatsapp";
import Button from "../components/ui/Button";
import ProductGrid from "../components/product/ProductGrid";

const categories = [
  { label: "Men", to: "/shop?gender=men", icon: "👔" },
  { label: "Women", to: "/shop?gender=women", icon: "👗" },
  { label: "Shoes", to: "/shop?type=shoes", icon: "👟" },
  { label: "Clothes", to: "/shop?type=clothes", icon: "👕" },
];

const features = [
  { icon: "🕒", title: "Open 24/7", text: "Message us any time, day or night." },
  { icon: "💬", title: "Order on WhatsApp", text: "Pick a product and order in one tap." },
  { icon: "📍", title: "Based in Kigali", text: "Local shop you can trust." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="eyebrow">{SITE.tagline}</p>
          <h1>Look good. <span className="accent">Feel confident.</span></h1>
          <p className="hero-text">
            Men and women clothes and shoes in Kigali. Browse, choose, and order directly on WhatsApp.
          </p>
          <div className="hero-actions">
            <Button to="/shop">Shop Now</Button>
            <Button href={chatLink()} external variant="outline">Chat with us</Button>
          </div>
          <div className="info-row">
            <span>📍 {SITE.city}</span>
            <span>🕒 {SITE.hours}</span>
          </div>
        </div>
      </section>

      <section className="section container">
        <h2 className="section-title">Shop by <span className="accent">category</span></h2>
        <div className="categories">
          {categories.map((c) => (
            <Button key={c.label} to={c.to} variant="tile">
              <span className="tile-icon">{c.icon}</span>
              {c.label}
            </Button>
          ))}
        </div>
      </section>

      <section className="section container">
        <h2 className="section-title">Featured <span className="accent">products</span></h2>
        <ProductGrid products={products.slice(0, 4)} />
        <div className="center">
          <Button to="/shop" variant="outline">View all products</Button>
        </div>
      </section>

      <section className="section container">
        <div className="features">
          {features.map((f) => (
            <div className="feature" key={f.title}>
              <span className="feature-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}