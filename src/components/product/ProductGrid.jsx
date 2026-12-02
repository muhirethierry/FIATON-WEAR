import ProductCard from "./ProductCard";

export default function ProductGrid({ products }) {
  if (products.length === 0) {
    return <p className="empty">No products found. Try another filter.</p>;
  }

  return (
    <div className="grid">
      {products.map((p, index) => (
        <ProductCard key={p.id} product={p} index={index} />
      ))}
    </div>
  );
}