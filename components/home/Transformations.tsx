import Image from "next/image";
import Link from "next/link";
import { TRANSFORMATIONS } from "@/data/siteData";
import { ArrowRightIcon } from "@/components/common/Icons";

export default function Transformations() {
  return (
    <section className="border-b border-[#303030] bg-[#151515] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#F47B20]">
            Community Progress (Demo)
          </p>
          <h2 className="mt-2 text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
            Real Consistency, Real Progress
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-[#A3A3A3]">
            Disclaimer: Sample demo testimonials shown for layout demonstration.
            Individual results vary based on training consistency, nutrition,
            sleep, genetics, and starting point.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TRANSFORMATIONS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-xl border border-[#303030] bg-[#1B1B1B]"
            >
              {/* Before / After Images */}
              <div className="grid grid-cols-2 gap-0.5 bg-[#303030]">
                <div className="relative aspect-[4/5] bg-[#0B0B0B]">
                  <Image
                    src={item.beforeImage}
                    alt={`${item.name} before`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 18vw"
                    className="object-cover"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded bg-[#0B0B0B]/85 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                    Before
                  </span>
                </div>
                <div className="relative aspect-[4/5] bg-[#0B0B0B]">
                  <Image
                    src={item.afterImage}
                    alt={`${item.name} after`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 18vw"
                    className="object-cover"
                  />
                  <span className="absolute right-2.5 top-2.5 rounded bg-[#F47B20] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0B0B0B]">
                    After
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-white">{item.name}</h3>
                  <span className="rounded bg-[#151515] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#F47B20]">
                    {item.goal}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-[#A3A3A3]">
                  {item.timeframe}
                </p>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#A3A3A3]">
                  &ldquo;{item.testimonial}&rdquo;
                </p>

                <Link
                  href={`/training-programs/${item.programSlug}`}
                  className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#F47B20] transition hover:text-[#FF923D]"
                >
                  {item.programTitle}
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
