import { formatPrice } from "../../utils/format";
import { orderLink } from "../../utils/whatsapp";
import Button from "../ui/Button";

export default function ProductCard({ product }) {
  return (
    <article className="card">
      <div className="card-img">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="badge">{product.gender === "men" ? "Men" : "Women"}</span>
      </div>
      <div className="card-body">
        <small>{product.type === "clothes" ? "Clothes" : "Shoes"}</small>
        <h3>{product.name}</h3>
        <p className="price">{formatPrice(product.price)}</p>
        <Button href={orderLink(product)} external full>Order on WhatsApp</Button>
      </div>
    </article>
  );
}