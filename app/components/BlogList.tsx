type Post = { slug: string; title: string; excerpt: string };

const posts: Post[] = [
  {
    slug: "science-of-hypertrophy",
    title: "The Science of Muscle Hypertrophy",
    excerpt:
      "How muscle fibres grow, the role of protein synthesis and training volume.",
  },
  {
    slug: "periodization-101",
    title: "Periodization 101",
    excerpt:
      "Why you need structured phases and how to apply them to any goal.",
  },
];

export default function Bloglist() {
  return (
    <section className="py-20 bg-white">
      <h2 className="text-3xl font-bold text-center mb-8">Latest Articles</h2>
      <div className="max-w-4xl mx-auto space-y-6">
        {posts.map((p) => (
          <article
            key={p.slug}
            className="p-6 border rounded-lg hover:shadow-md transition-shadow"
          >
            <h3 className="text-2xl font-semibold mb-2">
              <a
                href={`/blog/${p.slug}`}
                className="text-primary hover:underline"
              >
                {p.title}
              </a>
            </h3>
            <p className="text-gray-700">{p.excerpt}</p>
          </article>
        ))}
      </div>
      <div className="text-center mt-8">
        <a href="/blog" className="text-primary font-medium hover:underline">
          View all articles →
        </a>
      </div>
    </section>
  );
}
