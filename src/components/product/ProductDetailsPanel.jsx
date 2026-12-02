import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { formatPrice } from "../../utils/format";
import { orderLink } from "../../utils/whatsapp";
import { getSizes } from "../../utils/sizes";
import { useCart } from "../../context/CartContext";
import Button from "../ui/Button";

export default function ProductDetailsPanel() {
  const { selectedProduct, setSelectedProduct, addToCart, toggleWish, isWished } = useCart();
  const [size, setSize] = useState("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setSize("");
    setAdded(false);
  }, [selectedProduct?.id]);

  useEffect(() => {
    if (!selectedProduct) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelectedProduct(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProduct, setSelectedProduct]);

  if (!selectedProduct) return null;
  const saved = isWished(selectedProduct.id);
  const sizes = getSizes(selectedProduct);

  return (
    <div className="panel-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) setSelectedProduct(null);
    }}>
      <section className="side-panel product-details" role="dialog" aria-modal="true" aria-labelledby="product-details-title">
        <div className="panel-heading">
          <div>
            <p className="panel-kicker">Product details</p>
            <h2 id="product-details-title">{selectedProduct.name}</h2>
          </div>
          <button className="close-btn" onClick={() => setSelectedProduct(null)} aria-label="Close product details">×</button>
        </div>
        <img className="detail-image" src={selectedProduct.image} alt={selectedProduct.name} />
        <div className="detail-copy">
          <p className="detail-label">{selectedProduct.gender === "men" ? "Men" : "Women"} · {selectedProduct.categoryLabel || (selectedProduct.type === "shoes" ? "Shoes" : "Clothes")}</p>
          <p className="price detail-price">{formatPrice(selectedProduct.price)}</p>
          <p className="detail-note">Demo catalog item. Confirm available sizes, colors, and stock with us before ordering.</p>
          <div className="size-picker-heading">
            <p className="field-label">Choose your size</p>
            <span className="size-selection">{size ? `Selected: ${size}` : "Select one to continue"}</span>
          </div>
          <div className="sizes" role="group" aria-label="Choose a size">
            {sizes.map((item) => (
              <button
                type="button"
                key={item}
                className={size === item ? "size active" : "size"}
                aria-pressed={size === item}
                onClick={() => {
                  setSize(item);
                  setAdded(false);
                }}
              >
                {item}
              </button>
            ))}
          </div>
          <p className="size-help">These are demo sizes. We’ll confirm actual availability and fit on WhatsApp.</p>
          <div className="detail-actions">
            <Button
              onClick={() => {
                if (!size) return;
                addToCart(selectedProduct.id, size);
                setAdded(true);
              }}
              full
              disabled={!size}
            >
              {added ? `Size ${size} added ✓` : size ? `Add size ${size} to bag` : "Choose a size to add to bag"}
            </Button>
            <Button onClick={() => toggleWish(selectedProduct.id)} full variant="outline">
              {saved ? "♥ Saved" : "♡ Save item"}
            </Button>
            <Button href={orderLink(selectedProduct, size)} external full variant="outline">Ask about this on WhatsApp</Button>
          </div>
          {added && (
            <div className="size-added-message" role="status" aria-live="polite">
              <span>Size {size} is in your bag.</span>
              <Link to="/cart" onClick={() => setSelectedProduct(null)}>Review bag →</Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
