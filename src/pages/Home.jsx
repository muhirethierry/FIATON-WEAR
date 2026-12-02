import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SITE } from "../config/site";
import { products } from "../data/products";
import { chatLink } from "../utils/whatsapp";
import useScrollReveal from "../hooks/useScrollReveal";
import Button from "../components/ui/Button";
import ProductGrid from "../components/product/ProductGrid";
import Shop from "./Shop";
import Contact from "./Contact";

const categories = [
  { label: "Men", subtitle: "Everyday looks, made easy", to: "/shop?gender=men", image: "/products/stock/hNoSCxPWYII.jpg" },
  { label: "Women", subtitle: "Find your next favorite", to: "/shop?gender=women", image: "/products/stock/9jgTeleisjg.jpg" },
  { label: "Shoes", subtitle: "Step out with confidence", to: "/shop?type=shoes", image: "/products/stock/ksrsdzqxCPg.jpg" },
  { label: "Clothes", subtitle: "Refresh your wardrobe", to: "/shop?type=clothes", image: "/products/stock/ydT30WRWeEc.jpg" },
];

function CategoryCard({ category, index }) {
  const [cardRef, visible] = useScrollReveal();

  return (
    <Link
      ref={cardRef}
      className={`category-card${visible ? " is-visible" : ""}`}
      to={category.to}
      style={{ "--category-delay": `${index * 100}ms` }}
      aria-label={`Shop ${category.label}: ${category.subtitle}`}
    >
      <img src={category.image} alt="" loading="lazy" decoding="async" />
      <span className="category-card-shade" />
      <span className="category-card-copy">
        <span className="category-card-subtitle">{category.subtitle}</span>
        <span className="category-card-title">{category.label}</span>
        <span className="category-card-link">Explore collection <span aria-hidden="true">→</span></span>
      </span>
    </Link>
  );
}

const features = [
  { icon: "🕒", title: "Open 24/7", text: "Message us any time, day or night." },
  { icon: "💬", title: "Order on WhatsApp", text: "Pick a product and order in one tap." },
  { icon: "📍", title: "Based in Kigali", text: "Local shop you can trust." },
];

const testimonials = [
  {
    quote: "I found a style I liked and got help checking the size before ordering.",
    name: "Demo customer",
    detail: "Shopping experience",
  },
  {
    quote: "It was easy to ask a question and continue my order on WhatsApp.",
    name: "Demo customer",
    detail: "Ordering experience",
  },
  {
    quote: "The collection was simple to browse, and I could quickly find what I wanted.",
    name: "Demo customer",
    detail: "Browsing experience",
  },
];

