"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-30 flex items-center justify-between bg-white/90 backdrop-blur-md px-6 py-4 shadow-sm">
      <Link href="/" className="text-2xl font-extrabold text-gray-800">
        GymFit
      </Link>
      <ul className="flex space-x-6 text-gray-600">
        <li><Link href="/" className="hover:text-gray-900">Home</Link></li>
        <li><Link href="/about" className="hover:text-gray-900">About</Link></li>
        <li><Link href="/videos" className="hover:text-gray-900">Videos</Link></li>
        <li><Link href="/blog" className="hover:text-gray-900">Blog</Link></li>
        <li><Link href="/shop" className="hover:text-gray-900">Shop</Link></li>
      </ul>
    </nav>
  );
}
