"use client";

import { useState } from "react";
import { Layers } from "lucide-react";
import { TiltCard } from "@/components/TiltCard";
import { skillGroups } from "@/data/portfolio";

const recruiterPoints = [
  {
    label: "UK Availability",
    value: "Relocating to Edinburgh (20 Dec 2026) · Right to Work 2026–2028",
  },
  {
    label: "Performance & Paid Media",
    value: "Google Ads, Meta Ads, GA4 & conversion-optimised funnels",
  },
  {
    label: "Commercial Growth",
    value: "Scaled Bridges to $800K+ annual sales (+186% YoY) & 523 event leads",
  },
  {
    label: "Content & Brand Delivery",
    value: "6.17M organic views in 90 days across 15 managed brand accounts",
  },
  {
    label: "Technical Edge",
    value: "Full-stack Next.js, React, TypeScript, Wix/WordPress & Azure",
  },
];

export function HeroPillarDossier() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 -right-3 inset-x-3 top-3 rounded-[1.5rem] border border-[#e8e7e3] bg-[#efede7]"
      />

      <TiltCard
        maxTilt={3.5}
        variant="light"
        className="hero-depth-card relative overflow-hidden p-7 sm:p-8"
      >
        <div className="flex items-center justify-between border-b border-[#e8e7e3] pb-4">
          <span className="font-display text-lg font-extrabold tracking-tight text-[#202020]">
            VVG<span className="text-[#1e3a5f]">.</span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#c5d3e3] bg-[#edf2f7] px-3 py-0.5 font-mono text-[11px] font-medium text-[#1e3a5f]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#1e3a5f]"
            />
            At a Glance
          </span>
        </div>

        <p className="mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#616161]">
          What I Bring to a UK Team
        </p>

        <dl className="mt-4 space-y-3">
          {recruiterPoints.map((point) => (
            <div
              key={point.label}
              className="rounded-xl border border-[#e8e7e3] bg-[#f6f5f1] px-4 py-3"
            >
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1e3a5f]">
                {point.label}
              </dt>
              <dd className="mt-1 text-xs font-medium leading-relaxed text-[#202020] sm:text-[13px]">
                {point.value}
              </dd>
            </div>
          ))}
        </dl>
      </TiltCard>
    </div>
  );
}

type SkillFilter = "all" | "marketing" | "business" | "engineering";

const filterMap: { id: SkillFilter; label: string; categories: string[] }[] = [
  { id: "all", label: "All Capabilities", categories: [] },
  {
    id: "marketing",
    label: "Marketing & Creative",
    categories: ["Performance marketing", "Creative and social"],
  },
  {
    id: "business",
    label: "Business & Delivery",
    categories: ["Business and delivery"],
  },
  {
    id: "engineering",
    label: "Engineering & Cloud",
    categories: ["Web development", "APIs and data", "Cloud and deployment"],
  },
];

export function SkillsExplorer() {
  const [filter, setFilter] = useState<SkillFilter>("all");

  const activeConfig = filterMap.find((f) => f.id === filter);
  const visibleGroups =
    filter === "all" || !activeConfig
      ? skillGroups
      : skillGroups.filter((g) => activeConfig.categories.includes(g.category));

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter capabilities by discipline"
        className="mb-8 flex flex-wrap gap-2"
      >
        {filterMap.map((item) => {
          const selected = filter === item.id;
          return (
            <button
              key={item.id}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => setFilter(item.id)}
              className={`min-h-10 rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer ${
                selected
                  ? "bg-[#202020] text-[#f6f5f1]"
                  : "border border-[#d0cec7] bg-[#f6f5f1] text-[#404040] hover:border-[#202020] hover:text-[#202020]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleGroups.map((group) => (
          <div key={group.category} className="editorial-card p-6 sm:p-7">
            <div className="flex items-center gap-2.5 border-b border-[#e8e7e3] pb-3.5">
              <Layers className="h-4 w-4 text-[#1e3a5f]" aria-hidden="true" />
              <h3 className="font-display text-base font-bold text-[#202020]">
                {group.category}
              </h3>
            </div>

            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-lg border border-[#e8e7e3] bg-[#f6f5f1] px-3 py-1 text-xs font-medium text-[#404040] transition-colors hover:border-[#1e3a5f] hover:text-[#1e3a5f]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
