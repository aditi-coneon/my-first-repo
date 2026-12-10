"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MAIN_NAV } from "@/data/siteData";
import { useCart } from "@/components/cart/CartProvider";
import {
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
  ShoppingBagIcon,
  UserIcon,
} from "@/components/common/Icons";

export default function Header() {
  const pathname = usePathname();
  const { itemCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-40 border-b border-[#303030] bg-[#0B0B0B]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Left: Original Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded focus:outline-none focus:ring-2 focus:ring-[#F47B20]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md border border-[#303030] bg-[#1B1B1B] font-mono text-sm font-black tracking-tighter text-[#F47B20]">
            AP
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-extrabold uppercase tracking-widest text-white">
              Apex Physique
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A3A3A3]">
              Training Lab
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {MAIN_NAV.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            if (item.children) {
              const isOpen = openDropdown === item.label;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    aria-expanded={isOpen}
                    className={`flex items-center gap-1 rounded-md px-3.5 py-2 text-sm font-medium transition ${
                      isActive
                        ? "text-[#F47B20]"
                        : "text-[#A3A3A3] hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDownIcon className="h-3.5 w-3.5" />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full w-64 pt-2">
                      <div className="rounded-lg border border-[#303030] bg-[#151515] p-2 shadow-2xl">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setOpenDropdown(null)}
                            className="block rounded-md px-3 py-2.5 transition hover:bg-[#1B1B1B]"
                          >
                            <p className="text-sm font-semibold text-white">
                              {child.label}
                            </p>
                            {child.description && (
                              <p className="mt-0.5 text-xs text-[#A3A3A3]">
                                {child.description}
                              </p>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3.5 py-2 text-sm font-medium transition ${
                  isActive
                    ? "text-[#F47B20]"
                    : "text-[#A3A3A3] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Search, Account, Cart, Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/search"
            aria-label="Search programs and articles"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-transparent text-[#A3A3A3] transition hover:border-[#303030] hover:bg-[#1B1B1B] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#F47B20]"
          >
            <SearchIcon className="h-5 w-5" />
          </Link>

          <Link
            href="/login"
            aria-label="Account login"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-transparent text-[#A3A3A3] transition hover:border-[#303030] hover:bg-[#1B1B1B] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#F47B20]"
          >
            <UserIcon className="h-5 w-5" />
          </Link>

          <Link
            href="/cart"
            aria-label={`Shopping cart with ${itemCount} items`}
            className="relative flex h-9 items-center gap-1.5 rounded-md border border-[#303030] bg-[#1B1B1B] px-3 text-white transition hover:border-[#F47B20] focus:outline-none focus:ring-2 focus:ring-[#F47B20]"
          >
            <ShoppingBagIcon className="h-4 w-4 text-[#F47B20]" />
            <span className="font-mono text-xs font-bold">{itemCount}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-[#303030] bg-[#151515] text-white transition hover:border-[#F47B20] lg:hidden"
          >
            {mobileOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#303030] bg-[#151515] px-4 py-4 lg:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {MAIN_NAV.map((item) => (
              <div key={item.label} className="border-b border-[#303030]/60 pb-2 last:border-b-0">
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-semibold text-white transition hover:bg-[#1B1B1B] hover:text-[#F47B20]"
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="ml-4 mt-1 space-y-1 border-l border-[#303030] pl-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className="block py-1.5 text-xs text-[#A3A3A3] transition hover:text-[#F47B20]"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
