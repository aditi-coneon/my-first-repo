import Image from "next/image";
import Link from "next/link";
import { EDUCATIONAL_VIDEOS } from "@/data/siteData";
import { ArrowRightIcon, PlayIcon } from "@/components/common/Icons";

export default function VideoSection() {
  return (
    <section className="border-b border-[#303030] bg-[#0B0B0B] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#F47B20]">
              Video Library
            </p>
            <h2 className="mt-2 text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
              Educational Training Breakdowns
            </h2>
          </div>

          <Link
            href="/videos"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-white transition hover:text-[#F47B20]"
          >
            Watch All Videos
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EDUCATIONAL_VIDEOS.map((video) => (
            <Link
              key={video.id}
              href={video.videoUrl}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#303030] bg-[#1B1B1B] transition hover:border-[#F47B20]/70"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-[#151515]">
                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#0B0B0B]/35 transition group-hover:bg-[#0B0B0B]/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F47B20] text-[#0B0B0B] shadow-lg transition group-hover:scale-110 group-hover:bg-[#FF923D]">
                    <PlayIcon className="ml-0.5 h-5 w-5" />
                  </span>
                </div>
                <span className="absolute bottom-2.5 right-2.5 rounded bg-[#0B0B0B]/85 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                  {video.duration}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#F47B20]">
                  {video.category}
                </span>
                <h3 className="mt-1.5 text-base font-bold leading-snug text-white transition group-hover:text-[#F47B20]">
                  {video.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A3A3A3]">
                  {video.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
