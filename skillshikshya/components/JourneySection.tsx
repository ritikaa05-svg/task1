import JourneyCard from "./JourneyCard";
import { journeyItems } from "@/data/journey";

export default function JourneySection() {
  return (
    <section className="mx-auto w-full max-w-[928px] px-4 pb-20 pt-10">
      <p className="text-base font-semibold text-[#444]">
        Your SkillShikshya Journey
      </p>

      <h2 className="mt-3 font-[family-name:var(--font-heading)] text-2xl font-bold leading-tight text-[#292929] md:text-[26px]">
        <span className="text-[#1FA67A]">Step</span> In.{" "}
        <span className="text-[#1FA67A]">Skill</span> Up.{" "}
        <span className="text-[#1FA67A]">Stand</span> Out. 🚀
      </h2>

      <div className="mt-8 grid grid-cols-1 gap-x-6 md:grid-cols-2">
        {journeyItems.map((item) => (
          <JourneyCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}