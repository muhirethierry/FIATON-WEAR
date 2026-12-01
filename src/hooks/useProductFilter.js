import { useMemo, useState } from "react";

export default function useProductFilter(products, initial = {}) {
  const [gender, setGender] = useState(initial.gender || "all");
  const [type, setType] = useState(initial.type || "all");
  const [category, setCategory] = useState(initial.category || "all");
  const [sort, setSort] = useState("featured");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const map = new Map();
    products.forEach((p) => {
      if (!p.category) return;
      if ((gender === "all" || p.gender === gender) && (type === "all" || p.type === type)) {
        map.set(p.category, p.categoryLabel);
      }
    });
    return [...map]
      .map(([value, label]) => ({ value, label }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }, [products, gender, type]);

  const activeCategory = categories.some((c) => c.value === category) ? category : "all";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter(
      (p) =>
        (gender === "all" || p.gender === gender) &&
        (type === "all" || p.type === type) &&
        (activeCategory === "all" || p.category === activeCategory) &&
        p.name.toLowerCase().includes(q)
    );

    switch (sort) {
      case "price-asc":
        return list.sort((a, b) => (a.price || Infinity) - (b.price || Infinity));
      case "price-desc":
        return list.sort((a, b) => b.price - a.price);
      case "name":
        return list.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return list;
    }
  }, [products, gender, type, activeCategory, query, sort]);

  const reset = () => {
    setGender("all");
    setType("all");
    setCategory("all");
    setSort("featured");
    setQuery("");
  };

  return {
    filtered,
    gender, setGender,
    type, setType,
    category: activeCategory, setCategory,
    categories,
    sort, setSort,
    query, setQuery,
    reset,
  };
}