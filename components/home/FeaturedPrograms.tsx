
import Link from "next/link";
import { programs } from "@/data/programs";
import ProgramCard from "@/components/programs/ProgramCard";
import { ArrowRightIcon } from "@/components/common/Icons";

export default function FeaturedPrograms() {
  const featured = programs
    .slice()
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 6);

  return (
    <section className="border-b border-[#303030] bg-[#0B0B0B] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#F47B20]">
              Structured Training Splits
            </p>

            <h2 className="mt-2 text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
              Science-Based Training Programs
            </h2>
          </div>

          <Link
            href="/training-programs"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-white transition hover:text-[#F47B20]"
          >
            View All Programs
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      </div>
    </section>
  );
}
//