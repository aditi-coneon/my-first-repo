"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Product } from "@/types";
import { formatCurrency } from "@/utils/formatCurrency";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(
      {
        id: product.id,
        type: "product",
        name: product.name,
        price: product.price,
        image: product.image,
        variation: product.variations[0],
      },
      1
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-[#C4C4C4] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#111111]">
      <div className="relative aspect-square w-full overflow-hidden bg-[#1C1C1C]">
        <Link href={`/shop/${product.id}`} className="block h-full w-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        {product.discountPercent && (
          <span className="absolute top-3 left-3 rounded-md bg-[#111111] px-2.5 py-1 text-[11px] font-black tracking-wider text-white uppercase">
            -{product.discountPercent}%
          </span>
        )}
        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="absolute right-3 bottom-3 rounded-lg border border-white/30 bg-[#080808]/90 px-3 py-1.5 text-xs font-bold tracking-wider text-white uppercase opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100 hover:border-white hover:bg-white hover:text-[#111111]"
          >
            Quick View
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between text-xs text-[#525252]">
          <span className="uppercase tracking-wider">{product.brand}</span>
          <span className="flex items-center gap-1 font-semibold text-[#111111]">
            <span>★</span> {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          href={`/shop/${product.id}`}
          className="mt-1.5 line-clamp-1 text-base font-extrabold tracking-tight text-[#111111] uppercase transition-colors hover:underline"
        >
          {product.name}
        </Link>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-black text-[#111111]">
            {formatCurrency(product.price)}
          </span>
          {product.previousPrice && (
            <span className="text-xs text-[#737373] line-through">
              {formatCurrency(product.previousPrice)}
            </span>
          )}
        </div>

        <div className="mt-4 pt-2">
          <button
            type="button"
            onClick={handleAdd}
            className={`w-full rounded-full py-2.5 text-xs font-extrabold tracking-wider uppercase transition ${
              added
                ? "bg-emerald-600 text-white"
                : "bg-[#111111] text-white hover:bg-[#262626]"
            }`}
          >
            {added ? "Added to Cart ✓" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
