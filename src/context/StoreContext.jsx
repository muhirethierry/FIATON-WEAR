import { createContext, useContext, useEffect, useMemo, useState } from "react";

const StoreContext = createContext(null);
const STORAGE_KEY = "fiston-wear-store";

function readStore() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "{}");
    return {
      cart: Array.isArray(saved.cart) ? saved.cart : [],
      wishlist: Array.isArray(saved.wishlist) ? saved.wishlist : [],
    };
  } catch (error) {
    console.error("Could not read the saved store data.", error);
    return { cart: [], wishlist: [] };
  }
}

export function StoreProvider({ children }) {
  const [store, setStore] = useState(readStore);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [openPanel, setOpenPanel] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (error) {
      console.error("Could not save the cart and wishlist in this browser.", error);
    }
  }, [store]);

  const actions = useMemo(() => ({
    addToCart(product) {
      setStore((current) => {
        const existing = current.cart.find((item) => item.id === product.id);
        return {
          ...current,
          cart: existing
            ? current.cart.map((item) =>
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
              )
            : [...current.cart, { id: product.id, quantity: 1 }],
        };
      });
    },
    changeQuantity(id, quantity) {
      setStore((current) => ({
        ...current,
        cart: quantity < 1
          ? current.cart.filter((item) => item.id !== id)
          : current.cart.map((item) => item.id === id ? { ...item, quantity } : item),
      }));
    },
    toggleWishlist(id) {
      setStore((current) => ({
        ...current,
        wishlist: current.wishlist.includes(id)
          ? current.wishlist.filter((itemId) => itemId !== id)
          : [...current.wishlist, id],
      }));
    },
    removeFromWishlist(id) {
      setStore((current) => ({
        ...current,
        wishlist: current.wishlist.filter((itemId) => itemId !== id),
      }));
    },
  }), []);

  const value = useMemo(() => ({
    ...store,
    ...actions,
    selectedProduct,
    setSelectedProduct,
    openPanel,
    setOpenPanel,
  }), [store, actions, selectedProduct, openPanel]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
}
