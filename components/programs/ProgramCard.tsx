import React from "react";
import Link from "next/link";
import { Program } from "@/types";
import { formatCurrency } from "@/utils/formatCurrency";

export default function ProgramCard({ program }: { program: Program }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-[#C4C4C4] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#111111]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1C1C1C]">
        <img
          src={program.image}
          alt={program.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent" />
        <span className="absolute top-3 left-3 rounded-md bg-[#111111]/90 px-2.5 py-1 text-[11px] font-bold tracking-wider text-white uppercase backdrop-blur-sm">
          {program.category}
        </span>
        <span className="absolute top-3 right-3 rounded-md bg-[#1C1C1C]/90 px-2.5 py-1 text-[11px] font-semibold text-white">
          {program.level}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between text-xs text-[#525252]">
          <span>{program.duration}</span>
          <span className="flex items-center gap-1 font-semibold text-[#111111]">
            <span>★</span> {program.rating.toFixed(1)} ({program.reviewsCount})
          </span>
        </div>

        <h3 className="mt-2 text-lg font-extrabold tracking-tight text-[#111111] uppercase">
          {program.name}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-[#525252]">
          {program.shortDescription}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-[#E5E5E5] pt-4">
          <span className="text-xl font-black text-[#111111]">
            {formatCurrency(program.price)}
          </span>
          <Link
            href={`/programs/${program.id}`}
            className="rounded-full bg-[#111111] px-4 py-2 text-xs font-extrabold tracking-wider text-white uppercase transition hover:bg-[#262626]"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
