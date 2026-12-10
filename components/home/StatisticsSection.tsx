import { STATISTICS } from "@/data/siteData";

export default function StatisticsSection() {
  return (
    <section className="border-b border-[#303030] bg-[#151515] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {STATISTICS.map((stat) => (
            <div
              key={stat.id}
              className="rounded-xl border border-[#303030] bg-[#1B1B1B] p-6 text-center"
            >
              <p className="text-3xl font-extrabold tracking-tight text-[#F47B20] sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-bold uppercase tracking-wider text-white">
                {stat.label}
              </p>
              <p className="mt-1 font-mono text-[11px] text-[#A3A3A3]">
                {stat.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
