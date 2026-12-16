import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, TrendingUp } from "lucide-react";
import { BridgesDataCharts } from "@/components/BridgesDataCharts";
import { ScrollEnhancements } from "@/components/ScrollEnhancements";
import { SiteHeader } from "@/components/SiteHeader";
import { TiltCard } from "@/components/TiltCard";
import { bridgesCaseStudyData } from "@/data/bridges";
import { contactData } from "@/data/portfolio";

export const metadata: Metadata = {
  title:
    "Bridges Case Study: Scaling Annual Sales to $800K+ | Venkata Vivek Ghanta",
  description:
    "How a dual digital marketing and online ordering strategy grew Bridges from $212,190 (2021) to $800,026 (2024) in annual gross sales, backed by Square and Wix sales data.",
  alternates: {
    canonical: "https://venkatavivek.com/case-studies/bridges",
  },
  openGraph: {
    title: "Bridges Case Study: Scaling Annual Sales to $800K+",
    description:
      "Dual digital marketing (Jan 2022) and online ordering strategy driving +186% first-year growth and $800,026 in 2024 gross sales.",
    url: "https://venkatavivek.com/case-studies/bridges",
    type: "article",
  },
};

const headlineMetrics = [
  {
    value: "$800,026",
    label: "2024 Gross Sales",
    detail: "Up from $212,190 in 2021 (~3.77x)",
  },
  {
    value: "+186%",
    label: "First-Year Growth (2022)",
    detail: "$212,190 to $606,293 after Jan 2022 launch",
  },
  {
    value: "$195.4K",
    label: "2024 Online Ordering",
    detail: "4,959 Wix restaurant orders (+22% YoY)",
  },
  {
    value: "$94,197",
    label: "2024 Customer Tips",
    detail: "Up from $25,011 in 2021 (+277%)",
  },
];

export default function BridgesCaseStudyPage() {
  return (
    <>
      <ScrollEnhancements />
      <SiteHeader isSubpage />

      <main id="main-content" className="flex-1 bg-[#f6f5f1]">
        {/* Header / Hero */}
        <section className="border-b border-[#e8e7e3] bg-[#f6f5f1]">
          <div className="mx-auto max-w-[76rem] px-6 py-14 sm:py-20">
            <Link
              href="/#case-studies"
              className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#616161] no-underline transition-colors hover:text-[#202020]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Case Studies</span>
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c7d4ff] bg-[#eef2ff] px-3 py-1 font-mono text-[11px] font-semibold text-[#2455ff]">
                <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{bridgesCaseStudyData.category}</span>
              </span>
              <span className="font-mono text-xs text-[#616161]">
                {bridgesCaseStudyData.period}
              </span>
            </div>

            <h1 className="font-display mt-5 max-w-4xl text-3xl font-extrabold tracking-tight text-[#202020] sm:text-5xl lg:leading-[1.08]">
              {bridgesCaseStudyData.title}
            </h1>

            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#404040]">
              {bridgesCaseStudyData.executiveSummary}
            </p>

            {/* 4 Headline KPI Cards */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {headlineMetrics.map((m) => (
                <TiltCard key={m.label} maxTilt={3} className="p-6">
                  <p className="font-stats text-3xl font-bold tracking-tight text-[#202020] sm:text-4xl">
                    {m.value}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#2455ff]">
                    {m.label}
                  </p>
                  <p className="mt-1 text-xs text-[#616161]">{m.detail}</p>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Supporting Data & Ledger */}
        <section className="border-b border-[#e8e7e3] bg-white">
          <div className="mx-auto max-w-[76rem] px-6 py-16 sm:py-20">
            <BridgesDataCharts />
          </div>
        </section>

        {/* Background & Strategic Interventions */}
        <section className="border-b border-[#e8e7e3] bg-[#f6f5f1]">
          <div className="mx-auto max-w-[76rem] px-6 py-16 sm:py-20">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2455ff]">
                  01 / Situation &amp; Execution
                </p>
                <h2 className="font-display mt-3 text-2xl font-bold text-[#202020] sm:text-3xl">
                  Turning dine-in demand into multi-channel scale
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#404040]">
                  {bridgesCaseStudyData.background}
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                {bridgesCaseStudyData.interventions.map((item) => (
                  <div key={item.title} className="editorial-card p-6">
                    <h3 className="font-display text-base font-bold text-[#202020]">
                      {item.title}
                    </h3>
                    <ul className="mt-4 space-y-2.5 text-sm text-[#404040]">
                      {item.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#2455ff]"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Growth Phases & Success Factors */}
        <section className="border-b border-[#e8e7e3] bg-white">
          <div className="mx-auto max-w-[76rem] px-6 py-16 sm:py-20">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2455ff]">
              02 / Analysis &amp; Growth Phases
            </p>
            <h2 className="font-display mt-3 text-2xl font-bold text-[#202020] sm:text-3xl">
              Three phases of transformation
            </h2>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {bridgesCaseStudyData.growthPhases.map((phase) => (
                <div key={phase.phase} className="editorial-card p-6">
                  <span className="font-mono text-xs font-semibold text-[#2455ff]">
                    {phase.period}
                  </span>
                  <h3 className="font-display mt-2 text-lg font-bold text-[#202020]">
                    {phase.phase}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#404040]">
                    {phase.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-14">
              <h3 className="font-display text-xl font-bold text-[#202020]">
                Key drivers behind the results
              </h3>
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {bridgesCaseStudyData.successFactors.map((factor) => (
                  <div
                    key={factor.title}
                    className="rounded-2xl border border-[#e8e7e3] bg-[#f6f5f1] p-6"
                  >
                    <h4 className="font-display text-base font-bold text-[#202020]">
                      {factor.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#404040]">
                      {factor.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Conclusion & CTA */}
        <section className="bg-[#f6f5f1]">
          <div className="mx-auto max-w-[76rem] px-6 py-16 sm:py-20">
            <div className="editorial-card-dark p-8 sm:p-12">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#7ca0ff]">
                Key Takeaway
              </p>
              <h2 className="font-display mt-3 text-2xl font-bold text-[#f6f5f1] sm:text-3xl">
                Acquisition works best when paired with conversion infrastructure
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#d4d4d4]">
                {bridgesCaseStudyData.conclusion}
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href="/#case-studies"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#2455ff] px-6 py-2.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#1a43d6]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>All Case Studies</span>
                </Link>
                <a
                  href={`mailto:${contactData.email}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-2.5 text-sm font-semibold text-[#f6f5f1] no-underline transition-colors hover:border-white/50"
                >
                  <span>Discuss This Work</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
