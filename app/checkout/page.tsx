"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { formatCurrency } from "@/utils/formatCurrency";
import { Order } from "@/types";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, discount, shipping, total, clearCart } = useCart();
  const { addOrder } = useAuth();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
  });
  const [paymentMethod, setPaymentMethod] = useState<
    "Cash on Delivery" | "UPI" | "Card"
  >("Cash on Delivery");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-3xl font-black text-white uppercase">Your Cart is Empty</h1>
        <p className="mt-3 text-[#BDBDBD]">Add items to your cart before checking out.</p>
        <Link
          href="/shop"
          className="mt-6 inline-block rounded-lg bg-[#D9FF00] px-6 py-3 text-xs font-black tracking-wider text-[#111111] uppercase"
        >
          Go to Shop
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.fullName.trim() ||
      !form.email.includes("@") ||
      form.phone.trim().length < 7 ||
      !form.address.trim() ||
      !form.city.trim() ||
      !form.state.trim() ||
      !form.postalCode.trim()
    ) {
      setError("Please fill in all required customer and shipping fields.");
      return;
    }

    setError("");
    setSubmitting(true);

    const demoOrder: Order = {
      id: `MF-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      items: [...items],
      subtotal,
      discount,
      shipping,
      total,
      status: "Confirmed",
      paymentMethod,
      shippingAddress: { ...form },
    };

    addOrder(demoOrder);
    clearCart();
    router.push("/order-success");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="border-b border-[#353535] pb-6">
        <p className="text-xs font-bold tracking-widest text-[#D9FF00] uppercase">
          Frontend Demo Checkout
        </p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-white uppercase sm:text-4xl">
          Checkout
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          {/* 1. Customer Information */}
          <div className="rounded-xl border border-[#353535] bg-[#1C1C1C] p-6">
            <h2 className="text-lg font-black text-white uppercase">
              1. Customer Information
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#BDBDBD] uppercase">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Alex Mercer"
                  className="mt-1.5 w-full rounded-lg border border-[#353535] bg-[#111111] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#BDBDBD] uppercase">
                  Email *
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="alex@example.com"
                  className="mt-1.5 w-full rounded-lg border border-[#353535] bg-[#111111] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#BDBDBD] uppercase">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+1 555 234 5678"
                  className="mt-1.5 w-full rounded-lg border border-[#353535] bg-[#111111] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* 2. Shipping Address */}
          <div className="rounded-xl border border-[#353535] bg-[#1C1C1C] p-6">
            <h2 className="text-lg font-black text-white uppercase">
              2. Shipping Address
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="sm:col-span-3">
                <label className="block text-xs font-bold text-[#BDBDBD] uppercase">
                  Street Address *
                </label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="742 Evergreen Terrace"
                  className="mt-1.5 w-full rounded-lg border border-[#353535] bg-[#111111] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#BDBDBD] uppercase">
                  City *
                </label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Austin"
                  className="mt-1.5 w-full rounded-lg border border-[#353535] bg-[#111111] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#BDBDBD] uppercase">
                  State *
                </label>
                <input
                  type="text"
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  placeholder="TX"
                  className="mt-1.5 w-full rounded-lg border border-[#353535] bg-[#111111] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#BDBDBD] uppercase">
                  Postal Code *
                </label>
                <input
                  type="text"
                  value={form.postalCode}
                  onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                  placeholder="78701"
                  className="mt-1.5 w-full rounded-lg border border-[#353535] bg-[#111111] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* 3. Payment Method (Demo Only) */}
          <div className="rounded-xl border border-[#353535] bg-[#1C1C1C] p-6">
            <h2 className="text-lg font-black text-white uppercase">
              3. Payment Method (Demo)
            </h2>
            <p className="mt-1 text-xs text-[#BDBDBD]">
              This is a frontend-only demonstration. No real payment is processed or card data stored.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {(["Cash on Delivery", "UPI", "Card"] as const).map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method)}
                  className={`rounded-lg border p-3.5 text-left text-xs font-bold uppercase transition ${
                    paymentMethod === method
                      ? "border-[#D9FF00] bg-[#D9FF00]/10 text-[#D9FF00]"
                      : "border-[#353535] bg-[#111111] text-[#BDBDBD] hover:border-white/40"
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4. Order Summary */}
        <div className="h-fit rounded-xl border border-[#353535] bg-[#1C1C1C] p-6">
          <h2 className="text-lg font-black text-white uppercase">Order Summary</h2>
          <div className="mt-4 space-y-3 border-b border-[#353535] pb-4 text-sm">
            {items.map((item) => (
              <div key={`${item.id}-${item.variation}`} className="flex justify-between gap-2">
                <span className="text-[#BDBDBD]">
                  {item.name} × {item.quantity}
                </span>
                <span className="font-semibold text-white">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-2 border-b border-[#353535] pb-4 text-sm">
            <div className="flex justify-between text-[#BDBDBD]">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-[#BDBDBD]">
              <span>Discount</span>
              <span className="text-[#D9FF00]">-{formatCurrency(discount)}</span>
            </div>
            <div className="flex justify-between text-[#BDBDBD]">
              <span>Shipping</span>
              <span>{shipping === 0 ? "FREE" : formatCurrency(shipping)}</span>
            </div>
          </div>

          <div className="mt-4 flex justify-between text-lg font-black text-white">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>

          {error && <p className="mt-4 text-xs font-semibold text-red-400">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 w-full rounded-lg bg-[#D9FF00] py-3.5 text-xs font-black tracking-wider text-[#111111] uppercase transition hover:bg-[#C4E800] disabled:opacity-60"
          >
            {submitting ? "Placing Demo Order..." : "Place Order"}
          </button>
        </div>
      </form>
    </div>
  );
}
