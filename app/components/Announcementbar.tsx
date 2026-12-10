export default function AnnouncementBar() {
  return (
    <div className="absolute left-1/2 top-3 z-20 w-[92%] max-w-3xl -translate-x-1/2 rounded-md bg-neutral-900/90 px-4 py-3 text-center font-mono text-[11px] font-bold uppercase tracking-wide text-white">
      Security notice: unauthorized sites are using our name. Do not download
      files claiming to be a &quot;free program&quot;.{" "}
      <a href="#" className="underline">
        Read more
      </a>
    </div>
  );
}