import { Link } from "react-router-dom";
import { formatPrice } from "../../utils/format";
import { useCart } from "../../context/CartContext";
import ProductImage from "./ProductImage";
import Button from "../ui/Button";
import useScrollReveal from "../../hooks/useScrollReveal";

export default function ProductCard({ product, index = 0 }) {
  const [cardRef, visible] = useScrollReveal();
  const { toggleWish, isWished, setSelectedProduct } = useCart();
  const wished = isWished(product.id);
  const label = product.categoryLabel || (product.type === "clothes" ? "Clothes" : "Shoes");
  const url = `/product/${product.id}`;
  const hasPrice = Number.isFinite(product.price) && product.price > 0;

  return (
    <article
      ref={cardRef}
      className={`card product-card-reveal${visible ? " is-visible" : ""}`}
      style={{ "--card-delay": `${Math.min(index, 6) * 65}ms` }}
    >
      <div className="card-img product-card-image">
        <button
          type="button"
          className="product-photo"
          onClick={() => setSelectedProduct(product)}
          aria-label={`Quick view: ${product.name}`}
        >
          <ProductImage src={product.image} alt={product.name} type={product.type} />
          <span className="quick-view-label">Quick view</span>
        </button>
        <span className="badge">{product.gender === "men" ? "Men" : "Women"}</span>
        <button
          className={wished ? "heart active" : "heart"}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wished}
          onClick={() => toggleWish(product.id)}
        >
          {wished ? "♥" : "♡"}
        </button>
      </div>
      <div className="card-body">
        <div className="product-card-category">
          <span>{label}</span>
          <span>{product.type === "shoes" ? "Footwear" : "Apparel"}</span>
        </div>
        <h3><Link to={url}>{product.name}</Link></h3>
        <p className="price">{hasPrice ? formatPrice(product.price) : "Price on request"}</p>
        <p className="product-card-note">Check sizes and availability with us.</p>
        <Button
          variant="outline"
          full
          onClick={() => setSelectedProduct(product)}
          aria-label={`Choose options and add ${product.name} to your bag`}
        >
          Add to bag
        </Button>
      </div>
    </article>
  );
}