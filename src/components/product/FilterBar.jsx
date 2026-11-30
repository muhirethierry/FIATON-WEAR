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

export default function FilterBar({ gender, setGender, type, setType, query, setQuery }) {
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
    </div>
  );
}