import { Link } from "react-router-dom";
import { products } from "../data/products";
import { formatPrice } from "../utils/format";
import { cartLink } from "../utils/whatsapp";
import { useCart } from "../context/CartContext";
import ProductImage from "../components/product/ProductImage";
import Button from "../components/ui/Button";

export default function Cart() {
  const { cart, setQty, removeItem, clearCart } = useCart();

  const lines = cart
    .map((item) => ({ ...item, product: products.find((p) => p.id === item.id) }))
    .filter((l) => l.product);

  const total = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  const hasUnpriced = lines.some((l) => l.product.price === 0);

  if (lines.length === 0) {
    return (
      <section className="section container center">
        <h1 className="page-title">Your <span className="accent">cart</span> is empty</h1>
        <p className="empty">Choose a product and a size, then add it to your cart.</p>
        <Button to="/shop">Go to Shop</Button>
      </section>
    );
  }

  return (
    <section className="section container">
      <h1 className="page-title">Your <span className="accent">cart</span></h1>

      <div className="cart-layout">
        <div>
          {lines.map((l) => (
            <div className="cart-item" key={l.key}>
              <Link to={`/product/${l.product.id}`}>
                <ProductImage src={l.product.image} alt={l.product.name} type={l.product.type} />
              </Link>
              <div>
                <h3>{l.product.name}</h3>
                <small>{l.size ? `Size ${l.size}` : "No size"}</small>
                <div className="qty">
                  <button aria-label="Decrease" onClick={() => setQty(l.key, l.qty - 1)}>−</button>
                  <span>{l.qty}</span>
                  <button aria-label="Increase" onClick={() => setQty(l.key, l.qty + 1)}>+</button>
                </div>
              </div>
              <div className="cart-right">
                <p className="price">{formatPrice(l.product.price * l.qty)}</p>
                <button className="remove" onClick={() => removeItem(l.key)}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        <aside className="summary">
          <div className="summary-row">
            <span>Items</span>
            <span>{lines.reduce((s, l) => s + l.qty, 0)}</span>
          </div>
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>{total > 0 ? formatPrice(total) : "To confirm"}</span>
          </div>
          {hasUnpriced && <p className="note">Some items have no price yet. We will confirm it on WhatsApp.</p>}
          <Button href={cartLink(lines, total)} external full>Order all on WhatsApp</Button>
          <Button variant="outline" full onClick={clearCart}>Clear cart</Button>
          <p className="note">Payment and delivery are arranged with the shop on WhatsApp.</p>
        </aside>
      </div>
    </section>
  );
}