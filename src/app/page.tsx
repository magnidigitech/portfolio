import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Cloud,
  Code2,
  GraduationCap,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { InteractiveLab } from "@/components/InteractiveLab";
import {
  HeroPillarDossier,
  SkillsExplorer,
} from "@/components/InteractivePanels";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { ScrollEnhancements } from "@/components/ScrollEnhancements";
import { SiteHeader } from "@/components/SiteHeader";
import { TiltCard } from "@/components/TiltCard";
import {
  aboutData,
  certifications,
  cloudCaseStudy,
  contactData,
  educationItems,
  experienceItems,
  heroAchievements,
  heroData,
  leadershipData,
  marketingCaseStudies,
  vvgNotes,
} from "@/data/portfolio";

export default function PortfolioPage() {
  return (
    <>
      <ScrollEnhancements />
      <SiteHeader />

      <main id="main-content" className="flex-1">
        {/* HERO SECTION */}
        <section
          id="home"
          tabIndex={-1}
          className="perspective-stage relative border-b border-[#e8e7e3] bg-[#f6f5f1]"
        >
          <div className="mx-auto max-w-[76rem] px-6 pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#c7d4ff] bg-[#eef2ff] px-3.5 py-1 font-mono text-[11px] font-medium text-[#2455ff]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{heroData.locationBadge}</span>
                </p>

                <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#202020] sm:text-6xl lg:text-[3.75rem] lg:leading-[1.06]">
                  {heroData.headline}
                </h1>

                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#404040]">
                  {heroData.summary}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={heroData.primaryCta.href}
                    className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#2455ff] px-7 py-3 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#1a43d6]"
                  >
                    <span>{heroData.primaryCta.label}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={heroData.secondaryCta.href}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#d0cec7] bg-white px-7 py-3 text-sm font-semibold text-[#202020] no-underline transition-colors hover:border-[#202020]"
                  >
                    <span>{heroData.secondaryCta.label}</span>
                  </a>
                </div>

                {/* Direct Recruiter Links */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={contactData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#d0cec7] bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-[#202020] no-underline transition-colors hover:border-[#202020]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#2455ff]" aria-hidden="true" />
                  </a>
                  <a
                    href={contactData.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#d0cec7] bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-[#202020] no-underline transition-colors hover:border-[#202020]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#2455ff]" aria-hidden="true" />
                  </a>
                  <CopyEmailButton email={contactData.email} />
                </div>
              </div>

              <div className="lg:col-span-5">
                <HeroPillarDossier />
              </div>
            </div>

            {/* Key Achievements Strip Immediately Below Hero */}
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {heroAchievements.map((item) => (
                <TiltCard key={item.label} maxTilt={3} className="p-6">
                  <p className="font-stats text-4xl font-bold tracking-tight text-[#202020] sm:text-[2.65rem]">
                    <AnimatedCounter
                      target={item.target}
                      decimals={item.decimals}
                      suffix={item.suffix}
                    />
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#2455ff]">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs text-[#616161]">{item.sublabel}</p>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* 01 / FEATURED MARKETING CASE STUDIES */}
        <section
          id="case-studies"
          tabIndex={-1}
          className="perspective-stage border-b border-[#e8e7e3] bg-white"
        >
          <div className="mx-auto max-w-[76rem] px-6 py-20 sm:py-24">
            <div className="scroll-3d-reveal mb-10">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#2455ff]">
                  01 / CASE STUDIES
                </span>
                <div className="scroll-rule h-px flex-1 bg-[#e8e7e3]" />
              </div>
              <h2 className="font-display mt-5 text-3xl font-bold tracking-tight text-[#202020] sm:text-4xl">
                Featured marketing case studies
              </h2>
            </div>

            <div className="space-y-8">
              {marketingCaseStudies.map((study, index) => (
                <TiltCard
                  key={study.title}
                  maxTilt={2}
                  className="scroll-3d-focus p-6 sm:p-10"
                >
                  <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                    <div className="lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs font-semibold text-[#616161]">
                          0{index + 1}
                        </span>
                        <span className="inline-flex items-center rounded-full border border-[#c7d4ff] bg-[#eef2ff] px-3 py-0.5 font-mono text-[11px] font-medium text-[#2455ff]">
                          {study.category}
                        </span>
                      </div>

                      <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#202020] sm:text-[1.75rem]">
                        {study.title}
                      </h3>

                      <dl className="mt-5 space-y-3 text-sm leading-relaxed">
                        <div className="grid gap-1 sm:grid-cols-12">
                          <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#616161] sm:col-span-3">
                            Challenge
                          </dt>
                          <dd className="text-[#404040] sm:col-span-9">
                            {study.challenge}
                          </dd>
                        </div>
                        <div className="grid gap-1 sm:grid-cols-12">
                          <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#616161] sm:col-span-3">
                            Strategy
                          </dt>
                          <dd className="text-[#404040] sm:col-span-9">
                            {study.strategy}
                          </dd>
                        </div>
                        <div className="grid gap-1 sm:grid-cols-12">
                          <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#616161] sm:col-span-3">
                            Contribution
                          </dt>
                          <dd className="text-[#404040] sm:col-span-9">
                            {study.contribution}
                          </dd>
                        </div>
                        <div className="grid gap-1 sm:grid-cols-12">
                          <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#616161] sm:col-span-3">
                            Results
                          </dt>
                          <dd className="font-medium text-[#202020] sm:col-span-9">
                            {study.results}
                          </dd>
                        </div>
                        <div className="grid gap-1 sm:grid-cols-12">
                          <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#616161] sm:col-span-3">
                            Takeaway
                          </dt>
                          <dd className="text-[#404040] sm:col-span-9">
                            {study.takeaway}
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {study.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-md bg-[#f6f5f1] px-2.5 py-1 font-mono text-[11px] font-medium text-[#404040]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>

                      {study.note && (
                        <p className="mt-4 border-l-2 border-[#e8e7e3] pl-3 text-xs leading-relaxed text-[#616161]">
                          {study.note}
                        </p>
                      )}

                      {study.href && (
                        <div className="mt-5">
                          <Link
                            href={study.href}
                            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#2455ff] px-5 py-2 text-xs font-semibold text-white no-underline transition-colors hover:bg-[#1a43d6]"
                          >
                            <span>Read Full Case Study &amp; Evidence</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-3 border-t border-[#e8e7e3] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                      {study.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-[#e8e7e3] bg-[#f6f5f1] p-4"
                        >
                          <p className="font-stats text-2xl font-bold tracking-tight text-[#202020] sm:text-3xl">
                            {m.value}
                          </p>
                          <p className="mt-1 font-mono text-[11px] text-[#616161]">
                            {m.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* 02 / ABOUT & PERSONAL TIMELINE */}
        <section
          id="about"
          tabIndex={-1}
          className="perspective-stage border-b border-[#e8e7e3] bg-[#f6f5f1]"
        >
          <div className="mx-auto max-w-[76rem] px-6 py-20 sm:py-24">
            <div className="scroll-3d-reveal mb-10">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#2455ff]">
                  02 / MY STORY
                </span>
                <div className="scroll-rule h-px flex-1 bg-[#e8e7e3]" />
              </div>
            </div>

            <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="scroll-3d-reveal lg:col-span-7">
                <h2 className="font-display text-3xl font-bold tracking-tight text-[#202020] sm:text-4xl lg:leading-[1.15]">
                  {aboutData.heading}
                </h2>
                <div className="mt-6 space-y-4 text-base leading-relaxed text-[#404040]">
                  {aboutData.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="scroll-3d-reveal editorial-card p-6 sm:p-7">
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#616161]">
                    Personal Timeline
                  </h3>
                  <ol className="mt-5 space-y-4 border-l border-[#e8e7e3] pl-5">
                    {aboutData.timeline.map((item) => (
                      <li key={item.period} className="relative">
                        <span
                          aria-hidden="true"
                          className="absolute -left-[1.55rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#2455ff] bg-white"
                        />
                        <p className="font-mono text-xs font-semibold text-[#2455ff]">
                          {item.period}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-[#202020]">
                          {item.milestone}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03 / DIGITAL PRODUCTS, WEBSITES & CLOUD IMPACT */}
        <section
          id="projects"
          tabIndex={-1}
          className="perspective-stage border-b border-[#e8e7e3] bg-white"
        >
          <div className="mx-auto max-w-[76rem] px-6 py-20 sm:py-24">
            <div className="scroll-3d-reveal mb-10">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#2455ff]">
                  03 / DIGITAL PRODUCTS &amp; WEBSITES
                </span>
                <div className="scroll-rule h-px flex-1 bg-[#e8e7e3]" />
              </div>

              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <h2 className="font-display text-3xl font-bold tracking-tight text-[#202020] sm:text-4xl">
                  Digital products &amp; client websites
                </h2>

                <a
                  href="https://github.com/magnidigitech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 self-start rounded-full border border-[#d0cec7] bg-white px-4 py-2 text-xs font-semibold text-[#202020] no-underline transition-colors hover:border-[#202020]"
                >
                  <Code2 className="h-4 w-4 text-[#2455ff]" aria-hidden="true" />
                  <span>GitHub: magnidigitech</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="scroll-3d-reveal mb-12">
              <InteractiveLab />
            </div>

            <ProjectsShowcase />

            {/* Dedicated Technology & Cloud Impact Block */}
            <div className="scroll-3d-reveal mt-12 editorial-card p-6 sm:p-8">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-2">
                    <Cloud className="h-4 w-4 text-[#2455ff]" aria-hidden="true" />
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2455ff]">
                      {cloudCaseStudy.category}
                    </span>
                  </div>
                  <h3 className="font-display mt-2 text-xl font-bold text-[#202020]">
                    {cloudCaseStudy.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#404040]">
                    {cloudCaseStudy.contribution}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cloudCaseStudy.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md bg-[#f6f5f1] px-2.5 py-1 font-mono text-[11px] font-medium text-[#404040]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 lg:col-span-5">
                  {cloudCaseStudy.results.map((r) => (
                    <div
                      key={r.label}
                      className="rounded-xl border border-[#e8e7e3] bg-[#f6f5f1] p-3.5 text-center"
                    >
                      <p className="font-stats text-2xl font-bold text-[#202020]">
                        {r.value}
                      </p>
                      <p className="mt-1 font-mono text-[10px] leading-tight text-[#616161]">
                        {r.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 04 / EXPERIENCE SECTION */}
        <section
          id="experience"
          tabIndex={-1}
          className="perspective-stage border-b border-[#e8e7e3] bg-[#f6f5f1]"
        >
          <div className="mx-auto max-w-[76rem] px-6 py-20 sm:py-24">
            <div className="scroll-3d-reveal mb-10">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#2455ff]">
                  04 / EXPERIENCE
                </span>
                <div className="scroll-rule h-px flex-1 bg-[#e8e7e3]" />
              </div>
            </div>

            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="scroll-3d-reveal lg:sticky lg:top-28">
                  <h2 className="font-display text-3xl font-bold tracking-tight text-[#202020] sm:text-4xl">
                    Professional experience
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#404040]">
                    Agency leadership, paid media delivery, web engineering,
                    Azure cloud optimisation, and security testing.
                  </p>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-8">
                {experienceItems.map((item) => (
                  <article
                    key={`${item.role}-${item.company}`}
                    className="scroll-3d-reveal editorial-card p-6 sm:p-8"
                  >
                    <div className="flex flex-col gap-3 border-b border-[#e8e7e3] pb-5 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="font-display text-xl font-bold tracking-tight text-[#202020]">
                          {item.role}
                        </h3>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#404040]">
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#202020]">
                            <Briefcase
                              className="h-4 w-4 text-[#2455ff]"
                              aria-hidden="true"
                            />
                            {item.company}
                          </span>
                          {item.website && (
                            <a
                              href={item.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#2455ff] underline decoration-[#c7d4ff] underline-offset-4 hover:text-[#1a43d6]"
                            >
                              <span>magnidigitech.com</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#616161] sm:text-right">
                        <span className="rounded-full bg-[#f6f5f1] px-3 py-1 font-medium text-[#202020]">
                          {item.period}
                        </span>
                        <span className="rounded-full border border-[#e8e7e3] px-3 py-1">
                          {item.location}
                        </span>
                      </div>
                    </div>

                    {item.summary && (
                      <p className="mt-4 text-sm leading-relaxed text-[#404040] sm:text-base">
                        {item.summary}
                      </p>
                    )}

                    {item.highlights && (
                      <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#404040] sm:text-base">
                        {item.highlights.map((bullet) => (
                          <li key={bullet} className="flex gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2455ff]"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 05 / SKILLS SECTION */}
        <section
          id="skills"
          tabIndex={-1}
          className="perspective-stage border-b border-[#e8e7e3] bg-white"
        >
          <div className="mx-auto max-w-[76rem] px-6 py-20 sm:py-24">
            <div className="scroll-3d-reveal mb-10">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#2455ff]">
                  05 / SKILLS &amp; TOOLS
                </span>
                <div className="scroll-rule h-px flex-1 bg-[#e8e7e3]" />
              </div>
              <h2 className="font-display mt-5 text-3xl font-bold tracking-tight text-[#202020] sm:text-4xl">
                Skills and tools
              </h2>
            </div>

            <SkillsExplorer />
          </div>
        </section>

        {/* 06 / EDUCATION, CERTIFICATIONS & LEADERSHIP */}
        <section
          id="education"
          tabIndex={-1}
          className="perspective-stage border-b border-[#e8e7e3] bg-[#f6f5f1]"
        >
          <div className="mx-auto max-w-[76rem] px-6 py-20 sm:py-24">
            <div className="scroll-3d-reveal mb-10">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#2455ff]">
                  06 / EDUCATION &amp; CREDENTIALS
                </span>
                <div className="scroll-rule h-px flex-1 bg-[#e8e7e3]" />
              </div>
              <h2 className="font-display mt-5 text-3xl font-bold tracking-tight text-[#202020] sm:text-4xl">
                Education, certifications &amp; leadership
              </h2>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-6">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#616161]">
                  Education
                </h3>
                {educationItems.map((edu) => (
                  <div
                    key={edu.degree}
                    className="scroll-3d-reveal editorial-card p-6"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef2ff] text-[#2455ff]">
                        <GraduationCap className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="font-display text-base font-bold text-[#202020]">
                          {edu.degree}
                        </h4>
                        <p className="mt-0.5 text-sm text-[#404040]">
                          {edu.institution}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
                          <span className="rounded-full bg-[#f6f5f1] px-2.5 py-0.5 text-[#404040]">
                            {edu.period}
                          </span>
                          <span className="rounded-full bg-[#eef2ff] px-2.5 py-0.5 font-semibold text-[#2455ff]">
                            {edu.grade}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="pt-2">
                  <h3 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#616161]">
                    Leadership
                  </h3>
                  <div className="scroll-3d-reveal editorial-card p-6">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef2ff] text-[#2455ff]">
                        <Award className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="font-display text-base font-bold text-[#202020]">
                          {leadershipData.role} — {leadershipData.organisation}
                        </h4>
                        <p className="mt-0.5 font-mono text-xs text-[#616161]">
                          {leadershipData.period}
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#404040]">
                          {leadershipData.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <h3 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#616161]">
                  Certifications
                </h3>
                <div className="scroll-3d-reveal editorial-card p-6 sm:p-8">
                  <ul className="divide-y divide-[#e8e7e3]">
                    {certifications.map((cert) => (
                      <li
                        key={cert}
                        className="flex items-start gap-3 py-4 first:pt-0 last:pb-0"
                      >
                        <ShieldCheck
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#2455ff]"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-medium text-[#202020]">
                          {cert}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 07 / VVG NOTES */}
        <section
          id="notes"
          tabIndex={-1}
          className="perspective-stage border-b border-[#e8e7e3] bg-white"
        >
          <div className="mx-auto max-w-[76rem] px-6 py-20 sm:py-24">
            <div className="scroll-3d-reveal mb-10">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#2455ff]">
                  07 / VVG NOTES
                </span>
                <div className="scroll-rule h-px flex-1 bg-[#e8e7e3]" />
              </div>
              <h2 className="font-display mt-5 text-3xl font-bold tracking-tight text-[#202020] sm:text-4xl">
                VVG Notes
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-[#616161]">
                Upcoming field notes on paid media, creative strategy, and
                building digital products—launching alongside my move to
                Edinburgh.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {vvgNotes.map((note) => (
                <div
                  key={note.title}
                  className="scroll-3d-reveal editorial-card flex flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#eef2ff] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#2455ff]">
                        {note.tag}
                      </span>
                      <span className="font-mono text-[10px] text-[#616161]">
                        {note.status}
                      </span>
                    </div>
                    <h3 className="font-display mt-3 text-base font-bold leading-snug text-[#202020]">
                      {note.title}
                    </h3>
                  </div>

                  <div className="mt-4 flex items-center gap-1.5 font-mono text-[11px] text-[#616161]">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Publishing soon</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 08 / UK AVAILABILITY & CONTACT */}
        <section
          id="contact"
          tabIndex={-1}
          className="perspective-stage bg-[#f6f5f1]"
        >
          <div className="mx-auto max-w-[76rem] px-6 py-20 sm:py-24">
            <TiltCard
              maxTilt={2}
              variant="dark"
              className="scroll-3d-reveal overflow-hidden p-8 sm:p-14"
            >
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#7ca0ff]">
                    08 / Contact
                  </p>
                  <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#f6f5f1] sm:text-4xl lg:text-5xl">
                    {contactData.heading}
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-[#d4d4d4]">
                    {contactData.intro}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-3.5">
                    <a
                      href={`mailto:${contactData.email}`}
                      className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#2455ff] px-6 py-3 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#1a43d6]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Email Me</span>
                    </a>
                    <a
                      href={contactData.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-[#f6f5f1] no-underline transition-colors hover:border-white/50 hover:bg-white/10"
                    >
                      <span>Connect on LinkedIn</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-6 lg:col-span-5">
                  <dl className="space-y-4 text-sm">
                    {contactData.ukDetails.map((detail) => (
                      <div
                        key={detail.label}
                        className="border-b border-white/10 pb-3 last:border-b-0 last:pb-0"
                      >
                        <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#a3a3a3]">
                          {detail.label}
                        </dt>
                        <dd className="mt-0.5 font-medium text-[#f6f5f1]">
                          {detail.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </TiltCard>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e8e7e3] bg-white">
        <div className="mx-auto flex max-w-[76rem] flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-[#616161] sm:flex-row sm:items-center">
          <p>
            <span className="font-display font-bold text-[#202020]">
              VVG<span className="text-[#2455ff]">.</span>
            </span>{" "}
            © 2026 Venkata Vivek Ghanta.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={`mailto:${contactData.email}`}
              className="text-[#404040] no-underline hover:text-[#202020]"
            >
              {contactData.email}
            </a>
            <a
              href={contactData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#404040] no-underline hover:text-[#202020]"
            >
              LinkedIn
            </a>
            <a
              href={contactData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#404040] no-underline hover:text-[#202020]"
            >
              GitHub
            </a>
            <a
              href={contactData.company}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#404040] no-underline hover:text-[#202020]"
            >
              Magni Digitech
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
