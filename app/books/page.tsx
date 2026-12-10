import React from "react";
import Link from "next/link";

const BOOKS = [
  {
    id: "book-hypertrophy-handbook",
    title: "The Science of Hypertrophy Handbook",
    subtitle: "Volume, Frequency & Mechanical Tension Explained",
    price: "$29.99",
    img: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "book-nutrition-blueprint",
    title: "The Flexible Lifter's Nutrition Guide",
    subtitle: "Evidence-Based Macros, Meal Timing & Recovery",
    price: "$24.99",
    img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
  },
];

export default function BooksPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="border-b border-[#D5D5D0] pb-6">
        <p className="text-[11px] font-bold tracking-[0.2em] text-[#777777] uppercase">
          Digital &amp; Print Guides
        </p>
        <h1 className="font-display mt-2 text-4xl font-extrabold text-[#111111] uppercase sm:text-5xl">
          MyFitness Books
        </h1>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        {BOOKS.map((book) => (
          <div key={book.id} className="border border-[#D5D5D0] bg-white">
            <div className="aspect-[16/10] overflow-hidden bg-[#161616]">
              <img
                src={book.img}
                alt={book.title}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6">
              <h2 className="font-display text-2xl font-extrabold text-[#111111] uppercase">
                {book.title}
              </h2>
              <p className="mt-1 text-sm text-[#777777]">{book.subtitle}</p>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-lg font-bold text-[#111111]">{book.price}</span>
                <Link
                  href="/training-programs"
                  className="rounded-full bg-[#080808] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase hover:bg-[#333333]"
                >
                  Explore Programs
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
