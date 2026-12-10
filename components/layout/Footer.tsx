"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{ type: "idle" | "error" | "success"; message: string }>({
    type: "idle",
    message: "",
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setStatus({ type: "error", message: "Please enter a valid email address." });
      return;
    }
    setStatus({
      type: "success",
      message: "Subscribed! Practical fitness & training insights are on the way.",
    });
    setEmail("");
  };

  return (
    <footer id="newsletter" className="relative overflow-hidden bg-[#080808] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* INFORMATION */}
          <div>
            <h3 className="text-[11px] font-bold tracking-[0.18em] text-[#777777] uppercase">
              Information
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              <li>
                <Link href="/training-programs" className="hover:text-white">
                  Training Programs
                </Link>
              </li>
              <li>
                <Link href="/nutrition" className="hover:text-white">
                  Nutrition
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* TOOLS */}
          <div>
            <h3 className="text-[11px] font-bold tracking-[0.18em] text-[#777777] uppercase">
              Tools
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              <li>
                <Link href="/training-programs" className="hover:text-white">
                  Program Selector
                </Link>
              </li>
              <li>
                <Link href="/nutrition" className="hover:text-white">
                  Fitness Calculator
                </Link>
              </li>
              <li>
                <Link href="/books" className="hover:text-white">
                  Workout Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* SOCIAL */}
          <div>
            <h3 className="text-[11px] font-bold tracking-[0.18em] text-[#777777] uppercase">
              Social
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              <li>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-white">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-white">
                  YouTube
                </a>
              </li>
              <li>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-white">
                  Facebook
                </a>
              </li>
              <li>
                <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="hover:text-white">
                  TikTok
                </a>
              </li>
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold tracking-[0.18em] text-[#777777] uppercase">
              Newsletter
            </h3>
            <p className="mt-4 text-sm text-white/80">
              Get practical fitness and training information delivered to your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full border border-[#333333] bg-[#161616] px-4 py-2.5 text-sm text-white placeholder-[#777777] focus:border-white focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 bg-white px-6 py-2.5 text-xs font-bold tracking-wider text-[#080808] uppercase transition hover:bg-[#E8E8E4]"
              >
                Subscribe
              </button>
            </form>
            {status.type !== "idle" && (
              <p
                className={`mt-2 text-xs ${
                  status.type === "error" ? "text-red-400" : "text-white"
                }`}
              >
                {status.message}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#333333] pt-6 text-xs text-[#777777] sm:flex-row">
          <p>&copy; {new Date().getFullYear()} MyFitness. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/about" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>

        {/* Oversized Subtle Background Typography */}
        <div
          aria-hidden="true"
          className="font-display pointer-events-none mt-8 select-none text-center text-[15vw] leading-none font-extrabold tracking-tighter text-white/[0.04] uppercase"
        >
          MYFITNESS
        </div>
      </div>
    </footer>
  );
}
