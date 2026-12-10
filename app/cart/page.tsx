"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/utils/formatCurrency";

export default function CartPage() {
  const {
    items,
    subtotal,
    discount,
    shipping,
    total,
    updateQuantity,
    removeFromCart,
  } = useCart();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-black tracking-tight text-white uppercase sm:text-4xl">
        Shopping Cart
      </h1>

      {items.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#353535] bg-[#1C1C1C] p-12 text-center">
          <p className="text-lg font-bold text-white">Your cart is currently empty.</p>
          <p className="mt-2 text-sm text-[#BDBDBD]">
            Explore our science-backed training programs and supplements to get started.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/shop"
              className="rounded-lg bg-[#D9FF00] px-6 py-3 text-xs font-black tracking-wider text-[#111111] uppercase hover:bg-[#C4E800]"
            >
              Browse Shop
            </Link>
            <Link
              href="/programs"
              className="rounded-lg border border-[#353535] bg-[#242424] px-6 py-3 text-xs font-black tracking-wider text-white uppercase hover:border-[#D9FF00]"
            >
              Explore Programs
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Items */}
          <div className="space-y-4 lg:col-span-2">
            {items.map((item) => (
              <div
                key={`${item.id}-${item.variation || "default"}`}
                className="flex flex-col gap-4 rounded-xl border border-[#353535] bg-[#242424] p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 rounded-lg object-cover bg-[#1C1C1C]"
                  />
                  <div>
                    <span className="text-[11px] font-bold tracking-wider text-[#D9FF00] uppercase">
                      {item.type}
                    </span>
                    <h2 className="text-base font-extrabold text-white uppercase">
                      {item.name}
                    </h2>
                    {item.variation && (
                      <p className="text-xs text-[#BDBDBD]">{item.variation}</p>
                    )}
                    <p className="mt-1 text-sm font-bold text-white">
                      {formatCurrency(item.price)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="inline-flex items-center rounded-lg border border-[#353535] bg-[#1C1C1C]">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1, item.variation)
                      }
                      aria-label="Decrease quantity"
                      className="px-3 py-1.5 text-sm font-bold text-white hover:text-[#D9FF00]"
                    >
                      -
                    </button>
                    <span className="min-w-8 text-center text-sm font-bold text-white">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1, item.variation)
                      }
                      aria-label="Increase quantity"
                      className="px-3 py-1.5 text-sm font-bold text-white hover:text-[#D9FF00]"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id, item.variation)}
                    className="text-xs font-bold tracking-wider text-red-400 uppercase hover:text-red-300"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="h-fit rounded-xl border border-[#353535] bg-[#1C1C1C] p-6">
            <h2 className="text-lg font-black text-white uppercase">Order Summary</h2>
            <div className="mt-5 space-y-3 border-b border-[#353535] pb-4 text-sm">
              <div className="flex justify-between text-[#BDBDBD]">
                <span>Subtotal</span>
                <span className="font-semibold text-white">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#BDBDBD]">
                <span>Discount {discount > 0 ? "(10% over $150)" : ""}</span>
                <span className="font-semibold text-[#D9FF00]">
                  -{formatCurrency(discount)}
                </span>
              </div>
              <div className="flex justify-between text-[#BDBDBD]">
                <span>Shipping</span>
                <span className="font-semibold text-white">
                  {shipping === 0 ? "FREE" : formatCurrency(shipping)}
                </span>
              </div>
            </div>

            <div className="mt-4 flex justify-between text-lg font-black text-white">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>

            <div className="mt-6 space-y-3">
              <Link
                href="/checkout"
                className="block w-full rounded-lg bg-[#D9FF00] py-3.5 text-center text-xs font-black tracking-wider text-[#111111] uppercase transition hover:bg-[#C4E800]"
              >
                Proceed to Checkout
              </Link>
              <Link
                href="/shop"
                className="block w-full rounded-lg border border-[#353535] bg-[#242424] py-3 text-center text-xs font-bold tracking-wider text-white uppercase transition hover:border-[#D9FF00]"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
