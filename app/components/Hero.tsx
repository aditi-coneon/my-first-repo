"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import AnnouncementBar from "@/app/components/Announcementbar";
import Navbar from "./Navbar";

const IMAGES = [
  "/hero.png",
];

const INTERVAL_MS = 4000; 

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const prev = () => setCurrent((c) => (c === 0 ? IMAGES.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === IMAGES.length - 1 ? 0 : c + 1));

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(next, INTERVAL_MS);
    return () => clearTimeout(id);
  }, [current, paused]);

  return (
    <section
      className="relative min-h-screen w-full overflow-hidden bg-neutral-800 text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background slideshow */}
      {IMAGES.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={`Slide ${i + 1}`}
          fill
          priority={i === 0}
          className={`object-cover object-right grayscale transition-all duration-1000 ease-in-out ${
            i === current ? "scale-100 opacity-100" : "scale-110 opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" />

      <AnnouncementBar />
      <Navbar />

      {/* Hero text */}
      <div className="relative z-10 flex min-h-screen flex-col justify-center px-6 pt-32 md:px-20">
        <p className="mb-6 font-mono text-xs font-bold uppercase tracking-[0.3em]">
          Science-based bodybuilding
        </p>

        <h1 className="max-w-3xl text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
          Take the guesswork out of building muscle
        </h1>

        <p className="mt-6 max-w-md text-lg text-zinc-200">
          Evidence-based programs designed to help you build muscle, gain
          strength, and achieve your goals.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#"
            className="rounded-full bg-white px-8 py-4 font-mono text-sm font-bold uppercase tracking-wider text-black transition hover:bg-zinc-200"
          >
            View all programs
          </a>
          <a
            href="#"
            className="rounded-full border border-white/50 px-8 py-4 font-mono text-sm font-bold uppercase tracking-wider transition hover:bg-white/10"
          >
            Take the quiz
          </a>
        </div>

        <p className="mt-6 text-xs text-zinc-300">
          50% off during the Black Friday sale.
        </p>
      </div>

      {/* Slide controls */}
      <div className="absolute bottom-6 right-6 z-20 flex items-center gap-3 font-mono text-sm font-bold">
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 transition hover:bg-white/10"
        >
          ←
        </button>
        <span>
          {current + 1} / {IMAGES.length}
        </span>
        <button
          onClick={next}
          aria-label="Next slide"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 transition hover:bg-white/10"
        >
          →
        </button>
      </div>
    </section>
  );
}