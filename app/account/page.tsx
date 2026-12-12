"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { formatCurrency } from "@/utils/formatCurrency";

export default function AccountPage() {
  const { user, orders, login, register, logout } = useAuth();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res =
      mode === "login"
        ? login(email, password)
        : register(name, email, password);
    if (!res.ok && res.error) {
      setError(res.error);
    }
  };

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-20">
        <div className="rounded-2xl border border-[#D5D5D0] bg-white p-8">
          <div className="flex gap-2 rounded-lg bg-[#E8E8E4] p-1">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError("");
              }}
              className={`w-1/2 rounded-md py-2 text-xs font-bold uppercase transition ${
                mode === "login"
                  ? "bg-[#080808] text-white"
                  : "text-[#525252] hover:text-[#111111]"
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("register");
                setError("");
              }}
              className={`w-1/2 rounded-md py-2 text-xs font-bold uppercase transition ${
                mode === "register"
                  ? "bg-[#080808] text-white"
                  : "text-[#525252] hover:text-[#111111]"
              }`}
            >
              Register
            </button>
          </div>

          <h1 className="font-display mt-6 text-3xl font-extrabold text-[#111111] uppercase">
            {mode === "login" ? "Welcome Back" : "Create Account"}
          </h1>
          <p className="mt-1 text-xs text-[#777777]">
            Demo authentication — stored locally in your browser.
          </p>

          <form onSubmit={handleAuth} className="mt-6 space-y-4">
            {mode === "register" && (
              <div>
                <label className="block text-xs font-bold text-[#525252] uppercase">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jordan Vance"
                  className="mt-1.5 w-full rounded-lg border border-[#D5D5D0] bg-white px-4 py-2.5 text-sm text-[#111111] placeholder-[#777777] focus:border-[#111111] focus:outline-none"
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-bold text-[#525252] uppercase">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-lg border border-[#D5D5D0] bg-white px-4 py-2.5 text-sm text-[#111111] placeholder-[#777777] focus:border-[#111111] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#525252] uppercase">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="6+ characters"
                className="mt-1.5 w-full rounded-lg border border-[#D5D5D0] bg-white px-4 py-2.5 text-sm text-[#111111] placeholder-[#777777] focus:border-[#111111] focus:outline-none"
              />
            </div>

            {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

            <button
              type="submit"
              className="w-full rounded-full bg-[#080808] py-3 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#333333]"
            >
              {mode === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-[#D5D5D0] pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] font-bold tracking-[0.2em] text-[#777777] uppercase">
            Member Account
          </p>
          <h1 className="font-display mt-1 text-3xl font-extrabold text-[#111111] uppercase">
            {user.name}
          </h1>
          <p className="text-sm text-[#525252]">
            {user.email} • Member since {user.joinedDate}
          </p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="rounded-full border border-[#D5D5D0] bg-white px-5 py-2.5 text-xs font-bold tracking-wider text-[#111111] uppercase transition hover:border-red-600 hover:text-red-600"
        >
          Logout
        </button>
      </div>

      {/* Order History */}
      <div className="mt-10">
        <h2 className="font-display text-2xl font-extrabold text-[#111111] uppercase">Order History</h2>
        {orders.length === 0 ? (
          <div className="mt-4 rounded-xl border border-[#D5D5D0] bg-white p-8 text-center">
            <p className="text-sm text-[#525252]">You haven&apos;t placed any demo orders yet.</p>
            <Link
              href="/shop"
              className="mt-4 inline-block rounded-full bg-[#080808] px-6 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#333333]"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="rounded-xl border border-[#D5D5D0] bg-white p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D5D5D0] pb-3">
                  <div>
                    <span className="text-sm font-black text-[#111111]">{ord.id}</span>
                    <span className="ml-3 text-xs text-[#777777]">{ord.date}</span>
                  </div>
                  <span className="rounded bg-[#080808] px-2.5 py-1 text-xs font-bold text-white uppercase">
                    {ord.status}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-[#525252]">
                    {ord.items.length} item(s) • {ord.paymentMethod}
                  </span>
                  <span className="font-black text-[#111111]">
                    {formatCurrency(ord.total)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
