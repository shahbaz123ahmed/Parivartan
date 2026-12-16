"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { CartItem, Product } from "@/types";

interface StoreContextValue {
  cart: CartItem[];
  wishlistIds: string[];
  recentlyViewedSlugs: string[];
  isCartDrawerOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;
  cartCount: number;
  cartSubtotal: number;
  hydrated: boolean;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  addToCart: (product: Product, quantity?: number, variantId?: string) => void;
  removeFromCart: (productId: string, variantId?: string) => void;
  updateQuantity: (productId: string, quantity: number, variantId?: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  recordRecentlyViewed: (slug: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const CART_STORAGE_KEY = "parivartan_cart_v1";
const WISHLIST_STORAGE_KEY = "parivartan_wishlist_v1";
const RECENT_STORAGE_KEY = "parivartan_recent_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [recentlyViewedSlugs, setRecentlyViewedSlugs] = useState<string[]>([]);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      try {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);
        if (savedCart) setCart(JSON.parse(savedCart));

        const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
        if (savedWishlist) setWishlistIds(JSON.parse(savedWishlist));

        const savedRecent = localStorage.getItem(RECENT_STORAGE_KEY);
        if (savedRecent) setRecentlyViewedSlugs(JSON.parse(savedRecent));
      } catch {
        // Ignore malformed storage
      } finally {
        setHydrated(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore
    }
  }, [wishlistIds, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentlyViewedSlugs));
    } catch {
      // Ignore
    }
  }, [recentlyViewedSlugs, hydrated]);

  const addToCart = useCallback(
    (product: Product, quantity = 1, variantId?: string) => {
      const activeVariant = variantId
        ? product.variants?.find((v) => v.id === variantId)
        : undefined;

      const unitPrice = activeVariant?.price ?? product.price;
      const unitOriginal = activeVariant?.originalPrice ?? product.originalPrice;
      const colorName = activeVariant?.colorName ?? product.colorName;
      const colorHex = activeVariant?.colorHex ?? product.colorHex;
      const image = activeVariant?.image ?? product.images[0];

      setCart((prev) => {
        const existingIdx = prev.findIndex(
          (item) =>
            item.productId === product.id &&
            (item.variantId ?? "") === (variantId ?? "")
        );

        if (existingIdx > -1) {
          const updated = [...prev];
          updated[existingIdx] = {
            ...updated[existingIdx],
            quantity: updated[existingIdx].quantity + quantity,
          };
          return updated;
        }

        return [
          ...prev,
          {
            productId: product.id,
            variantId,
            slug: product.slug,
            name: product.name,
            fabric: product.fabric,
            colorName,
            colorHex,
            price: unitPrice,
            originalPrice: unitOriginal,
            quantity,
            image,
          },
        ];
      });
      setIsCartDrawerOpen(true);
    },
    []
  );

  const removeFromCart = useCallback((productId: string, variantId?: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.productId === productId &&
            (item.variantId ?? "") === (variantId ?? "")
          )
      )
    );
  }, []);

  const updateQuantity = useCallback(
    (productId: string, quantity: number, variantId?: string) => {
      if (quantity <= 0) {
        removeFromCart(productId, variantId);
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId &&
          (item.variantId ?? "") === (variantId ?? "")
            ? { ...item, quantity }
            : item
        )
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const recordRecentlyViewed = useCallback((slug: string) => {
    setRecentlyViewedSlugs((prev) => {
      const next = [slug, ...prev.filter((s) => s !== slug)].slice(0, 8);
      return next;
    });
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const value: StoreContextValue = {
    cart,
    wishlistIds,
    recentlyViewedSlugs,
    isCartDrawerOpen,
    isSearchOpen,
    quickViewProduct,
    cartCount,
    cartSubtotal,
    hydrated,
    openCartDrawer: () => setIsCartDrawerOpen(true),
    closeCartDrawer: () => setIsCartDrawerOpen(false),
    openSearch: () => setIsSearchOpen(true),
    closeSearch: () => setIsSearchOpen(false),
    openQuickView: (p) => setQuickViewProduct(p),
    closeQuickView: () => setQuickViewProduct(null),
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleWishlist,
    isWishlisted,
    recordRecentlyViewed,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}
