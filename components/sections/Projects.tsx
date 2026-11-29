
"use client";

import { useState } from "react";
import {
  ExternalLink,
  FolderCode,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const projects = [
  {
    title: "Fixmate",
    description:
      "Connects customers with skilled technicians for reliable device and home appliance repairs. Customers can request services, track repair progress, and pay securely after the job is completed.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/Aabidh351/fixmate.git",
    demo: "https://fixmate-ochre.vercel.app",
  },
  {
    title: "StudioSpace",
    description:
      "A peer-to-peer creative workspace and production studio sharing platform. It connects creators, photographers, filmmakers, podcasters, and other creative professionals with spaces that suit their needs.",
    technologies: ["Nextjs", "Expressjs", "MongoDB"],
    github: "https://github.com/Aabidh351/studio-space.git",
    demo: "https://studio-space-eta.vercel.app",
  },
  {
    title: "NoOne Anchors",
    description:
      "A website for a ship chandler and marine services company in Chattogram, Bangladesh. It shows what the company supplies, which ports it covers, and lets visitors request a quote for their vessel.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/Aabidh351/no-one-anchors.git",
    demo: "https://nanchors.vercel.app",
  },
  {
    title: "Weather Dashboard",
    description:
      "A weather application displaying current conditions and forecasts using a weather API.",
    technologies: ["React", "JavaScript", "API"],
    github: "https://github.com/YOUR_USERNAME",
    demo: "https://example.com",
  },
  {
    title: "Blog Platform",
    description:
      "A content platform where users can explore articles and publish their own posts.",
    technologies: ["Next.js", "Node.js", "MongoDB"],
    github: "https://github.com/YOUR_USERNAME",
    demo: "https://example.com",
  },
  {
    title: "Expense Tracker",
    description:
      "An application for tracking income, expenses, and personal budgets.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/YOUR_USERNAME",
    demo: "https://example.com",
  },
];

const PROJECTS_PER_PAGE = 3;

export default function Projects() {
  const [currentPage, setCurrentPage] = useState(0);

  const totalPages = Math.ceil(
    projects.length / PROJECTS_PER_PAGE
  );

  const projectPages = Array.from(
    { length: totalPages },
    (_, pageIndex) =>
      projects.slice(
        pageIndex * PROJECTS_PER_PAGE,
        (pageIndex + 1) * PROJECTS_PER_PAGE
      )
  );

  const nextPage = () => {
    setCurrentPage((prev) =>
      Math.min(prev + 1, totalPages - 1)
    );
  };

  const previousPage = () => {
    setCurrentPage((prev) =>
      Math.max(prev - 1, 0)
    );
  };

  return (
    <section id="projects" className="section-padding">
      <div className="container-width">

        {/* Heading */}
        <div className="mb-10">
          <p className="terminal-font text-sm text-[#39ff88]">
            03 / SELECTED WORK
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#e5ede8]">
            My Projects
          </h2>

          <p className="mt-3 max-w-xl leading-7 text-[#89958e]">
            A collection of projects I&apos;ve built while learning,
            experimenting, and solving real-world problems.
          </p>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden py-2">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${currentPage * 100}%)`,
            }}
          >
            {projectPages.map((page, pageIndex) => (
              <div
                key={pageIndex}
                className="grid min-w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {page.map((project, index) => (
                  <article
                    key={project.title}
                    className="terminal-panel group flex flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#39ff88]/50"
                  >
                    {/* Card header */}
                    <div className="mb-6 flex items-center justify-between">
                      <FolderCode
                        size={28}
                        className="text-[#39ff88]"
                      />

                      <span className="terminal-font text-xs text-[#89958e]">
                        {String(
                          pageIndex * PROJECTS_PER_PAGE +
                            index +
                            1
                        ).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Project details */}
                    <h3 className="mb-3 text-xl font-semibold text-[#e5ede8] transition-colors group-hover:text-[#39ff88]">
                      {project.title}
                    </h3>

                    <p className="mb-6 flex-1 text-sm leading-7 text-[#89958e]">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mb-6 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[#25312b] px-2 py-1 font-mono text-[10px] text-[#39ff88]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex items-center gap-5 border-t border-[#25312b] pt-4">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 font-mono text-xs text-[#89958e] transition-colors hover:text-[#39ff88]"
                      >
                        <span className="font-bold">GH</span>
                        Source
                      </a>

                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 font-mono text-xs text-[#89958e] transition-colors hover:text-[#39ff88]"
                      >
                        <ExternalLink size={15} />
                        Live Demo
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Carousel controls */}
        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-between">

            {/* Previous / Next */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={previousPage}
                disabled={currentPage === 0}
                aria-label="Previous projects"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#25312b] text-[#39ff88] transition-colors hover:border-[#39ff88] disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={nextPage}
                disabled={currentPage === totalPages - 1}
                aria-label="Next projects"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#25312b] text-[#39ff88] transition-colors hover:border-[#39ff88] disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Pagination dots */}
            <div className="flex items-center gap-2">
              {projectPages.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setCurrentPage(index)}
                  aria-label={`Go to project page ${index + 1}`}
                  aria-current={
                    currentPage === index ? "page" : undefined
                  }
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentPage === index
                      ? "w-7 bg-[#39ff88]"
                      : "w-2 bg-[#25312b] hover:bg-[#89958e]"
                  }`}
                />
              ))}
            </div>

            {/* Page count */}
            <p className="terminal-font text-xs text-[#89958e]">
              <span className="text-[#39ff88]">
                {String(currentPage + 1).padStart(2, "0")}
              </span>
              {" / "}
              {String(totalPages).padStart(2, "0")}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
