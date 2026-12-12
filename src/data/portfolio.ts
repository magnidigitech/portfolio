export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface ImpactMetric {
  value: string;
  label: string;
  detail: string;
}

export interface HeroAchievement {
  target: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sublabel: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary?: string;
  highlights?: string[];
  website?: string;
}

export interface CaseStudy {
  title: string;
  category: string;
  background: string;
  challenge: string;
  strategy: string;
  contribution: string;
  tools: string[];
  results: string;
  metrics: { label: string; value: string }[];
  takeaway: string;
  note?: string;
}

export interface ProjectItem {
  name: string;
  subtitle: string;
  kind: "application" | "website";
  description: string;
  stack?: string[];
  website?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade: string;
}

export const navigationItems: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Case Studies", href: "#case-studies", id: "case-studies" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const heroData = {
  name: "Venkata Vivek Ghanta",
  headline: "Digital Marketing & Growth Strategist",
  subHeadline: "Performance Marketing · Digital Product Development · Business Analysis",
  summary:
    "I help brands grow through performance marketing, creative content and technology. I've worked with 30+ clients, managed 15 brand accounts and led a multidisciplinary team of seven.",
  credentials:
    "MSc Information Technology (GPA 4.0/4.0) · Co-founder of Magni Digitech · Relocating to Edinburgh, UK on 20 December 2026 · Open to UK-wide opportunities.",
  primaryCta: { label: "View Case Studies", href: "#case-studies" },
  secondaryCta: { label: "Let's Connect", href: "#contact" },
  snapshot: [
    { label: "Positioning", value: "Digital Marketing, Growth & Product Strategy" },
    { label: "Education", value: "MSc Information Technology (GPA 4.0/4.0)" },
    { label: "Leadership", value: "Co-founder & Digital Solutions Lead, Magni Digitech" },
    { label: "UK Availability", value: "Edinburgh, UK · 20 Dec 2026 – 20 Dec 2028" },
  ],
};

export const heroAchievements: HeroAchievement[] = [
  {
    target: 6.17,
    decimals: 2,
    suffix: "M",
    label: "Views in 90 days",
    sublabel: "Organic public communications reach",
  },
  {
    target: 523,
    decimals: 0,
    suffix: "",
    label: "Campaign leads",
    sublabel: "From INR 7,000 paid ad spend",
  },
  {
    target: 30,
    decimals: 0,
    suffix: "+",
    label: "Clients served",
    sublabel: "Delivered via Magni Digitech",
  },
  {
    target: 15,
    decimals: 0,
    suffix: "",
    label: "Brand accounts",
    sublabel: "Active marketing & creative delivery",
  },
];

export const aboutData = {
  paragraphs: [
    "I am a digital marketing and technology professional with a Master's degree in Information Technology from the University of Cincinnati. My experience spans paid media, creative strategy, business requirements analysis, web application development and cloud resource optimisation.",
    "As co-founder of Magni Digitech, I lead a multidisciplinary team delivering digital solutions across education, healthcare, property, hospitality and retail. I work directly with clients to understand their objectives, translate requirements into practical solutions and deliver measurable outcomes.",
  ],
  impactMetrics: [
    {
      value: "30+",
      label: "Clients Served",
      detail: "Delivered digital solutions through Magni Digitech across five sectors.",
    },
    {
      value: "15",
      label: "Brand Accounts",
      detail: "Ongoing marketing delivery, creative calendars and campaign optimisation.",
    },
    {
      value: "7",
      label: "Team Members",
      detail: "Cross-functional team including freelancers coordinated across projects.",
    },
    {
      value: "6.17M",
      label: "Social Views (90 Days)",
      detail: "Account-wide public communications content performance.",
    },
    {
      value: "523",
      label: "Event Leads",
      detail: "Generated from INR 7,000 advertising spend (~INR 13.38/lead).",
    },
    {
      value: "60%",
      label: "SQL Cost Reduction",
      detail: "Contributed via REST API automation and load balancing on Azure.",
    },
  ] satisfies ImpactMetric[],
};

