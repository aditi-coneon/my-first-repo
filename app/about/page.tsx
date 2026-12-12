import React from "react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="bg-[#E8E8E4] text-[#111111]">
      {/* Hero */}
      <section className="border-b border-[#333333] bg-[#080808] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold tracking-[0.2em] text-white/70 uppercase">
            Our Story
          </p>
          <h1 className="font-display mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl">
            Built On Science. Driven By <span className="text-[#858779]">Strength.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80">
            MyFitness was founded to bridge the gap between exercise physiology research and everyday gym execution. No gimmicks, no proprietary blends—just proven training systems and reliable gear.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section id="mission" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-[#D5D5D0] bg-white p-8">
            <h2 className="font-display text-2xl font-extrabold text-[#111111] uppercase">Our Mission</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#525252]">
              To empower lifters of every experience level with structured, evidence-based training programs and transparent nutrition products that deliver measurable, sustainable progress.
            </p>
          </div>
          <div className="rounded-xl border border-[#D5D5D0] bg-white p-8">
            <h2 className="font-display text-2xl font-extrabold text-[#111111] uppercase">Our Vision</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#525252]">
              A fitness culture where education replaces misinformation, and every athlete has the tools to build a stronger, healthier body for life.
            </p>
          </div>
        </div>

        {/* Philosophy */}
        <div className="mt-12 rounded-2xl border border-[#D5D5D0] bg-white p-8 sm:p-10">
          <h2 className="font-display text-2xl font-extrabold text-[#111111] uppercase sm:text-3xl">
            The MyFitness Philosophy
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              {
                title: "Progressive Overload",
                desc: "Systematic increases in tension, reps, or volume over time—tracked down to the set.",
              },
              {
                title: "Recovery First",
                desc: "Smart volume landmarks and deloads so you grow without burning out your joints.",
              },
              {
                title: "Sustainable Nutrition",
                desc: "Flexible, high-protein eating habits you can maintain year-round.",
              },
            ].map((p) => (
              <div key={p.title}>
                <h3 className="text-base font-extrabold text-[#111111] uppercase">{p.title}</h3>
                <p className="mt-2 text-sm text-[#525252]">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mt-16">
          <h2 className="font-display text-2xl font-extrabold text-[#111111] uppercase sm:text-3xl">Leadership &amp; Coaching Team</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              {
                name: "Alex Mercer",
                role: "Founder & Head Strength Coach",
                img: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=600&q=80",
              },
              {
                name: "Dr. Elena Vance",
                role: "Director of Sports Nutrition",
                img: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=600&q=80",
              },
              {
                name: "Marcus Cole",
                role: "Biomechanics Specialist",
                img: "https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?auto=format&fit=crop&w=600&q=80",
              },
            ].map((member) => (
              <div
                key={member.name}
                className="overflow-hidden rounded-xl border border-[#D5D5D0] bg-white"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#161616]">
                  <img
                    src={member.img}
                    alt={member.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-extrabold text-[#111111] uppercase">{member.name}</h3>
                  <p className="text-xs font-semibold text-[#777777] uppercase">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-2xl bg-[#080808] p-10 text-center text-white">
          <h2 className="font-display text-2xl font-extrabold text-white uppercase sm:text-3xl">
            Ready To Start Your Next Block?
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/programs"
              className="rounded-full bg-white px-7 py-3.5 text-xs font-bold tracking-wider text-[#080808] uppercase transition hover:bg-[#E8E8E4]"
            >
              Explore Programs
            </Link>
            <Link
              href="/shop"
              className="rounded-full border border-white/40 px-7 py-3.5 text-xs font-bold tracking-wider text-white uppercase transition hover:border-white hover:bg-white/10"
            >
              Visit Shop
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
