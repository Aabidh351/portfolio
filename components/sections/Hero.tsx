import {
  ArrowUpRight,
  Terminal,
  Download,
} from "lucide-react";

const cvUrl = process.env.NEXT_PUBLIC_CV_URL || "/resume.pdf";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-screen items-center pt-24 md:pb-16"
    >
      <div className="container-width grid items-center gap-14 lg:grid-cols-2">

        {/* Introduction */}
        <div>
          <div className="terminal-font mb-7 inline-flex items-center gap-3 rounded-full border border-[#25312b] bg-[#111816] px-4 py-2 text-xs text-[#39ff88]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#39ff88]" />
            AVAILABLE_FOR_OPPORTUNITIES
          </div>

          <p className="terminal-font mb-5 text-sm text-[#39ff88]">
            $ whoami
          </p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
            Hi, I&apos;m
            <span className="mt-2 block text-[#39ff88]">
              Aabid<span className="animate-pulse">_</span>
            </span>
          </h1>

          <h2 className="terminal-font mt-6 text-lg text-[#89958e]">
            Full-Stack Developer
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-[#89958e]">
            I build modern, scalable and user-friendly
            web applications. Passionate about clean code,
            solving problems and creating meaningful
            digital experiences.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="terminal-font inline-flex items-center gap-2 rounded-lg bg-[#39ff88] px-5 py-3 text-sm font-bold text-[#0b0f0e] transition hover:bg-[#7dffb0]"
            >
              ./view-projects
              <ArrowUpRight size={17} />
            </a>

            <a
              href={cvUrl}
              download="My-Resume.pdf"
              className="terminal-font inline-flex items-center gap-2 rounded-lg border border-[#25312b] px-5 py-3 text-sm text-[#e5ede8] transition hover:border-[#39ff88] hover:text-[#39ff88]"
            >
              <Download size={17} />
              ./download-cv
            </a>
          </div>

          <div className="flex items-center gap-5 mt-2">
  <a
    href="https://github.com/YOUR_USERNAME"
    target="_blank"
    rel="noopener noreferrer"
    className="text-sm font-mono text-gray-400 hover:text-[#39ff88] transition-colors"
  >
    [ GitHub ]
  </a>

  <a
    href="https://www.linkedin.com/in/YOUR_USERNAME"
    target="_blank"
    rel="noopener noreferrer"
    className="text-sm font-mono text-gray-400 hover:text-[#39ff88] transition-colors"
  >
    [ LinkedIn ]
  </a>
</div>
        </div>

        {/* Terminal Window */}
        <div className="terminal-panel terminal-glow overflow-hidden">
          <div className="flex items-center justify-between border-b border-[#25312b] px-5 py-4">
            <div className="flex gap-2">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </div>

            <div className="terminal-font flex items-center gap-2 text-xs text-[#89958e]">
              <Terminal size={14} />
              developer@portfolio
            </div>

            <div className="w-10" />
          </div>

          <div className="terminal-font space-y-5 p-6 text-sm sm:p-8">
            <div>
              <p className="text-[#39ff88]">
                $ cat about.json
              </p>

              <div className="mt-4 space-y-2 pl-4 text-[#89958e]">
                <p>
                  <span className="text-[#39ff88]">{"{"}</span>
                </p>
                <p>
  &nbsp; &quot;name&quot;: <span className="text-[#e5ede8]">&quot;Abid Hossain Emon&quot;</span>,
</p>
<p>
  &nbsp; &quot;role&quot;: <span className="text-[#e5ede8]">&quot;Full-Stack Developer&quot;</span>,
</p>
<p>
  &nbsp; &quot;passion&quot;: <span className="text-[#e5ede8]">&quot;Building for the web&quot;</span>,
</p>
<p>
  &nbsp; &quot;status&quot;: <span className="text-[#39ff88]">&quot;Learning &amp; Building&quot;</span>
</p>
                <p>
                  <span className="text-[#39ff88]">{"}"}</span>
                </p>
              </div>
            </div>

            <div className="border-t border-[#25312b] pt-5">
              <p className="text-[#39ff88]">
                $ ls ./tech-stack
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "React",
                  "Next.js",
                  "TypeScript",
                  "Node.js",
                  "Express",
                  "MongoDB",
                  "PostgreSQL",
                  "ReactNative"
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#25312b] bg-[#0b0f0e] px-3 py-2 text-xs text-[#e5ede8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-[#25312b] pt-5 text-[#89958e]">
              <span className="text-[#39ff88]">
                developer@portfolio:~$
              </span>
              <span className="ml-2 animate-pulse text-[#39ff88]">
                _
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
