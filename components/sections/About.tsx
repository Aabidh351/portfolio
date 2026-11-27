import { Terminal } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-width">
        <div className="mb-10">
          <p className="terminal-font text-sm text-[#39ff88]">
            01 / ABOUT ME
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#e5ede8]">
            Who am I?
          </h2>
        </div>

        <div className="terminal-panel terminal-glow overflow-hidden">
          <div className="flex items-center gap-2 border-b border-[#25312b] px-5 py-3">
            <Terminal size={16} className="text-[#39ff88]" />
            <span className="terminal-font text-xs text-[#89958e]">
              about-me.txt
            </span>
          </div>

          <div className="space-y-5 p-6 md:p-8">
            <p className="leading-8 text-[#89958e]">
              Hello! I&apos;m <span className="text-[#39ff88]">Aabid</span>,
              an aspiring Full-Stack Developer passionate about building
              modern, responsive, and user-friendly web applications.
            </p>

            <p className="leading-8 text-[#89958e]">
              I enjoy turning ideas into real-world digital experiences.
              I&apos;m continuously learning new technologies, improving my
              problem-solving skills, and building projects that help me
              grow as a developer.
            </p>

            <p className="leading-8 text-[#89958e]">
              My goal is to become a skilled developer who creates useful,
              reliable, and meaningful software.
            </p>

            <div className="border-t border-[#25312b] pt-5">
              <p className="terminal-font text-sm text-[#39ff88]">
                $ echo &quot;Always learning. Always building.&quot;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}