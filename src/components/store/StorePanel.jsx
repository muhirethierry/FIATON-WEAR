import { useEffect, useMemo } from "react";
import { products } from "../../data/products";
import { formatPrice } from "../../utils/format";
import { chatLink } from "../../utils/whatsapp";
import { useStore } from "../../context/StoreContext";
import Button from "../ui/Button";

export default function StorePanel() {
  const {
    cart, wishlist, openPanel, setOpenPanel, changeQuantity, removeFromWishlist, addToCart,
  } = useStore();
  const isCart = openPanel === "cart";

  useEffect(() => {
    if (!openPanel) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpenPanel(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openPanel, setOpenPanel]);

  const items = useMemo(() => {
    const ids = isCart ? cart.map((item) => item.id) : wishlist;
    return ids.map((id) => {
      const product = products.find((entry) => entry.id === id);
      return product ? { product, quantity: cart.find((entry) => entry.id === id)?.quantity || 1 } : null;
    }).filter(Boolean);
  }, [cart, wishlist, isCart]);

  if (!openPanel) return null;
  const total = cart.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  const orderMessage = `Hello Fiston Wear, I would like to order:\n${items.map(({ product, quantity }) => `${quantity} x ${product.name} (${formatPrice(product.price)})`).join("\n")}\nTotal: ${formatPrice(total)}\nPlease confirm sizes, colors, and availability.`;

  return (
    <div className="panel-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) setOpenPanel(null);
    }}>
      <section className="side-panel store-panel" role="dialog" aria-modal="true" aria-labelledby="store-panel-title">
        <div className="panel-heading">
          <div>
            <p className="panel-kicker">{isCart ? "Your selection" : "Keep browsing"}</p>
            <h2 id="store-panel-title">{isCart ? "Shopping bag" : "Saved items"}</h2>
          </div>
          <button className="close-btn" onClick={() => setOpenPanel(null)} aria-label="Close panel">×</button>
        </div>
        {items.length === 0 ? (
          <p className="empty panel-empty">{isCart ? "Your bag is empty. Add products to start an order." : "You have not saved any products yet."}</p>
        ) : (
          <>
            <div className="panel-items">
              {items.map(({ product, quantity }) => (
                <article className="panel-item" key={product.id}>
                  <img src={product.image} alt="" />
                  <div className="panel-item-copy">
                    <h3>{product.name}</h3>
                    <p className="price">{formatPrice(product.price)}</p>
                    {isCart ? (
                      <div className="quantity-control" aria-label={`Quantity for ${product.name}`}>
                        <button onClick={() => changeQuantity(product.id, quantity - 1)} aria-label="Decrease quantity">−</button>
                        <span>{quantity}</span>
                        <button onClick={() => changeQuantity(product.id, quantity + 1)} aria-label="Increase quantity">+</button>
                      </div>
                    ) : (
                      <button className="text-action" onClick={() => removeFromWishlist(product.id)}>Remove saved item</button>
                    )}
                  </div>
                  {isCart && <button className="text-action remove-action" onClick={() => changeQuantity(product.id, 0)}>Remove</button>}
                </article>
              ))}
            </div>
            {isCart ? (
              <div className="panel-summary">
                <p>Total <strong>{formatPrice(total)}</strong></p>
                <small>Demo estimate only; confirm stock and final details with the shop.</small>
                <Button href={chatLink(orderMessage)} external full>Continue on WhatsApp</Button>
              </div>
            ) : (
              <Button onClick={() => { addToCart(items[0].product); setOpenPanel("cart"); }} full>Add first saved item to bag</Button>
            )}
          </>
        )}
      </section>
    </div>
  );
}
