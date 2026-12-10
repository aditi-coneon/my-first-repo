import Image from "next/image";
import Link from "next/link";
import { IMAGES } from "@/config/images";
import { ArrowRightIcon, CheckIcon } from "@/components/common/Icons";

const NUTRITION_POINTS = [
  "Practical macro tracking targets for lean bulking & fat loss",
  "Flexible meal planning templates built around protein goals",
  "Evidence-based hydration, fiber, and micronutrient guides",
];

export default function NutritionSection() {
  return (
    <section className="border-b border-[#303030] bg-[#0B0B0B] py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#303030] bg-[#1B1B1B]">
          <Image
            src={IMAGES.nutritionFeature}
            alt="High-protein meal planning and macro tracking"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/70 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 rounded-lg border border-[#303030] bg-[#0B0B0B]/90 px-4 py-2.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#F47B20]">
              Fuel Your Training
            </p>
            <p className="text-sm font-bold text-white">
              Macro & Meal Planning Guides
            </p>
          </div>
        </div>

        {/* Content */}
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#F47B20]">
            Nutrition Education
          </p>
          <h2 className="mt-2 text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
            Dial In Your Macros & Recovery Nutrition
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A3A3A3]">
            Training provides the stimulus—nutrition provides the building blocks.
            Learn how to align your daily calories, protein, carbohydrates, and
            fats with your training phase without restrictive fad diets.
          </p>

          <ul className="mt-6 space-y-3">
            {NUTRITION_POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-white">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F47B20]/20 text-[#F47B20]">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Link
              href="/nutrition"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F47B20] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#0B0B0B] transition hover:bg-[#FF923D]"
            >
              Explore Nutrition
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
