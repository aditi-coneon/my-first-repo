"use client";

import React, { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<{ type: "err" | "ok"; text: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes("@") || !form.subject.trim() || form.message.trim().length < 10) {
      setStatus({
        type: "err",
        text: "Please complete all fields (message must be at least 10 characters).",
      });
      return;
    }
    setStatus({
      type: "ok",
      text: "Message received! Our support team will reply within 24 hours (demo).",
    });
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="border-b border-[#353535] pb-8">
        <p className="text-xs font-bold tracking-widest text-[#D9FF00] uppercase">
          Get In Touch
        </p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-white uppercase sm:text-5xl">
          Contact Us
        </h1>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Form */}
        <form onSubmit={handleSubmit} className="rounded-xl border border-[#353535] bg-[#1C1C1C] p-6 sm:p-8">
          <h2 className="text-xl font-black text-white uppercase">Send a Message</h2>
          <div className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#BDBDBD] uppercase">Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-[#353535] bg-[#111111] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#BDBDBD] uppercase">Email *</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-[#353535] bg-[#111111] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#BDBDBD] uppercase">Subject *</label>
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-[#353535] bg-[#111111] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#BDBDBD] uppercase">Message *</label>
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-[#353535] bg-[#111111] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
              />
            </div>
          </div>
          {status && (
            <p className={`mt-4 text-xs font-semibold ${status.type === "err" ? "text-red-400" : "text-[#D9FF00]"}`}>
              {status.text}
            </p>
          )}
          <button
            type="submit"
            className="mt-6 w-full rounded-lg bg-[#D9FF00] py-3.5 text-xs font-black tracking-wider text-[#111111] uppercase hover:bg-[#C4E800]"
          >
            Send Message
          </button>
        </form>

        {/* Info & FAQ */}
        <div className="space-y-8">
          <div className="rounded-xl border border-[#353535] bg-[#1C1C1C] p-6">
            <h2 className="text-lg font-black text-white uppercase">Support Information</h2>
            <p className="mt-3 text-sm text-[#BDBDBD]">Email: support@myfitness.demo</p>
            <p className="mt-1 text-sm text-[#BDBDBD]">Hours: Mon–Fri, 9:00 AM – 6:00 PM CST</p>
          </div>

          <div id="faq" className="rounded-xl border border-[#353535] bg-[#1C1C1C] p-6">
            <h2 className="text-lg font-black text-white uppercase">Frequently Asked Questions</h2>
            <div className="mt-4 space-y-4 text-sm">
              <div>
                <h3 className="font-bold text-[#D9FF00]">How are training programs delivered?</h3>
                <p className="mt-1 text-[#BDBDBD]">
                  All digital programs include instant access to PDF guides and progression spreadsheets.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-[#D9FF00]">What is your shipping policy?</h3>
                <p className="mt-1 text-[#BDBDBD]">
                  Orders over $75 qualify for free standard shipping. Digital programs have zero shipping fees.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
