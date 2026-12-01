import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { products } from "../data/products";
import useProductFilter from "../hooks/useProductFilter";
import FilterBar from "../components/product/FilterBar";
import ProductGrid from "../components/product/ProductGrid";

export default function Shop() {
  const [params] = useSearchParams();
  const [sort, setSort] = useState("featured");
  const [page, setPage] = useState(1);
  const pageSize = 24;
  const filter = useProductFilter(products, {
    gender: params.get("gender") || "all",
    type: params.get("type") || "all",
  });
  const categories = useMemo(() => [...new Map(
    products.map((product) => [product.category, { value: product.category, label: product.categoryLabel }])
  ).values()].sort((a, b) => a.label.localeCompare(b.label)), []);
  const sorted = useMemo(() => {
    const result = [...filter.filtered];
    if (sort === "price-asc") result.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") result.sort((a, b) => b.price - a.price);
    if (sort === "name") result.sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [filter.filtered, sort]);
  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const visible = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const setFilter = (setter) => (value) => {
    setter(value);
    setPage(1);
  };
  const clearFilters = () => {
    filter.setGender("all");
    filter.setType("all");
    filter.setCategory("all");
    filter.setQuery("");
    setPage(1);
  };

  return (
    <section className="section container">
      <h1 className="page-title">Our <span className="accent">Shop</span></h1>
      <FilterBar
        {...filter}
        setGender={setFilter(filter.setGender)}
        setType={setFilter(filter.setType)}
        setCategory={setFilter(filter.setCategory)}
        setQuery={setFilter(filter.setQuery)}
        category={filter.category}
        categories={categories}
        sort={sort}
        setSort={setFilter(setSort)}
        clearFilters={clearFilters}
      />
      <p className="results-count" aria-live="polite">{sorted.length} products</p>
      <ProductGrid products={visible} />
      {sorted.length > pageSize && (
        <nav className="pagination" aria-label="Product pages">
          <button className="page-btn" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>Previous</button>
          <span>Page {currentPage} of {pageCount}</span>
          <button className="page-btn" disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)}>Next</button>
        </nav>
      )}
    </section>
  );
}