"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Order, User } from "@/types";
import { getStorageItem, removeStorageItem, setStorageItem } from "@/utils/storage";

interface AuthContextType {
  user: User | null;
  orders: Order[];
  lastOrder: Order | null;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  register: (name: string, email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  addOrder: (order: Order) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USER_KEY = "myfitness_user_v1";
const ORDERS_KEY = "myfitness_orders_v1";
const LAST_ORDER_KEY = "myfitness_last_order_v1";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);

  useEffect(() => {
    setUser(getStorageItem<User | null>(USER_KEY, null));
    setOrders(getStorageItem<Order[]>(ORDERS_KEY, []));
    setLastOrder(getStorageItem<Order | null>(LAST_ORDER_KEY, null));
  }, []);

  const login = (email: string, password: string) => {
    if (!email.includes("@") || password.length < 6) {
      return { ok: false, error: "Please enter a valid email and password (6+ chars)." };
    }
    const mockUser: User = {
      id: "usr-demo-1",
      name: email.split("@")[0].replace(/[._]/g, " ").toUpperCase(),
      email,
      phone: "+1 (555) 234-8910",
      joinedDate: new Date().toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      }),
    };
    setUser(mockUser);
    setStorageItem(USER_KEY, mockUser);
    return { ok: true };
  };

  const register = (name: string, email: string, password: string) => {
    if (name.trim().length < 2) {
      return { ok: false, error: "Full name must be at least 2 characters." };
    }
    if (!email.includes("@")) {
      return { ok: false, error: "Please enter a valid email address." };
    }
    if (password.length < 6) {
      return { ok: false, error: "Password must be at least 6 characters." };
    }
    const newUser: User = {
      id: `usr-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      joinedDate: new Date().toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      }),
    };
    setUser(newUser);
    setStorageItem(USER_KEY, newUser);
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
    removeStorageItem(USER_KEY);
  };

  const addOrder = (order: Order) => {
    const updated = [order, ...orders];
    setOrders(updated);
    setLastOrder(order);
    setStorageItem(ORDERS_KEY, updated);
    setStorageItem(LAST_ORDER_KEY, order);
  };

  return (
    <AuthContext.Provider
      value={{ user, orders, lastOrder, login, register, logout, addOrder }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
