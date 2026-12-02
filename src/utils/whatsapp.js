import { SITE } from "../config/site";
import { formatPrice } from "./format";

const priceText = (price) => (price > 0 ? formatPrice(price) : "price to confirm");

export const chatLink = (text = "Hello Fiston Wear, I would like some information.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

const absoluteProductUrl = (path) => {
  if (!path) return "";
  return typeof window === "undefined" ? path : new URL(path, window.location.origin).href;
};

export const orderLink = (product, size) => {
  const image = absoluteProductUrl(product.image);
  const productPage = absoluteProductUrl(`/product/${product.id}`);
  return chatLink(
    `Hello Fiston Wear, I want to order: ${product.name}${size ? ` (size ${size})` : ""} - ${priceText(product.price)}.\n` +
      `Product photo: ${image}\nProduct details: ${productPage}\nIs it available?`
  );
};

export const cartLink = (lines, total) => {
  const body = lines
    .map(
      (l, i) =>
        `${i + 1}. ${l.product.name}${l.size ? ` | size ${l.size}` : ""} | x${l.qty} | ${priceText(l.product.price)}\n` +
        `Photo: ${absoluteProductUrl(l.product.image)}`
    )
    .join("\n");

  return chatLink(
    `Hello Fiston Wear, I want to order:\n${body}\n\nTotal: ${total > 0 ? formatPrice(total) : "to be confirmed"}\nAre these available?`
  );
};