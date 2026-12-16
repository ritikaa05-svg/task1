import JourneyCard from "./JourneyCard";
import { journeyItems } from "@/data/journey";

export default function JourneySection() {
  return (
    <section className="mx-auto w-full max-w-[1216px] px-4 pb-24 pt-16 md:px-0 md:pt-[112px]">
      <p className="text-xl text-[#333]">Your SkillShikshya Journey</p>

      <h2 className="mt-5 font-[family-name:var(--font-heading)] text-3xl font-bold text-[#222] md:text-[36px]">
        <span className="text-[#1FA67A]">Step</span> In.{" "}
        <span className="text-[#1FA67A]">Skill</span> Up.{" "}
        <span className="text-[#1FA67A]">Stand</span> Out. 🚀
      </h2>

      <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 md:mt-16 md:grid-cols-2">
        {journeyItems.map((item) => (
          <JourneyCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}