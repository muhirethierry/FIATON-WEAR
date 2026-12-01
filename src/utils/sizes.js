const CLOTHES = ["S", "M", "L", "XL", "XXL"];
const SHOES_MEN = ["40", "41", "42", "43", "44", "45"];
const SHOES_WOMEN = ["36", "37", "38", "39", "40", "41"];

// Placeholder sizes: replace with the real sizes Fiston has in stock later.
export const getSizes = (product) => {
  if (product.type === "shoes") return product.gender === "women" ? SHOES_WOMEN : SHOES_MEN;
  return CLOTHES;
};