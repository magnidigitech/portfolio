"use client";

import { useState } from "react";
import { RotateCcw, SlidersHorizontal, TrendingUp } from "lucide-react";

type LabTab = "plot-mapper" | "campaign-model";

interface DemoPlot {
  id: string;
  areaSqYd: number;
  facing: string;
  status: "Available" | "Reserved";
  x: number;
  y: number;
  w: number;
  h: number;
}

const demoPlots: DemoPlot[] = [
  { id: "P-101", areaSqYd: 180, facing: "East", status: "Available", x: 16, y: 16, w: 72, h: 52 },
  { id: "P-102", areaSqYd: 200, facing: "East", status: "Reserved", x: 96, y: 16, w: 72, h: 52 },
  { id: "P-103", areaSqYd: 240, facing: "North", status: "Available", x: 176, y: 16, w: 88, h: 52 },
  { id: "P-104", areaSqYd: 220, facing: "North", status: "Available", x: 272, y: 16, w: 82, h: 52 },
  { id: "P-105", areaSqYd: 260, facing: "West", status: "Reserved", x: 16, y: 88, w: 92, h: 56 },
  { id: "P-106", areaSqYd: 195, facing: "South", status: "Available", x: 116, y: 88, w: 74, h: 56 },
  { id: "P-107", areaSqYd: 210, facing: "East", status: "Available", x: 198, y: 88, w: 76, h: 56 },
  { id: "P-108", areaSqYd: 300, facing: "North-East", status: "Reserved", x: 282, y: 88, w: 72, h: 56 },
];

