import JourneyCard from "./JourneyCard";
import { journeyItems } from "@/data/journey";

export default function JourneySection() {
  return (
    <section className="mx-auto w-full max-w-[1248px] px-4 pb-16 pt-16">
      <header className="h-[92px] w-full max-w-[453px]">
        <p className="text-base font-semibold leading-5 text-[#444]">
          Your SkillShikshya Journey
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-heading)] text-[28px] font-bold leading-9 text-[#292929]">
          <span className="text-[#1FA67A]">Step</span> In.{" "}
          <span className="text-[#1FA67A]">Skill</span> Up.{" "}
          <span className="text-[#1FA67A]">Stand</span> Out. 🚀
        </h2>
      </header>

      <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-8 lg:grid-cols-2">
        {journeyItems.map((item) => (
          <JourneyCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}