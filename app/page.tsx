"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { programs } from "@/data/programs";
import { transformations } from "@/data/testimonials";
import { IMAGES } from "@/data/images";
import { DEMO_STATS, TRANSFORMATION_HEADLINE_STAT } from "@/data/stats";
import { formatCurrency } from "@/utils/formatCurrency";
import { Program } from "@/types";

const HERO_SLIDES = [
  {
    eyebrow: "SCIENCE-BASED BODYBUILDING",
    heading: "TAKE THE GUESSWORK OUT OF BUILDING MUSCLE",
    description:
      "Evidence-based training programs designed to help you build muscle, gain strength, and achieve your fitness goals.",
    primaryCta: { label: "VIEW ALL PROGRAMS", href: "/training-programs" },
    secondaryCta: { label: "TAKE THE QUIZ", href: "/training-programs" },
    image: IMAGES.hero[0],
  },
  {
    eyebrow: "EAT SMARTER",
    heading: "MAKE NUTRITION SIMPLE",
    description:
      "Build better nutrition habits with practical tools, personalized targets, and flexible meal planning.",
    primaryCta: { label: "EXPLORE NUTRITION", href: "/nutrition" },
    secondaryCta: null,
    image: IMAGES.hero[1],
  },
  {
    eyebrow: "TRAIN SMARTER",
    heading: "BUILD A STRONGER VERSION OF YOURSELF",
    description:
      "Discover structured training programs designed for every fitness level.",
    primaryCta: { label: "EXPLORE PROGRAMS", href: "/training-programs" },
    secondaryCta: null,
    image: IMAGES.hero[2],
  },
];

