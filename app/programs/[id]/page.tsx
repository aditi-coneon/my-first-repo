"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { programs } from "@/data/programs";
import { formatCurrency } from "@/utils/formatCurrency";
import { useCart } from "@/context/CartContext";
import ProgramCard from "@/components/programs/ProgramCard";

export default function ProgramDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const program = programs.find((p) => p.id === params.id);

  if (!program) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-3xl font-black text-white uppercase">Program Not Found</h1>
        <p className="mt-3 text-[#BDBDBD]">The training program you are looking for does not exist.</p>
        <Link
          href="/programs"
          className="mt-6 inline-block rounded-lg bg-[#D9FF00] px-6 py-3 text-xs font-black tracking-wider text-[#111111] uppercase"
        >
          Back to Programs
        </Link>
      </div>
    );
  }

  const related = programs.filter((p) => p.id !== program.id).slice(0, 3);

  const handleAddToCart = () => {
    addToCart(
      {
        id: program.id,
        type: "program",
        name: program.name,
        price: program.price,
        image: program.image,
      },
      1
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleBuyNow = () => {
    addToCart(
      {
        id: program.id,
        type: "program",
        name: program.name,
        price: program.price,
        image: program.image,
      },
      1
    );
    router.push("/checkout");
  };

  return (
    <div className="bg-[#111111] text-white">
      {/* Banner */}
      <section className="relative border-b border-[#353535]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-[#353535] bg-[#1C1C1C]">
            <img
              src={program.image}
              alt={program.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-md bg-[#D9FF00] px-3 py-1 text-xs font-black tracking-wider text-[#111111] uppercase">
                {program.category}
              </span>
              <span className="rounded-md border border-[#353535] bg-[#1C1C1C] px-3 py-1 text-xs font-bold text-white uppercase">
                {program.level}
              </span>
              <span className="text-xs font-semibold text-[#BDBDBD]">
                Duration: {program.duration}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-black tracking-tight text-white uppercase sm:text-5xl">
              {program.name}
            </h1>
            <div className="mt-3 flex items-center gap-2 text-sm">
              <span className="text-[#D9FF00]">★ {program.rating.toFixed(1)}</span>
              <span className="text-[#BDBDBD]">({program.reviewsCount} reviews)</span>
            </div>
            <p className="mt-4 text-base leading-relaxed text-[#BDBDBD]">
              {program.description}
            </p>

            <div className="mt-6 text-3xl font-black text-white">
              {formatCurrency(program.price)}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={handleAddToCart}
                className={`rounded-lg px-7 py-3.5 text-sm font-black tracking-wider uppercase transition ${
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
                className="rounded-lg border border-white/30 bg-[#1C1C1C] px-7 py-3.5 text-sm font-black tracking-wider text-white uppercase transition hover:border-[#D9FF00] hover:text-[#D9FF00]"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Details: Included, Benefits, Weekly Schedule */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-[#353535] bg-[#1C1C1C] p-7">
            <h2 className="text-xl font-black text-white uppercase">What Is Included</h2>
            <ul className="mt-4 space-y-3 text-sm text-[#BDBDBD]">
              {program.included.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="text-[#D9FF00] font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#353535] bg-[#1C1C1C] p-7">
            <h2 className="text-xl font-black text-white uppercase">Key Benefits</h2>
            <ul className="mt-4 space-y-3 text-sm text-[#BDBDBD]">
              {program.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <span className="text-[#D9FF00] font-bold">▸</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Weekly Workout Schedule */}
        <div className="mt-12">
          <h2 className="text-2xl font-black text-white uppercase">
            Sample Weekly Workout Schedule
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {program.schedule.map((day) => (
              <div
                key={day.day}
                className="rounded-xl border border-[#353535] bg-[#242424] p-6"
              >
                <div className="flex items-center justify-between border-b border-[#353535] pb-3">
                  <h3 className="text-base font-extrabold text-[#D9FF00] uppercase">
                    {day.day}
                  </h3>
                  <span className="text-xs font-semibold text-[#BDBDBD]">{day.focus}</span>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-white">
                  {day.exercises.map((ex) => (
                    <li key={ex} className="text-[#BDBDBD]">
                      • <span className="text-white">{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-14">
          <h2 className="text-2xl font-black text-white uppercase">Customer Reviews</h2>
          {program.reviews.length === 0 ? (
            <p className="mt-4 text-sm text-[#BDBDBD]">
              Verified reviews for this program are being updated.
            </p>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {program.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-xl border border-[#353535] bg-[#1C1C1C] p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{rev.author}</span>
                    <span className="text-xs text-[#D9FF00]">{"★".repeat(rev.rating)}</span>
                  </div>
                  <p className="mt-2 text-sm text-[#BDBDBD]">{rev.comment}</p>
                  <p className="mt-2 text-xs text-[#BDBDBD]/70">{rev.date}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related Programs */}
        <div className="mt-16 border-t border-[#353535] pt-12">
          <h2 className="text-2xl font-black text-white uppercase">Related Programs</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((p) => (
              <ProgramCard key={p.id} program={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
