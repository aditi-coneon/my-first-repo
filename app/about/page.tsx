import React from "react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="bg-[#111111] text-white">
      {/* Hero */}
      <section className="border-b border-[#353535] bg-[#1C1C1C] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-widest text-[#D9FF00] uppercase">
            Our Story
          </p>
          <h1 className="mt-2 max-w-3xl text-4xl font-black tracking-tight text-white uppercase sm:text-5xl">
            Built On Science. Driven By <span className="text-[#D9FF00]">Strength.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#BDBDBD]">
            MyFitness was founded to bridge the gap between exercise physiology research and everyday gym execution. No gimmicks, no proprietary blends—just proven training systems and reliable gear.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section id="mission" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-[#353535] bg-[#242424] p-8">
            <h2 className="text-xl font-black text-[#D9FF00] uppercase">Our Mission</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#BDBDBD]">
              To empower lifters of every experience level with structured, evidence-based training programs and transparent nutrition products that deliver measurable, sustainable progress.
            </p>
          </div>
          <div className="rounded-xl border border-[#353535] bg-[#242424] p-8">
            <h2 className="text-xl font-black text-[#D9FF00] uppercase">Our Vision</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#BDBDBD]">
              A fitness culture where education replaces misinformation, and every athlete has the tools to build a stronger, healthier body for life.
            </p>
          </div>
        </div>

        {/* Philosophy */}
        <div className="mt-12 rounded-2xl border border-[#353535] bg-[#1C1C1C] p-8 sm:p-10">
          <h2 className="text-2xl font-black text-white uppercase">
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
                <h3 className="text-base font-extrabold text-white uppercase">{p.title}</h3>
                <p className="mt-2 text-sm text-[#BDBDBD]">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mt-16">
          <h2 className="text-2xl font-black text-white uppercase">Leadership &amp; Coaching Team</h2>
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
                className="overflow-hidden rounded-xl border border-[#353535] bg-[#242424]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={member.img}
                    alt={member.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-extrabold text-white uppercase">{member.name}</h3>
                  <p className="text-xs font-semibold text-[#D9FF00] uppercase">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-2xl border border-[#D9FF00]/30 bg-[#1C1C1C] p-10 text-center">
          <h2 className="text-2xl font-black text-white uppercase sm:text-3xl">
            Ready To Start Your Next Block?
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/programs"
              className="rounded-lg bg-[#D9FF00] px-7 py-3.5 text-xs font-black tracking-wider text-[#111111] uppercase hover:bg-[#C4E800]"
            >
              Explore Programs
            </Link>
            <Link
              href="/shop"
              className="rounded-lg border border-[#353535] bg-[#242424] px-7 py-3.5 text-xs font-black tracking-wider text-white uppercase hover:border-[#D9FF00]"
            >
              Visit Shop
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
