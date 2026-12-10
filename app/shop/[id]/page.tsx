"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { products } from "@/data/products";
import { formatCurrency } from "@/utils/formatCurrency";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/products/ProductCard";

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === params.id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariation, setSelectedVariation] = useState(
    product?.variations[0] || ""
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-3xl font-black text-white uppercase">Product Not Found</h1>
        <Link
          href="/shop"
          className="mt-6 inline-block rounded-lg bg-[#D9FF00] px-6 py-3 text-xs font-black tracking-wider text-[#111111] uppercase"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const gallery = product.gallery.length > 0 ? product.gallery : [product.image];
  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    addToCart(
      {
        id: product.id,
        type: "product",
        name: product.name,
        price: product.price,
        image: product.image,
        variation: selectedVariation || product.variations[0],
      },
      quantity
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleBuyNow = () => {
    addToCart(
      {
        id: product.id,
        type: "product",
        name: product.name,
        price: product.price,
        image: product.image,
        variation: selectedVariation || product.variations[0],
      },
      quantity
    );
    router.push("/checkout");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Image Gallery */}
        <div>
          <div className="aspect-square overflow-hidden rounded-2xl border border-[#353535] bg-[#1C1C1C]">
            <img
              src={gallery[selectedImage] || product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
          {gallery.length > 1 && (
            <div className="mt-4 flex gap-3">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  className={`h-20 w-20 overflow-hidden rounded-lg border ${
                    selectedImage === idx ? "border-[#D9FF00]" : "border-[#353535]"
                  }`}
                >
                  <img src={img} alt={`${product.name} ${idx + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <p className="text-xs font-bold tracking-widest text-[#D9FF00] uppercase">
            {product.brand} • {product.category}
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-white uppercase sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-3 text-sm">
            <span className="text-[#D9FF00]">★ {product.rating.toFixed(1)}</span>
            <span className="text-[#BDBDBD]">({product.reviewsCount} reviews)</span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-black text-white">
              {formatCurrency(product.price)}
            </span>
            {product.previousPrice && (
              <span className="text-base text-[#BDBDBD] line-through">
                {formatCurrency(product.previousPrice)}
              </span>
            )}
            {product.discountPercent && (
              <span className="rounded bg-[#D9FF00] px-2 py-0.5 text-xs font-black text-[#111111]">
                SAVE {product.discountPercent}%
              </span>
            )}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#BDBDBD] sm:text-base">
            {product.description}
          </p>

          {/* Variations */}
          {product.variations.length > 0 && (
            <div className="mt-6">
              <label className="block text-xs font-bold tracking-wider text-white uppercase">
                Select Option
              </label>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.variations.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setSelectedVariation(v)}
                    className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
                      selectedVariation === v
                        ? "bg-[#D9FF00] text-[#111111]"
                        : "border border-[#353535] bg-[#1C1C1C] text-[#BDBDBD] hover:border-[#D9FF00]"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="mt-6">
            <label className="block text-xs font-bold tracking-wider text-white uppercase">
              Quantity
            </label>
            <div className="mt-2 inline-flex items-center rounded-lg border border-[#353535] bg-[#1C1C1C]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-4 py-2 text-lg font-bold text-white hover:text-[#D9FF00]"
              >
                -
              </button>
              <span className="min-w-10 text-center text-sm font-bold text-white">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                className="px-4 py-2 text-lg font-bold text-white hover:text-[#D9FF00]"
              >
                +
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={handleAdd}
              className={`rounded-lg px-8 py-3.5 text-sm font-black tracking-wider uppercase transition ${
                added
                  ? "bg-emerald-400 text-[#111111]"
                  : "bg-[#D9FF00] text-[#111111] hover:bg-[#C4E800]"
              }`}
            >
              {added ? "Added to Cart ✓" : "Add to Cart"}
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              className="rounded-lg border border-white/30 bg-[#1C1C1C] px-8 py-3.5 text-sm font-black tracking-wider text-white uppercase transition hover:border-[#D9FF00] hover:text-[#D9FF00]"
            >
              Buy Now
            </button>
          </div>

          {/* Product Information */}
          <div className="mt-10 rounded-xl border border-[#353535] bg-[#1C1C1C] p-6">
            <h2 className="text-sm font-black tracking-wider text-white uppercase">
              Product Information
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#BDBDBD]">
              {product.details.map((d) => (
                <li key={d}>• {d}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-20 border-t border-[#353535] pt-12">
        <h2 className="text-2xl font-black text-white uppercase">Related Products</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