export const caseStudies: CaseStudy[] = [
  {
    title: "Public communications — Social content performance",
    category: "Creative & Social Strategy",
    background:
      "Public figure communications account requiring consistent, high-engagement short-form video and organic content delivery.",
    challenge:
      "Build sustained audience reach and profile engagement organically over a 90-day window without relying on paid advertising spend.",
    strategy:
      "Structured a repeatable short-form reel and content calendar tailored to audience interests and platform distribution dynamics.",
    contribution:
      "Led social content delivery, creative direction, copywriting and short-form video coordination.",
    tools: ["Short-form Video", "Content Strategy", "Copywriting", "Adobe Premiere Pro"],
    results:
      "6,172,623 views, approximately 290,000 interactions and 60,000 profile visits over 90 days (~50,000 views per reel; 25,059 account followers).",
    metrics: [
      { label: "90-Day Views", value: "6.17M" },
      { label: "Interactions", value: "~290K" },
      { label: "Profile Visits", value: "~60K" },
      { label: "Avg. Reel Views", value: "~50K" },
    ],
    takeaway:
      "Consistent short-form editorial cadence and clear messaging drove compound organic reach without paid media boost.",
    note: "Account-wide organic metrics over 90 days (not paid advertising results or follower growth figures).",
  },
  {
    title: "Study-abroad event — Paid lead generation",
    category: "Performance Marketing",
    background:
      "Education-sector recruitment event targeting prospective study-abroad attendees.",
    challenge:
      "Generate prospective attendee leads within a strict INR 7,000 advertising budget.",
    strategy:
      "Focused paid campaign targeting high-intent prospective students with clear event value propositions and streamlined lead capture.",
    contribution:
      "Planned, launched and optimised the paid digital campaign end-to-end.",
    tools: ["Meta Ads Manager", "Google Ads", "Lead Generation", "Campaign Reporting"],
    results:
      "523 leads generated from INR 7,000 advertising spend (~INR 13.38 per lead).",
    metrics: [
      { label: "Leads Captured", value: "523" },
      { label: "Ad Spend", value: "INR 7,000" },
      { label: "Cost Per Lead", value: "~INR 13.38" },
    ],
    takeaway:
      "Tight audience segmentation and disciplined budget pacing kept cost-per-lead low under a constrained budget.",
    note: "Metrics reflect captured campaign leads; attendance and downstream customer conversion are not implied.",
  },
  {
    title: "Cloud resource optimisation — University of Cincinnati",
    category: "Business Analysis & Cloud",
    background:
      "Multi-user academic cloud environment at the University of Cincinnati, School of IT.",
    challenge:
      "High Azure SQL pool usage costs and excessive cloud resource consumption across shared student and faculty workloads.",
    strategy:
      "Analysed usage requirements, introduced automated REST API scaling scripts and balanced workloads across virtual machines and SQL pools.",
    contribution:
      "Developed REST API automation script templates, implemented load balancing, and monitored VMs, storage, networking and security.",
    tools: ["Microsoft Azure", "REST APIs", "PowerShell", "SQL"],
    results:
      "Contributed to a 60% reduction in SQL pool usage costs, 50% reduction in excessive resource consumption, and 40% improvement in resource utilisation efficiency.",
    metrics: [
      { label: "SQL Cost Reduction", value: "60%" },
      { label: "Excess Usage Cut", value: "50%" },
      { label: "Utilisation Gain", value: "40%" },
    ],
    takeaway:
      "Combining requirements analysis with lightweight API automation delivers immediate, measurable infrastructure savings.",
  },
];

