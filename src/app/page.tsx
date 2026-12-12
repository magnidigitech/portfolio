import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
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
  caseStudies,
  certifications,
  contactData,
  educationItems,
  experienceItems,
  heroAchievements,
  heroData,
  leadershipData,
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
          className="perspective-stage architectural-grid relative border-b border-[#e2dfd7] bg-[#f8f7f4]"
        >
          <div className="mx-auto max-w-[80rem] px-6 pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#bfd6dc] bg-[#eef5f7] px-3.5 py-1 font-mono text-[11px] font-medium tracking-wide text-[#0f4c5c]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Relocating to Edinburgh, UK · Open to UK-wide opportunities</span>
                </p>

                <h1 className="font-serif text-4xl font-normal tracking-tight text-[#0c0f14] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.03]">
                  {heroData.name}
                </h1>

                <p className="mt-4 text-xl font-semibold tracking-tight text-[#0f4c5c] sm:text-2xl">
                  {heroData.headline}
                </p>
                <p className="mt-1.5 font-mono text-xs font-medium tracking-wide text-[#646b75]">
                  {heroData.subHeadline}
                </p>

                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#3d434c]">
                  {heroData.summary}
                </p>

                <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[#646b75]">
                  {heroData.credentials}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={heroData.primaryCta.href}
                    className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#0c0f14] px-7 py-3 text-sm font-semibold text-[#f8f7f4] no-underline transition-colors hover:bg-[#0f4c5c]"
                  >
                    <span>{heroData.primaryCta.label}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={heroData.secondaryCta.href}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#c9c4b8] bg-white px-7 py-3 text-sm font-semibold text-[#0c0f14] no-underline transition-colors hover:border-[#0c0f14] hover:bg-[#f1efe9]"
                  >
                    <span>{heroData.secondaryCta.label}</span>
                  </a>
                </div>

                {/* Direct Recruiter Links (30-second scan) */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={contactData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#c9c4b8] bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-[#0c0f14] no-underline transition-colors hover:border-[#0c0f14] hover:bg-[#f1efe9]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#0f4c5c]" aria-hidden="true" />
                  </a>
                  <a
                    href={contactData.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#c9c4b8] bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-[#0c0f14] no-underline transition-colors hover:border-[#0c0f14] hover:bg-[#f1efe9]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#0f4c5c]" aria-hidden="true" />
                  </a>
                  <CopyEmailButton email={contactData.email} />
                </div>
              </div>

              {/* Interactive Multi-Plane 3D Executive Dossier */}
              <div className="lg:col-span-5">
                <HeroPillarDossier />
              </div>
            </div>

            {/* Key Achievements Strip Immediately Below Hero */}
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {heroAchievements.map((item) => (
                <TiltCard key={item.label} maxTilt={3} className="p-6">
                  <p className="font-serif text-4xl font-normal tracking-tight text-[#0c0f14] sm:text-[2.75rem]">
                    <AnimatedCounter
                      target={item.target}
                      decimals={item.decimals}
                      suffix={item.suffix}
                    />
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#0f4c5c]">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs text-[#646b75]">{item.sublabel}</p>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* 01 / ABOUT & IMPACT SECTION */}
        <section
          id="about"
          tabIndex={-1}
          className="perspective-stage border-b border-[#e2dfd7] bg-white"
        >
          <div className="mx-auto max-w-[80rem] px-6 py-20 sm:py-28">
            <div className="scroll-3d-reveal mb-12">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#0f4c5c]">
                  01 / ABOUT
                </span>
                <div className="scroll-rule h-px flex-1 bg-[#e2dfd7]" />
              </div>
            </div>

            <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="scroll-3d-reveal lg:col-span-5">
                <h2 className="font-serif text-3xl font-normal tracking-tight text-[#0c0f14] sm:text-4xl lg:leading-[1.14]">
                  Bridging growth strategy, product engineering &amp; business analysis
                </h2>
                <div className="mt-6 space-y-5 text-base leading-relaxed text-[#3d434c]">
                  {aboutData.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <h3 className="mb-5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#646b75]">
                  Impact in numbers
                </h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {aboutData.impactMetrics.map((metric) => (
                    <TiltCard
                      key={metric.label}
                      maxTilt={3.5}
                      className="scroll-3d-reveal p-6"
                    >
                      <p className="font-serif text-4xl font-normal tracking-tight text-[#0c0f14]">
                        {metric.value}
                      </p>
                      <p className="mt-2 text-sm font-semibold text-[#0f4c5c]">
                        {metric.label}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#646b75]">
                        {metric.detail}
                      </p>
                    </TiltCard>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 / FEATURED CASE STUDIES SECTION */}
        <section
          id="case-studies"
          tabIndex={-1}
          className="perspective-stage border-b border-[#e2dfd7] bg-[#f8f7f4]"
        >
          <div className="mx-auto max-w-[80rem] px-6 py-20 sm:py-28">
            <div className="scroll-3d-reveal mb-12">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#0f4c5c]">
                  02 / CASE STUDIES
                </span>
                <div className="scroll-rule h-px flex-1 bg-[#e2dfd7]" />
              </div>
              <h2 className="mt-6 font-serif text-3xl font-normal tracking-tight text-[#0c0f14] sm:text-4xl">
                Featured marketing &amp; technology case studies
              </h2>
            </div>

            <div className="space-y-8">
              {caseStudies.map((study, index) => (
                <TiltCard
                  key={study.title}
                  maxTilt={2.2}
                  className="scroll-3d-focus p-6 sm:p-10"
                >
                  <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                    <div className="lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs font-semibold text-[#646b75]">
                          0{index + 1}
                        </span>
                        <span className="inline-flex items-center rounded-full border border-[#bfd6dc] bg-[#eef5f7] px-3 py-0.5 font-mono text-[11px] font-medium text-[#0f4c5c]">
                          {study.category}
                        </span>
                      </div>

                      <h3 className="mt-3 font-serif text-2xl font-normal tracking-tight text-[#0c0f14] sm:text-[1.85rem]">
                        {study.title}
                      </h3>

                      <dl className="mt-5 space-y-3 text-sm leading-relaxed">
                        <div className="grid gap-1 sm:grid-cols-12">
                          <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#646b75] sm:col-span-3">
                            Background
                          </dt>
                          <dd className="text-[#3d434c] sm:col-span-9">
                            {study.background}
                          </dd>
                        </div>
                        <div className="grid gap-1 sm:grid-cols-12">
                          <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#646b75] sm:col-span-3">
                            Challenge
                          </dt>
                          <dd className="text-[#3d434c] sm:col-span-9">
                            {study.challenge}
                          </dd>
                        </div>
                        <div className="grid gap-1 sm:grid-cols-12">
                          <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#646b75] sm:col-span-3">
                            Strategy
                          </dt>
                          <dd className="text-[#3d434c] sm:col-span-9">
                            {study.strategy}
                          </dd>
                        </div>
                        <div className="grid gap-1 sm:grid-cols-12">
                          <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#646b75] sm:col-span-3">
                            Contribution
                          </dt>
                          <dd className="text-[#3d434c] sm:col-span-9">
                            {study.contribution}
                          </dd>
                        </div>
                        <div className="grid gap-1 sm:grid-cols-12">
                          <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#646b75] sm:col-span-3">
                            Results
                          </dt>
                          <dd className="font-medium text-[#0c0f14] sm:col-span-9">
                            {study.results}
                          </dd>
                        </div>
                        <div className="grid gap-1 sm:grid-cols-12">
                          <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#646b75] sm:col-span-3">
                            Key Learning
                          </dt>
                          <dd className="text-[#3d434c] sm:col-span-9">
                            {study.takeaway}
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {study.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-md bg-[#f1efe9] px-2.5 py-1 font-mono text-[11px] font-medium text-[#3d434c]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>

                      {study.note && (
                        <p className="mt-4 border-l-2 border-[#e2dfd7] pl-3 text-xs leading-relaxed text-[#646b75]">
                          {study.note}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-3 border-t border-[#e2dfd7] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                      {study.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-[#e2dfd7] bg-[#f8f7f4] p-4"
                        >
                          <p className="font-serif text-2xl font-normal tracking-tight text-[#0c0f14] sm:text-3xl">
                            {m.value}
                          </p>
                          <p className="mt-1 font-mono text-[11px] text-[#646b75]">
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

        {/* 03 / PROJECTS & COMMERCIAL PORTFOLIO SECTION */}
        <section
          id="projects"
          tabIndex={-1}
          className="perspective-stage border-b border-[#e2dfd7] bg-white"
        >
          <div className="mx-auto max-w-[80rem] px-6 py-20 sm:py-28">
            <div className="scroll-3d-reveal mb-12">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#0f4c5c]">
                  03 / PROJECTS
                </span>
                <div className="scroll-rule h-px flex-1 bg-[#e2dfd7]" />
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <h2 className="font-serif text-3xl font-normal tracking-tight text-[#0c0f14] sm:text-4xl">
                  Digital products, applications &amp; websites
                </h2>

                <a
                  href="https://github.com/magnidigitech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 self-start rounded-full border border-[#c9c4b8] bg-white px-4 py-2 text-xs font-semibold text-[#0c0f14] no-underline transition-colors hover:border-[#0c0f14]"
                >
                  <Code2 className="h-4 w-4 text-[#0f4c5c]" aria-hidden="true" />
                  <span>GitHub: magnidigitech</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="scroll-3d-reveal mb-12">
              <InteractiveLab />
            </div>

            <ProjectsShowcase />
          </div>
        </section>

        {/* 04 / EXPERIENCE SECTION (Sticky Left Rail + 3D Cards) */}
        <section
          id="experience"
          tabIndex={-1}
          className="perspective-stage border-b border-[#e2dfd7] bg-[#f8f7f4]"
        >
          <div className="mx-auto max-w-[80rem] px-6 py-20 sm:py-28">
            <div className="scroll-3d-reveal mb-12">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#0f4c5c]">
                  04 / EXPERIENCE
                </span>
                <div className="scroll-rule h-px flex-1 bg-[#e2dfd7]" />
              </div>
            </div>

            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="scroll-3d-reveal lg:sticky lg:top-28">
                  <h2 className="font-serif text-3xl font-normal tracking-tight text-[#0c0f14] sm:text-4xl">
                    Professional experience
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#3d434c]">
                    A track record spanning agency co-founding, paid media
                    delivery, full-stack web engineering, Azure cloud
                    optimisation, and web security.
                  </p>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-8">
                {experienceItems.map((item) => (
                  <article
                    key={`${item.role}-${item.company}`}
                    className="scroll-3d-reveal editorial-card p-6 sm:p-8"
                  >
                    <div className="flex flex-col gap-3 border-b border-[#e2dfd7] pb-5 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-xl font-semibold tracking-tight text-[#0c0f14]">
                          {item.role}
                        </h3>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#3d434c]">
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#0c0f14]">
                            <Briefcase
                              className="h-4 w-4 text-[#0f4c5c]"
                              aria-hidden="true"
                            />
                            {item.company}
                          </span>
                          {item.website && (
                            <a
                              href={item.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#0f4c5c] underline decoration-[#bfd6dc] underline-offset-4 hover:text-[#0a3642]"
                            >
                              <span>magnidigitech.com</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#646b75] sm:text-right">
                        <span className="rounded-full bg-[#f1efe9] px-3 py-1 font-medium text-[#0c0f14]">
                          {item.period}
                        </span>
                        <span className="rounded-full border border-[#e2dfd7] px-3 py-1">
                          {item.location}
                        </span>
                      </div>
                    </div>

                    {item.summary && (
                      <p className="mt-4 text-sm leading-relaxed text-[#3d434c] sm:text-base">
                        {item.summary}
                      </p>
                    )}

                    {item.highlights && (
                      <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#3d434c] sm:text-base">
                        {item.highlights.map((bullet) => (
                          <li key={bullet} className="flex gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-[#0f4c5c]"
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
          className="perspective-stage border-b border-[#e2dfd7] bg-white"
        >
          <div className="mx-auto max-w-[80rem] px-6 py-20 sm:py-28">
            <div className="scroll-3d-reveal mb-10">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#0f4c5c]">
                  05 / CAPABILITIES
                </span>
                <div className="scroll-rule h-px flex-1 bg-[#e2dfd7]" />
              </div>
              <h2 className="mt-6 font-serif text-3xl font-normal tracking-tight text-[#0c0f14] sm:text-4xl">
                Skills and tools
              </h2>
            </div>

            <SkillsExplorer />
          </div>
        </section>

        {/* 06 / EDUCATION, CERTIFICATIONS & LEADERSHIP SECTION */}
        <section
          id="education"
          tabIndex={-1}
          className="perspective-stage border-b border-[#e2dfd7] bg-[#f8f7f4]"
        >
          <div className="mx-auto max-w-[80rem] px-6 py-20 sm:py-28">
            <div className="scroll-3d-reveal mb-12">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#0f4c5c]">
                  06 / CREDENTIALS
                </span>
                <div className="scroll-rule h-px flex-1 bg-[#e2dfd7]" />
              </div>
              <h2 className="mt-6 font-serif text-3xl font-normal tracking-tight text-[#0c0f14] sm:text-4xl">
                Education, certifications &amp; leadership
              </h2>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-6">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#646b75]">
                  Education
                </h3>
                {educationItems.map((edu) => (
                  <div
                    key={edu.degree}
                    className="scroll-3d-reveal editorial-card p-6"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef5f7] text-[#0f4c5c]">
                        <GraduationCap className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="text-base font-semibold text-[#0c0f14]">
                          {edu.degree}
                        </h4>
                        <p className="mt-0.5 text-sm text-[#3d434c]">
                          {edu.institution}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
                          <span className="rounded-full bg-[#f1efe9] px-2.5 py-0.5 text-[#3d434c]">
                            {edu.period}
                          </span>
                          <span className="rounded-full bg-[#eef5f7] px-2.5 py-0.5 font-semibold text-[#0f4c5c]">
                            {edu.grade}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="pt-2">
                  <h3 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#646b75]">
                    Leadership and recognition
                  </h3>
                  <div className="scroll-3d-reveal editorial-card p-6">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef5f7] text-[#0f4c5c]">
                        <Award className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="text-base font-semibold text-[#0c0f14]">
                          {leadershipData.role} — {leadershipData.organisation}
                        </h4>
                        <p className="mt-0.5 font-mono text-xs text-[#646b75]">
                          {leadershipData.period}
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#3d434c]">
                          {leadershipData.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <h3 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#646b75]">
                  Certifications and professional development
                </h3>
                <div className="scroll-3d-reveal editorial-card p-6 sm:p-8">
                  <ul className="divide-y divide-[#f1efe9]">
                    {certifications.map((cert) => (
                      <li
                        key={cert}
                        className="flex items-start gap-3 py-4 first:pt-0 last:pb-0"
                      >
                        <ShieldCheck
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0f4c5c]"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-medium text-[#0c0f14]">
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

        {/* 07 / UK AVAILABILITY & CONTACT SECTION */}
        <section
          id="contact"
          tabIndex={-1}
          className="perspective-stage bg-white"
        >
          <div className="mx-auto max-w-[80rem] px-6 py-20 sm:py-28">
            <TiltCard
              maxTilt={2.2}
              variant="dark"
              className="scroll-3d-reveal overflow-hidden p-8 sm:p-14"
            >
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#8fd3e3]">
                    07 / Available for UK Opportunities
                  </p>
                  <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#f8f7f4] sm:text-4xl lg:text-5xl">
                    Let&apos;s connect
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-[#c6ccd4]">
                    {contactData.intro}
                  </p>

                  <ul className="mt-6 space-y-2.5 text-sm text-[#e2e8f0]">
                    {contactData.ukAvailability.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#5eead4]"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap gap-3.5">
                    <a
                      href={`mailto:${contactData.email}`}
                      className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#f8f7f4] px-6 py-3 text-sm font-semibold text-[#0c0f14] no-underline transition-colors hover:bg-[#d8e9ed]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{contactData.email}</span>
                    </a>
                    <a
                      href={contactData.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-[#f8f7f4] no-underline transition-colors hover:border-white/50 hover:bg-white/10"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-6 lg:col-span-5">
                  <dl className="space-y-5 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#8fd3e3]"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9aa3af]">
                          Location
                        </dt>
                        <dd className="mt-1 font-medium text-[#f8f7f4]">
                          {contactData.location}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Calendar
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#8fd3e3]"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9aa3af]">
                          UK Right to Work
                        </dt>
                        <dd className="mt-1 font-medium text-[#f8f7f4]">
                          {contactData.rightToWork}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Building2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#8fd3e3]"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9aa3af]">
                          Company &amp; Code
                        </dt>
                        <dd className="mt-1.5 flex flex-wrap gap-4">
                          <a
                            href={contactData.company}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#8fd3e3] hover:underline"
                          >
                            <span>Magni Digitech</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                          <a
                            href={contactData.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#8fd3e3] hover:underline"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>
              </div>
            </TiltCard>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e2dfd7] bg-[#f8f7f4]">
        <div className="mx-auto flex max-w-[80rem] flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-[#646b75] sm:flex-row sm:items-center">
          <p>© 2026 Venkata Vivek Ghanta.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={`mailto:${contactData.email}`}
              className="text-[#3d434c] no-underline hover:text-[#0c0f14]"
            >
              Email
            </a>
            <a
              href={contactData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#3d434c] no-underline hover:text-[#0c0f14]"
            >
              LinkedIn
            </a>
            <a
              href={contactData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#3d434c] no-underline hover:text-[#0c0f14]"
            >
              GitHub
            </a>
            <a
              href={contactData.company}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#3d434c] no-underline hover:text-[#0c0f14]"
            >
              Magni Digitech
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
