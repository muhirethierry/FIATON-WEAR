import { Link } from "react-router-dom";
import { formatPrice } from "../../utils/format";
import { useCart } from "../../context/CartContext";
import ProductImage from "./ProductImage";
import Button from "../ui/Button";

export default function ProductCard({ product }) {
  const { toggleWish, isWished } = useCart();
  const wished = isWished(product.id);
  const label = product.categoryLabel || (product.type === "clothes" ? "Clothes" : "Shoes");
  const url = `/product/${product.id}`;

  return (
    <article className="card">
      <div className="card-img">
        <Link to={url}>
          <ProductImage src={product.image} alt={product.name} />
        </Link>
        <span className="badge">{product.gender === "men" ? "Men" : "Women"}</span>
        <button
          className={wished ? "heart active" : "heart"}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => toggleWish(product.id)}
        >
          {wished ? "♥" : "♡"}
        </button>
      </div>
      <div className="card-body">
        <small>{label}</small>
        <h3><Link to={url}>{product.name}</Link></h3>
        <p className="price">{formatPrice(product.price)}</p>
        <Button to={url} variant="outline" full>View & order</Button>
      </div>
    </article>
  );
}