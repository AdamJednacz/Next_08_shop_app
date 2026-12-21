"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { CartItem } from "@/types";
import type { CartContextValue, CartProviderProps } from "@/types/cart";

const STORAGE_KEY = "fasco-cart";

const CartContext = createContext<CartContextValue | null>(null);

const CartProvider = ({ children }: CartProviderProps) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setItems(JSON.parse(saved));
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  const addItem = useCallback((item: CartItem) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.productId === item.productId);
      if (!existing) return [...prev, { ...item, quantity: Math.min(item.quantity, item.maxQuantity) }];
      return prev.map((i) =>
        i.productId === item.productId
          ? { ...i, maxQuantity: item.maxQuantity, quantity: Math.min(i.quantity + item.quantity, item.maxQuantity) }
          : i
      );
    });
  }, []);

  const setQuantity = useCallback((productId: number, quantity: number) => {
    setItems((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity: Math.max(1, Math.min(quantity, i.maxQuantity)) } : i))
    );
  }, []);

  const removeItem = useCallback((productId: number) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const sync = useCallback<CartContextValue["sync"]>((fresh) => {
    const byId = new Map(fresh.map((p) => [p.id, p]));
    setItems((prev) =>
      prev.flatMap((i) => {
        const p = byId.get(i.productId);
        if (!p || p.stock === 0) return [];
        return [{ ...i, name: p.name, price: p.price, maxQuantity: p.stock, quantity: Math.min(i.quantity, p.stock) }];
      })
    );
  }, []);

  const value = useMemo(
    () => ({
      items,
      ready,
      count: items.reduce((n, i) => n + i.quantity, 0),
      total: items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      addItem,
      setQuantity,
      removeItem,
      clear,
      sync,
    }),
    [items, ready, addItem, setQuantity, removeItem, clear, sync]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}

export default CartProvider;
