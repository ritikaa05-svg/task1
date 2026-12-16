import JourneyCard from "./JourneyCard";
import { journeySteps } from "./journeySteps";
import "./SkillJourney.css";

export default function SkillJourney() {
  return (
    <section className="sj">
      <p className="sj__note">Note: Hover the component to view the animation &amp; Click the arrow icon</p>

      <div className="sj__inner">
        <p className="sj__eyebrow">Your SkillShikshya Journey</p>
        <h2 className="sj__heading">
          <span className="g">Step</span> In. <span className="g">Skill</span> Up. <span className="g">Stand</span> Out. 🚀
        </h2>

        <div className="sj__grid">
          {journeySteps.map((s) => (
            <JourneyCard key={s.id} step={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
