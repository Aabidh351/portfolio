
import { BriefcaseBusiness, GraduationCap } from "lucide-react";

const experiences = [
  {
    type: "experience",
    role: "Full-Stack Developer",
    company: "Company Name",
    period: "2025 — Present",
    description:
      "Working on modern web applications, building responsive user interfaces, and developing backend functionality.",
    achievements: [
      "Built responsive interfaces using React and Next.js.",
      "Developed REST APIs and integrated backend services.",
      "Improved application performance and user experience.",
    ],
    technologies: ["React", "Next.js", "Node.js", "TypeScript"],
  },
  {
    type: "education",
    role: "B.Sc in CSE",
    company: "East Delta University",
    period: "2024 — 2027",
    description:
      "Studied computer science and developed a foundation in programming, software development, and problem-solving.",
    achievements: [
      "Learned programming fundamentals and data structures.",
      "Worked on academic and personal development projects.",
    ],
    technologies: ["Programming", "Problem Solving", "Web Development"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="container-width">

        {/* Heading */}
        <div className="mb-12">
          <p className="terminal-font text-sm text-[#39ff88]">
            04 / MY JOURNEY
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#e5ede8]">
            Experience & Education
          </h2>

          <p className="mt-3 max-w-xl leading-7 text-[#89958e]">
            My professional journey, education, and continuous
            learning experiences.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative ml-3 border-l border-[#25312b] pl-8 space-y-12">

          {experiences.map((item, index) => {
            const isEducation = item.type === "education";
            const Icon = isEducation
              ? GraduationCap
              : BriefcaseBusiness;

            return (
              <article key={index} className="relative">

                {/* Timeline icon */}
                <div className="absolute -left-[49px] flex h-9 w-9 items-center justify-center rounded-full border border-[#39ff88]/40 bg-[#111816]">
                  <Icon size={17} className="text-[#39ff88]" />
                </div>

                {/* Content */}
                <div className="terminal-panel p-6 md:p-8">

                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded border border-[#39ff88]/30 bg-[#39ff88]/10 px-3 py-1 font-mono text-xs text-[#39ff88]">
                      {isEducation ? "EDUCATION" : "EXPERIENCE"}
                    </span>

                    <span className="terminal-font text-xs text-[#89958e]">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-[#e5ede8]">
                    {item.role}
                  </h3>

                  <p className="mt-2 font-mono text-sm text-[#39ff88]">
                    {item.company}
                  </p>

                  <p className="mt-5 text-sm leading-7 text-[#89958e]">
                    {item.description}
                  </p>

                  {/* Achievements */}
                  <div className="mt-6">
                    <p className="mb-3 font-mono text-xs text-[#39ff88]">
                      $ cat responsibilities.txt
                    </p>

                    <ul className="space-y-3">
                      {item.achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="flex gap-3 text-sm leading-6 text-[#89958e]"
                        >
                          <span className="text-[#39ff88]">▹</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#25312b] px-2 py-1 font-mono text-[10px] text-[#39ff88]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
