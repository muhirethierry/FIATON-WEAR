import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { products } from "../data/products";
import { formatPrice } from "../utils/format";
import { getSizes } from "../utils/sizes";
import { orderLink } from "../utils/whatsapp";
import { useCart } from "../context/CartContext";
import ProductImage from "../components/product/ProductImage";
import ProductGrid from "../components/product/ProductGrid";
import Button from "../components/ui/Button";

function Detail({ product }) {
  const { addToCart, toggleWish, isWished } = useCart();
  const [size, setSize] = useState("");
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");

  const wished = isWished(product.id);
  const related = products
    .filter((p) => p.id !== product.id && p.gender === product.gender && p.type === product.type && p.category === product.category)
    .slice(0, 4);

  const handleAdd = () => {
    if (!size) {
      setError("Please choose a size first.");
      return;
    }
    setError("");
    addToCart(product.id, size);
    setAdded(true);
  };

  return (
    <section className="section container">
      <nav className="breadcrumb">
        <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / {product.name}
      </nav>

      <div className="detail">
        <div className="detail-img">
          <ProductImage src={product.image} alt={product.name} type={product.type} />
        </div>

        <div className="detail-info">
          <small className="eyebrow-small">
            {product.gender === "men" ? "Men" : "Women"} • {product.categoryLabel || product.type}
          </small>
          <h1>{product.name}</h1>
          <p className="detail-price">{formatPrice(product.price)}</p>

          <div className="size-picker-heading">
            <p className="field-label">Choose your size</p>
            <span className="size-selection">{size ? `Selected: ${size}` : "Select one to continue"}</span>
          </div>
          <div className="sizes" role="group" aria-label="Choose a size">
            {getSizes(product).map((s) => (
              <button
                type="button"
                key={s}
                className={size === s ? "size active" : "size"}
                aria-pressed={size === s}
                onClick={() => {
                  setSize(s);
                  setError("");
                  setAdded(false);
                }}
              >
                {s}
              </button>
            ))}
          </div>
          {error && <p className="form-error">{error}</p>}
          <p className="size-help">Sizes shown are examples. We’ll confirm the actual stock and fit with you.</p>

          <div className="detail-actions">
            <Button onClick={handleAdd} full disabled={!size}>
              {added ? `Added size ${size} to bag ✓` : size ? `Add size ${size} to bag` : "Choose a size to add to bag"}
            </Button>
            <Button href={orderLink(product, size)} external variant="outline" full>Order on WhatsApp</Button>
            <Button onClick={() => toggleWish(product.id)} variant="outline" full>
              {wished ? "♥ In wishlist" : "♡ Add to wishlist"}
            </Button>
          </div>
          {added && (
            <div className="size-added-message" role="status" aria-live="polite">
              <span>Size {size} is in your bag.</span>
              <Link to="/cart">Review bag →</Link>
            </div>
          )}

          <ul className="perks">
            <li>🕒 Message us any time, we are open 24/7</li>
            <li>📍 Kigali, Rwanda</li>
            <li>💬 We confirm availability on WhatsApp</li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <>
          <h2 className="section-title" style={{ marginTop: 48 }}>
            You may also <span className="accent">like</span>
          </h2>
          <ProductGrid products={related} />
        </>
      )}
    </section>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => String(p.id) === id);

  if (!product) {
    return (
      <section className="section container center">
        <h1 className="page-title">Product <span className="accent">not found</span></h1>
        <Button to="/shop">Back to Shop</Button>
      </section>
    );
  }

  return <Detail key={product.id} product={product} />;
}