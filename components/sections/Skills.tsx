
import {
  Code2,
  Monitor,
  Server,
  Wrench,
  Database,
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend",
    icon: Monitor,
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "ReactNative", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MongoDB", "PostgreSQL", "MySQL"],
  },
  {
    title: "Tools & Others",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Figma", "Postman"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="container-width">
        {/* Section heading */}
        <div className="mb-10">
          <p className="terminal-font text-sm text-[#39ff88]">
            02 / TECHNICAL SKILLS
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#e5ede8]">
            My Tech Stack
          </h2>

          <p className="mt-3 max-w-xl leading-7 text-[#89958e]">
            Technologies and tools I use to build modern web applications
            and bring ideas to life.
          </p>
        </div>

        {/* Skill categories */}
        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <div
                key={group.title}
                className="terminal-panel p-6 transition-all duration-300 hover:border-[#39ff88]/50"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="rounded-lg border border-[#39ff88]/20 bg-[#39ff88]/10 p-2">
                    <Icon size={20} className="text-[#39ff88]" />
                  </div>

                  <h3 className="font-mono text-base font-semibold text-[#e5ede8]">
                    {group.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[#25312b] bg-[#0b0f0e] px-3 py-2 font-mono text-xs text-[#89958e] transition-colors hover:border-[#39ff88] hover:text-[#39ff88]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Terminal footer */}
        <div className="mt-6 rounded-lg border border-[#25312b] bg-[#111816] p-4">
          <p className="terminal-font text-xs text-[#39ff88]">
            <Code2 size={14} className="mr-2 inline-block" />
            $ npm run build-skills
          </p>
          <p className="mt-2 terminal-font text-xs text-[#89958e]">
            ✓ Skills loaded successfully.
          </p>
        </div>
      </div>
    </section>
  );
}
