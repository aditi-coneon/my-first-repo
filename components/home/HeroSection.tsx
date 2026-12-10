import Image from "next/image";
import Link from "next/link";
import { IMAGES } from "@/config/images";
import { ArrowRightIcon } from "@/components/common/Icons";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#303030] bg-[#0B0B0B]">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={IMAGES.heroMain}
          alt="Strength athlete training in a dark gym"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/85 to-[#0B0B0B]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-[#0B0B0B]/40" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#303030] bg-[#151515]/90 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#F47B20]">
            Evidence-Based Training System
          </span>

          <h1 className="mt-6 text-4xl font-extrabold uppercase leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Take the Guesswork Out of Building Muscle
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
            Research-backed bodybuilding and strength programs engineered to help
            you apply progressive overload, optimize weekly volume, and build a
            stronger physique with confidence.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/training-programs"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F47B20] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#0B0B0B] transition hover:bg-[#FF923D]"
            >
              Explore Programs
              <ArrowRightIcon className="h-4 w-4" />
            </Link>

            <Link
              href="/program-selector"
              className="inline-flex items-center gap-2 rounded-lg border border-[#303030] bg-[#151515]/90 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:border-[#F47B20] hover:text-[#F47B20]"
            >
              Find Your Program
            </Link>
          </div>

          <p className="mt-6 font-mono text-xs uppercase tracking-wider text-[#A3A3A3]">
            Seasonal Promo: Save 30% on selected 8–12 week training splits
          </p>
        </div>
      </div>
    </section>
  );
}
