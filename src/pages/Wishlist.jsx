import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import ProductGrid from "../components/product/ProductGrid";
import Button from "../components/ui/Button";

export default function Wishlist() {
  const { wishlist } = useCart();
  const saved = products.filter((p) => wishlist.includes(p.id));

  if (saved.length === 0) {
    return (
      <section className="section container center">
        <h1 className="page-title">Your <span className="accent">wishlist</span> is empty</h1>
        <p className="empty">Tap the heart ♡ on any product to save it here.</p>
        <Button to="/shop">Browse products</Button>
      </section>
    );
  }

  return (
    <section className="section container">
      <h1 className="page-title">Your <span className="accent">wishlist</span></h1>
      <ProductGrid products={saved} />
    </section>
  );
}