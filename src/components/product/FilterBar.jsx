import { GENDER_FILTERS, TYPE_FILTERS } from "../../config/site";

function Chips({ options, value, onChange }) {
  return (
    <div className="chips">
      {options.map((o) => (
        <button
          key={o.value}
          className={value === o.value ? "chip active" : "chip"}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export default function FilterBar({
  gender, setGender,
  type, setType,
  category, setCategory, categories,
  sort, setSort,
  query, setQuery,
  reset,
}) {
  return (
    <div className="filters">
      <input
        className="search"
        type="search"
        placeholder="Search products..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <Chips options={GENDER_FILTERS} value={gender} onChange={setGender} />
      <Chips options={TYPE_FILTERS} value={type} onChange={setType} />
      {categories.length > 0 && (
        <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </select>
      )}
      <select className="select" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
        <option value="featured">Featured</option>
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
        <option value="name">Name A-Z</option>
      </select>
      <button className="chip" onClick={reset}>Clear</button>
    </div>
  );
}