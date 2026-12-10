import React from "react";
import { products } from "@/data/products";
import ProductCard from "@/components/products/ProductCard";

export default function NutritionPage() {
  const nutritionProducts = products.filter((p) =>
    ["Protein Supplements", "Pre-Workout", "Creatine"].includes(p.category)
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#353535] pb-8">
        <p className="text-xs font-bold tracking-widest text-[#D9FF00] uppercase">
          Evidence-Based Fueling
        </p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-white uppercase sm:text-5xl">
          Nutrition &amp; Diet Hub
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-[#BDBDBD] sm:text-base">
          Practical macronutrient targets, high-protein meal ideas, and sustainable meal planning for muscle growth and fat loss.
        </p>
      </div>

      {/* Macros & Basics */}
      <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {[
          {
            title: "Protein & Muscle",
            target: "1.6 – 2.2g / kg",
            desc: "Distribute 3–5 protein-rich meals evenly across the day to support muscle protein synthesis and recovery.",
          },
          {
            title: "Energy Balance",
            target: "+/- 300–500 kcal",
            desc: "Use a modest caloric surplus for lean muscle gain or a controlled deficit for sustainable fat loss.",
          },
          {
            title: "Hydration & Micronutrients",
            target: "3–4L Water Daily",
            desc: "Prioritize whole fruits, vegetables, and adequate electrolytes to keep training performance sharp.",
          },
        ].map((item) => (
          <div key={item.title} className="rounded-xl border border-[#353535] bg-[#242424] p-6">
            <span className="text-xs font-black tracking-wider text-[#D9FF00] uppercase">
              {item.target}
            </span>
            <h2 className="mt-2 text-xl font-extrabold text-white uppercase">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#BDBDBD]">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* Healthy Meal Ideas */}
      <section className="mt-16">
        <h2 className="text-2xl font-black text-white uppercase">High-Protein Meal Ideas</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              title: "Steak & Jasmine Rice Bowl",
              macros: "52g Protein • 65g Carbs • 14g Fat",
              img: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80",
            },
            {
              title: "Overnight Protein Oats",
              macros: "42g Protein • 55g Carbs • 10g Fat",
              img: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=800&q=80",
            },
            {
              title: "Grilled Salmon & Quinoa",
              macros: "45g Protein • 48g Carbs • 18g Fat",
              img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80",
            },
          ].map((meal) => (
            <div
              key={meal.title}
              className="overflow-hidden rounded-xl border border-[#353535] bg-[#1C1C1C]"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={meal.img}
                  alt={meal.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="text-base font-extrabold text-white uppercase">{meal.title}</h3>
                <p className="mt-1 text-xs font-bold text-[#D9FF00]">{meal.macros}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Nutrition Articles */}
      <section id="articles" className="mt-16 rounded-2xl border border-[#353535] bg-[#1C1C1C] p-8">
        <h2 className="text-2xl font-black text-white uppercase">Featured Nutrition Articles</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {[
            {
              title: "How Much Protein Do You Actually Need?",
              summary: "A practical look at nitrogen balance, leucine thresholds, and daily targets.",
            },
            {
              title: "Pre-Workout Nutrition: Carbs vs. Fasted Training",
              summary: "When to fuel before lifting and how to time your pre-training meal.",
            },
            {
              title: "Creatine Monohydrate: What the Research Shows",
              summary: "Why 5g daily remains the gold standard for strength and power output.",
            },
            {
              title: "Meal Prep Blueprint for Busy Lifters",
              summary: "Batch-cook 5 days of high-protein lunches in under 45 minutes.",
            },
          ].map((art) => (
            <div key={art.title} className="rounded-xl border border-[#353535] bg-[#242424] p-5">
              <h3 className="text-base font-extrabold text-white">{art.title}</h3>
              <p className="mt-1.5 text-sm text-[#BDBDBD]">{art.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products */}
      <section className="mt-16">
        <h2 className="text-2xl font-black text-white uppercase">Related Supplements</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {nutritionProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