export const experienceItems: ExperienceItem[] = [
  {
    role: "Co-founder & Digital Solutions Lead",
    company: "Magni Digitech Private Limited",
    period: "October 2024 – Present",
    location: "India",
    website: "https://magnidigitech.com",
    highlights: [
      "Plan, launch and optimise Google Ads and Meta Ads campaigns for lead generation, awareness and customer acquisition.",
      "Agree objectives and budgets with clients, analyse campaign results and recommend next steps.",
      "Lead marketing delivery across 15 brand accounts, coordinating content calendars, ad creative, copywriting, short-form video and website updates.",
      "Manage client onboarding, requirements gathering, stakeholder communication, business development and project priorities across a seven-person team.",
      "Build and maintain WordPress, WooCommerce and custom React/Next.js solutions, integrating forms, APIs and database-backed workflows.",
    ],
  },
  {
    role: "Freelance Digital Marketing & Web Development",
    company: "Self-employed",
    period: "June 2023 – September 2024",
    location: "India",
    summary:
      "Delivered client projects spanning digital marketing, social content, websites and online brand development. Managed briefs, feedback and ongoing support.",
  },
  {
    role: "Azure Administrator",
    company: "University of Cincinnati, School of IT",
    period: "April 2022 – April 2023",
    location: "Cincinnati, USA",
    highlights: [
      "Developed REST API automation script templates and load-balancing solutions, contributing to a 60% reduction in SQL pool usage costs.",
      "Monitored Azure virtual machines, storage, networking and security; analysed requirements to reduce excessive resource consumption by 50%.",
      "Managed multi-user cloud environments, improving resource utilisation efficiency by 40%.",
    ],
  },
  {
    role: "Cybersecurity Analyst Intern",
    company: "Supraja Technologies",
    period: "May 2019 – May 2021",
    location: "Vijayawada, India",
    summary:
      "Conducted penetration testing to identify website vulnerabilities and supported security monitoring across 10 websites.",
  },
];

export const technicalProjects: ProjectItem[] = [
  {
    name: "EaseLand",
    subtitle: "Property search and lead management",
    kind: "application",
    description:
      "Built property listing filters, interactive maps with clustered markers and CRM enquiry and follow-up workflows. Repository includes tests for map and CRM flows.",
    stack: ["React", "JavaScript", "Vite", "Leaflet", "Express", "Firebase", "PostgreSQL"],
    website: "https://easeland.in",
  },
  {
    name: "RestoBird",
    subtitle: "Restaurant operations platform",
    kind: "application",
    description:
      "Built multi-tenant dashboards and operational workflows for purchase orders, stock counts, recipe costing, staff scheduling and attendance. Repository includes migrations and workflow tests.",
    stack: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "Docker Compose"],
    website: "https://restobird.com",
  },
  {
    name: "Plot Mapper",
    subtitle: "Interactive property availability",
    kind: "application",
    description:
      "Built an SVG-based plot selection interface with area and price filters and API-backed availability.",
    stack: ["React", "Next.js", "TypeScript", "SVG", "Prisma", "PostgreSQL"],
  },
  {
    name: "Walkie Talkie",
    subtitle: "Real-time push-to-talk application",
    kind: "application",
    description:
      "Built live channel updates and WebRTC audio; packaged the web client for Android with Capacitor.",
    stack: ["React", "TypeScript", "Vite", "Express", "WebSockets", "LiveKit", "Capacitor"],
  },
  {
    name: "Education fair",
    subtitle: "Event check-in tool",
    kind: "application",
    description: "Built event check-in and status-tracking workflows.",
    stack: ["Next.js", "Supabase"],
  },
];

