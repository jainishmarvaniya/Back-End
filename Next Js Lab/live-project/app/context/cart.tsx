"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Product } from "../lib/products";
import { products } from "../lib/products";

export type CartItem = {
  productId: string;
  quantity: number;
};

type CartContextType = {
  items: CartItem[];
  count: number;
  total: number;
  loading: boolean;
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  getProduct: (productId: string) => Product | undefined;
};

const CartContext = createContext<CartContextType | null>(null);

async function fetchCart() {
  const res = await fetch("/api/cart", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch cart");
  return (await res.json()) as CartItem[];
}

async function sendCartUpdate(method: string, body: unknown, query?: string) {
  const url = query ? `/api/cart?${query}` : "/api/cart";
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error("Failed to update cart");
  }
  return (await res.json()) as CartItem[];
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    fetchCart()
      .then((cartItems) => {
        if (!cancelled) setItems(cartItems);
      })
      .catch(() => {
        if (!cancelled) setItems([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const addToCart = async (productId: string, quantity = 1) => {
    const updated = await sendCartUpdate("POST", { productId, quantity });
    setItems(updated);
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    const updated = await sendCartUpdate("PUT", { productId, quantity });
    setItems(updated);
  };

  const removeFromCart = async (productId: string) => {
    const updated = await sendCartUpdate("DELETE", { productId });
    setItems(updated);
  };

  const clearCart = async () => {
    const updated = await sendCartUpdate("DELETE", null, "action=clear");
    setItems(updated);
  };

  const count = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const total = useMemo(() => {
    return items.reduce((sum, item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return sum;
      return sum + product.price * item.quantity;
    }, 0);
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      count,
      total,
      loading,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      getProduct: (productId: string) =>
        products.find((p) => p.id === productId),
    }),
    [items, count, total, loading]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
