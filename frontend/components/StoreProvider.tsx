"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
} from "react";
import {
  CartItem,
  CheckoutSessionPayload,
  PosterFinish,
  PosterFrame,
  PosterOrientation,
  PosterProduct,
  PosterSize,
} from "@/lib/types";
import {
  DISCOUNT_CODES,
  FREE_SHIPPING_THRESHOLD,
  PRODUCTS,
  computeVariantPrice,
} from "@/lib/data";

type ActiveDrawer =
  | null
  | "cart"
  | "search"
  | "quickView"
  | "account"
  | "mobileMenu"
  | "checkoutReady";

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  discountCode: string | null;
  discountPercent: number;
  discountAmount: number;
  shippingFee: number;
  total: number;
  freeShippingRemaining: number;
  freeShippingProgress: number;
  orderNote: string;
  setOrderNote: (note: string) => void;
  applyDiscountCode: (code: string) => { ok: boolean; message: string };
  clearDiscountCode: () => void;
  addToCart: (
    product: PosterProduct,
    options: {
      size: PosterSize;
      orientation: PosterOrientation;
      finish: PosterFinish;
      frame: PosterFrame;
      quantity?: number;
    }
  ) => void;
  addAddonToCart: (addon: {
    id: string;
    slug: string;
    title: string;
    price: number;
    image: string;
  }) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  recentlyViewed: PosterProduct[];
  trackProductView: (product: PosterProduct) => void;
  activeDrawer: ActiveDrawer;
  setActiveDrawer: (drawer: ActiveDrawer) => void;
  quickViewProduct: PosterProduct | null;
  openQuickView: (product: PosterProduct) => void;
  buildCheckoutSessionPayload: () => CheckoutSessionPayload;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = "deewars_cart_v1";
const RECENT_STORAGE_KEY = "deewars_recent_v1";
const NOTE_STORAGE_KEY = "deewars_note_v1";
const DISCOUNT_STORAGE_KEY = "deewars_discount_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [orderNote, setOrderNoteState] = useState("");
  const [discountCode, setDiscountCode] = useState<string | null>(null);
  const [activeDrawer, setActiveDrawer] = useState<ActiveDrawer>(null);
  const [quickViewProduct, setQuickViewProduct] =
    useState<PosterProduct | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));
      const savedRecent = localStorage.getItem(RECENT_STORAGE_KEY);
      if (savedRecent) setRecentIds(JSON.parse(savedRecent));
      const savedNote = localStorage.getItem(NOTE_STORAGE_KEY);
      if (savedNote) setOrderNoteState(savedNote);
      const savedDiscount = localStorage.getItem(DISCOUNT_STORAGE_KEY);
      if (savedDiscount) setDiscountCode(savedDiscount);
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentIds));
    } catch {
      // Ignore
    }
  }, [recentIds, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(NOTE_STORAGE_KEY, orderNote);
    } catch {
      // Ignore
    }
  }, [orderNote, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (discountCode) {
        localStorage.setItem(DISCOUNT_STORAGE_KEY, discountCode);
      } else {
        localStorage.removeItem(DISCOUNT_STORAGE_KEY);
      }
    } catch {
      // Ignore
    }
  }, [discountCode, hydrated]);

  const setOrderNote = useCallback((note: string) => {
    setOrderNoteState(note);
  }, []);

  const addToCart = useCallback(
    (
      product: PosterProduct,
      options: {
        size: PosterSize;
        orientation: PosterOrientation;
        finish: PosterFinish;
        frame: PosterFrame;
        quantity?: number;
      }
    ) => {
      const qty = Math.max(1, options.quantity ?? 1);
      const unitPrice = computeVariantPrice(
        product.baseSalePrice,
        options.size,
        options.finish,
        options.frame
      );
      const key = `${product.id}__${options.size}__${options.orientation}__${options.finish}__${options.frame}`;
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key
              ? { ...item, quantity: item.quantity + qty }
              : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            title: product.title,
            image: product.image,
            size: options.size,
            orientation: options.orientation,
            finish: options.finish,
            frame: options.frame,
            unitPrice,
            quantity: qty,
          },
        ];
      });
      setActiveDrawer("cart");
    },
    []
  );

  const addAddonToCart = useCallback(
    (addon: {
      id: string;
      slug: string;
      title: string;
      price: number;
      image: string;
    }) => {
      const key = `${addon.id}__addon`;
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: addon.id,
            slug: addon.slug,
            title: addon.title,
            image: addon.image,
            size: "A4",
            orientation: "Portrait",
            finish: "Matte",
            frame: "Without frame",
            unitPrice: addon.price,
            quantity: 1,
          },
        ];
      });
      setActiveDrawer("cart");
    },
    []
  );

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity } : item))
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const trackProductView = useCallback((product: PosterProduct) => {
    setRecentIds((prev) =>
      [product.id, ...prev.filter((id) => id !== product.id)].slice(0, 8)
    );
  }, []);

  const openQuickView = useCallback((product: PosterProduct) => {
    setQuickViewProduct(product);
    setActiveDrawer("quickView");
  }, []);

  const applyDiscountCode = useCallback((rawCode: string) => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      return { ok: false, message: "Enter a discount code." };
    }
    const found = DISCOUNT_CODES.find((d) => d.code === normalized);
    if (!found) {
      return {
        ok: false,
        message: "Invalid code. Try DEEWARS15, FIRST10, or FRAME20.",
      };
    }
    setDiscountCode(found.code);
    return { ok: true, message: `Applied ${found.code} (${found.label})` };
  }, []);

  const clearDiscountCode = useCallback(() => {
    setDiscountCode(null);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const discountPercent = useMemo(() => {
    if (!discountCode) return 0;
    return DISCOUNT_CODES.find((d) => d.code === discountCode)?.percent ?? 0;
  }, [discountCode]);

  const discountAmount = useMemo(
    () => Math.round((subtotal * discountPercent) / 100),
    [subtotal, discountPercent]
  );

  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const shippingFee =
    discountedSubtotal === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : 79;
  const total = discountedSubtotal + shippingFee;

  const freeShippingRemaining = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - discountedSubtotal
  );
  const freeShippingProgress = Math.min(
    100,
    Math.round((discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const recentlyViewed = useMemo(
    () =>
      recentIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is PosterProduct => Boolean(p)),
    [recentIds]
  );

  const buildCheckoutSessionPayload = useCallback((): CheckoutSessionPayload => {
    return {
      store: "DEE:WARS",
      currency: "INR",
      items: cart.map((item) => ({
        productId: item.productId,
        title: item.title,
        variant: `${item.size} / ${item.orientation} / ${item.finish} / ${item.frame}`,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        lineTotal: item.unitPrice * item.quantity,
      })),
      subtotal,
      discountCode,
      discountAmount,
      shippingFee,
      total,
      orderNote,
      createdAt: new Date().toISOString(),
    };
  }, [cart, subtotal, discountCode, discountAmount, shippingFee, total, orderNote]);

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        subtotal,
        discountCode,
        discountPercent,
        discountAmount,
        shippingFee,
        total,
        freeShippingRemaining,
        freeShippingProgress,
        orderNote,
        setOrderNote,
        applyDiscountCode,
        clearDiscountCode,
        addToCart,
        addAddonToCart,
        updateQuantity,
        removeItem,
        clearCart,
        recentlyViewed,
        trackProductView,
        activeDrawer,
        setActiveDrawer,
        quickViewProduct,
        openQuickView,
        buildCheckoutSessionPayload,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
