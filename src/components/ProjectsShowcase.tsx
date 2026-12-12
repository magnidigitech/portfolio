"use client";

import { useState } from "react";
import { ArrowUpRight, ExternalLink, Globe } from "lucide-react";
import { ProjectSchematic } from "@/components/ProjectSchematic";
import { TiltCard } from "@/components/TiltCard";
import { commercialWebsites, technicalProjects } from "@/data/portfolio";

type ProjectFilter = "all" | "application" | "website";

const filterOptions: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "All Projects (9)" },
  { id: "application", label: "Applications (5)" },
  { id: "website", label: "Commercial Websites (4)" },
];

export function ProjectsShowcase() {
  const [filter, setFilter] = useState<ProjectFilter>("all");

  const showApps = filter === "all" || filter === "application";
  const showWebsites = filter === "all" || filter === "website";

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-8 flex flex-wrap gap-2"
      >
        {filterOptions.map((option) => {
          const selected = filter === option.id;
          return (
            <button
              key={option.id}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => setFilter(option.id)}
              className={`min-h-10 rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer ${
                selected
                  ? "bg-[#0c0f14] text-[#f8f7f4]"
                  : "border border-[#c9c4b8] bg-white text-[#3d434c] hover:border-[#0c0f14] hover:text-[#0c0f14]"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {showApps && (
        <div>
          <h3 className="mb-5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#646b75]">
            Digital products &amp; technical applications
          </h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {technicalProjects.map((project, index) => (
              <TiltCard
                key={project.name}
                maxTilt={3.5}
                className="flex flex-col justify-between p-6 sm:p-7"
              >
                <div>
                  <div className="mb-5">
                    <ProjectSchematic name={project.name} />
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[11px] font-semibold text-[#646b75]">
                        0{index + 1}
                      </span>
                      <h4 className="mt-1 text-lg font-semibold text-[#0c0f14]">
                        {project.name}
                      </h4>
                      <p className="text-xs font-medium text-[#0f4c5c]">
                        {project.subtitle}
                      </p>
                    </div>
                    {project.website && (
                      <a
                        href={project.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.name} live website`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e2dfd7] bg-[#f8f7f4] text-[#0c0f14] transition-colors hover:border-[#0f4c5c] hover:text-[#0f4c5c]"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-[#3d434c]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#f1efe9] pt-4">
                  {project.stack && (
                    <ul
                      className="flex flex-wrap gap-1.5"
                      aria-label={`${project.name} technology stack`}
                    >
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md bg-[#f1efe9] px-2.5 py-1 font-mono text-[11px] font-medium text-[#3d434c]"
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
                      className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0f4c5c] no-underline hover:underline"
                    >
                      <span>{project.website.replace(/^https?:\/\//, "")}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      )}

      {showWebsites && (
        <div className={showApps ? "mt-14" : ""}>
          <h3 className="mb-5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#646b75]">
            Commercial website portfolio
          </h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {commercialWebsites.map((site) => (
              <TiltCard
                key={site.name}
                maxTilt={2.8}
                className="flex flex-col justify-between p-5 sm:p-6"
              >
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#646b75]">
                    {site.subtitle}
                  </p>
                  <h4 className="mt-2 text-base font-semibold leading-snug text-[#0c0f14]">
                    {site.name}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3d434c]">
                    {site.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#f1efe9] pt-3.5">
                  {site.stack && (
                    <ul className="mb-3 flex flex-wrap gap-1.5">
                      {site.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded bg-[#f1efe9] px-2 py-0.5 font-mono text-[11px] text-[#3d434c]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}
                  {site.website && (
                    <a
                      href={site.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-8 items-center gap-1.5 font-mono text-xs font-semibold text-[#0f4c5c] no-underline hover:underline"
                    >
                      <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Visit live site</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
