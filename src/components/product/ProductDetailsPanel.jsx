import { useEffect } from "react";
import { formatPrice } from "../../utils/format";
import { orderLink } from "../../utils/whatsapp";
import { useStore } from "../../context/StoreContext";
import Button from "../ui/Button";

export default function ProductDetailsPanel() {
  const { selectedProduct, setSelectedProduct, addToCart, wishlist, toggleWishlist } = useStore();

  useEffect(() => {
    if (!selectedProduct) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelectedProduct(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProduct, setSelectedProduct]);

  if (!selectedProduct) return null;
  const saved = wishlist.includes(selectedProduct.id);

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
          <div className="detail-actions">
            <Button onClick={() => addToCart(selectedProduct)} full>Add to bag</Button>
            <Button onClick={() => toggleWishlist(selectedProduct.id)} full variant="outline">
              {saved ? "♥ Saved" : "♡ Save item"}
            </Button>
            <Button href={orderLink(selectedProduct)} external full variant="outline">Ask about this on WhatsApp</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
