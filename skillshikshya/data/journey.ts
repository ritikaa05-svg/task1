export type JourneyItem = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  width: number;
  height: number;
  imageClass: string;
};

export const journeyItems: JourneyItem[] = [
  {
    id: "clarity",
    title: "Start with Clarity",
    subtitle: "Step into a better learning path.",
    description:
      "Overwhelmed by too many learning options? SkillShikshya provides a clear, curated roadmap from the start. Whether you're a beginner or upskilling, we have a path tailored to your growth.",
    image: "/images/clarity.png",
    width: 1346,
    height: 826,
    imageClass: "w-[114%] -translate-x-[12%]",
  },
  {
    id: "doing",
    title: "Learn by Doing",
    subtitle: "Practical skills, real projects.",
    description:
      "Theory is great, but action is better. At SkillShikshya, you learn by doing. Hands-on projects and real-world scenarios help you build, break, and create—leading to true mastery.",
    image: "/images/doing.png",
    width: 1185,
    height: 866,
    imageClass: "w-full",
  },
  {
    id: "mentored",
    title: "Get Mentored & Supported",
    subtitle: "You're not learning alone.",
    description:
      "Stuck or need feedback? SkillShikshya's community of mentors and learners has your back with live support, interactive discussions, and expert insights. You're never on your own.",
    image: "/images/mentored.png",
    width: 1346,
    height: 802,
    imageClass: "w-[114%] -translate-x-[12%]",
  },
  {
    id: "achieve",
    title: "Achieve & Showcase",
    subtitle: "Build your portfolio, get job-ready.",
    description:
      "Your journey ends with achievement. Each completed project builds a portfolio showcasing your skills and job readiness, bringing you closer to that dream job, promotion, or your own venture.",
    image: "/images/achieve.png",
    width: 1272,
    height: 802,
    imageClass: "w-full lg:w-[108%]",
  },
];