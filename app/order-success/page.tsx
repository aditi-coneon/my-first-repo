"use client";

import React from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { formatCurrency } from "@/utils/formatCurrency";

export default function OrderSuccessPage() {
  const { lastOrder } = useAuth();

  if (!lastOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-3xl font-black text-white uppercase">No Recent Order</h1>
        <Link
          href="/shop"
          className="mt-6 inline-block rounded-lg bg-[#D9FF00] px-6 py-3 text-xs font-black tracking-wider text-[#111111] uppercase"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-[#D9FF00]/40 bg-[#1C1C1C] p-8 text-center sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#D9FF00] text-2xl font-black text-[#111111]">
          ✓
        </div>
        <h1 className="mt-5 text-3xl font-black tracking-tight text-white uppercase">
          Order Confirmed!
        </h1>
        <p className="mt-2 text-sm text-[#BDBDBD]">
          Thank you for your demo order. Your order ID is{" "}
          <span className="font-bold text-[#D9FF00]">{lastOrder.id}</span>.
        </p>

        <div className="mt-8 rounded-xl border border-[#353535] bg-[#111111] p-6 text-left">
          <h2 className="text-xs font-bold tracking-widest text-[#D9FF00] uppercase">
            Ordered Products
          </h2>
          <div className="mt-3 space-y-2 border-b border-[#353535] pb-4 text-sm">
            {lastOrder.items.map((item) => (
              <div key={`${item.id}-${item.variation}`} className="flex justify-between">
                <span className="text-[#BDBDBD]">
                  {item.name} × {item.quantity}
                </span>
                <span className="font-semibold text-white">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex justify-between text-base font-black text-white">
            <span>Total Paid ({lastOrder.paymentMethod})</span>
            <span>{formatCurrency(lastOrder.total)}</span>
          </div>

          <div className="mt-6 border-t border-[#353535] pt-4 text-sm text-[#BDBDBD]">
            <p className="text-xs font-bold tracking-wider text-white uppercase">
              Delivery Address
            </p>
            <p className="mt-1">
              {lastOrder.shippingAddress.fullName} • {lastOrder.shippingAddress.phone}
            </p>
            <p>
              {lastOrder.shippingAddress.address}, {lastOrder.shippingAddress.city},{" "}
              {lastOrder.shippingAddress.state} {lastOrder.shippingAddress.postalCode}
            </p>
          </div>
        </div>

        <Link
          href="/shop"
          className="mt-8 inline-block rounded-lg bg-[#D9FF00] px-8 py-3.5 text-xs font-black tracking-wider text-[#111111] uppercase transition hover:bg-[#C4E800]"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
