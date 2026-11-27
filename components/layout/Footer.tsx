
import { Terminal, ArrowUp, Mail } from "lucide-react";
import CurrentYear from "./CurrentYear";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {

  return (
    <footer className="border-t border-[#25312b] bg-[#0b0f0e]">
      <div className="container-width py-12">

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">

          {/* Branding */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2 font-mono text-xl font-bold text-[#e5ede8] hover:text-[#39ff88]"
            >
              <Terminal className="text-[#39ff88]" size={22} />
              NoOne<span className="text-[#39ff88]">.dev</span>
            </a>

            <p className="mt-4 max-w-xs text-sm leading-7 text-[#89958e]">
              Full-Stack Developer passionate about building modern,
              responsive, and user-friendly web applications.
            </p>

            <div className="mt-5 flex gap-3">
              <a
                href="https://github.com/aabidh351"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="rounded-lg border border-[#25312b] px-3 py-2 font-mono text-xs text-[#e5ede8] transition-colors hover:border-[#39ff88] hover:text-[#39ff88]"
              >
                GH / GitHub
              </a>

              <a
                href="https://linkedin.com/in/aabidh351"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-lg border border-[#25312b] px-3 py-2 font-mono text-xs text-[#e5ede8] transition-colors hover:border-[#39ff88] hover:text-[#39ff88]"
              >
                IN / LinkedIn
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-5 font-mono text-sm font-semibold text-[#39ff88]">
              QUICK_LINKS
            </h3>

            <ul className="grid grid-cols-2 gap-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#89958e] transition-colors hover:text-[#39ff88]"
                  >
                    ./{link.label.toLowerCase()}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 font-mono text-sm font-semibold text-[#39ff88]">
              GET_IN_TOUCH
            </h3>

            <p className="text-sm leading-7 text-[#89958e]">
              Have an idea or project in mind? Let&apos;s connect and
              build something meaningful.
            </p>

            <a
              href="mailto:aabidh351@gmail.com"
              className="mt-4 inline-flex items-center gap-2 text-sm text-[#e5ede8] transition-colors hover:text-[#39ff88]"
            >
              <Mail size={16} className="text-[#39ff88]" />
              aabidh351@gmail.com
            </a>

            <p className="mt-3 font-mono text-xs text-[#89958e]">
              Chattogram, Bangladesh
            </p>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-[#25312b] pt-6 sm:flex-row">

          <p className="text-center text-xs text-[#89958e]">
  © <CurrentYear /> Aabid H. All rights reserved.
</p>

          <p className="font-mono text-xs text-[#89958e]">
            <span className="text-[#39ff88]">const</span> status ={" "}
            <span className="text-[#39ff88]">&quot;Always learning.&quot;</span>
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 rounded-lg border border-[#25312b] px-4 py-2 font-mono text-xs text-[#89958e] transition-all hover:border-[#39ff88] hover:text-[#39ff88]"
          >
            Back to top
            <ArrowUp size={14} />
          </a>

        </div>
      </div>
    </footer>
  );
}
