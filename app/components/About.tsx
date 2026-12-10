export default function About() {
  return (
    <section className="py-20 px-4 bg-gray-50 text-center">
      <h2 className="text-3xl font-bold mb-6">About GymFit</h2>
      <p className="max-w-2xl mx-auto text-lg text-gray-700">
        GymFit delivers science‑based bodybuilding programs, nutrition guides, and video tutorials curated by top coaches. All content is grounded in peer‑reviewed research to help you train smarter, recover better, and achieve lasting results.
      </p>
      <a href="/about" className="inline-block mt-6 bg-primary hover:bg-primary/80 text-white py-2 px-6 rounded-full">
        Learn More
      </a>
    </section>
  );
}
