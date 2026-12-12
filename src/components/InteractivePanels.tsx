"use client";

import { useState } from "react";
import { Layers } from "lucide-react";
import { TiltCard } from "@/components/TiltCard";
import { heroData, skillGroups } from "@/data/portfolio";

type DossierTab = "overview" | "growth" | "engineering";

const dossierViews: Record<
  DossierTab,
  { label: string; items: { label: string; value: string }[] }
> = {
  overview: {
    label: "Overview",
    items: heroData.snapshot,
  },
  growth: {
    label: "Growth",
    items: [
      { label: "Brand Accounts", value: "15 active accounts managed" },
      { label: "Social Reach", value: "6.17M views in 90 days" },
      { label: "Event Acquisition", value: "523 leads · ~INR 13.38 / lead" },
      { label: "Channels", value: "Google Ads, Meta Ads, GA4, Content" },
    ],
  },
  engineering: {
    label: "Tech & Cloud",
    items: [
      { label: "Frontend", value: "Next.js, React, TypeScript, Tailwind" },
      { label: "Backend & Data", value: "Node.js, Express, PostgreSQL, Prisma" },
      { label: "Cloud Impact", value: "60% Azure SQL pool cost reduction" },
      { label: "Security", value: "Penetration testing across 10 sites" },
    ],
  },
};

export function HeroPillarDossier() {
  const [activeTab, setActiveTab] = useState<DossierTab>("overview");
  const current = dossierViews[activeTab];

  return (
    <div className="relative">
      {/* Recessed 3D architectural back-plane */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3.5 -right-3.5 inset-x-3.5 top-3.5 rounded-[1.5rem] border border-[#c9c4b8] bg-[#f1efe9]"
      />

      <TiltCard
        maxTilt={4.5}
        variant="dark"
        className="hero-depth-card relative overflow-hidden p-7 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#9aa3af]">
            Executive Dossier
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-0.5 font-mono text-[11px] font-medium text-[#d8e9ed]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#5eead4]"
            />
            UK Open
          </span>
        </div>

        {/* Interactive Pillar Tabs */}
        <div
          role="tablist"
          aria-label="Executive dossier views"
          className="mt-4 grid grid-cols-3 gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1"
        >
          {(Object.keys(dossierViews) as DossierTab[]).map((key) => {
            const selected = activeTab === key;
            return (
              <button
                key={key}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveTab(key)}
                className={`min-h-8 rounded-lg px-2 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                  selected
                    ? "bg-[#f8f7f4] text-[#0c0f14]"
                    : "text-[#9aa3af] hover:text-[#f8f7f4]"
                }`}
              >
                {dossierViews[key].label}
              </button>
            );
          })}
        </div>

        <dl className="mt-5 space-y-3.5">
          {current.items.map((item) => (
            <div
              key={item.label}
              className="border-b border-white/10 pb-3 last:border-b-0 last:pb-0"
            >
              <dt className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#9aa3af]">
                {item.label}
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#f8f7f4]">
                {item.value}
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
                  ? "bg-[#0c0f14] text-[#f8f7f4]"
                  : "border border-[#c9c4b8] bg-[#f8f7f4] text-[#3d434c] hover:border-[#0c0f14] hover:text-[#0c0f14]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleGroups.map((group) => (
          <div
            key={group.category}
            className="editorial-card p-6 sm:p-7"
          >
            <div className="flex items-center gap-2.5 border-b border-[#e2dfd7] pb-3.5">
              <Layers className="h-4 w-4 text-[#0f4c5c]" aria-hidden="true" />
              <h3 className="text-base font-semibold text-[#0c0f14]">
                {group.category}
              </h3>
            </div>

            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-lg border border-[#e2dfd7] bg-[#f8f7f4] px-3 py-1 text-xs font-medium text-[#3d434c] transition-colors hover:border-[#0f4c5c] hover:text-[#0f4c5c]"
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
