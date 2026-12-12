"use client";

import { useState } from "react";
import { ArrowUpRight, ExternalLink, Globe } from "lucide-react";
import { ProjectSchematic } from "@/components/ProjectSchematic";
import { TiltCard } from "@/components/TiltCard";
import { allProjects } from "@/data/portfolio";

type ProjectFilter =
  | "All"
  | "Digital Products"
  | "Websites"
  | "E-commerce"
  | "Education";

const filterOptions: ProjectFilter[] = [
  "All",
  "Digital Products",
  "Websites",
  "E-commerce",
  "Education",
];

export function ProjectsShowcase() {
  const [filter, setFilter] = useState<ProjectFilter>("All");

  const visibleProjects =
    filter === "All"
      ? allProjects
      : allProjects.filter((p) => {
          if (filter === "Websites") return p.kind === "website";
          return p.categoryTag === filter;
        });

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-8 flex flex-wrap gap-2"
      >
        {filterOptions.map((option) => {
          const selected = filter === option;
          return (
            <button
              key={option}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => setFilter(option)}
              className={`min-h-10 rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer ${
                selected
                  ? "bg-[#202020] text-[#f6f5f1]"
                  : "border border-[#d0cec7] bg-white text-[#404040] hover:border-[#202020] hover:text-[#202020]"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project, index) => (
          <TiltCard
            key={project.name}
            maxTilt={3}
            className="flex flex-col justify-between p-6 sm:p-7"
          >
            <div>
              {project.kind === "application" && (
                <div className="mb-5">
                  <ProjectSchematic name={project.name} />
                </div>
              )}

              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold text-[#616161]">
                      0{index + 1}
                    </span>
                    <span className="rounded-full bg-[#eef2ff] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#2455ff]">
                      {project.categoryTag}
                    </span>
                  </div>
                  <h3 className="font-display mt-2 text-lg font-bold text-[#202020]">
                    {project.name}
                  </h3>
                  <p className="text-xs font-medium text-[#616161]">
                    {project.subtitle}
                  </p>
                </div>

                {project.website && (
                  <a
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.name} live website`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e8e7e3] bg-[#f6f5f1] text-[#202020] transition-colors hover:border-[#2455ff] hover:text-[#2455ff]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>

              <dl className="mt-4 space-y-2.5 text-sm leading-relaxed">
                <div>
                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#616161]">
                    Problem
                  </dt>
                  <dd className="mt-0.5 text-[#404040]">{project.problem}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#616161]">
                    Contribution
                  </dt>
                  <dd className="mt-0.5 text-[#202020]">{project.contribution}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 border-t border-[#e8e7e3] pt-4">
              {project.stack && (
                <ul
                  className="flex flex-wrap gap-1.5"
                  aria-label={`${project.name} technology stack`}
                >
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md bg-[#f6f5f1] px-2.5 py-1 font-mono text-[11px] font-medium text-[#404040]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              )}

              {project.website && (
                <a
                  href={project.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#2455ff] no-underline hover:underline"
                >
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live Website</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </TiltCard>
        ))}
      </div>
    </div>
  );
}
