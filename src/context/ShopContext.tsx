import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Product } from "../data";

type ShopValue = {
  cartCount: number;
  wishlist: Set<string>;
  addToCart: (p: Product) => void;
  toggleWishlist: (p: Product) => void;
  quickView: Product | null;
  openQuickView: (p: Product) => void;
  closeQuickView: () => void;
  toast: string | null;
};

const ShopContext = createContext<ShopValue | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cartCount, setCartCount] = useState(0);
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const flash = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2200);
  }, []);

  const addToCart = useCallback(
    (p: Product) => {
      setCartCount((c) => c + 1);
      flash(`${p.name} added to your bag`);
    },
    [flash],
  );

  const toggleWishlist = useCallback(
    (p: Product) => {
      setWishlist((prev) => {
        const next = new Set(prev);
        if (next.has(p.id)) {
          next.delete(p.id);
          flash("Removed from wishlist");
        } else {
          next.add(p.id);
          flash("Saved to wishlist");
        }
        return next;
      });
    },
    [flash],
  );

  const value = useMemo<ShopValue>(
    () => ({
      cartCount,
      wishlist,
      addToCart,
      toggleWishlist,
      quickView,
      openQuickView: setQuickView,
      closeQuickView: () => setQuickView(null),
      toast,
    }),
    [cartCount, wishlist, addToCart, toggleWishlist, quickView, toast],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside ShopProvider");
  return ctx;
}
