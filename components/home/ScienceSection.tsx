import {
  DumbbellIcon,
  MicroscopeIcon,
  TargetIcon,
  TrendingUpIcon,
} from "@/components/common/Icons";

const PILLARS = [
  {
    title: "Research-Backed Programming",
    description:
      "Every split, rep range, and weekly set target is grounded in peer-reviewed exercise physiology and hypertrophy literature.",
    Icon: MicroscopeIcon,
  },
  {
    title: "Progressive Overload",
    description:
      "Clear week-to-week load, rep, and RIR progression models ensure you consistently challenge your muscles without burning out.",
    Icon: TrendingUpIcon,
  },
  {
    title: "Muscle Growth & Strength",
    description:
      "Balanced compound lifts paired with targeted isolation work build dense lean mass alongside measurable strength gains.",
    Icon: DumbbellIcon,
  },
  {
    title: "Consistency & Exercise Selection",
    description:
      "Biomechanically sound exercise choices and built-in substitutions keep your joints healthy so you can train year-round.",
    Icon: TargetIcon,
  },
];

export default function ScienceSection() {
  return (
    <section className="border-b border-[#303030] bg-[#151515] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#F47B20]">
            Methodology
          </p>
          <h2 className="mt-2 text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
            Why Science-Based Training Works
          </h2>
          <p className="mt-3 text-base text-[#A3A3A3]">
            Instead of random workouts, our methodology aligns training volume,
            exercise selection, and recovery so every session moves you forward.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="rounded-xl border border-[#303030] bg-[#1B1B1B] p-6 transition hover:border-[#F47B20]/60"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#303030] bg-[#151515] text-[#F47B20]">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
