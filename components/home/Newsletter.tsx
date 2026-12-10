"use client";

import { FormEvent, useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValidEmail) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("success");
    setMessage(
      "You're subscribed! Check your inbox for your weekly science-based training brief (demo)."
    );
    setEmail("");
  };

  return (
    <section className="bg-[#151515] py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#F47B20]">
          Weekly Research Digest
        </p>
        <h2 className="mt-2 text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
          Get Evidence-Based Training Tips
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
          Join our weekly newsletter for study breakdowns, hypertrophy insights,
          and early access to new program releases.
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status !== "idle") {
                setStatus("idle");
                setMessage("");
              }
            }}
            placeholder="Enter your email address"
            className="flex-1 rounded-lg border border-[#303030] bg-[#0B0B0B] px-4 py-3.5 text-sm text-white placeholder-[#A3A3A3] outline-none transition focus:border-[#F47B20]"
          />
          <button
            type="submit"
            className="rounded-lg bg-[#F47B20] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#0B0B0B] transition hover:bg-[#FF923D]"
          >
            Subscribe
          </button>
        </form>

        {status === "error" && (
          <p className="mt-3 text-xs font-medium text-red-400" role="alert">
            {message}
          </p>
        )}
        {status === "success" && (
          <p className="mt-3 text-xs font-medium text-emerald-400" role="status">
            {message}
          </p>
        )}
      </div>
    </section>
  );
}
