import { SITE } from "../config/site";
import { formatPrice } from "./format";

export const chatLink = (text = "Hello Fiston Wear, I would like some information.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const orderLink = (product) =>
  chatLink(`Hello Fiston Wear, I want to order: ${product.name} (${formatPrice(product.price)}). Is it available?`);