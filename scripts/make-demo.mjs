import fs from "node:fs";
import { STOCK_POOLS } from "./stock-images.mjs";

const OUT = "public/products/demo";
const DATA = "src/data/products.js";

// [gender, type, category, categoryLabel, name, price]
const ITEMS = [
  ["men", "clothes", "shirts", "Shirts", "Classic White Shirt", 15000],
  ["men", "clothes", "shirts", "Shirts", "Blue Office Shirt", 17000],
  ["men", "clothes", "t-shirts", "T-Shirts", "Black Cotton T-Shirt", 8000],
  ["men", "clothes", "t-shirts", "T-Shirts", "Green Sport T-Shirt", 9000],
  ["men", "clothes", "jeans", "Jeans", "Blue Slim Jeans", 25000],
  ["men", "clothes", "jeans", "Jeans", "Black Denim Jeans", 27000],
  ["men", "clothes", "jackets", "Jackets", "Green Bomber Jacket", 45000],
  ["men", "clothes", "jackets", "Jackets", "Black Zip Jacket", 42000],
  ["men", "shoes", "sneakers", "Sneakers", "White Street Sneakers", 40000],
  ["men", "shoes", "sneakers", "Sneakers", "Black Running Sneakers", 45000],
  ["men", "shoes", "formal-shoes", "Formal Shoes", "Brown Leather Oxford", 50000],
  ["men", "shoes", "formal-shoes", "Formal Shoes", "Black Formal Shoes", 52000],
  ["men", "shoes", "sandals", "Sandals", "Leather Sandals", 20000],
  ["men", "shoes", "boots", "Boots", "Brown Work Boots", 60000],
  ["women", "clothes", "dresses", "Dresses", "Green Summer Dress", 30000],
  ["women", "clothes", "dresses", "Dresses", "Red Evening Dress", 55000],
  ["women", "clothes", "dresses", "Dresses", "White Party Dress", 38000],
  ["women", "clothes", "tops", "Tops", "Pink Casual Top", 12000],
  ["women", "clothes", "tops", "Tops", "Lime Elegant Blouse", 18000],
  ["women", "clothes", "skirts", "Skirts", "Black Long Skirt", 20000],
  ["women", "clothes", "skirts", "Skirts", "Gold Mini Skirt", 16000],
  ["women", "clothes", "jackets", "Jackets", "Beige Light Jacket", 40000],
  ["women", "shoes", "heels", "Heels", "Red Party Heels", 35000],
  ["women", "shoes", "heels", "Heels", "Black Classic Heels", 33000],
  ["women", "shoes", "sneakers", "Sneakers", "Pink Comfort Sneakers", 38000],
  ["women", "shoes", "sandals", "Sandals", "Gold Summer Sandals", 18000],
  ["women", "shoes", "flats", "Flats", "Black Ballet Flats", 22000],
  ["women", "shoes", "flats", "Flats", "Green Casual Flats", 21000],
];

const PRODUCT_COUNT = 500;
const COLORS = [
  "Ivory", "Midnight", "Ocean Blue", "Burgundy", "Forest Green", "Sand",
  "Rose", "Mustard", "Sky Blue", "Lavender", "Coral", "Chocolate", "Teal",
  "Charcoal", "Mint", "Plum", "Orange", "Silver",
];

fs.mkdirSync(OUT, { recursive: true });

const products = Array.from({ length: PRODUCT_COUNT }, (_, i) => {
  const [gender, type, category, categoryLabel, name, price] =
    ITEMS[i % ITEMS.length];
  const id = i + 1;
  const variant = Math.floor(i / ITEMS.length);
  const poolKey = type === "clothes"
    ? `${gender}:clothes`
    : `${gender}:shoes:${category}`;
  const pool = STOCK_POOLS[poolKey];

  if (!pool?.length) {
    throw new Error(`No stock photo pool configured for ${poolKey}`);
  }

  // Remove only the exact legacy illustration filename this record used to
  // generate; don't recursively clear the output folder or other product assets.
  const legacySvg = `${OUT}/${gender}-${category}-${String(id).padStart(3, "0")}.svg`;
  if (fs.existsSync(legacySvg)) fs.unlinkSync(legacySvg);

  const photoId = pool[(variant + id) % pool.length];
  return {
    id,
    name: `${name} - ${COLORS[variant % COLORS.length]}`,
    price,
    gender,
    type,
    category,
    categoryLabel,
    image: `/products/stock/${photoId}.jpg`,
  };
});

fs.writeFileSync(
  DATA,
  "// DEMO DATA - run: npm run demo to regenerate local-photo product records\n" +
    "export const products = " + JSON.stringify(products, null, 2) + ";\n",
);

console.log(`Done: ${products.length} demo products created using local stock photos.`);
