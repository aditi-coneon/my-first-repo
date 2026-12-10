// app/components/Videos.tsx


const videos = [
  { id: "b8pVfYM07ck", title: "Hypertrophy Science" },
  { id: "ZsZtNCCERw8", title: "Periodization Deep Dive" },
  { id: "sR4g5gljG9U", title: "Nutrition for Fat Loss" },
];

const thumbnails = [
  "/image.png",
  "/image copy.png",
  "/image copy 2.png",
];

export default function Videos() {
  return (
    <section className="py-20 bg-white">
      <h2 className="text-3xl font-bold text-center mb-8">Featured Videos</h2>
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {videos.map((v) => (
          <a
            key={v.id}
            href={`https://www.youtube.com/watch?v=${v.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group"
          >
            <div className="relative aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <img
                src={`https://img.youtube.com/vi/${v.id}/mqdefault.jpg`}
                alt={v.title}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-2 text-center font-medium">{v.title}</p>
          </a>
        ))}
      </div>
    </section>
  );
}