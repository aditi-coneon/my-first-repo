"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { programs, PROGRAM_CATEGORIES } from "@/data/programs";
import ProgramCard from "@/components/programs/ProgramCard";

function ProgramsContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category") || "All";

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCat);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"popular" | "price-asc" | "price-desc">("popular");

  const filtered = useMemo(() => {
    return programs
      .filter((p) => {
        const matchesCat =
          selectedCategory === "All" || p.category === selectedCategory;
        const q = searchQuery.trim().toLowerCase();
        const matchesSearch =
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q);
        return matchesCat && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        return b.popularity - a.popularity;
      });
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#D5D5D0] pb-8">
        <p className="text-[11px] font-bold tracking-[0.2em] text-[#777777] uppercase">
          Science-Backed Training
        </p>
        <h1 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#111111] uppercase sm:text-5xl">
          Training Programs
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-[#525252] sm:text-base">
          Structured, periodized programs designed for hypertrophy, strength, fat loss, and home training.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {["All", ...PROGRAM_CATEGORIES].map((cat) => (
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

        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search programs..."
            className="rounded-lg border border-[#D5D5D0] bg-white px-4 py-2 text-sm text-[#111111] placeholder-[#777777] focus:border-[#111111] focus:outline-none"
          />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "popular" | "price-asc" | "price-desc")}
            aria-label="Sort programs"
            className="rounded-lg border border-[#D5D5D0] bg-white px-4 py-2 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
          >
            <option value="popular">Sort: Most Popular</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="mt-16 rounded-xl border border-[#D5D5D0] bg-white p-12 text-center">
          <p className="text-lg font-bold text-[#111111]">No programs matched your filters.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="mt-4 rounded-lg bg-[#080808] px-5 py-2.5 text-xs font-black tracking-wider text-white uppercase transition hover:bg-[#333333]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProgramsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-[#777777]">Loading programs...</div>}>
      <ProgramsContent />
    </Suspense>
  );
}