export function InteractiveLab() {
  const [activeTab, setActiveTab] = useState<LabTab>("plot-mapper");

  // Plot Mapper state
  const [statusFilter, setStatusFilter] = useState<"All" | "Available" | "Reserved">("All");
  const [selectedPlotId, setSelectedPlotId] = useState<string>("P-103");

  // Campaign Model state (anchored to documented INR 7,000 / 523 leads / ~INR 13.38 CPL)
  const [budgetInr, setBudgetInr] = useState<number>(7000);
  const [cplInr, setCplInr] = useState<number>(13.38);

  const selectedPlot =
    demoPlots.find((p) => p.id === selectedPlotId) ?? demoPlots[0];
  const projectedLeads = Math.round(budgetInr / cplInr);

  return (
    <div className="editorial-card overflow-hidden p-6 sm:p-8">
      <div className="flex flex-col gap-4 border-b border-[#e8e7e3] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2455ff]">
            Live Sandboxes
          </p>
          <h3 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#202020]">
            Interactive Product Demos
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Interactive demonstrations"
          className="inline-flex rounded-full border border-[#e2dfd7] bg-[#f8f7f4] p-1"
        >
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === "plot-mapper"}
            onClick={() => setActiveTab("plot-mapper")}
            className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer ${
              activeTab === "plot-mapper"
                ? "bg-[#0c0f14] text-[#f8f7f4]"
                : "text-[#3d434c] hover:text-[#0c0f14]"
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Plot Mapper UI</span>
          </button>

          <button
            role="tab"
            type="button"
            aria-selected={activeTab === "campaign-model"}
            onClick={() => setActiveTab("campaign-model")}
            className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer ${
              activeTab === "campaign-model"
                ? "bg-[#0c0f14] text-[#f8f7f4]"
                : "text-[#3d434c] hover:text-[#0c0f14]"
            }`}
          >
            <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Campaign Model</span>
          </button>
        </div>
      </div>

      {activeTab === "plot-mapper" ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-[#646b75]">
                Illustrative SVG plot selector inspired by the{" "}
                <strong className="font-semibold text-[#0c0f14]">
                  Plot Mapper
                </strong>{" "}
                project. Click any plot to inspect.
              </p>
              <div className="flex gap-1.5">
                {(["All", "Available", "Reserved"] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                      statusFilter === status
                        ? "bg-[#0f4c5c] text-white"
                        : "bg-[#f1efe9] text-[#3d434c] hover:bg-[#e2dfd7]"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#e2dfd7] bg-[#f8f7f4] p-3">
              <svg
                viewBox="0 0 370 160"
                className="h-auto w-full"
                role="img"
                aria-label="Interactive SVG plot availability map"
              >
                {/* Internal road */}
                <rect x="12" y="72" width="346" height="12" rx="3" fill="#e2dfd7" />
                <text
                  x="185"
                  y="80.5"
                  textAnchor="middle"
                  fill="#646b75"
                  fontSize="6.5"
                  fontFamily="monospace"
                >
                  ACCESS AVENUE
                </text>

                {demoPlots.map((plot) => {
                  const matchesFilter =
                    statusFilter === "All" || plot.status === statusFilter;
                  const isSelected = plot.id === selectedPlotId;
                  const isAvailable = plot.status === "Available";

                  let fill = isAvailable ? "#ffffff" : "#f1efe9";
                  let stroke = isAvailable ? "#0f4c5c" : "#c9c4b8";
                  let textColor = "#0c0f14";

                  if (isSelected) {
                    fill = "#0f4c5c";
                    stroke = "#0c0f14";
                    textColor = "#ffffff";
                  }

                  return (
                    <g
                      key={plot.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`${plot.id}, ${plot.areaSqYd} sq yd, ${plot.facing} facing, ${plot.status}`}
                      onClick={() => setSelectedPlotId(plot.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedPlotId(plot.id);
                        }
                      }}
                      style={{
                        opacity: matchesFilter ? 1 : 0.28,
                        cursor: "pointer",
                        transition: "opacity 0.2s ease",
                      }}
                    >
                      <rect
                        x={plot.x}
                        y={plot.y}
                        width={plot.w}
                        height={plot.h}
                        rx="6"
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isSelected ? "2" : "1.25"}
                      />
                      <text
                        x={plot.x + plot.w / 2}
                        y={plot.y + 23}
                        textAnchor="middle"
                        fill={textColor}
                        fontSize="10"
                        fontFamily="monospace"
                        fontWeight="600"
                      >
                        {plot.id}
                      </text>
                      <text
                        x={plot.x + plot.w / 2}
                        y={plot.y + 37}
                        textAnchor="middle"
                        fill={isSelected ? "#d8e9ed" : "#646b75"}
                        fontSize="8"
                        fontFamily="monospace"
                      >
                        {plot.areaSqYd} sq yd
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          <div className="rounded-xl border border-[#e2dfd7] bg-[#f8f7f4] p-5 lg:col-span-4">
            <div className="flex items-center justify-between border-b border-[#e2dfd7] pb-3">
              <span className="font-mono text-xs font-semibold text-[#0c0f14]">
                {selectedPlot.id}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                  selectedPlot.status === "Available"
                    ? "bg-[#eef5f7] text-[#0f4c5c]"
                    : "bg-[#e2dfd7] text-[#3d434c]"
                }`}
              >
                {selectedPlot.status}
              </span>
            </div>

            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#646b75]">Area</dt>
                <dd className="font-mono font-semibold text-[#0c0f14]">
                  {selectedPlot.areaSqYd} sq yd
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#646b75]">Facing</dt>
                <dd className="font-mono font-semibold text-[#0c0f14]">
                  {selectedPlot.facing}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#646b75]">API Sync</dt>
                <dd className="font-mono text-xs text-[#0f4c5c]">
                  Prisma + PostgreSQL pattern
                </dd>
              </div>
            </dl>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-7">
            <p className="text-xs leading-relaxed text-[#646b75]">
              Interactive planning model anchored to the documented{" "}
              <strong className="font-semibold text-[#0c0f14]">
                Study-Abroad Event
              </strong>{" "}
              paid campaign benchmark (INR 7,000 spend · 523 leads · ~INR 13.38
              per lead).
            </p>

            <div>
              <div className="mb-2 flex items-center justify-between text-xs">
                <label
                  htmlFor="budget-slider"
                  className="font-mono font-semibold text-[#0c0f14]"
                >
                  Advertising Spend
                </label>
                <span className="font-mono font-semibold text-[#0f4c5c]">
                  INR {budgetInr.toLocaleString("en-IN")}
                </span>
              </div>
              <input
                id="budget-slider"
                type="range"
                min={3500}
                max={50000}
                step={500}
                value={budgetInr}
                onChange={(e) => setBudgetInr(Number(e.target.value))}
                className="w-full accent-[#0f4c5c] cursor-pointer"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between text-xs">
                <label
                  htmlFor="cpl-slider"
                  className="font-mono font-semibold text-[#0c0f14]"
                >
                  Target Cost Per Lead (CPL)
                </label>
                <span className="font-mono font-semibold text-[#0f4c5c]">
                  INR {cplInr.toFixed(2)}
                </span>
              </div>
              <input
                id="cpl-slider"
                type="range"
                min={10}
                max={40}
                step={0.5}
                value={cplInr}
                onChange={(e) => setCplInr(Number(e.target.value))}
                className="w-full accent-[#0f4c5c] cursor-pointer"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setBudgetInr(7000);
                setCplInr(13.38);
              }}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#c9c4b8] bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-[#0c0f14] transition-colors hover:border-[#0c0f14] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset to documented benchmark</span>
            </button>
          </div>

          <div className="rounded-xl border border-[#e2dfd7] bg-[#0c0f14] p-6 text-[#f8f7f4] lg:col-span-5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8fd3e3]">
              Projected Lead Volume
            </p>
            <p className="mt-2 font-serif text-5xl font-normal tracking-tight">
              {projectedLeads.toLocaleString("en-IN")}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#9aa3af]">
              Estimated leads at INR {cplInr.toFixed(2)} CPL on INR{" "}
              {budgetInr.toLocaleString("en-IN")} spend. Actual conversion
              depends on audience, creative, and landing-page relevance.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