export default function Home() {
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [testimonialTransition, setTestimonialTransition] = useState(true);
  const [testimonialPaused, setTestimonialPaused] = useState(false);
  const [testimonialInteracting, setTestimonialInteracting] = useState(false);
  const [heroRef, heroVisible] = useScrollReveal();
  const [categorySectionRef, categorySectionVisible] = useScrollReveal();
  const [featuredSectionRef, featuredSectionVisible] = useScrollReveal();
  const [testimonialsRef, testimonialsVisible] = useScrollReveal();
  const [featuresRef, featuresVisible] = useScrollReveal();

  useEffect(() => {
    if (!testimonialsVisible || testimonialPaused || testimonialInteracting) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const timer = window.setInterval(() => {
      setTestimonialIndex((index) => index + 1);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [testimonialsVisible, testimonialPaused, testimonialInteracting]);

  const handleTestimonialTransitionEnd = () => {
    if (testimonialIndex !== testimonials.length) return;
    setTestimonialTransition(false);
    setTestimonialIndex(0);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setTestimonialTransition(true));
    });
  };

  const moveTestimonial = (direction) => {
    setTestimonialIndex((index) =>
      (index + direction + testimonials.length) % testimonials.length
    );
  };

  return (
    <>
      <section className="hero">
        <div ref={heroRef} className={`container home-reveal${heroVisible ? " is-visible" : ""}`}>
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

      <section ref={categorySectionRef} className={`section container home-reveal${categorySectionVisible ? " is-visible" : ""}`}>
        <h2 className="section-title">Shop by <span className="accent">category</span></h2>
        <div className="categories">
          {categories.map((category, index) => (
            <CategoryCard key={category.label} category={category} index={index} />
          ))}
        </div>
      </section>

      <section ref={featuredSectionRef} className={`section container home-reveal${featuredSectionVisible ? " is-visible" : ""}`}>
        <h2 className="section-title">Featured <span className="accent">products</span></h2>
        <ProductGrid products={products.slice(0, 4)} />
        <div className="center">
          <Button to="/shop" variant="outline">View all products</Button>
        </div>
      </section>

      <div id="shop" className="home-anchor">
        <Shop />
      </div>

      <section id="testimonials" ref={testimonialsRef} className={`section container home-reveal${testimonialsVisible ? " is-visible" : ""}`}>
        <div className="testimonial-heading">
          <div>
            <p className="contact-eyebrow">Customer stories</p>
            <h2 className="section-title">Kind words from our <span className="accent">customers</span></h2>
          </div>
          <span className="demo-review-label">Demo examples — replace with real reviews</span>
        </div>
        <div
          className="testimonial-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer testimonials"
          onMouseEnter={() => setTestimonialInteracting(true)}
          onMouseLeave={() => setTestimonialInteracting(false)}
          onFocusCapture={() => setTestimonialInteracting(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setTestimonialInteracting(false);
          }}
        >
          <div className="testimonial-viewport">
            <div
              className={`testimonial-track${testimonialTransition ? "" : " without-transition"}`}
              style={{ transform: `translateX(-${testimonialIndex * 100}%)` }}
              onTransitionEnd={handleTestimonialTransitionEnd}
            >
              {[...testimonials, testimonials[0]].map((testimonial, index) => (
                <div
                  className="testimonial-slide"
                  key={`${testimonial.detail}-${index}`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${(index % testimonials.length) + 1} of ${testimonials.length}`}
                  aria-hidden={index === testimonials.length || index !== testimonialIndex % testimonials.length}
                >
                  <article className="testimonial-card">
                    <span className="testimonial-quote-mark" aria-hidden="true">“</span>
                    <blockquote>{testimonial.quote}</blockquote>
                    <div className="testimonial-author">
                      <span className="testimonial-avatar" aria-hidden="true">FW</span>
                      <span><strong>{testimonial.name}</strong><small>{testimonial.detail}</small></span>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
          <div className="testimonial-controls">
            <button type="button" className="testimonial-arrow" onClick={() => moveTestimonial(-1)} aria-label="Previous testimonial">←</button>
            <div className="testimonial-dots" aria-label="Choose testimonial">
              {testimonials.map((testimonial, index) => (
                <button
                  type="button"
                  key={testimonial.detail}
                  className={`testimonial-dot${testimonialIndex % testimonials.length === index ? " active" : ""}`}
                  onClick={() => setTestimonialIndex(index)}
                  aria-label={`Show testimonial ${index + 1}`}
                  aria-current={testimonialIndex % testimonials.length === index ? "true" : undefined}
                />
              ))}
            </div>
            <button type="button" className="testimonial-arrow" onClick={() => moveTestimonial(1)} aria-label="Next testimonial">→</button>
            <button
              type="button"
              className="testimonial-pause"
              onClick={() => setTestimonialPaused((paused) => !paused)}
              aria-label={testimonialPaused ? "Resume automatic testimonials" : "Pause automatic testimonials"}
            >
              {testimonialPaused ? "Play" : "Pause"}
            </button>
          </div>
        </div>
      </section>

      <section ref={featuresRef} className={`section container home-reveal${featuresVisible ? " is-visible" : ""}`}>
        <div className="features home-feature-list">
          {features.map((f) => (
            <div className="feature" key={f.title}>
              <span className="feature-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <div id="contact" className="home-anchor">
        <Contact />
      </div>
    </>
  );
}