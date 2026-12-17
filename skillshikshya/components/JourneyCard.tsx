import Image from "next/image";
import type { JourneyItem } from "@/data/journey";

export default function JourneyCard({ item }: { item: JourneyItem }) {
  return (
    <article className="group relative w-full">
      <div
        className={`relative h-auto transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.02] lg:h-[341px] ${item.imageClass}`}
      >
        <Image
          src={item.image}
          alt={`${item.title}. ${item.subtitle} ${item.description}`}
          width={item.width}
          height={item.height}
          loading={item.id === "clarity" || item.id === "doing" ? "eager" : undefined}
          className="block h-auto w-full"
        />
      </div>

      <button
        type="button"
        aria-label={`Open ${item.title}`}
        className="absolute bottom-4 right-3 hidden h-9 w-9 items-center justify-center rounded-full bg-white/30 text-white opacity-0 transition hover:bg-white/45 focus-visible:opacity-100 group-hover:flex group-hover:opacity-100 lg:flex"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>
    </article>
  );
}