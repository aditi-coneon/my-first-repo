import Image from "next/image";
import Link from "next/link";
import { IMAGES } from "@/config/images";
import { ArrowRightIcon } from "@/components/common/Icons";

export default function ProgramFinder() {
  return (
    <section className="relative overflow-hidden border-b border-[#303030] bg-[#0B0B0B] py-24">
      <div className="absolute inset-0">
        <Image
          src={IMAGES.programFinderBg}
          alt="Gym training environment"
          fill
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/85 to-[#0B0B0B]/70" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-block rounded-full border border-[#303030] bg-[#151515]/90 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#F47B20]">
          Interactive Program Selector
        </span>

        <h2 className="mt-5 text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
          Find the Right Program for Your Goals
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
          Answer five quick questions about your training experience, weekly
          schedule, available equipment, and primary goal to get a tailored
          program recommendation.
        </p>

        <div className="mt-8 flex justify-center">
          <Link
            href="/program-selector"
            className="inline-flex items-center gap-2 rounded-lg bg-[#F47B20] px-8 py-4 text-sm font-bold uppercase tracking-wider text-[#0B0B0B] transition hover:bg-[#FF923D]"
          >
            Find Your Program
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
