"use client";

import { useEffect, useState } from "react";

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-gray-900 text-gray-200 py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
        <div>
          <h3 className="text-xl font-bold mb-2">GymFit</h3>
          <p className="text-sm">Science‑based bodybuilding programs, nutrition guides, and video tutorials.</p>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-2">Quick Links</h3>
          <ul className="space-y-1">
            <li><a href="/" className="hover:underline">Home</a></li>
            <li><a href="/about" className="hover:underline">About</a></li>
            <li><a href="/videos" className="hover:underline">Videos</a></li>
            <li><a href="/blog" className="hover:underline">Blog</a></li>
            <li><a href="/shop" className="hover:underline">Shop</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-2">Contact</h3>
          <p className="text-sm">email: info@gymfit.com</p>
          <p className="text-sm">© {year ?? "..."} GymFit. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
