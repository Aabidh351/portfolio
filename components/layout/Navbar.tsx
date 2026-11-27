
"use client";

import { useState } from "react";
import { Menu, X, Terminal } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-[#25312b] bg-[#0b0f0e]/95 backdrop-blur-md">
      <nav className="container-width flex h-20 items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2 font-mono text-lg font-bold text-[#e5ede8]"
          onClick={() => setIsOpen(false)}
        >
          <Terminal size={22} className="text-[#39ff88]" />
          <span>
            NoOne<span className="text-[#39ff88]">.dev</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              className="font-mono text-xs text-[#89958e] transition-colors hover:text-[#39ff88]"
            >
              <span className="mr-1 text-[#39ff88]">
                {String(index + 1).padStart(2, "0")}.
              </span>
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="text-[#39ff88] md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      {isOpen && (
        <div className="border-t border-[#25312b] bg-[#0b0f0e] px-5 py-5 md:hidden">
          <div className="container-width flex flex-col gap-5">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-mono text-sm text-[#89958e] transition-colors hover:text-[#39ff88]"
              >
                <span className="mr-2 text-[#39ff88]">
                  {String(index + 1).padStart(2, "0")}.
                </span>
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