export default function HomePage() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [quickViewProgram, setQuickViewProgram] = useState<Program | null>(null);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const currentSlide = HERO_SLIDES[slideIndex];

  return (
    <div className="bg-[#E8E8E4] text-[#111111]">
      {/* 1. HERO SLIDER */}
      <section
        className="relative flex min-h-[78vh] items-center overflow-hidden bg-[#080808] text-white"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <img
          src={currentSlide.image}
          alt={currentSlide.heading}
          className="absolute inset-0 h-full w-full object-cover grayscale transition-opacity duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#080808]/75 to-[#080808]/35" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold tracking-[0.2em] text-white/80 uppercase">
            {currentSlide.eyebrow}
          </p>
          <h1 className="font-display mt-4 max-w-3xl text-4xl leading-[0.95] font-extrabold tracking-tight text-white uppercase sm:text-6xl lg:text-7xl">
            {currentSlide.heading}
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
            {currentSlide.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={currentSlide.primaryCta.href}
              className="rounded-full bg-white px-7 py-3 text-xs font-bold tracking-wider text-[#080808] uppercase transition hover:bg-[#E8E8E4]"
            >
              {currentSlide.primaryCta.label}
            </Link>
            {currentSlide.secondaryCta && (
              <Link
                href={currentSlide.secondaryCta.href}
                className="rounded-full border border-white/40 px-7 py-3 text-xs font-bold tracking-wider text-white uppercase transition hover:border-white hover:bg-white/10"
              >
                {currentSlide.secondaryCta.label}
              </Link>
            )}
          </div>
        </div>

        {/* Slider Controls */}
        <div className="absolute right-6 bottom-6 z-10 flex items-center gap-3">
          <button
            type="button"
            onClick={() =>
              setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
            }
            aria-label="Previous slide"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#080808]/60 text-white hover:border-white"
          >
            ←
          </button>
          <span className="text-xs font-semibold tracking-widest text-white/80">
            {slideIndex + 1} / {HERO_SLIDES.length}
          </span>
          <button
            type="button"
            onClick={() => setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
            aria-label="Next slide"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#080808]/60 text-white hover:border-white"
          >
            →
          </button>
        </div>
      </section>

      {/* 2. TRAINING PROGRAMS CAROUSEL */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between border-b border-[#D5D5D0] pb-4">
          <div>
            <p className="text-[11px] font-bold tracking-[0.18em] text-[#777777] uppercase">
              MOST POPULAR
            </p>
            <h2 className="font-display mt-1 text-3xl font-extrabold tracking-tight text-[#111111] uppercase sm:text-4xl">
              Training Programs
            </h2>
          </div>
          <Link
            href="/training-programs"
            className="text-xs font-bold tracking-wider text-[#111111] uppercase underline underline-offset-4 hover:opacity-70"
          >
            View All
          </Link>
        </div>

        <div className="mt-8 flex gap-5 overflow-x-auto pb-4 snap-x">
          {programs.map((program) => (
            <div
              key={program.id}
              className="group w-72 shrink-0 snap-start border border-[#D5D5D0] bg-white transition hover:border-[#111111] sm:w-80"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#161616]">
                <img
                  src={program.image}
                  alt={program.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <button
                  type="button"
                  onClick={() => setQuickViewProgram(program)}
                  className="absolute right-3 bottom-3 bg-[#080808]/85 px-3 py-1.5 text-[10px] font-bold tracking-wider text-white uppercase opacity-0 transition group-hover:opacity-100"
                >
                  Quick View
                </button>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between text-[11px] text-[#777777] uppercase">
                  <span>{program.level}</span>
                  <span>★ {program.rating.toFixed(1)}</span>
                </div>
                <Link
                  href={`/training-programs/${program.id}`}
                  className="mt-1.5 block text-sm font-bold text-[#111111] uppercase hover:underline"
                >
                  {program.name}
                </Link>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="text-[#777777]">{program.category}</span>
                  <span className="font-bold text-[#111111]">
                    {formatCurrency(program.price)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FEATURED TRAINING INTRODUCTION */}
      <section className="border-y border-[#D5D5D0] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center lg:grid-cols-2">
          <div className="aspect-[4/3] w-full overflow-hidden bg-[#161616] lg:aspect-auto lg:h-[540px]">
            <img
              src={IMAGES.featuredSplit}
              alt="Athlete preparing for a heavy lift"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="px-6 py-16 sm:px-12 lg:px-16">
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#777777] uppercase">
              TRAIN SMARTER
            </p>
            <h2 className="font-display mt-3 text-4xl leading-none font-extrabold tracking-tight text-[#111111] uppercase sm:text-5xl">
              BUILT ON SCIENCE. DESIGNED FOR RESULTS.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#777777] sm:text-base">
              Our training programs combine evidence-based principles with practical workout structure to help you train with confidence.
            </p>
            <Link
              href="/training-programs"
              className="mt-8 inline-block rounded-full bg-[#080808] px-7 py-3 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#333333]"
            >
              FIND YOUR PROGRAM
            </Link>
          </div>
        </div>
      </section>

      {/* 4. SCIENCE-BASED PROGRAM FEATURES */}
      <section className="bg-[#858779] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-center text-3xl font-extrabold tracking-tight uppercase sm:text-5xl">
            SCIENCE-BASED PROGRAMS FOR EVERY GOAL
          </h2>
          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
            {[
              {
                title: "Research-Backed Decisions",
                desc: "Understand the training principles behind every workout and make informed decisions about your progress.",
              },
              {
                title: "Matched to Your Goal",
                desc: "Explore structured programs for muscle growth, strength development, and different training experience levels.",
              },
              {
                title: "Designed for Lifters",
                desc: "Follow practical training plans designed to support beginners, intermediate lifters, and advanced athletes.",
              },
            ].map((feat) => (
              <div key={feat.title} className="border-t border-white/30 pt-6">
                <h3 className="font-display text-2xl font-bold uppercase">
                  {feat.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TRANSFORMATION SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="font-display text-5xl font-extrabold tracking-tight text-[#111111] sm:text-7xl">
            {TRANSFORMATION_HEADLINE_STAT}
          </div>
          <p className="mt-1 text-xs font-bold tracking-[0.2em] text-[#777777] uppercase">
            TRANSFORMATIONS (ILLUSTRATIVE DEMO RESULTS)
          </p>
        </div>

        <div className="mt-12 flex gap-6 overflow-x-auto pb-4 snap-x">
          {transformations.map((tr) => (
            <div
              key={tr.id}
              className="w-80 shrink-0 snap-start border border-[#D5D5D0] bg-white p-5 sm:w-96"
            >
              <div className="grid grid-cols-2 gap-2">
                <div className="aspect-square overflow-hidden bg-[#E8E8E4]">
                  <img
                    src={tr.image}
                    alt={`${tr.name} before`}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale"
                  />
                </div>
                <div className="aspect-square overflow-hidden bg-[#E8E8E4]">
                  <img
                    src={tr.image}
                    alt={`${tr.name} after`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-[11px] font-bold text-[#777777] uppercase">
                <span>{tr.name}</span>
                <span>{tr.duration}</span>
              </div>
              <p className="mt-1 text-xs font-bold text-[#111111] uppercase">
                {tr.program}
              </p>
              <p className="mt-2 text-sm text-[#777777]">{tr.story}</p>
              <Link
                href="/training-programs"
                className="mt-4 inline-block text-xs font-bold tracking-wider text-[#111111] uppercase underline underline-offset-4"
              >
                View Program
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 6. NUTRITION PROMOTIONAL SECTION */}
      <section className="border-y border-[#D5D5D0] bg-[#161616] py-20 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {/* Mobile Phone Mockup */}
          <div className="flex justify-center">
            <div className="w-72 rounded-[2.5rem] border-4 border-[#333333] bg-[#080808] p-5 shadow-2xl">
              <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-[#333333]" />
              <p className="text-[10px] font-bold tracking-widest text-[#777777] uppercase">
                MYFITNESS NUTRITION
              </p>
              <h3 className="font-display mt-1 text-2xl font-extrabold uppercase">
                Daily Targets
              </h3>
              <div className="mt-4 space-y-3">
                {[
                  { label: "Calories", val: "2,450 kcal" },
                  { label: "Protein", val: "185 g" },
                  { label: "Carbs", val: "260 g" },
                  { label: "Fat", val: "72 g" },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="flex items-center justify-between border-b border-[#333333] pb-2 text-xs"
                  >
                    <span className="text-[#777777] uppercase">{m.label}</span>
                    <span className="font-bold text-white">{m.val}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-lg bg-[#161616] p-3 text-center text-[11px] text-white/80">
                Adaptive weekly check-in active
              </div>
            </div>
          </div>

          {/* Text & Features */}
          <div>
            <h2 className="font-display text-3xl leading-none font-extrabold tracking-tight uppercase sm:text-5xl">
              PAIR YOUR TRAINING WITH SMART NUTRITION
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
              Support your workouts with flexible nutrition tracking and practical food guidance.
            </p>

            <div className="mt-8 space-y-6">
              {[
                {
                  title: "ADAPTS TO YOUR PROGRESS",
                  desc: "Track your nutrition and adjust your goals based on your progress.",
                },
                {
                  title: "NO FOODS OFF LIMITS",
                  desc: "Build a flexible approach to nutrition without unnecessary food restrictions.",
                },
                {
                  title: "EASY TO STICK WITH",
                  desc: "Make nutrition tracking simple and convenient.",
                },
              ].map((item) => (
                <div key={item.title} className="border-l-2 border-white/40 pl-4">
                  <h3 className="text-xs font-bold tracking-wider uppercase">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/70">{item.desc}</p>
                </div>
              ))}
            </div>

            <Link
              href="/nutrition"
              className="mt-8 inline-block rounded-full bg-white px-7 py-3 text-xs font-bold tracking-wider text-[#080808] uppercase transition hover:bg-[#E8E8E4]"
            >
              EXPLORE NUTRITION
            </Link>
          </div>
        </div>
      </section>

      {/* 7. STATISTICS SECTION */}
      <section className="border-b border-[#D5D5D0] bg-white py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#D5D5D0] px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
          {DEMO_STATS.map((stat) => (
            <div key={stat.label} className="py-6 text-center md:py-0">
              <div className="font-display text-5xl font-extrabold text-[#111111] sm:text-6xl">
                {stat.value}
              </div>
              <div className="mt-2 text-[11px] font-bold tracking-[0.18em] text-[#777777] uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. EXPLORE MORE */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#111111] uppercase sm:text-4xl">
          Explore More
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              title: "MYFITNESS VIDEOS",
              desc: "Explore educational videos covering training techniques, nutrition, and muscle development.",
              cta: "WATCH VIDEOS",
              href: "/training-programs",
              img: IMAGES.exploreMore.videos,
            },
            {
              title: "MYFITNESS NUTRITION",
              desc: "Explore nutrition tools and practical guidance to support your fitness journey.",
              cta: "EXPLORE NUTRITION",
              href: "/nutrition",
              img: IMAGES.exploreMore.nutrition,
            },
            {
              title: "MYFITNESS TRAINING",
              desc: "Discover structured programs tailored to your goals and training experience.",
              cta: "EXPLORE PROGRAMS",
              href: "/training-programs",
              img: IMAGES.exploreMore.training,
            },
          ].map((card) => (
            <div key={card.title} className="border border-[#D5D5D0] bg-white">
              <div className="aspect-[16/10] overflow-hidden bg-[#161616]">
                <img
                  src={card.img}
                  alt={card.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-extrabold text-[#111111] uppercase">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm text-[#777777]">{card.desc}</p>
                <Link
                  href={card.href}
                  className="mt-5 inline-block rounded-full border border-[#111111] px-5 py-2 text-xs font-bold tracking-wider text-[#111111] uppercase transition hover:bg-[#111111] hover:text-white"
                >
                  {card.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick View Modal */}
      {quickViewProgram && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setQuickViewProgram(null)}
        >
          <div
            className="relative grid w-full max-w-2xl grid-cols-1 bg-white sm:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQuickViewProgram(null)}
              className="absolute top-3 right-3 bg-[#080808] px-2.5 py-1 text-xs font-bold text-white"
            >
              ✕
            </button>
            <img
              src={quickViewProgram.image}
              alt={quickViewProgram.name}
              className="h-full w-full object-cover"
            />
            <div className="p-6">
              <p className="text-[11px] font-bold tracking-wider text-[#777777] uppercase">
                {quickViewProgram.category} • {quickViewProgram.level}
              </p>
              <h3 className="font-display mt-2 text-2xl font-extrabold text-[#111111] uppercase">
                {quickViewProgram.name}
              </h3>
              <p className="mt-2 text-lg font-bold text-[#111111]">
                {formatCurrency(quickViewProgram.price)}
              </p>
              <p className="mt-3 text-sm text-[#777777]">
                {quickViewProgram.shortDescription}
              </p>
              <Link
                href={`/training-programs/${quickViewProgram.id}`}
                className="mt-6 block w-full rounded-full bg-[#080808] py-3 text-center text-xs font-bold tracking-wider text-white uppercase"
              >
                View Program Details
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
