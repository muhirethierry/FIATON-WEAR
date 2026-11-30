import { useSearchParams } from "react-router-dom";
import { products } from "../data/products";
import useProductFilter from "../hooks/useProductFilter";
import FilterBar from "../components/product/FilterBar";
import ProductGrid from "../components/product/ProductGrid";

export default function Shop() {
  const [params] = useSearchParams();
  const filter = useProductFilter(products, {
    gender: params.get("gender") || "all",
    type: params.get("type") || "all",
  });

  return (
    <section className="section container">
      <h1 className="page-title">Our <span className="accent">Shop</span></h1>
      <FilterBar {...filter} />
      <ProductGrid products={filter.filtered} />
    </section>
  );
}