export const commercialWebsites: ProjectItem[] = [
  {
    name: "St. Ann’s College for Women",
    subtitle: "Higher Education",
    kind: "website",
    description: "College website with editable CMS and database-backed enquiry workflow.",
    stack: ["Next.js", "Sanity", "PostgreSQL"],
    website: "https://stannscollegeforwomen.ac.in/",
  },
  {
    name: "Chalapathi Institute of Pharmaceutical Sciences",
    subtitle: "Higher Education",
    kind: "website",
    description: "Institutional website project.",
    website: "https://chalapathipharmacy.ac.in/",
  },
  {
    name: "My Kirana Store",
    subtitle: "E-Commerce",
    kind: "website",
    description: "Canadian grocery e-commerce platform.",
    website: "https://mykiranastore.ca/",
  },
  {
    name: "Bahubali Indian Cuisine",
    subtitle: "Hospitality",
    kind: "website",
    description: "Restaurant website and digital solutions.",
    website: "https://bahubali.ca/",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Performance marketing",
    items: [
      "Google Ads",
      "Meta Ads Manager",
      "GA4",
      "PPC planning and optimisation",
      "Lead generation",
      "Campaign reporting",
      "SEO fundamentals",
    ],
  },
  {
    category: "Creative and social",
    items: [
      "Content strategy",
      "Social media management",
      "Copywriting",
      "Short-form video",
      "Adobe Premiere Pro",
      "Adobe Photoshop",
      "Graphic design",
    ],
  },
  {
    category: "Business and delivery",
    items: [
      "Requirements gathering",
      "Stakeholder management",
      "Business process improvement",
      "Client onboarding",
      "Account management",
      "Team leadership",
      "Project coordination",
      "Business development",
    ],
  },
  {
    category: "Web development",
    items: [
      "React",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Vite",
      "Leaflet",
      "WordPress",
      "WooCommerce",
    ],
  },
  {
    category: "APIs and data",
    items: [
      "Node.js",
      "Express",
      "REST APIs",
      "WebSockets",
      "PostgreSQL",
      "MySQL",
      "Supabase",
      "Prisma",
      "Firebase",
      "SQL",
    ],
  },
  {
    category: "Cloud and deployment",
    items: [
      "Microsoft Azure",
      "Git/GitHub",
      "VPS hosting",
      "Docker Compose",
      "phpMyAdmin",
      "PowerShell",
    ],
  },
];

export const educationItems: EducationItem[] = [
  {
    degree: "MSc Information Technology",
    institution: "University of Cincinnati, USA",
    period: "Completed April 2023",
    grade: "GPA: 4.0/4.0",
  },
  {
    degree: "BTech Electronics & Communication Engineering",
    institution: "KKR & KSR Institute of Technology & Sciences, India",
    period: "2017–2021",
    grade: "CGPA: 7.45/10",
  },
];

export const certifications: string[] = [
  "Microsoft Certified: Azure Data Fundamentals (DP-900)",
  "IBM Cybersecurity Analyst",
  "Indian School of Business — Technology Entrepreneurship Program (2019–2020)",
  "Advanced Branding",
  "Azure Administration Essential Training",
];

export const leadershipData = {
  role: "President, Entrepreneurship Cell",
  organisation: "KKR & KSR Institute",
  period: "August 2018 – March 2021",
  description:
    "Led 15 volunteers, coordinated entrepreneurship workshops, competitions and startup/fundraising events, and engaged mentors and industry stakeholders. Received two best presentation awards for technical studies and project proposals.",
};

export const contactData = {
  intro:
    "Interested in opportunities in digital marketing, performance marketing, digital product development, business analysis and digital project delivery across the UK.",
  email: "ghantavenkatavivek@gmail.com",
  linkedin: "https://www.linkedin.com/in/ghantavenkatavivek/",
  github: "https://github.com/magnidigitech",
  company: "https://magnidigitech.com",
  location: "Edinburgh, UK from 20 December 2026.",
  rightToWork: "20 December 2026 – 20 December 2028.",
  ukAvailability: [
    "Relocating to Edinburgh, UK on 20 December 2026.",
    "UK work permission from 20 December 2026 to 20 December 2028.",
    "Open to full-time, hybrid and remote opportunities.",
    "Open to relocation across the UK.",
  ],
};
