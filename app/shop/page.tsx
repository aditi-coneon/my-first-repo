"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { products, PRODUCT_CATEGORIES } from "@/data/products";
import { Product } from "@/types";
import { formatCurrency } from "@/utils/formatCurrency";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/products/ProductCard";

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const initialQuery = searchParams.get("q") || "";

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [priceRange, setPriceRange] = useState<"all" | "under35" | "35to75" | "over75">("all");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const { addToCart } = useCart();

  const filtered = useMemo(() => {
    return products
      .filter((p) => {
        const matchesCat =
          selectedCategory === "All" || p.category === selectedCategory;
        const q = searchQuery.trim().toLowerCase();
        const matchesSearch =
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q);
        const matchesPrice =
          priceRange === "all" ||
          (priceRange === "under35" && p.price < 35) ||
          (priceRange === "35to75" && p.price >= 35 && p.price <= 75) ||
          (priceRange === "over75" && p.price > 75);
        return matchesCat && matchesSearch && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "rating") return b.rating - a.rating;
        return 0;
      });
  }, [selectedCategory, searchQuery, priceRange, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#D5D5D0] pb-8">
        <p className="text-[11px] font-bold tracking-[0.2em] text-[#777777] uppercase">
          Supplements • Gear • Apparel
        </p>
        <h1 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#111111] uppercase sm:text-5xl">
          MyFitness Shop
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-[#525252] sm:text-base">
          Clean, third-party tested supplements and heavy-duty training gear built for serious lifters.
        </p>
      </div>

      {/* Category Pills */}
      <div className="mt-8 flex flex-wrap gap-2">
        {["All", ...PRODUCT_CATEGORIES].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-lg px-3.5 py-2 text-xs font-bold tracking-wider uppercase transition ${
              selectedCategory === cat
                ? "bg-[#080808] text-white"
                : "border border-[#D5D5D0] bg-white text-[#525252] hover:border-[#111111] hover:text-[#111111]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Search, Price Filter, Sort */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search products, brands..."
          className="w-full rounded-lg border border-[#D5D5D0] bg-white px-4 py-2.5 text-sm text-[#111111] placeholder-[#777777] focus:border-[#111111] focus:outline-none sm:max-w-xs"
        />

        <div className="flex flex-wrap gap-3">
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value as "all" | "under35" | "35to75" | "over75")}
            aria-label="Filter by price"
            className="rounded-lg border border-[#D5D5D0] bg-white px-4 py-2.5 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
          >
            <option value="all">Price: All</option>
            <option value="under35">Under $35</option>
            <option value="35to75">$35 – $75</option>
            <option value="over75">Over $75</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "featured" | "price-asc" | "price-desc" | "rating")}
            aria-label="Sort products"
            className="rounded-lg border border-[#D5D5D0] bg-white px-4 py-2.5 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="mt-16 rounded-xl border border-[#D5D5D0] bg-white p-12 text-center">
          <p className="text-lg font-bold text-[#111111]">No products found.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
              setPriceRange("all");
            }}
            className="mt-4 rounded-lg bg-[#080808] px-5 py-2.5 text-xs font-black tracking-wider text-white uppercase transition hover:bg-[#333333]"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      )}

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            className="relative grid w-full max-w-2xl grid-cols-1 overflow-hidden rounded-2xl border border-[#D5D5D0] bg-white sm:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close quick view"
              className="absolute top-3 right-3 z-10 rounded-lg bg-[#080808]/80 px-2.5 py-1 text-xs font-bold text-white transition hover:bg-[#080808]"
            >
              ✕
            </button>
            <div className="aspect-square bg-[#161616]">
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-between p-6">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#777777] uppercase">
                  {quickViewProduct.brand}
                </p>
                <h2 className="font-display mt-1 text-2xl font-extrabold text-[#111111] uppercase">
                  {quickViewProduct.name}
                </h2>
                <p className="mt-2 text-lg font-black text-[#111111]">
                  {formatCurrency(quickViewProduct.price)}
                </p>
                <p className="mt-3 text-sm text-[#525252]">
                  {quickViewProduct.description}
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(
                      {
                        id: quickViewProduct.id,
                        type: "product",
                        name: quickViewProduct.name,
                        price: quickViewProduct.price,
                        image: quickViewProduct.image,
                        variation: quickViewProduct.variations[0],
                      },
                      1
                    );
                    setQuickViewProduct(null);
                  }}
                  className="w-full rounded-full bg-[#080808] py-2.5 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#333333]"
                >
                  Add to Cart
                </button>
                <Link
                  href={`/shop/${quickViewProduct.id}`}
                  className="w-full rounded-full border border-[#D5D5D0] py-2.5 text-center text-xs font-bold tracking-wider text-[#111111] uppercase transition hover:border-[#111111]"
                >
                  View Full Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-[#777777]">Loading shop...</div>}>
      <ShopContent />
    </Suspense>
  );
}
