import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

const load = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const save = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable: ignore */
  }
};

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => load("fw_cart", []));
  const [wishlist, setWishlist] = useState(() => load("fw_wishlist", []));
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    save("fw_cart", cart);
  }, [cart]);

  useEffect(() => {
    save("fw_wishlist", wishlist);
  }, [wishlist]);

  const addToCart = useCallback((id, size) => {
    const key = `${id}-${size || "none"}`;
    setCart((prev) => {
      const found = prev.find((i) => i.key === key);
      if (found) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { key, id, size, qty: 1 }];
    });
  }, []);

  const setQty = useCallback((key, qty) => {
    setCart((prev) =>
      qty < 1 ? prev.filter((i) => i.key !== key) : prev.map((i) => (i.key === key ? { ...i, qty } : i))
    );
  }, []);

  const removeItem = useCallback((key) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWish = useCallback((id) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      selectedProduct,
      setSelectedProduct,
      cartCount: cart.reduce((sum, i) => sum + i.qty, 0),
      addToCart,
      setQty,
      removeItem,
      clearCart,
      toggleWish,
      isWished: (id) => wishlist.includes(id),
    }),
    [cart, wishlist, selectedProduct, addToCart, setQty, removeItem, clearCart, toggleWish]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}