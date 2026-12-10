"use client";

import { useState } from "react";
import Link from "next/link";
import { ANNOUNCEMENT_CONFIG } from "@/data/siteData";
import { CloseIcon } from "@/components/common/Icons";

interface AnnouncementBarProps {
  badge?: string;
  message?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function AnnouncementBar({
  badge = ANNOUNCEMENT_CONFIG.badge,
  message = ANNOUNCEMENT_CONFIG.message,
  ctaLabel = ANNOUNCEMENT_CONFIG.ctaLabel,
  ctaHref = ANNOUNCEMENT_CONFIG.ctaHref,
}: AnnouncementBarProps) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative z-50 border-b border-[#303030] bg-[#151515] px-4 py-2.5 text-xs text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1 pr-8 text-center">
        <span className="rounded bg-[#F47B20] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0B0B0B]">
          {badge}
        </span>
        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white sm:text-xs">
          {message}
        </p>
        <Link
          href={ctaHref}
          className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#F47B20] underline underline-offset-4 transition hover:text-[#FF923D]"
        >
          {ctaLabel}
        </Link>
      </div>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Close announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-[#A3A3A3] transition hover:bg-[#1B1B1B] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#F47B20]"
      >
        <CloseIcon className="h-4 w-4" />
      </button>
    </div>
  );
}
