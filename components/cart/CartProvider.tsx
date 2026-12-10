"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Program } from "@/data/types";

export interface CartItem {
  program: Program;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  addItem: (program: Program, quantity?: number) => void;
  removeItem: (programId: string) => void;
  updateQuantity: (programId: string, quantity: number) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "apex_physique_cart_v1";

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignore invalid localStorage state
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota errors
    }
  }, [items, hydrated]);

  const addItem = (program: Program, quantity = 1) => {
    const safeQty = Math.max(1, quantity);
    setItems((prev) => {
      const existing = prev.find((entry) => entry.program.id === program.id);
      if (existing) {
        return prev.map((entry) =>
          entry.program.id === program.id
            ? { ...entry, quantity: entry.quantity + safeQty }
            : entry
        );
      }
      return [...prev, { program, quantity: safeQty }];
    });
  };

  const removeItem = (programId: string) => {
    setItems((prev) => prev.filter((entry) => entry.program.id !== programId));
  };

  const updateQuantity = (programId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(programId);
      return;
    }
    setItems((prev) =>
      prev.map((entry) =>
        entry.program.id === programId ? { ...entry, quantity } : entry
      )
    );
  };

  const clearCart = () => setItems([]);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = items.reduce((sum, entry) => sum + entry.quantity, 0);
    const subtotal = items.reduce(
      (sum, entry) => sum + entry.program.price * entry.quantity,
      0
    );
    return {
      items,
      itemCount,
      subtotal,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
