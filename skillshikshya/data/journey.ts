export type JourneyItem = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  bg: string;            // card color
  align: "left" | "right"; // text alignment
  textClass: string;     // text block width/position on desktop
  imageClass: string;    // image position on desktop
};

// Class strings are written in full so Tailwind can detect them.
export const journeyItems: JourneyItem[] = [
  {
    id: "clarity",
    title: "Start with Clarity",
    subtitle: "Step into a better learning path.",
    description:
      "Overwhelmed by too many learning options? SkillShikshya provides a clear, curated roadmap from the start. Whether you're a beginner or upskilling, we have a path tailored to your growth.",
    image: "/images/clarity.png",
    bg: "bg-[#F25C5C]",
    align: "right",
    textClass: "md:ml-auto md:w-[340px]",
    imageClass: "md:absolute md:-left-[50px] md:top-[23px] md:w-[260px]",
  },
  {
    id: "doing",
    title: "Learn by Doing",
    subtitle: "Practical skills, real projects.",
    description:
      "Theory is great, but action is better. At SkillShikshya, you learn by doing. Hands-on projects and real-world scenarios help you build, break, and create—leading to true mastery.",
    image: "/images/doing.png",
    bg: "bg-[#56909F]",
    align: "left",
    textClass: "md:w-[345px]",
    imageClass: "md:absolute md:right-[38px] md:top-[12px] md:w-[178px]",
  },
  {
    id: "mentored",
    title: "Get Mentored & Supported",
    subtitle: "You're not learning alone.",
    description:
      "Stuck or need feedback? SkillShikshya's community of mentors and learners has your back with live support, interactive discussions, and expert insights. You're never on your own.",
    image: "/images/mentored.png",
    bg: "bg-[#6B63A8]",
    align: "right",
    textClass: "md:ml-auto md:w-[340px]",
    imageClass: "md:absolute md:-left-[50px] md:top-[106px] md:w-[308px]",
  },
  {
    id: "achieve",
    title: "Achieve & Showcase",
    subtitle: "Build your portfolio, get job-ready.",
    description:
      "Your journey ends with achievement. Each completed project builds a portfolio showcasing your skills and job readiness, bringing you closer to that dream job, promotion, or your own venture.",
    image: "/images/achieve.png",
    bg: "bg-[#A98962]",
    align: "left",
    textClass: "md:w-[370px]",
    imageClass: "md:absolute md:-right-[12px] md:top-[49px] md:w-[275px]",
  },
];