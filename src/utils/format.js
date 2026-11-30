import { SITE } from "../config/site";

export const formatPrice = (n) => `${n.toLocaleString("en-US")} ${SITE.currency}`;