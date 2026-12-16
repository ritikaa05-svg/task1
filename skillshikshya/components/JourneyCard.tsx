import Image from "next/image";
import type { JourneyItem } from "@/data/journey";

export default function JourneyCard({ item }: { item: JourneyItem }) {
  const isRight = item.align === "right";

  return (
    <article
      className={`group relative flex min-h-[341px] flex-col rounded-[24px] px-6 py-8 text-white md:px-9 md:py-0 ${item.bg}`}
    >
      {/* Illustration (overflows the card on desktop, as in the design) */}
      <div
        className={`relative mx-auto mb-4 w-44 transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-105 md:mb-0 ${item.imageClass}`}
      >
        <Image
          src={item.image}
          alt={item.title}
          width={600}
          height={600}
          className="h-auto w-full drop-shadow-[0_18px_18px_rgba(0,0,0,0.18)]"
        />
      </div>

      {/* Text */}
      <div
        className={`flex flex-col md:justify-center md:h-[341px] ${item.textClass} ${
          isRight ? "text-right" : "text-left"
        }`}
      >
        <h3 className="font-[family-name:var(--font-heading)] text-[28px] font-bold leading-tight tracking-tight md:text-[34px]">
          {item.title}
        </h3>
        <p className="mt-3 text-xl font-medium md:text-2xl">{item.subtitle}</p>
        <p className="mt-6 text-base leading-[23px] text-white/90">
          {item.description}
        </p>
      </div>

      {/* Arrow button (the Figma note mentions an arrow icon) */}
      <button
        aria-label={`Open ${item.title}`}
        className={`absolute bottom-4 hidden h-9 w-9 items-center justify-center rounded-full bg-white/20 opacity-0 transition group-hover:opacity-100 hover:bg-white/30 md:flex ${
          isRight ? "right-4" : "left-4"
        }`}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>
    </article>
  );
}