"use client";

import Link from "next/link";

export default function TrainingProgramsPreview() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 px-4">
        <img
          src="/preview.jpg"
          alt="Featured training programs"
          className="w-full md:w-1/2 rounded-lg shadow-lg object-cover"
        />

        {/* Text + button */}
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl font-bold mb-4">Training Programs – Page 3</h2>
          <p className="mb-6 text-gray-700">
            Browse the third page of our science‑based training programs.
            Each program is built on peer‑reviewed research and progressive overload principles.
          </p>

          <Link
            href="/training-programs"
            className="inline-block bg-primary hover:bg-primary/80 text-white font-medium py-3 px-6 rounded"
          >
            View More
          </Link>
        </div>
      </div>
    </section>
  );
}
