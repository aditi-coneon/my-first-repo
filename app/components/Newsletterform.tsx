"use client";

import { FormEvent, useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // TODO: send `email` to your backend / newsletter service here
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div className="w-full max-w-sm">
      <p className="mb-6 text-sm text-white">
        Get my free science-based weekly newsletter.
      </p>

      {subscribed ? (
        <p className="font-mono text-xs font-bold uppercase text-white">
          Thanks for subscribing!
        </p>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="flex items-center border-b border-white pb-2"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ENTER YOUR EMAIL ADDRESS"
            className="flex-1 bg-transparent font-mono text-[11px] font-bold uppercase text-white placeholder-white outline-none"
          />
          <button
            type="submit"
            className="font-mono text-[11px] font-bold uppercase text-white transition hover:opacity-70"
          >
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
}