"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

const NAV_LINKS = [
  { href: "/training-programs", label: "Training Programs" },
  { href: "/nutrition", label: "Nutrition" },
  { href: "/books", label: "Books" },
  { href: "/#newsletter", label: "Newsletter" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      router.push(`/shop?q=${encodeURIComponent(q)}`);
      setSearchOpen(false);
      setSearchQuery("");
      setMobileOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#080808] text-white border-b border-[#333333]/60">
      {/* Thin Announcement Bar */}
      <div className="border-b border-[#333333]/60 bg-[#161616] px-4 py-1 text-center text-[10px] font-medium tracking-[0.18em] text-white/85 uppercase">
        SCIENCE-BASED TRAINING PROGRAMS &amp; NUTRITION •{" "}
        <Link href="/training-programs" className="underline underline-offset-2 hover:text-white">
          EXPLORE ALL
        </Link>
      </div>

      {/* Compact Main Navbar */}
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Logo */}
        <Link
          href="/"
          className="font-display text-xl font-extrabold tracking-tight text-white uppercase"
        >
          MYFITNESS
        </Link>

        {/* Center: Compact Nav Links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href !== "/#newsletter" && pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs font-medium tracking-wider transition-colors ${
                  isActive
                    ? "text-white underline underline-offset-4"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Search & Cart */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search"
            className="p-1.5 text-white/80 transition hover:text-white"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" strokeLinecap="round" />
            </svg>
          </button>

          <Link
            href="/account"
            aria-label="Account"
            className="p-1.5 text-white/80 transition hover:text-white"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </Link>

          <Link
            href="/cart"
            aria-label="Shopping Cart"
            className="relative p-1.5 text-white/80 transition hover:text-white"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-[#080808]">
                {itemCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="p-1.5 text-white/80 hover:text-white md:hidden"
          >
            {mobileOpen ? (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Expandable Search */}
      {searchOpen && (
        <div className="border-t border-[#333333] bg-[#161616] px-4 py-3">
          <form onSubmit={handleSearchSubmit} className="mx-auto flex max-w-xl gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search programs, books, supplements..."
              className="w-full border border-[#333333] bg-[#080808] px-3 py-2 text-xs text-white placeholder-[#777777] focus:border-white focus:outline-none"
              autoFocus
            />
            <button
              type="submit"
              className="bg-white px-4 py-2 text-[11px] font-bold tracking-wider text-[#080808] uppercase hover:bg-[#E8E8E4]"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileOpen && (
        <nav className="border-t border-[#333333] bg-[#161616] px-4 py-4 md:hidden" aria-label="Mobile Navigation">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-xs font-semibold tracking-wider text-white/85 uppercase hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/shop"
              onClick={() => setMobileOpen(false)}
              className="text-xs font-semibold tracking-wider text-white/85 uppercase hover:text-white"
            >
              Shop
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
