"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { CartItem } from "@/types";
import { getStorageItem, setStorageItem } from "@/utils/storage";

interface CartContextType {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  addToCart: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeFromCart: (id: string, variation?: string) => void;
  updateQuantity: (id: string, quantity: number, variation?: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "myfitness_cart_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = getStorageItem<CartItem[]>(CART_STORAGE_KEY, []);
    setItems(saved);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      setStorageItem(CART_STORAGE_KEY, items);
    }
  }, [items, hydrated]);

  const addToCart = (item: Omit<CartItem, "quantity">, quantity = 1) => {
    const validQty = Math.max(1, Math.floor(quantity));
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (i) => i.id === item.id && i.variation === item.variation
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + validQty,
        };
        return updated;
      }
      return [...prev, { ...item, quantity: validQty }];
    });
  };

  const removeFromCart = (id: string, variation?: string) => {
    setItems((prev) =>
      prev.filter((i) => !(i.id === id && i.variation === variation))
    );
  };

  const updateQuantity = (id: string, quantity: number, variation?: string) => {
    if (!Number.isFinite(quantity) || quantity < 1) return;
    const clamped = Math.min(99, Math.floor(quantity));
    setItems((prev) =>
      prev.map((i) =>
        i.id === id && i.variation === variation
          ? { ...i, quantity: clamped }
          : i
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discount = subtotal >= 150 ? Number((subtotal * 0.1).toFixed(2)) : 0;
  const hasPhysicalProducts = items.some((i) => i.type === "product");
  const shipping =
    items.length === 0 || !hasPhysicalProducts || subtotal >= 75 ? 0 : 9.99;
  const total = Math.max(0, subtotal - discount + shipping);

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        discount,
        shipping,
        total,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
