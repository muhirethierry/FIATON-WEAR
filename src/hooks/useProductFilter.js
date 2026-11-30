import { useMemo, useState } from "react";

export default function useProductFilter(products, initial = {}) {
  const [gender, setGender] = useState(initial.gender || "all");
  const [type, setType] = useState(initial.type || "all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (gender === "all" || p.gender === gender) &&
        (type === "all" || p.type === type) &&
        p.name.toLowerCase().includes(q)
    );
  }, [products, gender, type, query]);

  return { filtered, gender, setGender, type, setType, query, setQuery };
}